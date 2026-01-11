
export interface VehicleData {
  placa: string;
  marca: string;
  modelo: string;
  imei: string[];
}

export interface ChecklistItem {
  id: string;
  label: string;
  type: 'text' | 'boolean' | 'number' | 'photo';
  value: any;
  required: boolean;
}

export interface ServiceOrder {
  id: string;
  clientName: string;
  vehicle: VehicleData;
  checklist: ChecklistItem[];
  status: 'pending' | 'completed';
  value: number;
  date: string;
}

export interface FinanceEntry {
  id: string;
  type: 'income' | 'expense';
  description: string;
  amount: number;
  date: string;
}
