
import React from 'react';
import { 
  TrendingUp, 
  ClipboardCheck, 
  Users, 
  Plus, 
  ChevronRight,
  Car
} from 'lucide-react';
import { Link } from 'react-router-dom';

const Dashboard: React.FC = () => {
  const stats = [
    { label: 'Hoje', value: '4', icon: <ClipboardCheck />, color: 'bg-indigo-50 text-indigo-600' },
    { label: 'Ganhos', value: 'R$ 850', icon: <TrendingUp />, color: 'bg-emerald-50 text-emerald-600' },
    { label: 'Clientes', value: '124', icon: <Users />, color: 'bg-blue-50 text-blue-600' },
  ];

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold text-slate-800">Olá, Perito! 👋</h2>
            <p className="text-slate-500">Aqui está o resumo do seu dia.</p>
          </div>
          <Link to="/services" className="bg-indigo-600 text-white p-3 rounded-2xl shadow-lg shadow-indigo-200 active:scale-95 transition-all">
            <Plus size={24} />
          </Link>
        </div>

        <div className="grid grid-cols-3 gap-4">
          {stats.map((stat, i) => (
            <div key={i} className="bg-white p-4 rounded-[2rem] border border-slate-100 shadow-sm flex flex-col items-center text-center space-y-2">
              <div className={`p-3 rounded-full ${stat.color}`}>
                {stat.icon}
              </div>
              <span className="text-sm text-slate-500">{stat.label}</span>
              <span className="text-lg font-bold text-slate-800">{stat.value}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="space-y-4">
        <div className="flex items-center justify-between px-2">
          <h3 className="font-semibold text-slate-800">Recentes</h3>
          <button className="text-indigo-600 text-sm font-medium">Ver tudo</button>
        </div>

        <div className="space-y-3">
          {[1, 2, 3].map((_, i) => (
            <div key={i} className="group bg-white p-5 rounded-[2.5rem] border border-slate-100 shadow-sm hover:shadow-md transition-all flex items-center gap-4 active:scale-[0.98]">
              <div className="w-14 h-14 bg-slate-100 rounded-2xl flex items-center justify-center text-slate-500">
                <Car size={28} />
              </div>
              <div className="flex-1">
                <h4 className="font-bold text-slate-800">VW Gol - ABC-1234</h4>
                <p className="text-sm text-slate-500">João da Silva • 14:30</p>
              </div>
              <div className="text-right">
                <span className="block text-emerald-500 font-bold">R$ 150</span>
                <ChevronRight size={18} className="inline text-slate-300" />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Quick Tips */}
      <section className="bg-indigo-900 text-white p-6 rounded-[3rem] relative overflow-hidden">
        <div className="relative z-10 space-y-2">
          <h4 className="font-bold text-lg">Dica do Especialista</h4>
          <p className="text-indigo-200 text-sm">Use o scanner de IA para capturar dados da placa instantaneamente.</p>
        </div>
        <div className="absolute -right-10 -bottom-10 w-40 h-40 bg-indigo-500/20 rounded-full blur-3xl"></div>
      </section>
    </div>
  );
};

export default Dashboard;
