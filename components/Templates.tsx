import React from 'react';
import { TemplateProps } from '../types';
import { Quote, ArrowRight, Bookmark, Heart, MessageCircle, Share2, Star, Cpu, Terminal, Sparkles, Command } from 'lucide-react';

/* -------------------------------------------------------------------------- */
/*                                Style 1: Banana                             */
/* -------------------------------------------------------------------------- */
export const BananaTemplate: React.FC<TemplateProps> = ({ 
  data, productName, tagline, website, logo, brandColor 
}) => {
  // Uses brandColor directly for background to allow custom overrides
  return (
    <div 
      className="w-full h-full relative overflow-hidden flex flex-col"
      style={{ backgroundColor: brandColor || '#FDE047' }}
    >
      {/* Header */}
      <div className="absolute top-10 left-10 z-20 flex items-center gap-4">
        {logo && <img src={logo} alt="Logo" className="h-12 w-auto object-contain mix-blend-multiply" />}
        {!logo && <h2 className="text-2xl font-bold uppercase tracking-tighter opacity-80">{productName}</h2>}
      </div>

      {/* Website in top right instead of fixed text */}
      <div className="absolute top-10 right-10 z-20 text-right">
        <p className="text-xl font-bold opacity-70 tracking-widest uppercase font-display">{website}</p>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col items-center justify-center pt-20 z-10 relative">
        <h1 className="text-8xl font-black text-black tracking-tighter text-center leading-[0.9] uppercase mb-6 drop-shadow-sm">
          {productName.split(' ').map((word, i) => (
             <div key={i}>{word}</div>
          ))}
        </h1>
        
        <div className="bg-black/5 px-6 py-2 rounded-full backdrop-blur-sm mb-8">
           <p className="text-xl font-bold text-black/80">{tagline}</p>
        </div>
        
        <ArrowRight className="w-16 h-16 text-black border-2 border-black rounded-full p-2 mb-12" />

        {/* Scattered Cards / Polaroids */}
        <div className="relative w-full h-[500px]">
           {/* Center Hero Card */}
           <div className="absolute left-1/2 top-0 -translate-x-1/2 w-[400px] bg-white p-3 rounded-xl shadow-2xl rotate-2 z-20 transform transition-transform">
              <div className="flex items-center gap-2 mb-2 px-1">
                 <div className="w-6 h-6 rounded-full bg-gray-200 overflow-hidden">
                    {logo && <img src={logo} className="w-full h-full object-cover" />}
                 </div>
                 <span className="text-xs font-bold text-gray-800">{productName}</span>
                 <div className="w-3 h-3 bg-red-500 rounded-full ml-auto"></div>
              </div>
              <div className="aspect-square bg-gray-100 rounded-lg overflow-hidden mb-2">
                 <img src={data.image} className="w-full h-full object-cover" />
              </div>
              <div className="flex justify-between px-2 pb-1 text-gray-400">
                 <div className="flex gap-3">
                    <Heart className="w-5 h-5 text-red-500 fill-current" />
                    <MessageCircle className="w-5 h-5" />
                 </div>
                 <Share2 className="w-5 h-5" />
              </div>
           </div>

           {/* Decorative Background Cards (Pseudo) */}
           <div className="absolute left-10 top-20 w-[300px] bg-white p-2 rounded-lg shadow-xl -rotate-12 opacity-80 blur-[1px] z-10">
              <div className="aspect-[4/3] bg-gray-200 rounded overflow-hidden">
                <img src={data.image} className="w-full h-full object-cover opacity-50 grayscale" />
              </div>
           </div>

           <div className="absolute right-10 top-24 w-[320px] bg-white p-2 rounded-lg shadow-xl rotate-12 opacity-90 blur-[0.5px] z-10">
              <div className="aspect-[4/3] bg-gray-200 rounded overflow-hidden">
                <img src={data.image} className="w-full h-full object-cover opacity-60" />
              </div>
           </div>
        </div>
      </div>

      {/* Footer */}
      <div className="absolute bottom-10 left-10 z-20 flex items-center gap-3">
         <div className="w-12 h-12 bg-black rounded-full overflow-hidden">
            {logo ? <img src={logo} className="w-full h-full object-cover" /> : <div className="w-full h-full bg-gray-800" />}
         </div>
         <div>
            <p className="font-bold text-lg leading-tight">{productName}</p>
         </div>
      </div>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/*                                Style 2: Neon Grid                          */
/* -------------------------------------------------------------------------- */
export const NeonTemplate: React.FC<TemplateProps> = ({ 
  data, productName, tagline, logo, brandColor, index 
}) => {
  return (
    <div className="w-full h-full relative overflow-hidden bg-white bg-grid-pattern bg-grid-size flex flex-col">
      
      {/* Header Logo - Moved to Bottom Left */}
      <div className="absolute bottom-12 left-12 z-50 flex items-center gap-4 bg-white/60 backdrop-blur-md p-2 pr-6 rounded-full border border-white/40 shadow-sm transition-all hover:bg-white/80">
         <div className="w-12 h-12 rounded-full overflow-hidden flex items-center justify-center bg-white shadow-inner">
            {logo ? <img src={logo} className="w-full h-full object-cover" /> : <span className="font-bold text-xl text-slate-800">{productName.charAt(0)}</span>}
         </div>
         <span className="text-2xl font-black tracking-tight text-slate-900">{productName}</span>
      </div>

      {/* Main Content Area */}
      <div className="w-full h-full relative flex items-center justify-center">

        {/* 1. Background Cards (Images) - Positioned much further out to create frame effect */}
        
        {/* Top Left Card - Pushed further left/up */}
        <div className="absolute top-[-15%] left-[-25%] w-[60%] aspect-[3/4] bg-white p-4 rounded-3xl shadow-2xl border-[6px] rotate-[-15deg] z-10 hover:z-30 transition-all border-yellow-300">
           <div className="w-full h-full rounded-2xl overflow-hidden bg-slate-50 relative">
              <img src={data.image} className="w-full h-full object-cover" />
              {/* Fake UI elements */}
              <div className="absolute top-4 left-4 w-1/2 h-4 bg-slate-200 rounded-full"></div>
              <div className="absolute top-10 left-4 right-4 space-y-3">
                 <div className="h-2 bg-slate-100 rounded w-full"></div>
                 <div className="h-2 bg-slate-100 rounded w-5/6"></div>
              </div>
           </div>
        </div>

        {/* Top Right Card - Pushed further right/up */}
        <div className="absolute top-[-10%] right-[-30%] w-[65%] aspect-[3/4] bg-white p-4 rounded-3xl shadow-2xl border-[6px] rotate-[15deg] z-10 hover:z-30 transition-all border-green-300">
           <div className="w-full h-full rounded-2xl overflow-hidden bg-slate-50 relative">
              <img src={data.image} className="w-full h-full object-cover" />
           </div>
        </div>

        {/* Bottom Right Card - Pushed further right/down */}
        <div className="absolute bottom-[-15%] right-[-15%] w-[75%] aspect-square bg-white p-4 rounded-3xl shadow-2xl border-[6px] rotate-[-5deg] z-20 hover:z-30 transition-all border-pink-300">
           <div className="w-full h-full rounded-2xl overflow-hidden bg-slate-50 relative">
              <img src={data.image} className="w-full h-full object-cover" />
           </div>
        </div>
        
        {/* 2. Central Text Overlay - High Z-Index */}
        <div className="relative z-40 flex flex-col items-center justify-center text-center pointer-events-none px-4">
          <h1 className="text-[15vw] lg:text-[160px] leading-[0.85] font-black text-slate-900 tracking-tighter drop-shadow-2xl mix-blend-hard-light whitespace-pre-line">
            {tagline.split(' ').join('\n')}
          </h1>
          
          {/* Black Pill Badge - Removed "App" */}
          <div className="mt-8 bg-black text-white px-10 py-4 rounded-full text-2xl font-bold tracking-wide shadow-xl flex items-center gap-2">
             <span>{productName}</span>
          </div>
        </div>

      </div>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/*                              Style 3: Minimal                              */
/* -------------------------------------------------------------------------- */
export const MinimalTemplate: React.FC<TemplateProps> = ({ 
  data, productName, tagline, logo, brandColor 
}) => {
  return (
    <div className="w-full h-full relative bg-white flex flex-col p-16 overflow-hidden">
      
      {/* Typography Section */}
      <div className="mt-20 relative z-10 w-full">
        <h1 className="text-[12vw] lg:text-[140px] font-sans font-bold text-slate-900 leading-[0.9] tracking-tighter -ml-2 mb-8 mix-blend-darken">
          {productName}
        </h1>
        {/* Slogan aligned and one line */}
        <p className="text-4xl text-slate-500 font-display font-medium leading-tight w-full border-t border-slate-300 pt-8">
          {tagline}
        </p>
      </div>

      {/* Image Section - Responsive positioning */}
      <div className="absolute bottom-[10%] right-[-10%] w-[90%] h-[70%] z-0 flex items-end justify-end pointer-events-none">
         <img 
            src={data.image} 
            className="w-full h-full object-contain drop-shadow-2xl transform -rotate-[15deg] origin-bottom-right" 
            style={{ maxHeight: '100%', maxWidth: '100%' }}
         />
      </div>

      {/* Floating UI Elements */}
      <div className="absolute top-16 right-16 flex gap-4">
         {logo && <img src={logo} className="h-16 w-auto object-contain" />}
      </div>

      <div className="absolute bottom-12 left-12 text-sm text-slate-400 font-mono tracking-widest uppercase">
         {new Date().getFullYear()} / Design System
      </div>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/*                             Style 4: Editorial (Tech)                      */
/* -------------------------------------------------------------------------- */
export const EditorialTemplate: React.FC<TemplateProps> = ({ 
  data, productName, tagline, brandColor, logo 
}) => {
  return (
    <div className="w-full h-full relative bg-white flex flex-col items-center justify-between p-24 overflow-hidden">
      
      {/* Added Logo Support */}
      <div className="absolute top-16 left-0 w-full flex justify-center z-20">
         {logo ? <img src={logo} className="h-12 w-auto object-contain" /> : <div className="text-xl font-display font-bold tracking-widest uppercase">{productName}</div>}
      </div>

      {/* Hero Text / Headline - Changed to Tech Font (Space Grotesk/Display) */}
      <div className="relative w-full z-10 mt-20 text-center">
         {/* Background accent */}
         <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] rounded-[100px] -z-10 mix-blend-multiply opacity-30 blur-3xl" style={{ backgroundColor: brandColor || '#d9f99d' }}></div>
         
         <h1 className="text-8xl font-display font-bold text-slate-900 leading-[0.95] tracking-tighter uppercase relative z-20">
           {tagline}
         </h1>
      </div>

      {/* Subtext */}
      <div className="w-full mt-12 mb-auto z-20 flex justify-center">
        <h2 className="text-lg font-mono font-medium text-slate-400 tracking-[0.2em] uppercase border-b border-slate-200 pb-2">
           {productName} <span className="mx-2 text-slate-300">/</span> Series 01
        </h2>
      </div>

      {/* Central Image Object - Tech Style: Rounded & Shadow */}
      <div className="relative w-full h-[60%] mt-8 z-10 flex justify-center items-end pb-12">
         <div className="relative w-[90%] h-full group">
            <div className="absolute inset-0 bg-slate-900/5 rounded-[40px] transform translate-y-4 scale-[0.98] blur-xl z-0"></div>
            <img 
                src={data.image} 
                className="w-full h-full object-cover rounded-[40px] shadow-2xl z-10 relative bg-white" 
            />
            
            {/* Glossy/Tech Overlays */}
            <div className="absolute inset-0 rounded-[40px] ring-1 ring-inset ring-black/5 z-20 pointer-events-none"></div>
         </div>
      </div>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/*                         Style 5: SaaS Dark (暗夜极客)                        */
/* -------------------------------------------------------------------------- */
export const SaaSDataTemplate: React.FC<TemplateProps> = ({ 
  data, productName, tagline, website, logo, brandColor 
}) => {
  return (
    <div className="w-full h-full relative bg-slate-950 text-white flex flex-col p-12 overflow-hidden selection:bg-indigo-500/30">
      
      {/* Background Grids & Glows */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:50px_50px]"></div>
      <div className="absolute top-[-20%] left-1/2 -translate-x-1/2 w-[800px] h-[600px] bg-indigo-600/20 rounded-full blur-[120px]"></div>
      
      {/* Navbar / Header */}
      <div className="relative z-20 flex justify-between items-center w-full border-b border-white/10 pb-6">
        <div className="flex items-center gap-3">
           {logo ? <img src={logo} className="w-8 h-8 rounded" /> : <Command className="w-8 h-8 text-indigo-500" />}
           <span className="font-display font-bold text-xl tracking-tight">{productName}</span>
           <span className="px-2 py-0.5 rounded-full bg-indigo-500/10 text-indigo-400 text-xs font-mono border border-indigo-500/20">v1.0.0</span>
        </div>
        <div className="font-mono text-xs text-slate-500 flex gap-4">
           <span>DOCS</span>
           <span>API</span>
           <span>{website}</span>
        </div>
      </div>

      {/* Main Content: Hero Grid Layout */}
      <div className="relative z-10 flex-1 flex flex-col items-center justify-center text-center mt-10">
         <h1 className="text-7xl font-display font-bold tracking-tight mb-6 text-transparent bg-clip-text bg-gradient-to-b from-white to-white/60 max-w-4xl">
            {tagline}
         </h1>
         
         <div className="flex gap-4 mb-12">
            <button className="px-6 py-2.5 bg-white text-slate-950 font-medium rounded-full text-sm hover:bg-slate-200 transition-colors">
               Get Started
            </button>
            <div className="px-6 py-2.5 bg-white/5 border border-white/10 text-slate-300 font-mono rounded-full text-sm flex items-center gap-2">
               <Terminal className="w-4 h-4" /> npm install {productName.toLowerCase().replace(/\s/g, '-')}
            </div>
         </div>

         {/* Hero Image Container - "Bento" Style */}
         <div className="relative w-full max-w-[800px] h-[50%] min-h-[400px] rounded-2xl border border-white/10 bg-slate-900/50 backdrop-blur-sm p-2 shadow-2xl group">
             <div className="absolute -inset-1 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 rounded-2xl opacity-20 blur group-hover:opacity-40 transition-opacity duration-1000"></div>
             <div className="relative w-full h-full rounded-xl overflow-hidden bg-slate-950">
                <img src={data.image} className="w-full h-full object-cover opacity-90" />
                
                {/* Overlay UI Mockup Elements */}
                <div className="absolute bottom-6 left-6 right-6 bg-slate-900/90 backdrop-blur border border-white/10 p-4 rounded-lg flex items-center justify-between">
                   <div className="flex items-center gap-3">
                      <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
                      <span className="text-xs font-mono text-slate-300">Processing request...</span>
                   </div>
                   <div className="flex gap-1">
                      <div className="w-1.5 h-1.5 rounded-full bg-slate-700"></div>
                      <div className="w-1.5 h-1.5 rounded-full bg-slate-700"></div>
                      <div className="w-1.5 h-1.5 rounded-full bg-slate-700"></div>
                   </div>
                </div>
             </div>
         </div>
      </div>
      
      {/* Footer Specs */}
      <div className="relative z-20 mt-8 grid grid-cols-3 gap-4 border-t border-white/10 pt-6">
         <div className="flex flex-col">
            <span className="text-xs text-slate-500 uppercase tracking-wider font-mono mb-1">Architecture</span>
            <span className="font-display font-medium text-lg">Neural V2</span>
         </div>
         <div className="flex flex-col border-l border-white/10 pl-6">
            <span className="text-xs text-slate-500 uppercase tracking-wider font-mono mb-1">Speed</span>
            <span className="font-display font-medium text-lg">0.05s / Gen</span>
         </div>
         <div className="flex flex-col border-l border-white/10 pl-6">
            <span className="text-xs text-slate-500 uppercase tracking-wider font-mono mb-1">Accuracy</span>
            <span className="font-display font-medium text-lg">99.9%</span>
         </div>
      </div>

    </div>
  );
};

/* -------------------------------------------------------------------------- */
/*                         Style 6: Glass AI (全息弥散)                         */
/* -------------------------------------------------------------------------- */
export const GlassTemplate: React.FC<TemplateProps> = ({ 
  data, productName, tagline, logo 
}) => {
  return (
    <div className="w-full h-full relative flex items-center justify-center p-16 overflow-hidden">
      
      {/* Aurora Background */}
      <div className="absolute inset-0 bg-slate-950">
         <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-indigo-900 via-purple-900 to-slate-900"></div>
         <div className="absolute top-[-20%] left-[-10%] w-[80%] h-[80%] bg-blue-600/30 rounded-full blur-[150px] mix-blend-screen animate-pulse"></div>
         <div className="absolute bottom-[-20%] right-[-10%] w-[80%] h-[80%] bg-pink-600/30 rounded-full blur-[150px] mix-blend-screen"></div>
      </div>

      {/* Main Glass Card */}
      <div className="relative z-10 w-full h-full max-w-[90%] max-h-[90%] bg-white/10 backdrop-blur-2xl rounded-[60px] border border-white/20 shadow-[0_0_100px_rgba(0,0,0,0.3)] flex flex-col items-center overflow-hidden">
         
         {/* Card Header */}
         <div className="w-full p-10 flex justify-between items-start">
            <div className="flex flex-col">
               <div className="flex items-center gap-2 mb-2">
                  <Sparkles className="w-5 h-5 text-indigo-300" />
                  <span className="text-sm font-medium text-indigo-200 uppercase tracking-widest">AI Generated</span>
               </div>
               <h1 className="text-5xl font-display font-bold text-white tracking-tight">{productName}</h1>
            </div>
            {logo && <div className="w-16 h-16 bg-white/20 rounded-2xl p-3 backdrop-blur-md border border-white/10"><img src={logo} className="w-full h-full object-contain" /></div>}
         </div>

         {/* Floating Image */}
         <div className="flex-1 w-full px-10 relative flex items-center justify-center">
            {/* Holographic Ring */}
            <div className="absolute w-[600px] h-[600px] rounded-full border border-white/10 opacity-50"></div>
            <div className="absolute w-[450px] h-[450px] rounded-full border border-white/20 opacity-30"></div>
            
            <div className="relative w-[500px] h-[600px] z-20 transform hover:scale-105 transition-transform duration-700">
               <img src={data.image} className="w-full h-full object-contain drop-shadow-[0_20px_60px_rgba(0,0,0,0.5)]" />
               
               {/* Reflection/Shine on Image */}
               <div className="absolute inset-0 bg-gradient-to-tr from-white/20 to-transparent opacity-0 hover:opacity-100 transition-opacity duration-500 rounded-3xl pointer-events-none"></div>
            </div>
         </div>

         {/* Card Footer */}
         <div className="w-full p-10 bg-gradient-to-t from-black/20 to-transparent">
            <p className="text-3xl text-white/90 font-light text-center leading-snug">
               "{tagline}"
            </p>
            <div className="flex justify-center mt-8">
               <div className="h-1.5 w-24 bg-white/20 rounded-full overflow-hidden">
                  <div className="h-full w-2/3 bg-white/80 rounded-full"></div>
               </div>
            </div>
         </div>
      </div>

    </div>
  );
};