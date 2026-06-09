import React, { useState, useEffect } from 'react';
import { PortfolioData } from './types';
import { loadPortfolioData, savePortfolioData } from './utils/storage';
import { INITIAL_PORTFOLIO_DATA } from './data';
import EditorView from './components/EditorView';
import PortfolioView from './components/PortfolioView';
import { LayoutGrid, Eye, EyeOff, Edit3, Keyboard, FileDown, CheckCircle, Info } from 'lucide-react';

interface ContactMessage {
  id: string;
  sender: string;
  message: string;
  timestamp: string;
}

export default function App() {
  const [data, setData] = useState<PortfolioData>(() => loadPortfolioData());
  const [lang, setLang] = useState<'ar' | 'en'>('ar');
  const [viewMode, setViewMode] = useState<'split' | 'fullscreen'>('split');
  const [messages, setMessages] = useState<ContactMessage[]>([]);
  const [showAlert, setShowAlert] = useState(false);
  const [alertText, setAlertText] = useState('');

  // Load message logs from localStorage on mount
  useEffect(() => {
    try {
      const savedMsgs = localStorage.getItem('zakaria_it_portfolio_msgs');
      if (savedMsgs) {
        setMessages(JSON.parse(savedMsgs));
      }
    } catch (e) {
      console.error('Failed to load contact messages', e);
    }
  }, []);

  // Update localStorage and state on modifications
  const handleDataChange = (newData: PortfolioData) => {
    setData(newData);
    savePortfolioData(newData);
  };

  // Revert back to standard starter config
  const handleResetData = () => {
    if (window.confirm('هل أنت متأكد من إعادة ضبط كافة البيانات والمشاريع إلى القالب التقني الافتراضي؟')) {
      setData(INITIAL_PORTFOLIO_DATA);
      savePortfolioData(INITIAL_PORTFOLIO_DATA);
      triggerToast('تمت إعادة تهيئة البيانات إلى القالب الأساسي بنجاح');
    }
  };

  // Contact form logger implementation
  const handleContactSubmit = (sender: string, message: string) => {
    const newMsg: ContactMessage = {
      id: 'msg_' + Date.now(),
      sender,
      message,
      timestamp: new Date().toLocaleTimeString('ar-EG', { hour: '2-digit', minute: '2-digit' }) + ' - ' + new Date().toLocaleDateString('ar-EG')
    };
    
    const updated = [newMsg, ...messages];
    setMessages(updated);
    localStorage.setItem('zakaria_it_portfolio_msgs', JSON.stringify(updated));
    triggerToast(`تم استلام رسالة جديدة من: ${sender}`);
  };

  const clearMessages = () => {
    if (window.confirm('هل تود تفريغ سجل الرسائل المستلمة بالكامل؟')) {
      setMessages([]);
      localStorage.removeItem('zakaria_it_portfolio_msgs');
      triggerToast('تم مسح سجل الرسائل');
    }
  };

  const triggerToast = (text: string) => {
    setAlertText(text);
    setShowAlert(true);
    setTimeout(() => setShowAlert(false), 3500);
  };

  return (
    <div className="min-h-screen bg-slate-950 flex flex-col antialiased">
      
      {/* GLOBAL MANAGEMENT BANNER */}
      <header className="bg-slate-900 border-b border-slate-800 text-white select-none px-4 py-3 shrink-0" style={{ direction: 'rtl' }}>
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          
          {/* Logo Title */}
          <div className="flex items-center gap-3">
            <div className="bg-gradient-to-tr from-emerald-500 to-teal-400 p-2 rounded-xl text-slate-950 font-black shadow-lg shadow-emerald-500/10">
              <LayoutGrid size={18} />
            </div>
            <div>
              <h1 className="text-sm font-bold tracking-tight">منصة ملف الأعمال الذكي لخريجي الـ IT</h1>
              <p className="text-[10px] text-slate-400">صمم، اعرض، وعدّل مشاريعك التقنية ونظم شبكاتك بالعربية والإنجليزية</p>
            </div>
          </div>

          {/* User Guide Box */}
          <div className="hidden lg:flex items-center gap-2 bg-slate-950/60 px-3 py-1.5 border border-slate-800 rounded-lg text-xs text-slate-300">
            <Info size={12} className="text-emerald-400" />
            <span>نصيحة: يمكنك تجربة إرسال رسالة توظيف في الأسفل لتقرأها في لوحة التحكم في الحال!</span>
          </div>

          {/* Mode Switchers Control Panel */}
          <div className="flex items-center gap-2 bg-slate-950/80 p-1 border border-slate-800 rounded-xl">
            <button
              onClick={() => setViewMode('split')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                viewMode === 'split' 
                  ? 'bg-emerald-500 text-slate-950' 
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <Edit3 size={12} />
              <span>المحيط العملي (لوحة تقسيم المطور)</span>
            </button>
            <button
              onClick={() => setViewMode('fullscreen')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                viewMode === 'fullscreen' 
                  ? 'bg-emerald-500 text-slate-950' 
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <Eye size={12} />
              <span>عرض الملف الحقيقي الكامل</span>
            </button>
          </div>

        </div>
      </header>

      {/* WORKSPACE AREA CONTAINER */}
      <main className="flex-1 min-h-0 flex flex-col md:flex-row">
        {viewMode === 'split' ? (
          // SIDE BY SIDE ACTIVE BUILDING STUDIO
          <div className="flex-1 flex flex-col lg:flex-row min-h-0 overflow-hidden">
            
            {/* Left side: Customize controller forms (Takes 40% width) */}
            <div className="w-full lg:w-[42%] border-b lg:border-b-0 lg:border-l border-slate-800 bg-slate-900/40 relative flex-1 lg:flex-none flex flex-col min-h-0">
              <EditorView 
                data={data} 
                onChange={handleDataChange} 
                onReset={handleResetData}
                messages={messages}
                onClearMessages={clearMessages}
              />
            </div>

            {/* Right side: Modern sandbox browser containing the real portfolio */}
            <div className="flex-1 bg-slate-950 p-4 sm:p-6 overflow-y-auto flex flex-col min-h-0 scrollbar-thin">
              <div className="flex items-center gap-2 mb-3 bg-slate-900/60 border border-slate-805 px-4 py-2 rounded-xl text-xs text-slate-400 font-mono">
                <span className="w-2.5 h-2.5 rounded-full bg-red-400/30" />
                <span className="w-2.5 h-2.5 rounded-full bg-yellow-400/30" />
                <span className="w-2.5 h-2.5 rounded-full bg-green-400/30" />
                <span className="opacity-40">|</span>
                <span className="text-[10px] select-all tracking-tight overflow-hidden truncate">https://your-it-portfolio-online.net/{lang === 'ar' ? 'index_ar' : 'index_en'}</span>
                <div className="mr-auto flex gap-1 bg-slate-950 border border-slate-800 rounded px-2 py-0.5 text-[9px]">
                  <span>THEME:</span>
                  <span className="text-emerald-400 font-bold uppercase">{data.theme}</span>
                </div>
              </div>
              <div className="flex-1 rounded-2xl overflow-hidden border border-slate-800/40 bg-slate-900 shadow-2xl relative">
                <PortfolioView 
                  data={data} 
                  lang={lang} 
                  setLang={setLang}
                  onContactSubmit={handleContactSubmit}
                />
              </div>
            </div>

          </div>
        ) : (
          // STANDALONE PRODUCTION VIEW (Displays only the pure clean UI of portfolio)
          <div className="flex-1 overflow-y-auto relative bg-slate-950">
            {/* Suspended Return back control button floating at bottom right */}
            <div className="fixed bottom-6 right-6 z-50 shadow-2xl">
              <button
                onClick={() => setViewMode('split')}
                className="bg-emerald-500 text-slate-950 font-bold text-xs px-4 py-3 rounded-full hover:bg-emerald-400 transition-all flex items-center gap-2 hover:scale-105 select-none shadow-[0_4px_20px_rgba(16,185,129,0.3)] cursor-pointer"
              >
                <EyeOff size={14} />
                <span>العودة لمحرر الـ IT ومصمم الصفحة</span>
              </button>
            </div>
            <PortfolioView 
              data={data} 
              lang={lang} 
              setLang={setLang}
              onContactSubmit={handleContactSubmit}
            />
          </div>
        )}
      </main>

      {/* FLOAT SUCCESS TOAST ALERT */}
      {showAlert && (
        <div 
          className="fixed bottom-8 left-8 z-55 max-w-sm bg-slate-900/95 backdrop-blur-md border border-emerald-500/30 text-emerald-400 text-xs px-4 py-3.5 rounded-2xl shadow-2xl flex items-center gap-3 transition-all duration-300 font-mono"
          style={{ direction: 'rtl' }}
        >
          <div className="bg-emerald-500/10 p-1.5 rounded-lg text-emerald-400">
            <CheckCircle size={15} />
          </div>
          <div className="flex-1 pr-1">
            <span className="font-bold block text-slate-100">إشعار النظام:</span>
            <span className="opacity-85 text-[10px] text-slate-300">{alertText}</span>
          </div>
        </div>
      )}

    </div>
  );
}
