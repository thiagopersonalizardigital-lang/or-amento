
import React from 'react';
import { BudgetData, PaymentMethod, DeliveryType } from '../types';
import { User, Calendar, Box, Maximize, MapPin, DollarSign, CreditCard, Truck, Plus, Trash2, Tag } from 'lucide-react';

interface QuoteFormProps {
  data: BudgetData;
  onInputChange: (field: keyof BudgetData, value: any) => void;
  onAddObservation: () => void;
  onUpdateObservation: (index: number, text: string) => void;
  onRemoveObservation: (index: number) => void;
}

const QuoteForm: React.FC<QuoteFormProps> = ({ 
  data, 
  onInputChange, 
  onAddObservation, 
  onUpdateObservation, 
  onRemoveObservation 
}) => {
  return (
    <div className="space-y-5 md:space-y-6">
      {/* Section: Título do Orçamento */}
      <div className="space-y-3">
        <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider">Título do Orçamento</label>
        <div className="relative">
          <Tag className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="text"
            placeholder="Ex: ADESIVO PERSONALIZADO, BANNER, etc."
            className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all outline-none text-sm font-bold text-slate-700"
            value={data.budgetType}
            onChange={(e) => onInputChange('budgetType', e.target.value.toUpperCase())}
          />
        </div>
      </div>

      {/* Section: Identificação */}
      <div className="space-y-3 pt-5 border-t border-slate-100">
        <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider">Identificação do Cliente</label>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 md:gap-4">
          <div className="relative">
            <User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              placeholder="Nome do Cliente"
              className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all outline-none text-sm"
              value={data.clientName}
              onChange={(e) => onInputChange('clientName', e.target.value)}
            />
          </div>
          <div className="relative">
            <Calendar className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="date"
              className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all outline-none text-sm"
              value={data.date}
              onChange={(e) => onInputChange('date', e.target.value)}
            />
          </div>
        </div>
      </div>

      {/* Section: Produto */}
      <div className="space-y-3 pt-5 border-t border-slate-100">
        <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider">Especificações</label>
        <div className="space-y-3">
          <div className="relative">
            <Box className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              placeholder="Tipo de Material / Produto"
              className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all outline-none text-sm"
              value={data.productType}
              onChange={(e) => onInputChange('productType', e.target.value)}
            />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 md:gap-4">
            <div className="relative">
              <Maximize className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input
                type="text"
                placeholder="Tamanho (cm/m²)"
                className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all outline-none text-sm"
                value={data.size}
                onChange={(e) => onInputChange('size', e.target.value)}
              />
            </div>
            <div className="relative">
              <MapPin className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input
                type="text"
                placeholder="Local de Aplicação"
                className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all outline-none text-sm"
                value={data.applicationLocation}
                onChange={(e) => onInputChange('applicationLocation', e.target.value)}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Section: Financeiro e Logística */}
      <div className="space-y-3 pt-5 border-t border-slate-100">
        <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider">Financeiro e Logística</label>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 md:gap-4">
          <div className="relative">
            <DollarSign className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              placeholder="Valor Total (R$)"
              className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all outline-none text-sm"
              value={data.totalValue}
              onChange={(e) => onInputChange('totalValue', e.target.value)}
            />
          </div>
          <div className="relative">
            <CreditCard className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <select
              className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 transition-all outline-none appearance-none text-sm"
              value={data.paymentMethod}
              onChange={(e) => onInputChange('paymentMethod', e.target.value)}
            >
              {Object.values(PaymentMethod).map(m => <option key={m} value={m}>{m}</option>)}
            </select>
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 md:gap-4">
          <div className="relative">
            <Calendar className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              placeholder="Prazo de Produção"
              className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all outline-none text-sm"
              value={data.productionTime}
              onChange={(e) => onInputChange('productionTime', e.target.value)}
            />
          </div>
          <div className="relative">
            <Truck className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <select
              className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 transition-all outline-none appearance-none text-sm"
              value={data.deliveryType}
              onChange={(e) => onInputChange('deliveryType', e.target.value)}
            >
              {Object.values(DeliveryType).map(d => <option key={d} value={d}>{d}</option>)}
            </select>
          </div>
        </div>
      </div>

      {/* Section: Observações */}
      <div className="space-y-3 pt-5 border-t border-slate-100">
        <div className="flex items-center justify-between">
          <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider">Observações Finais</label>
          <button 
            onClick={onAddObservation}
            className="p-1.5 hover:bg-slate-100 rounded-full text-indigo-600 transition-colors"
            title="Adicionar observação"
          >
            <Plus className="w-5 h-5" />
          </button>
        </div>
        <div className="space-y-2">
          {data.observations.map((obs, idx) => (
            <div key={idx} className="flex gap-2 group items-center">
              <input
                type="text"
                className="flex-1 px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none text-sm transition-all"
                value={obs}
                onChange={(e) => onUpdateObservation(idx, e.target.value)}
                placeholder="Adicionar observação..."
              />
              <button 
                onClick={() => onRemoveObservation(idx)}
                className="p-2 text-slate-300 hover:text-red-500 sm:opacity-0 sm:group-hover:opacity-100 transition-all shrink-0"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default QuoteForm;
