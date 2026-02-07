
import React, { useState, useRef } from 'react';
import { Download, Printer, Layout, FileText, Sparkles } from 'lucide-react';
import { BudgetData, PaymentMethod, DeliveryType } from './types';
import QuoteForm from './components/QuoteForm';
import QuotePreview from './components/QuotePreview';
import { generateSmartObservations } from './services/geminiService';
import html2canvas from 'html2canvas';
import { jsPDF } from 'jspdf';

const initialData: BudgetData = {
  clientName: '',
  budgetType: 'ADESIVO PERSONALIZADO',
  date: new Date().toISOString().split('T')[0],
  productType: '',
  size: '',
  applicationLocation: '',
  totalValue: '',
  paymentMethod: PaymentMethod.PIX,
  productionTime: '3 a 5 dias úteis',
  deliveryType: DeliveryType.PICKUP,
  observations: [
    'Produto personalizado sob medida',
    'Início da produção após confirmação de pagamento'
  ]
};

const App: React.FC = () => {
  const [data, setData] = useState<BudgetData>(initialData);
  const [isGenerating, setIsGenerating] = useState(false);
  const previewRef = useRef<HTMLDivElement>(null);

  const handleInputChange = (field: keyof BudgetData, value: any) => {
    setData(prev => ({ ...prev, [field]: value }));
  };

  const handleAddObservation = () => {
    setData(prev => ({
      ...prev,
      observations: [...prev.observations, '']
    }));
  };

  const handleUpdateObservation = (index: number, text: string) => {
    const newObs = [...data.observations];
    newObs[index] = text;
    setData(prev => ({ ...prev, observations: newObs }));
  };

  const handleRemoveObservation = (index: number) => {
    setData(prev => ({
      ...prev,
      observations: prev.observations.filter((_, i) => i !== index)
    }));
  };

  const handleGenerateSmartObs = async () => {
    if (!data.productType) return;
    setIsGenerating(true);
    try {
      const smartObs = await generateSmartObservations(data.productType);
      setData(prev => ({
        ...prev,
        observations: [...prev.observations, ...smartObs]
      }));
    } catch (err) {
      console.error(err);
    } finally {
      setIsGenerating(false);
    }
  };

  const downloadPDF = async () => {
    if (!previewRef.current) return;
    setIsGenerating(true);

    try {
      await new Promise(r => setTimeout(r, 100));

      const canvas = await html2canvas(previewRef.current, {
        scale: 2,
        useCORS: true,
        logging: false,
        backgroundColor: '#ffffff',
        windowWidth: 800 
      });
      
      const imgData = canvas.toDataURL('image/jpeg', 0.95);
      
      const pdf = new jsPDF({
        orientation: 'portrait',
        unit: 'mm',
        format: 'a4'
      });

      const imgProps = pdf.getImageProperties(imgData);
      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = (imgProps.height * pdfWidth) / imgProps.width;

      pdf.addImage(imgData, 'JPEG', 0, 0, pdfWidth, pdfHeight);
      
      const fileName = `Orcamento_${data.clientName.trim().replace(/\s+/g, '_') || 'Adesivo'}.pdf`;
      pdf.save(fileName);
    } catch (error) {
      console.error('Erro na geração do PDF:', error);
      alert('Não foi possível gerar o PDF. Verifique as permissões do seu navegador.');
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      <header className="sticky top-0 z-40 bg-white/90 backdrop-blur-md border-b border-slate-200 no-print">
        <div className="max-w-7xl mx-auto px-4 h-16 md:h-20 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-indigo-600 rounded-xl shadow-lg shadow-indigo-100">
              <FileText className="w-5 h-5 text-white" />
            </div>
            <div className="hidden sm:block">
              <h1 className="text-lg font-black text-slate-900 leading-none">BudgetPro</h1>
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-1">Gerador Profissional</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button 
              onClick={() => window.print()}
              className="hidden lg:flex items-center gap-2 px-4 py-2 text-sm font-bold text-slate-600 hover:bg-slate-100 rounded-xl transition-all"
            >
              <Printer className="w-4 h-4" />
              Imprimir
            </button>
            <button 
              onClick={downloadPDF}
              disabled={isGenerating}
              className="flex items-center gap-2 px-4 md:px-6 py-2 md:py-3 text-sm font-black text-white bg-indigo-600 hover:bg-indigo-700 rounded-xl shadow-lg shadow-indigo-200 transition-all disabled:opacity-70 active:scale-95"
            >
              {isGenerating ? (
                <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              ) : (
                <Download className="w-4 h-4" />
              )}
              <span className="hidden xs:inline">{isGenerating ? 'Gerando...' : 'Baixar PDF'}</span>
              <span className="xs:hidden">{isGenerating ? '...' : 'PDF'}</span>
            </button>
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-7xl mx-auto w-full px-4 py-6 md:py-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
        <div className="lg:col-span-5 space-y-6 no-print order-2 lg:order-1">
          <section className="bg-white p-5 md:p-8 rounded-[2rem] shadow-sm border border-slate-200/60 overflow-hidden">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
              <h2 className="text-xl font-black text-slate-900 flex items-center gap-2.5">
                <Layout className="w-5 h-5 text-indigo-600" />
                Configuração
              </h2>
              <button 
                onClick={handleGenerateSmartObs}
                disabled={isGenerating || !data.productType}
                className="flex items-center justify-center gap-2 text-xs font-black text-indigo-600 bg-indigo-50 px-4 py-2.5 rounded-xl hover:bg-indigo-100 transition-all disabled:opacity-50"
              >
                <Sparkles className="w-3.5 h-3.5" />
                Dicas de IA
              </button>
            </div>

            <QuoteForm 
              data={data} 
              onInputChange={handleInputChange} 
              onAddObservation={handleAddObservation}
              onUpdateObservation={handleUpdateObservation}
              onRemoveObservation={handleRemoveObservation}
            />
          </section>
        </div>

        <div className="lg:col-span-7 flex flex-col order-1 lg:order-2">
          <div className="w-full lg:sticky lg:top-28">
            <div className="mb-4 flex items-center justify-between px-2 no-print">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></div>
                <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Preview em Tempo Real</span>
              </div>
              <div className="flex gap-1.5">
                <div className="w-2.5 h-2.5 rounded-full bg-slate-200"></div>
                <div className="w-2.5 h-2.5 rounded-full bg-slate-200"></div>
                <div className="w-2.5 h-2.5 rounded-full bg-slate-200"></div>
              </div>
            </div>
            
            <div className="bg-white shadow-2xl shadow-slate-200 rounded-[2rem] border border-slate-100 overflow-hidden">
              <div className="overflow-x-auto overflow-y-auto max-h-[500px] lg:max-h-[calc(100vh-200px)] custom-scrollbar">
                <div 
                  ref={previewRef} 
                  className="bg-white origin-top transition-transform min-w-[320px]"
                >
                  <QuotePreview data={data} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      <style dangerouslySetInnerHTML={{ __html: `
        .custom-scrollbar::-webkit-scrollbar { width: 6px; height: 6px; }
        .custom-scrollbar::-webkit-scrollbar-track { background: transparent; }
        .custom-scrollbar::-webkit-scrollbar-thumb { background: #e2e8f0; border-radius: 10px; }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover { background: #cbd5e1; }
        @media (max-width: 640px) {
          .xs\\:hidden { display: none; }
          .xs\\:inline { display: inline; }
        }
      `}} />
    </div>
  );
};

export default App;
