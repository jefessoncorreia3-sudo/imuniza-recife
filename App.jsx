import React, { useState } from 'react';
import { 
  ShieldCheck, 
  Calendar, 
  QrCode, 
  Search, 
  MapPin, 
  CheckCircle2, 
  Sparkles,
  Building2,
  UserCheck,
  Syringe
} from 'lucide-react';

export default function App() {
  const [userRole, setUserRole] = useState('cidadao'); // 'cidadao' ou 'atendente'
  const [activeTab, setActiveTab] = useState('home');
  const [selectedVacina, setSelectedVacina] = useState('Todas');
  const [searchTerm, setSearchTerm] = useState('');

  // Estados do Agendamento e Leitura
  const [qrInput, setQrInput] = useState('');
  const [agendamentoEncontrado, setAgendamentoEncontrado] = useState(null);
  const [doseAplicadaSucesso, setDoseAplicadaSucesso] = useState(false);

  const [formData, setFormData] = useState({
    imunizante: 'Covid-19 Bivalente',
    posto: 'USF Boa Viagem',
    data: '2026-08-22',
    horario: '10:00'
  });

  const [agendamentoConfirmado, setAgendamentoConfirmado] = useState(false);

  const vacinasCampanha = [
    'Todas', 'Covid-19 Bivalente', 'Gripe (Influenza)', 'Poliomielite', 
    'Dengue', 'HPV', 'Febre Amarela', 'Hepatites A e B'
  ];

  const [estoquePostos, setEstoquePostos] = useState([
    { id: 1, posto: 'USF Policlínica', local: 'Boa Vista', vacina: 'Gripe (Influenza)', doses: 13 },
    { id: 2, posto: 'USF Boa Viagem', local: 'Boa Viagem', vacina: 'Covid-19 Bivalente', doses: 10 },
    { id: 3, posto: 'Shopping Recife', local: 'Boa Viagem', vacina: 'Dengue', doses: 45 },
    { id: 4, posto: 'Shopping RioMar', local: 'Pina', vacina: 'Covid-19 Bivalente', doses: 20 },
  ]);

  const estoquesFiltrados = estoquePostos.filter(item => {
    const combinaVacina = selectedVacina === 'Todas' || item.vacina === selectedVacina;
    const combinaBusca = item.posto.toLowerCase().includes(searchTerm.toLowerCase()) || 
                         item.vacina.toLowerCase().includes(searchTerm.toLowerCase());
    return combinaVacina && combinaBusca;
  });

  const handleAgendar = (e) => {
    e.preventDefault();
    setAgendamentoConfirmado(true);
    setTimeout(() => {
      setAgendamentoConfirmado(false);
      setActiveTab('carteira');
    }, 1800);
  };

  // Simulação de busca do QR Code pelo Atendente
  const handleBuscarQr = (e) => {
    e.preventDefault();
    if (qrInput.trim().toUpperCase() === 'REC-2026-9018') {
      setAgendamentoEncontrado({
        codigo: 'REC-2026-9018',
        cidadao: 'Maria Silva',
        cpf: '123.***.***-00',
        vacina: 'Covid-19 Bivalente',
        posto: 'USF Boa Viagem',
        status: 'Pendente'
      });
    } else {
      alert('Código QR não encontrado ou inválido.');
      setAgendamentoEncontrado(null);
    }
  };

  // Confirmar aplicação e baixar estoque
  const handleConfirmarAplicacao = () => {
    setDoseAplicadaSucesso(true);
    
    // Desconta 1 dose do estoque do posto correspondente
    setEstoquePostos(prev => prev.map(item => {
      if (item.posto === 'USF Boa Viagem' && item.vacina === 'Covid-19 Bivalente') {
        return { ...item, doses: Math.max(0, item.doses - 1) };
      }
      return item;
    }));

    setTimeout(() => {
      setDoseAplicadaSucesso(false);
      setAgendamentoEncontrado(null);
      setQrInput('');
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-slate-100 text-slate-800 font-sans flex flex-col items-center">
      <div className="w-full max-w-md bg-slate-50 min-h-screen shadow-2xl border-x border-slate-200 flex flex-col">

        {/* Header Principal */}
        <header className="bg-blue-600 text-white p-4 sticky top-0 z-50 flex justify-between items-center shadow-md">
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => setActiveTab('home')}>
            <ShieldCheck className="w-7 h-7 text-yellow-300" />
            <div>
              <h1 className="font-bold text-lg leading-tight uppercase tracking-wider">Imuniza Recife</h1>
              <p className="text-[10px] text-blue-100">Módulo Integrado Conecta Recife</p>
            </div>
          </div>
          <button 
            onClick={() => setUserRole(userRole === 'cidadao' ? 'atendente' : 'cidadao')}
            className="bg-yellow-400 hover:bg-yellow-300 text-blue-950 text-[10px] px-2.5 py-1 rounded-full font-black transition flex items-center gap-1"
          >
            {userRole === 'cidadao' ? 'Cidadão' : 'Posto (Atendente)'}
          </button>
        </header>

        {/* Banner de Alternância de Perfil */}
        {userRole === 'atendente' ? (
          <div className="bg-amber-500 text-slate-900 p-2 text-xs font-bold text-center flex items-center justify-center gap-1">
            <UserCheck className="w-4 h-4" /> MÓDULO DE ATENDIMENTO - USF BOA VIAGEM
          </div>
        ) : (
          <div className="bg-gradient-to-r from-fuchsia-600 via-pink-600 to-amber-500 text-white p-3 text-xs shadow-sm flex items-center justify-between">
            <div className="flex items-center gap-1.5 font-bold">
              <Sparkles className="w-4 h-4 text-yellow-300" />
              <span>DIA D DE VACINAÇÃO</span>
            </div>
            <span className="bg-white/20 px-2 py-0.5 rounded text-[10px] font-semibold">Até 01/09</span>
          </div>
        )}

        {/* Navegação por Abas (Visão Cidadão) */}
        {userRole === 'cidadao' && (
          <nav className="flex bg-white border-b border-slate-200 justify-around text-xs font-semibold">
            <button onClick={() => setActiveTab('home')} className={`py-3 px-2 flex-1 text-center border-b-2 ${activeTab === 'home' ? 'border-blue-600 text-blue-600 font-bold' : 'border-transparent text-slate-500'}`}>Início</button>
            <button onClick={() => setActiveTab('agendar')} className={`py-3 px-2 flex-1 text-center border-b-2 ${activeTab === 'agendar' ? 'border-blue-600 text-blue-600 font-bold' : 'border-transparent text-slate-500'}`}>Agendar</button>
            <button onClick={() => setActiveTab('estoque')} className={`py-3 px-2 flex-1 text-center border-b-2 ${activeTab === 'estoque' ? 'border-blue-600 text-blue-600 font-bold' : 'border-transparent text-slate-500'}`}>Estoque</button>
            <button onClick={() => setActiveTab('carteira')} className={`py-3 px-2 flex-1 text-center border-b-2 ${activeTab === 'carteira' ? 'border-blue-600 text-blue-600 font-bold' : 'border-transparent text-slate-500'}`}>Carteira</button>
          </nav>
        )}

        {/* Conteúdo Principal */}
        <main className="flex-1 p-4 space-y-4">

          {/* VISÃO DO ATENDENTE */}
          {userRole === 'atendente' && (
            <div className="space-y-4">
              <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm space-y-3">
                <h2 className="font-bold text-sm text-slate-800 flex items-center gap-2">
                  <QrCode className="w-5 h-5 text-blue-600" /> Ler / Digitar QR Code
                </h2>
                <form onSubmit={handleBuscarQr} className="flex gap-2">
                  <input 
                    type="text" 
                    placeholder="Ex: REC-2026-9018"
                    value={qrInput}
                    onChange={(e) => setQrInput(e.target.value)}
                    className="flex-1 border border-slate-300 rounded-lg p-2 text-xs uppercase"
                  />
                  <button type="submit" className="bg-blue-600 text-white font-bold text-xs px-4 rounded-lg">
                    Validar
                  </button>
                </form>
              </div>

              {doseAplicadaSucesso && (
                <div className="bg-emerald-100 border border-emerald-300 p-4 rounded-xl text-center space-y-1">
                  <CheckCircle2 className="w-8 h-8 text-emerald-600 mx-auto" />
                  <p className="font-bold text-emerald-900 text-xs">Dose Registrada com Sucesso!</p>
                  <p className="text-[10px] text-emerald-700">Estoque atualizado e vacina adicionada à carteira do cidadão.</p>
                </div>
              )}

              {agendamentoEncontrado && !doseAplicadaSucesso && (
                <div className="bg-white p-4 rounded-xl border border-blue-200 shadow-md space-y-3">
                  <div className="border-b pb-2 flex justify-between items-center">
                    <span className="text-[10px] font-bold bg-blue-100 text-blue-800 px-2 py-0.5 rounded">Agendamento Confirmado</span>
                    <span className="text-xs font-mono font-bold">{agendamentoEncontrado.codigo}</span>
                  </div>
                  
                  <div className="space-y-1 text-xs">
                    <p><span className="text-slate-500">Cidadão:</span> <strong>{agendamentoEncontrado.cidadao}</strong></p>
                    <p><span className="text-slate-500">CPF:</span> {agendamentoEncontrado.cpf}</p>
                    <p><span className="text-slate-500">Vacina:</span> <strong className="text-blue-600">{agendamentoEncontrado.vacina}</strong></p>
                    <p><span className="text-slate-500">Unidade:</span> {agendamentoEncontrado.posto}</p>
                  </div>

                  <button 
                    onClick={handleConfirmarAplicacao}
                    className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-2.5 rounded-xl text-xs flex items-center justify-center gap-2 shadow"
                  >
                    <Syringe className="w-4 h-4" /> Confirmar Aplicação e Baixar Dose
                  </button>
                </div>
              )}
            </div>
          )}

          {/* VISÃO DO CIDADÃO (HOME) */}
          {userRole === 'cidadao' && activeTab === 'home' && (
            <div className="space-y-6 text-center">
              <div className="bg-gradient-to-b from-cyan-600 to-blue-700 rounded-3xl p-6 text-white shadow-lg space-y-4">
                <div className="bg-white/10 p-4 rounded-2xl backdrop-blur-sm inline-block">
                  <ShieldCheck className="w-16 h-16 text-emerald-300 mx-auto" />
                </div>
                <h2 className="text-2xl font-black uppercase tracking-wide">Imuniza Recife</h2>
                <div className="relative">
                  <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                  <input 
                    type="text" 
                    placeholder="Buscar postos ou vacinas..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    onFocus={() => setActiveTab('estoque')}
                    className="w-full pl-9 pr-3 py-2 rounded-full text-slate-800 text-xs bg-white focus:outline-none shadow"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <button onClick={() => setActiveTab('estoque')} className="bg-cyan-600 hover:bg-cyan-700 text-white p-4 rounded-2xl font-bold text-xs flex flex-col items-center justify-center space-y-2 shadow-md">
                  <Search className="w-6 h-6" />
                  <span>VEJA ESTOQUE</span>
                </button>
                <button onClick={() => setActiveTab('agendar')} className="bg-blue-900 hover:bg-blue-950 text-white p-4 rounded-2xl font-bold text-xs flex flex-col items-center justify-center space-y-2 shadow-md">
                  <Calendar className="w-6 h-6" />
                  <span>MEUS AGENDAMENTOS</span>
                </button>
              </div>
            </div>
          )}

          {/* AGENDAR */}
          {userRole === 'cidadao' && activeTab === 'agendar' && (
            <div className="bg-white p-5 rounded-2xl shadow-sm border border-slate-200 space-y-4">
              <h2 className="text-base font-bold text-slate-800 border-b pb-2">Agendar Nova Dose</h2>

              {agendamentoConfirmado ? (
                <div className="p-4 bg-emerald-50 border border-emerald-200 rounded-xl text-center space-y-2">
                  <CheckCircle2 className="w-10 h-10 text-emerald-600 mx-auto" />
                  <h3 className="font-bold text-emerald-800 text-sm">Agendamento Realizado!</h3>
                  <p className="text-xs text-emerald-600">Redirecionando para a sua Carteira Digital...</p>
                </div>
              ) : (
                <form onSubmit={handleAgendar} className="space-y-3 text-xs">
                  <div>
                    <label className="block font-semibold mb-1 text-slate-700">Imunizante</label>
                    <select value={formData.imunizante} onChange={(e) => setFormData({...formData, imunizante: e.target.value})} className="w-full border border-slate-300 rounded-lg p-2 bg-slate-50 outline-none">
                      {vacinasCampanha.filter(v => v !== 'Todas').map((vacina, i) => <option key={i}>{vacina}</option>)}
                    </select>
                  </div>

                  <div>
                    <label className="block font-semibold mb-1 text-slate-700">Unidade de Saúde (UBS/Posto)</label>
                    <select value={formData.posto} onChange={(e) => setFormData({...formData, posto: e.target.value})} className="w-full border border-slate-300 rounded-lg p-2 bg-slate-50 outline-none">
                      <option>USF Boa Viagem (Estoque Ativo)</option>
                      <option>USF Policlínica (Estoque Ativo)</option>
                      <option>Shopping Recife (Salas)</option>
                      <option>Shopping RioMar (Salas)</option>
                    </select>
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="block font-semibold mb-1 text-slate-700">Data</label>
                      <input type="date" value={formData.data} onChange={(e) => setFormData({...formData, data: e.target.value})} className="w-full border border-slate-300 rounded-lg p-2 bg-slate-50 outline-none" />
                    </div>
                    <div>
                      <label className="block font-semibold mb-1 text-slate-700">Horário</label>
                      <input type="time" value={formData.horario} onChange={(e) => setFormData({...formData, horario: e.target.value})} className="w-full border border-slate-300 rounded-lg p-2 bg-slate-50 outline-none" />
                    </div>
                  </div>

                  <button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded-xl transition shadow mt-2">
                    Confirmar Agendamento
                  </button>
                </form>
              )}
            </div>
          )}

          {/* ESTOQUE */}
          {userRole === 'cidadao' && activeTab === 'estoque' && (
            <div className="space-y-3">
              <div className="bg-blue-600 text-white p-3 rounded-xl text-center font-bold text-sm uppercase">
                Consultar Estoque
              </div>

              <div className="bg-white p-3 rounded-xl border border-slate-200 text-xs space-y-1">
                <label className="font-semibold text-slate-600">Filtre por vacina:</label>
                <select value={selectedVacina} onChange={(e) => setSelectedVacina(e.target.value)} className="w-full border border-slate-300 rounded-lg p-2 bg-slate-50 font-bold text-slate-800">
                  {vacinasCampanha.map((v, idx) => <option key={idx} value={v}>{v}</option>)}
                </select>
              </div>

              <div className="bg-slate-200 rounded-xl h-28 flex flex-col items-center justify-center border border-slate-300 relative overflow-hidden shadow-inner">
                <MapPin className="w-8 h-8 text-red-500 animate-bounce" />
                <span className="text-[10px] font-bold text-slate-600 mt-1">Boa Viagem / Pina</span>
              </div>

              <div className="space-y-2">
                {estoquesFiltrados.map((item) => (
                  <div key={item.id} className="bg-white p-3 rounded-xl border border-slate-200 shadow-sm space-y-1">
                    <h3 className="font-bold text-slate-800 text-xs">{item.posto}</h3>
                    <div className="flex justify-between items-center text-[11px]">
                      <span className={item.doses > 0 ? "text-emerald-600 font-semibold" : "text-rose-600 font-semibold"}>
                        {item.vacina}: {item.doses > 0 ? `Disponível (${item.doses} doses)` : 'Indisponível (0 doses)'}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* CARTEIRA */}
          {userRole === 'cidadao' && activeTab === 'carteira' && (
            <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm text-center space-y-4">
              <div className="bg-blue-600 text-white py-2 rounded-lg font-bold text-xs uppercase">
                Carteira Digital
              </div>

              <div className="space-y-1">
                <h3 className="text-xs font-bold text-slate-800">Seu QR Code de Validação</h3>
                <p className="text-[10px] text-slate-500">
                  Apresente este código na recepção do posto para registro e aplicação da dose.
                </p>
              </div>

              <div className="border-2 border-slate-800 rounded-2xl p-4 w-44 h-44 mx-auto flex flex-col items-center justify-center bg-white shadow-sm">
                <QrCode className="w-32 h-32 text-slate-900" />
                <span className="text-[9px] font-mono text-slate-400 mt-1">REC-2026-9018</span>
              </div>

              <div className="bg-blue-50 border border-blue-200 rounded-xl p-3 text-center space-y-1">
                <h4 className="text-xs font-bold text-blue-900">Última Dose Aplicada</h4>
                <p className="text-[10px] text-slate-500">Covid-19 Bivalente (Lote FK9901)</p>
                <div className="flex items-center justify-center gap-1 text-emerald-600 text-xs font-bold pt-1">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Concluído</span>
                </div>
              </div>
            </div>
          )}

        </main>

        {/* Rodapé */}
        <footer className="bg-blue-600 text-white p-3 text-center text-[10px] space-y-1">
          <div className="font-bold flex items-center justify-center gap-1">
            <Building2 className="w-3.5 h-3.5" />
            <span>PREFEITURA DO RECIFE</span>
          </div>
        </footer>

      </div>
    </div>
  );
}