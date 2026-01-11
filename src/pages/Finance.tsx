
import React from 'react';
import { 
  ArrowUpCircle, 
  ArrowDownCircle, 
  Wallet,
  CalendarDays,
  MoreVertical
} from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';

const Finance: React.FC = () => {
  const data = [
    { name: 'Seg', val: 120 },
    { name: 'Ter', val: 250 },
    { name: 'Qua', val: 180 },
    { name: 'Qui', val: 320 },
    { name: 'Sex', val: 400 },
    { name: 'Sáb', val: 150 },
    { name: 'Dom', val: 50 },
  ];

  return (
    <div className="space-y-6 pb-20">
      <header className="flex flex-col gap-1">
        <span className="text-slate-500 text-sm font-medium">Balanço Mensal</span>
        <h2 className="text-3xl font-bold text-slate-800">R$ 4.250,00</h2>
      </header>

      <div className="grid grid-cols-2 gap-4">
        <div className="bg-emerald-50 p-5 rounded-[2.5rem] border border-emerald-100">
          <ArrowUpCircle className="text-emerald-500 mb-2" size={28} />
          <span className="block text-emerald-600/70 text-xs font-bold uppercase tracking-wider">Recebido</span>
          <span className="text-xl font-bold text-emerald-700">R$ 5.100</span>
        </div>
        <div className="bg-red-50 p-5 rounded-[2.5rem] border border-red-100">
          <ArrowDownCircle className="text-red-500 mb-2" size={28} />
          <span className="block text-red-600/70 text-xs font-bold uppercase tracking-wider">Despesas</span>
          <span className="text-xl font-bold text-red-700">R$ 850</span>
        </div>
      </div>

      <section className="bg-white p-6 rounded-[3rem] border border-slate-100 shadow-sm">
        <div className="flex items-center justify-between mb-6">
          <h3 className="font-bold text-slate-800">Desempenho Semanal</h3>
          <CalendarDays size={20} className="text-slate-400" />
        </div>
        <div className="h-48 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
              <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} dy={10} />
              <Tooltip cursor={{fill: 'transparent'}} />
              <Bar dataKey="val" radius={[8, 8, 8, 8]}>
                {data.map((_, index) => (
                  <Cell key={`cell-${index}`} fill={index === 4 ? '#4f46e5' : '#e2e8f0'} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </section>

      <section className="space-y-4">
        <h3 className="font-bold text-slate-800 px-2">Transações</h3>
        <div className="space-y-3">
          {[1, 2, 3, 4].map((_, i) => (
            <div key={i} className="bg-white p-4 rounded-[2.5rem] border border-slate-100 shadow-sm flex items-center gap-4">
              <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${i % 2 === 0 ? 'bg-emerald-50 text-emerald-500' : 'bg-red-50 text-red-500'}`}>
                {i % 2 === 0 ? <Wallet size={24} /> : <ArrowDownCircle size={24} />}
              </div>
              <div className="flex-1">
                <h4 className="font-bold text-slate-800">{i % 2 === 0 ? 'Vistoria Completa' : 'Gás / Manutenção'}</h4>
                <p className="text-xs text-slate-500 uppercase font-bold">14 Jan 2024</p>
              </div>
              <div className="text-right">
                <span className={`block font-bold ${i % 2 === 0 ? 'text-emerald-500' : 'text-red-500'}`}>
                  {i % 2 === 0 ? '+ R$ 150' : '- R$ 40'}
                </span>
                <button className="text-slate-300">
                  <MoreVertical size={16} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Finance;
