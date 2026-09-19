import React, { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { PRISMA_SCHEMA, FIRESTORE_SCHEMA } from '../data/schemas';
import { Database, Copy, Check, FileCode, Shield } from 'lucide-react';

export const SchemaViewer: React.FC = () => {
  const { t, isBengali } = useLanguage();
  const [activeSchemaTab, setActiveSchemaTab] = useState<'prisma' | 'firestore'>('prisma');
  const [copied, setCopied] = useState(false);

  const activeContent = activeSchemaTab === 'prisma' ? PRISMA_SCHEMA : FIRESTORE_SCHEMA;

  const handleCopy = () => {
    navigator.clipboard.writeText(activeContent);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-6 pb-12">
      
      {/* Header */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <Database className="w-5 h-5 text-amber-400" />
            <h2 className="text-xl font-bold text-white">
              {t('navSchemas')}
            </h2>
          </div>
          <p className="text-slate-400 text-xs mt-1">
            {isBengali 
              ? 'বঙ্গ সেনা নির্বাচনী প্ল্যাটফর্মের জন্য প্রস্তুতকৃত সম্পূর্ণ ডাটাবেস স্কিমা ও ক্লাউড সিকিউরিটি রুলস' 
              : 'Production-ready database schemas and security rules for Users, Constituencies, Election History & Booth Committees'}
          </p>
        </div>

        {/* Tab & Copy Action */}
        <div className="flex items-center gap-2">
          <div className="bg-slate-800 p-1 rounded-xl border border-slate-700 flex items-center gap-1 text-xs font-semibold">
            <button
              onClick={() => setActiveSchemaTab('prisma')}
              className={`px-3 py-1.5 rounded-lg transition-colors flex items-center gap-1.5 ${
                activeSchemaTab === 'prisma'
                  ? 'bg-amber-500 text-slate-950 font-bold shadow'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <FileCode className="w-3.5 h-3.5" />
              <span>Prisma (PostgreSQL)</span>
            </button>

            <button
              onClick={() => setActiveSchemaTab('firestore')}
              className={`px-3 py-1.5 rounded-lg transition-colors flex items-center gap-1.5 ${
                activeSchemaTab === 'firestore'
                  ? 'bg-amber-500 text-slate-950 font-bold shadow'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <Shield className="w-3.5 h-3.5" />
              <span>Firestore Rules</span>
            </button>
          </div>

          <button
            onClick={handleCopy}
            className="bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 px-3 py-2 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-colors"
            title="Copy schema to clipboard"
          >
            {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4 text-slate-400" />}
            <span>{copied ? (isBengali ? 'কপি হয়েছে' : 'Copied') : (isBengali ? 'কপি করুন' : 'Copy Schema')}</span>
          </button>
        </div>
      </div>

      {/* Code Display Container */}
      <div className="bg-slate-950 border border-slate-800 rounded-2xl shadow-xl overflow-hidden">
        <div className="bg-slate-900/90 border-b border-slate-800 px-4 py-2.5 flex items-center justify-between text-xs text-slate-400 font-mono">
          <span>{activeSchemaTab === 'prisma' ? 'schema.prisma' : 'firestore.rules & collections'}</span>
          <span className="text-[11px] text-amber-400 font-semibold">
            {activeSchemaTab === 'prisma' ? 'PostgreSQL Relational' : 'NoSQL Document Store'}
          </span>
        </div>

        <pre className="p-5 text-xs text-amber-200/90 font-mono overflow-x-auto leading-relaxed max-h-[600px] select-all">
          <code>{activeContent}</code>
        </pre>
      </div>
    </div>
  );
};
