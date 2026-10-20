import React, { useState } from 'react';
import { 
  ShieldCheck, 
  Calendar, 
  QrCode, 
  Search, 
  BellRing, 
  MapPin, 
  CheckCircle2, 
  Syringe, 
  UserCheck 
} from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState('agendar');

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 font-sans">
      {/* Header Conecta Recife */}
      <header className="bg-blue-700 text-white shadow-md p-4 sticky top-0 z-50">
        <div className="max-w-5xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-3">
            <ShieldCheck className="w-8 h-8 text-cyan-300" />
            <div>
              <h1 className="font-bold text-xl leading-tight">Imuniza Recife</h1>
              <p className="text-xs text-blue-200">Módulo Integrado Conecta Recife</p>
            </div>
          </div>
          <span className="bg-blue-800 text-blue-100 text-xs px-3 py-1 rounded-full font-medium border border-blue-600">
            Cidadão Conectado
          </span>
        </div>
      </header>

      {/* Navegação principal */}
      <main className="max-w-5xl mx-auto p-4 md:p-6 space-y-6">
        <nav className="flex bg-white p-1.5 rounded-xl shadow-sm border border-slate-200 gap-1 overflow-x-auto">
          <button 
            onClick={() => setActiveTab('agendar')} 
            className={`flex items-center gap-2 px-4 py-2.5 rounded-lg font-medium text-sm transition-all whitespace-nowrap ${
              activeTab === 'agendar' ? 'bg-blue-600 text-white shadow-sm' : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            <Calendar className="w-4 h-4" /> Agendar Vacina
          </button>

          <button 
            onClick={() => setActiveTab('estoque')} 
            className={`flex items-center gap-2 px-4 py-2.5 rounded-lg font-medium text-sm transition-all whitespace-nowrap ${
              activeTab === 'estoque' ? 'bg-blue-600 text-white shadow-sm' : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            <Search className="w-4 h-4" /> Consulta de Estoque
          </button>

          <button 
            onClick={() => setActiveTab('carteira')} 
            className={`flex items-center gap-2 px-4 py-2.5 rounded-lg font-medium text-sm transition-all whitespace-nowrap ${
              activeTab === 'carteira' ? 'bg-blue-600 text-white shadow-sm' : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            <QrCode className="w-4 h-4" /> Carteira Digital & QR Code
          </button>
        </nav>

        {/* Conteúdo Aba: Agendar Vacina */}
        {activeTab === 'agendar' && (
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-6">
            <div>
              <h2 className="text-lg font-bold text-slate-900">Novo Agendamento</h2>
              <p className="text-sm text-slate-500">Selecione o imunizante, o posto e o horário desejado.</p>
            </div>

            <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold mb-1 text-slate-700">Imunizante</label>
                  <select className="w-full border border-slate-300 rounded-lg p-2.5 text-sm bg-slate-50 focus:ring-2 focus:ring-blue-500 outline-none">
                    <option>Covid-19 Bivalente</option>
                    <option>Gripe (Influenza) 2026</option>
                    <option>Dengue (Qdenga)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-semibold mb-1 text-slate-700">Unidade de Saúde (UBS/Posto)</label>
                  <select className="w-full border border-slate-300 rounded-lg p-2.5 text-sm bg-slate-50 focus:ring-2 focus:ring-blue-500 outline-none">
                    <option>USF Boa Viagem (Estoque Ativo)</option>
                    <option>Policlínica Lessa de Andrade (Estoque Ativo)</option>
                    <option>Drive-Thru Parque Dona Lindu (Estoque Ativo)</option>
                  </select>
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold mb-1 text-slate-700">Data</label>
                  <input type="date" className="w-full border border-slate-300 rounded-lg p-2.5 text-sm bg-slate-50 focus:ring-2 focus:ring-blue-500 outline-none" />
                </div>

                <div>
                  <label className="block text-sm font-semibold mb-1 text-slate-700">Horário</label>
                  <input type="time" className="w-full border border-slate-300 rounded-lg p-2.5 text-sm bg-slate-50 focus:ring-2 focus:ring-blue-500 outline-none" />
                </div>
              </div>

              <button className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-xl transition shadow-md">
                Confirmar Agendamento
              </button>
            </form>
          </div>
        )}

        {/* Conteúdo Aba: Consulta de Estoque */}
        {activeTab === 'estoque' && (
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4">
            <div className="flex flex-col md:flex-row justify-between md:items-center gap-2">
              <div>
                <h2 className="text-lg font-bold text-slate-900">Estoque em Tempo Real</h2>
                <p className="text-sm text-slate-500">Transparência dos lotes ativos nos postos de saúde do Recife.</p>
              </div>
              <span className="text-xs font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200 px-3 py-1 rounded-full w-fit">
                Atualizado agora
              </span>
            </div>

            <div className="space-y-3">
              {[
                { posto: 'USF Boa Viagem', bairro: 'Boa Viagem', vacina: 'Dengue (Qdenga)', doses: 142, status: 'Disponível' },
                { posto: 'Policlínica Lessa de Andrade', bairro: 'Madalena', vacina: 'Covid-19 Bivalente', doses: 85, status: 'Disponível' },
                { posto: 'UBS Casa Amarela', bairro: 'Casa Amarela', vacina: 'Gripe (Influenza)', doses: 0, status: 'Esgotado' },
              ].map((item, idx) => (
                <div key={idx} className="flex flex-col md:flex-row md:items-center justify-between p-4 border border-slate-200 rounded-xl hover:border-blue-300 transition gap-3">
                  <div>
                    <h3 className="font-bold text-slate-800">{item.posto}</h3>
                    <p className="text-xs text-slate-500 flex items-center gap-1">
                      <MapPin className="w-3 h-3" /> {item.bairro} — {item.vacina}
                    </p>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className={`text-xs px-2.5 py-1 rounded-full font-bold ${
                      item.doses > 0 ? 'bg-emerald-100 text-emerald-800' : 'bg-rose-100 text-rose-800'
                    }`}>
                      {item.doses > 0 ? `${item.doses} doses` : 'Esgotado'}
                    </span>
                    {item.doses === 0 && (
                      <button className="flex items-center gap-1 text-xs bg-amber-500 hover:bg-amber-600 text-white px-3 py-1.5 rounded-lg font-medium transition">
                        <BellRing className="w-3 h-3" /> Avise-me
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Conteúdo Aba: Carteira Digital */}
        {activeTab === 'carteira' && (
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm text-center space-y-6">
            <div className="max-w-md mx-auto space-y-2">
              <h2 className="text-lg font-bold text-slate-900">Seu QR Code de Validação</h2>
              <p className="text-sm text-slate-500">Apresente este código na recepção do posto para registro e aplicação da dose.</p>
            </div>

            <div className="bg-slate-100 border-2 border-dashed border-slate-300 rounded-2xl p-6 w-56 h-56 mx-auto flex flex-col items-center justify-center space-y-2 shadow-inner">
              <QrCode className="w-36 h-36 text-slate-800" />
              <span className="text-xs font-mono text-slate-500">REC-2026-X89B</span>
            </div>

            <div className="max-w-md mx-auto bg-blue-50 border border-blue-200 rounded-xl p-4 text-left space-y-2">
              <h3 className="text-xs font-bold text-blue-900 uppercase tracking-wider">Última Dose Aplicada</h3>
              <div className="flex items-center justify-between text-sm">
                <span className="font-semibold text-slate-700">Covid-19 Bivalente (Lote FK9901)</span>
                <span className="text-emerald-600 font-bold flex items-center gap-1">
                  <CheckCircle2 className="w-4 h-4" /> Concluído
                </span>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}