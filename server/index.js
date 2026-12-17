import express from 'express';
import cors from 'cors';
import pg from 'pg';

const { Pool } = pg;
const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

// Conexão com o PostgreSQL via variáveis de ambiente
const pool = new Pool({
  user: process.env.DB_USER || 'postgres',
  host: process.env.DB_HOST || 'localhost',
  database: process.env.DB_NAME || 'imuniza_recife',
  password: process.env.DB_PASSWORD || '',
  port: Number(process.env.DB_PORT) || 5432,
});

// Rota 1: Consulta de estoque para as unidades de saúde
app.get('/api/estoque', async (req, res) => {
  try {
    const result = await pool.query(`
      SELECT
        eu.id,
        us.nome AS posto,
        us.bairro AS local,
        i.nome_vacina AS vacina,
        eu.quantidade_disponivel AS doses
      FROM estoque_unidades eu
      JOIN unidades_saude us ON eu.unidade_id = us.id
      JOIN lotes l ON eu.lote_id = l.id
      JOIN imunizantes i ON l.imunizante_id = i.id
    `);
    res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Erro ao buscar estoque no banco' });
  }
});

// Rota 2: Aplicação de Vacina com lógica FEFO (Primeiro que Vence, Primeiro que Sai)
app.post('/api/aplicacoes', async (req, res) => {
  const { agendamento_id, cpf_aplicador } = req.body;

  try {
    const agendamento = await pool.query(
      'SELECT * FROM agendamentos WHERE qr_code_hash = $1 AND status = $2',
      [agendamento_id, 'AGENDADO']
    );

    if (agendamento.rows.length === 0) {
      return res.status(404).json({ error: 'Agendamento não encontrado ou já concluído.' });
    }

    const { id, unidade_id, imunizante_id } = agendamento.rows[0];

    // Busca o lote com menor prazo de validade (FEFO)
    const lote = await pool.query(
      `
      SELECT eu.lote_id, eu.quantidade_disponivel
      FROM estoque_unidades eu
      JOIN lotes l ON eu.lote_id = l.id
      WHERE eu.unidade_id = $1 AND l.imunizante_id = $2 AND eu.quantidade_disponivel > 0
      ORDER BY l.data_validade ASC
      LIMIT 1
    `,
      [unidade_id, imunizante_id]
    );

    if (lote.rows.length === 0) {
      return res.status(400).json({ error: 'Sem estoque disponível para esta vacina.' });
    }

    const lote_id = lote.rows[0].lote_id;

    // Registra a aplicação
    await pool.query(
      'INSERT INTO aplicacoes (agendamento_id, lote_id, dose_numero, cpf_aplicador) VALUES ($1, $2, $3, $4)',
      [id, lote_id, 1, cpf_aplicador || '00000000000']
    );

    // Abate 1 dose no estoque da unidade
    await pool.query(
      'UPDATE estoque_unidades SET quantidade_disponivel = quantidade_disponivel - 1 WHERE unidade_id = $1 AND lote_id = $2',
      [unidade_id, lote_id]
    );

    // Conclui o agendamento
    await pool.query('UPDATE agendamentos SET status = $1 WHERE id = $2', ['CONCLUIDO', id]);

    res.json({ message: 'Aplicação registrada com sucesso!' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Erro ao registrar aplicação' });
  }
});

app.listen(PORT, () => {
  console.log(`API Imuniza Recife rodando na porta ${PORT}`);
});