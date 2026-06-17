import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Link, Copy, Check, User, ChevronDown } from 'lucide-react';

export default function Admin() {
  const [prefix, setPrefix] = useState('Mr. & Mrs.');
  const [name, setName] = useState('');
  const [generatedLink, setGeneratedLink] = useState('');
  const [copied, setCopied] = useState(false);

  const prefixes = [
    'Mr. & Mrs.',
    'Mr.',
    'Mrs.',
    'Ms.',
    'Dr.',
    'Dr. & Mrs.',
    'Prof.',
    'Rev.',
    'Hon.'
  ];

  const handleGenerate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;

    // Use base64 to keep the URL clean and unique-looking
    const payload = JSON.stringify({ p: prefix, n: name.trim() });
    const encoded = btoa(encodeURIComponent(payload));
    
    // Generate full URL
    const url = `${window.location.origin}/?guest=${encoded}`;
    setGeneratedLink(url);
    setCopied(false);
  };

  const handleCopy = () => {
    if (generatedLink) {
      navigator.clipboard.writeText(generatedLink);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="min-h-screen bg-[#fdfaf5] font-montserrat flex items-center justify-center p-4 relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute inset-0 opacity-[0.03] paper-grain pointer-events-none" />
      <div className="absolute -top-40 -left-40 w-96 h-96 bg-theme-200 rounded-full blur-[100px] opacity-30" />
      <div className="absolute -bottom-40 -right-40 w-96 h-96 bg-theme-300 rounded-full blur-[100px] opacity-20" />

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md bg-white rounded-3xl shadow-[0_20px_60px_-15px_rgba(0,0,0,0.05)] border border-theme-100 p-8 relative z-10"
      >
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-theme-50 text-theme-600 mb-4 border border-theme-100">
            <Link className="w-6 h-6" />
          </div>
          <h1 className="font-playball text-4xl text-theme-900 mb-2">Link Generator</h1>
          <p className="text-[10px] uppercase tracking-[0.2em] text-theme-500 font-bold">
            Create Unique Invitations
          </p>
        </div>

        <form onSubmit={handleGenerate} className="space-y-6">
          <div className="space-y-2">
            <label className="text-[10px] uppercase tracking-widest font-bold text-stone-500 ml-1">
              Title / Prefix
            </label>
            <div className="relative">
              <select
                value={prefix}
                onChange={(e) => setPrefix(e.target.value)}
                className="w-full appearance-none bg-stone-50 border border-theme-200 rounded-xl px-4 py-3.5 text-stone-700 focus:outline-none focus:ring-2 focus:ring-theme-400 focus:border-transparent transition-all cursor-pointer font-medium"
              >
                {prefixes.map((p) => (
                  <option key={p} value={p}>{p}</option>
                ))}
              </select>
              <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-theme-400 pointer-events-none" />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-[10px] uppercase tracking-widest font-bold text-stone-500 ml-1">
              Guest Name
            </label>
            <div className="relative">
              <User className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-theme-400" />
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. John Doe"
                className="w-full bg-stone-50 border border-theme-200 rounded-xl pl-11 pr-4 py-3.5 text-stone-700 focus:outline-none focus:ring-2 focus:ring-theme-400 focus:border-transparent transition-all placeholder:text-stone-300 font-medium"
                required
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full bg-theme-600 hover:bg-theme-700 text-white font-bold tracking-widest uppercase text-xs py-4 rounded-xl transition-all shadow-[0_4px_14px_0_rgba(141,111,31,0.39)] hover:shadow-[0_6px_20px_rgba(141,111,31,0.23)] hover:-translate-y-0.5 active:translate-y-0"
          >
            Generate Link
          </button>
        </form>

        {generatedLink && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            className="mt-8 pt-6 border-t border-theme-100"
          >
            <label className="text-[10px] uppercase tracking-widest font-bold text-theme-600 mb-3 block text-center">
              Your Unique Link
            </label>
            
            <div className="flex items-center gap-2">
              <div className="flex-1 bg-theme-50 border border-theme-200 rounded-xl px-4 py-3 truncate text-sm text-theme-800 font-medium" title={generatedLink}>
                {generatedLink}
              </div>
              <button
                onClick={handleCopy}
                className={`p-3 rounded-xl transition-all border shrink-0 ${
                  copied 
                    ? 'bg-green-500 border-green-600 text-white shadow-lg shadow-green-500/30' 
                    : 'bg-white border-theme-200 text-theme-600 hover:bg-theme-50 hover:border-theme-300 shadow-sm'
                }`}
                title="Copy Link"
              >
                {copied ? <Check className="w-5 h-5" /> : <Copy className="w-5 h-5" />}
              </button>
            </div>
          </motion.div>
        )}
      </motion.div>
    </div>
  );
}
