-- 1. Tabela de Usuários (Cidadãos)
CREATE TABLE usuarios (
    id SERIAL PRIMARY KEY,
    cpf VARCHAR(11) UNIQUE NOT NULL,
    nome VARCHAR(150) NOT NULL,
    data_nascimento DATE NOT NULL,
    bairro VARCHAR(80) NOT NULL,
    email VARCHAR(100) UNIQUE,
    telefone VARCHAR(15)
);

-- 2. Tabela de Unidades de Saúde (Postos / UBS)
CREATE TABLE unidades_saude (
    id SERIAL PRIMARY KEY,
    nome VARCHAR(150) NOT NULL,
    distrito_sanitario VARCHAR(50) NOT NULL,
    endereco TEXT NOT NULL,
    bairro VARCHAR(80) NOT NULL,
    capacidade_diaria INT DEFAULT 0,
    latitude DECIMAL(10, 8),
    longitude DECIMAL(11, 8)
);

-- 3. Tabela de Imunizantes (Vacinas)
CREATE TABLE imunizantes (
    id SERIAL PRIMARY KEY,
    nome_vacina VARCHAR(100) NOT NULL,
    fabricante VARCHAR(100) NOT NULL,
    doses_necessarias INT DEFAULT 1,
    intervalo_doses_dias INT DEFAULT 0
);

-- 4. Tabela de Lotes (Recebimento / Central)[cite: 1]
CREATE TABLE lotes (
    id SERIAL PRIMARY KEY,
    imunizante_id INT NOT NULL REFERENCES imunizantes(id),
    codigo_lote VARCHAR(50) UNIQUE NOT NULL,
    quantidade_recebida INT NOT NULL CHECK (quantidade_recebida >= 0),
    data_validade DATE NOT NULL
);

-- 5. Tabela de Estoque da Unidade (Cotas / Distribuição)[cite: 1]
CREATE TABLE estoque_unidades (
    id SERIAL PRIMARY KEY,
    unidade_id INT NOT NULL REFERENCES unidades_saude(id),
    lote_id INT NOT NULL REFERENCES lotes(id),
    quantidade_disponivel INT NOT NULL CHECK (quantidade_disponivel >= 0),
    data_atualizacao TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT uk_unidade_lote UNIQUE (unidade_id, lote_id)
);

-- 6. Tabela de Agendamentos[cite: 1]
CREATE TABLE agendamentos (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    usuario_id INT NOT NULL REFERENCES usuarios(id),
    unidade_id INT NOT NULL REFERENCES unidades_saude(id),
    imunizante_id INT NOT NULL REFERENCES imunizantes(id),
    data_hora TIMESTAMP NOT NULL,
    status VARCHAR(20) DEFAULT 'AGENDADO' CHECK (status IN ('AGENDADO', 'CONCLUIDO', 'CANCELADO')),
    qr_code_hash TEXT UNIQUE DEFAULT gen_random_uuid()::text NOT NULL
);

-- 7. Tabela de Aplicações (Registro e Baixa Real de Imunização)[cite: 1]
CREATE TABLE aplicacoes (
    id SERIAL PRIMARY KEY,
    agendamento_id UUID REFERENCES agendamentos(id),
    lote_id INT NOT NULL REFERENCES lotes(id),
    dose_numero INT NOT NULL,
    data_aplicacao TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    cpf_aplicador VARCHAR(11) NOT NULL
);

-- 8. Tabela de Alertas de Indisponibilidade [UC02] (ADICIONADA)[cite: 1]
CREATE TABLE alertas_indisponibilidade (
    id SERIAL PRIMARY KEY,
    usuario_id INT NOT NULL REFERENCES usuarios(id),
    imunizante_id INT NOT NULL REFERENCES imunizantes(id),
    bairro VARCHAR(80),
    data_solicitacao TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    atendido BOOLEAN DEFAULT FALSE
);