
import React, { useState, useRef } from 'react';
import { 
  Camera, 
  ScanLine, 
  Loader2, 
  CheckCircle2, 
  Plus,
  Trash2,
  Save
} from 'lucide-react';
import { analyzeVehicleImage } from '../services/aiService';
import { VehicleData, ChecklistItem } from '../types';

const Services: React.FC = () => {
  const [loading, setLoading] = useState(false);
  const [vehicle, setVehicle] = useState<VehicleData | null>(null);
  const [checklist, setChecklist] = useState<ChecklistItem[]>([
    { id: '1', label: 'Pneus', type: 'boolean', value: false, required: true },
    { id: '2', label: 'Motor', type: 'boolean', value: false, required: true },
    { id: '3', label: 'Lataria', type: 'text', value: '', required: false },
  ]);
  
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleImageCapture = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setLoading(true);
    const reader = new FileReader();
    reader.onloadend = async () => {
      const base64 = (reader.result as string).split(',')[1];
      const result = await analyzeVehicleImage(base64);
      if (result) {
        setVehicle(result);
      }
      setLoading(false);
    };
    reader.readAsDataURL(file);
  };

  const addItem = () => {
    const newItem: ChecklistItem = {
      id: Date.now().toString(),
      label: 'Novo Item',
      type: 'boolean',
      value: false,
      required: false
    };
    setChecklist([...checklist, newItem]);
  };

  const removeItem = (id: string) => {
    setChecklist(checklist.filter(i => i.id !== id));
  };

  return (
    <div className="space-y-6 pb-20">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-slate-800">Nova Vistoria</h2>
        <button className="flex items-center gap-2 bg-indigo-600 text-white px-4 py-2 rounded-full font-semibold shadow-lg active:scale-95 transition-all">
          <Save size={18} /> Salvar
        </button>
      </div>

      {/* AI Scanner Section */}
      <section className="bg-white p-6 rounded-[3rem] border border-slate-100 shadow-sm space-y-4">
        <div className="flex items-center gap-3">
          <div className="p-3 bg-indigo-50 text-indigo-600 rounded-2xl">
            <ScanLine size={24} />
          </div>
          <div>
            <h3 className="font-bold text-slate-800">Scanner de IA</h3>
            <p className="text-xs text-slate-500 uppercase font-bold tracking-widest">Veículo & IMEI</p>
          </div>
        </div>

        {vehicle ? (
          <div className="bg-slate-50 p-4 rounded-2xl grid grid-cols-2 gap-4">
            <div>
              <span className="text-[10px] text-slate-400 font-bold uppercase">Placa</span>
              <p className="font-bold text-slate-800">{vehicle.placa}</p>
            </div>
            <div>
              <span className="text-[10px] text-slate-400 font-bold uppercase">Marca/Modelo</span>
              <p className="font-bold text-slate-800">{vehicle.marca} {vehicle.modelo}</p>
            </div>
            {vehicle.imei.length > 0 && (
              <div className="col-span-2 border-t border-slate-200 pt-2 mt-2">
                <span className="text-[10px] text-slate-400 font-bold uppercase">IMEI Detectado</span>
                <p className="text-sm font-mono text-indigo-600">{vehicle.imei.join(', ')}</p>
              </div>
            )}
            <button 
              onClick={() => setVehicle(null)}
              className="col-span-2 text-indigo-600 text-xs font-bold pt-2 hover:underline"
            >
              Refazer Scan
            </button>
          </div>
        ) : (
          <button 
            onClick={() => fileInputRef.current?.click()}
            disabled={loading}
            className="w-full h-32 border-2 border-dashed border-slate-200 rounded-[2rem] flex flex-col items-center justify-center gap-2 text-slate-400 hover:border-indigo-300 hover:text-indigo-400 transition-all active:scale-[0.98]"
          >
            {loading ? (
              <Loader2 className="animate-spin" size={32} />
            ) : (
              <>
                <Camera size={32} />
                <span className="font-bold">Fotografar Placa / Serial</span>
              </>
            )}
          </button>
        )}
        <input 
          type="file" 
          ref={fileInputRef} 
          className="hidden" 
          accept="image/*" 
          capture="environment"
          onChange={handleImageCapture}
        />
      </section>

      {/* Dynamic Checklist Builder */}
      <section className="space-y-4">
        <div className="flex items-center justify-between px-4">
          <h3 className="font-bold text-slate-800">Checklist Dinâmico</h3>
          <button onClick={addItem} className="p-2 bg-indigo-50 text-indigo-600 rounded-full">
            <Plus size={20} />
          </button>
        </div>

        <div className="space-y-3">
          {checklist.map((item, idx) => (
            <div key={item.id} className="bg-white p-4 rounded-[2.5rem] border border-slate-100 shadow-sm flex items-center gap-4">
              <div className="flex-1 flex flex-col">
                <input 
                  type="text" 
                  value={item.label}
                  onChange={(e) => {
                    const next = [...checklist];
                    next[idx].label = e.target.value;
                    setChecklist(next);
                  }}
                  className="font-bold text-slate-800 border-none bg-transparent focus:ring-0 p-0"
                />
                <span className="text-[10px] text-slate-400 uppercase font-bold">Campo {idx + 1}</span>
              </div>
              <div className="flex items-center gap-4">
                <button 
                  onClick={() => {
                    const next = [...checklist];
                    next[idx].value = !next[idx].value;
                    setChecklist(next);
                  }}
                  className={`w-12 h-12 rounded-2xl flex items-center justify-center transition-all ${
                    item.value ? 'bg-emerald-100 text-emerald-600' : 'bg-slate-100 text-slate-400'
                  }`}
                >
                  <CheckCircle2 size={24} />
                </button>
                <button 
                  onClick={() => removeItem(item.id)}
                  className="p-2 text-slate-300 hover:text-red-400"
                >
                  <Trash2 size={18} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Services;
