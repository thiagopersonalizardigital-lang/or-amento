
import React from 'react';
import { BudgetData } from '../types';
import { User, Calendar, Info, CreditCard, Clock, MapPin, Truck, CheckCircle2 } from 'lucide-react';

interface QuotePreviewProps {data: BudgetData;}

const QuotePreview: React.FC<QuotePreviewProps> = ({ data }) => {
  const formatDate = (dateStr: string) => {
    if (!dateStr) return '';
    try {
      return new Date(dateStr).toLocaleDateString('pt-BR');
    } catch {
      return dateStr;
    }
  };

  return (
    <div className="p-6 sm:p-10 md:p-[60px] max-w-[800px] mx-auto min-h-[1120px] bg-white flex flex-col shadow-inner">
      {/* Header Visual */}
      <div className="flex flex-col sm:flex-row justify-between items-start gap-6 border-b-2 border-slate-900 pb-8 mb-10">
        <div className="space-y-2 w-full sm:w-auto">
          <div className="flex items-center gap-2 mb-1">
            <span className="bg-slate-900 text-white px-2 py-0.5 text-[10px] font-black rounded uppercase tracking-tighter">Budget Pro</span>
            <p className="text-slate-500 text-[10px] font-bold uppercase tracking-widest">Documento Oficial</p>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 leading-[1.1]">
            📌 ORÇAMENTO<br/>
            <span className="text-indigo-600">{data.budgetType || 'SERVIÇO PERSONALIZADO'}</span>
          </h1>
        </div>
        <div className="text-left sm:text-right w-full sm:w-auto bg-slate-50 sm:bg-transparent p-3 sm:p-0 rounded-lg">
          <p className="text-sm font-black text-slate-900"># BDT-{new Date().getFullYear()}-{Math.floor(Math.random() * 9000) + 1000}</p>
          <div className="flex items-center sm:justify-end gap-2 text-slate-500 mt-1">
            <Calendar className="w-3.5 h-3.5" />
            <span className="text-xs font-bold">{formatDate(data.date)}</span>
          </div>
        </div>
      </div>

      {/* Client Info */}
      <div className="bg-slate-50 p-5 sm:p-6 rounded-2xl mb-10 border border-slate-100 flex flex-col sm:flex-row items-center gap-4 text-center sm:text-left">
        <div className="w-14 h-14 bg-white rounded-2xl shadow-sm border border-slate-200 flex items-center justify-center shrink-0">
          <User className="w-7 h-7 text-slate-900" />
        </div>
        <div className="flex-1">
          <p className="text-xs font-black text-slate-400 uppercase tracking-widest mb-0.5">Cliente</p>
          <p className="text-xl font-black text-slate-900 break-all">{data.clientName || 'NOME DO CLIENTE'}</p>
          <p className="text-[11px] font-bold text-slate-500 mt-1 italic">Validade: 7 dias corridos</p>
        </div>
      </div>

      {/* Product Details Section */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-8 mb-12">
        <div className="space-y-6">
          <div className="flex items-start gap-4">
            <div className="mt-1 bg-slate-900 rounded-lg p-1.5 shrink-0">
              <Info className="w-4 h-4 text-white" />
            </div>
            <div>
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">🖼️ Especificação</p>
              <p className="text-base font-bold text-slate-900 leading-tight">{data.productType || 'Não definido'}</p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="mt-1 bg-slate-900 rounded-lg p-1.5 shrink-0">
              <MapPin className="w-4 h-4 text-white" />
            </div>
            <div>
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">📍 Destino / Local</p>
              <p className="text-base font-bold text-slate-900 leading-tight">{data.applicationLocation || 'Não definido'}</p>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="flex items-start gap-4">
            <div className="mt-1 bg-slate-900 rounded-lg p-1.5 shrink-0">
              <CheckCircle2 className="w-4 h-4 text-white" />
            </div>
            <div>
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">📐 Dimensões</p>
              <p className="text-base font-bold text-slate-900 leading-tight">{data.size || 'Não definido'}</p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="mt-1 bg-slate-900 rounded-lg p-1.5 shrink-0">
              <Clock className="w-4 h-4 text-white" />
            </div>
            <div>
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">⏳ Entrega Produção</p>
              <p className="text-base font-bold text-slate-900 leading-tight">{data.productionTime || 'A combinar'}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Financial Section */}
      <div className="mb-12">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1 bg-slate-900 rounded-[24px] p-7 text-white flex justify-between items-center shadow-lg shadow-slate-200">
            <div className="space-y-1">
              <p className="text-[11px] font-bold text-white/50 uppercase tracking-widest">Total do Investimento</p>
              <div className="flex items-baseline gap-1">
                <span className="text-lg font-bold">R$</span>
                <span className="text-4xl font-black tracking-tighter">{data.totalValue || '0,00'}</span>
              </div>
            </div>
            <div className="text-right flex flex-col items-end">
              <CreditCard className="w-8 h-8 text-white/20 mb-3" />
              <span className="bg-white/10 px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest">{data.paymentMethod}</span>
            </div>
          </div>
          
          <div className="md:w-56 bg-white border-2 border-slate-100 rounded-[24px] p-7 flex flex-col justify-center gap-2">
            <p className="text-[11px] font-bold text-slate-400 uppercase tracking-widest">Logística</p>
            <div className="flex items-center gap-2">
              <Truck className="w-5 h-5 text-slate-900" />
              <p className="text-base font-black text-slate-900 leading-none">{data.deliveryType}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Terms & Conditions */}
      <div className="flex-1 bg-slate-50/50 rounded-2xl p-6 sm:p-8 border border-slate-100">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-1.5 h-6 bg-slate-900 rounded-full"></div>
          <h3 className="text-xs font-black text-slate-900 uppercase tracking-widest">Condições & Observações</h3>
        </div>
        <ul className="grid grid-cols-1 gap-4">
          {data.observations.filter(o => o.trim() !== '').map((obs, idx) => (
            <li key={idx} className="flex items-start gap-4">
              <div className="mt-1.5 w-1.5 h-1.5 rounded-full bg-indigo-600 shrink-0"></div>
              <p className="text-sm text-slate-600 font-semibold leading-relaxed">{obs}</p>
            </li>
          ))}
        </ul>
      </div>

      {/* Footer */}
      <div className="mt-12 pt-10 border-t border-slate-100 flex flex-col sm:flex-row justify-between items-center sm:items-end gap-8">
        <div className="w-full sm:max-w-[240px] text-center sm:text-left">
          <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-5">Validado por Equipe Técnica</p>
          <div className="h-[2px] w-full bg-slate-900/10 mb-2"></div>
          <p className="text-xs font-black text-slate-900">DEPARTAMENTO COMERCIAL</p>
        </div>
        <div className="text-center sm:text-right">
          <div className="inline-block bg-indigo-50 px-4 py-2 rounded-xl mb-3">
             <p className="text-xs font-black text-indigo-900 tracking-tighter italic">AGRADECEMOS A CONFIANÇA!</p>
          </div>
          <p className="text-[10px] font-medium text-slate-400">Documento digitalizado em conformidade com as normas vigentes.</p>
        </div>
      </div>
    </div>
  );
};

export default QuotePreview;
