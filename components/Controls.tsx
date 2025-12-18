import React, { useRef } from 'react';
import { AppState, PosterStyle, AspectRatio, PosterSize } from '../types';
import { Upload, Type, Layout, Download, Loader2, ImagePlus, Globe, Trash2, Zap, Monitor, Smartphone, Instagram, Crop } from 'lucide-react';

interface ControlsProps {
  state: AppState;
  updateState: (updates: Partial<AppState>) => void;
  onImageUpload: (e: React.ChangeEvent<HTMLInputElement>, isLogo?: boolean) => void;
  onGenerate: () => void;
  sizes: PosterSize[]; // Receive sizes config
}

const Controls: React.FC<ControlsProps> = ({ state, updateState, onImageUpload, onGenerate, sizes }) => {
  const styles: { id: PosterStyle; label: string; color: string }[] = [
    { id: 'saas', label: '暗夜极客', color: 'bg-slate-900' },
    { id: 'glass', label: '全息弥散', color: 'bg-gradient-to-br from-indigo-300 to-purple-300' },
    { id: 'editorial', label: '科技杂志', color: 'bg-green-300' },
    { id: 'minimal', label: '极简主义', color: 'bg-gray-200' },
    { id: 'neon', label: '霓虹网格', color: 'bg-pink-300' },
    { id: 'banana', label: '大胆波普', color: 'bg-yellow-300' },
  ];

  const logoInputRef = useRef<HTMLInputElement>(null);
  const imagesInputRef = useRef<HTMLInputElement>(null);

  const handleDeleteImage = (id: string) => {
    const newImages = state.images.filter(img => img.id !== id);
    updateState({ images: newImages });
  };

  return (
    <div className="w-full md:w-96 bg-white border-r border-gray-200 h-screen overflow-y-auto flex flex-col shadow-xl z-20">
      <div className="p-6 border-b border-gray-100">
        <h1 className="text-xl font-black flex items-center gap-2 text-slate-900 tracking-tight">
          <div className="w-8 h-8 bg-black rounded-lg flex items-center justify-center text-white">
            <Zap className="w-5 h-5 fill-current" />
          </div>
          Flux Studio
        </h1>
        <p className="text-xs text-slate-400 mt-1 font-medium tracking-wide">Design at the Speed of AI</p>
      </div>

      <div className="flex-1 p-6 space-y-8">
        
        {/* Section 1: Brand */}
        <div className="space-y-4">
          <h3 className="text-sm font-semibold text-slate-400 uppercase tracking-wider flex items-center gap-2">
            <Type className="w-4 h-4" /> 品牌识别
          </h3>
          <div className="space-y-3">
            <div>
              <label className="text-xs font-medium text-slate-600 mb-1 block">产品名称</label>
              <input
                type="text"
                value={state.productName}
                onChange={(e) => updateState({ productName: e.target.value })}
                className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-black outline-none text-sm font-bold"
                placeholder="例如：Flux AI"
              />
            </div>
            <div>
              <label className="text-xs font-medium text-slate-600 mb-1 block">标语 / 口号</label>
              <textarea
                value={state.tagline}
                onChange={(e) => updateState({ tagline: e.target.value })}
                className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-black outline-none text-sm resize-none h-20"
                placeholder="一句话描述..."
              />
            </div>
            <div>
              <label className="text-xs font-medium text-slate-600 mb-1 block">网站链接</label>
              <div className="relative">
                 <Globe className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
                 <input
                  type="text"
                  value={state.website}
                  onChange={(e) => updateState({ website: e.target.value })}
                  className="w-full pl-9 pr-3 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-black outline-none text-sm"
                  placeholder="flux.ai"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Section 2: Size Selection (New) */}
        <div className="space-y-4">
          <h3 className="text-sm font-semibold text-slate-400 uppercase tracking-wider flex items-center gap-2">
            <Crop className="w-4 h-4" /> 画幅尺寸
          </h3>
          <div className="grid grid-cols-3 gap-2">
             {sizes.map((size) => (
               <button
                 key={size.id}
                 onClick={() => updateState({ selectedSize: size.id })}
                 className={`flex flex-col items-center justify-center p-3 rounded-lg border transition-all ${
                   state.selectedSize === size.id 
                   ? 'bg-slate-900 text-white border-slate-900 shadow-md' 
                   : 'bg-slate-50 text-slate-500 border-slate-200 hover:bg-slate-100 hover:border-slate-300'
                 }`}
               >
                 <div className="mb-1">
                   {/* Simplified Icons based on ID */}
                   {size.id === '3:4' && <div className="w-3 h-4 border-2 border-current rounded-sm"></div>}
                   {size.id === '4:5' && <div className="w-3 h-[18px] border-2 border-current rounded-sm"></div>}
                   {size.id === '9:16' && <div className="w-3 h-6 border-2 border-current rounded-sm"></div>}
                   {size.id === '1:1' && <div className="w-4 h-4 border-2 border-current rounded-sm"></div>}
                   {size.id === '16:9' && <div className="w-6 h-3.5 border-2 border-current rounded-sm"></div>}
                 </div>
                 <span className="text-[10px] font-bold">{size.id}</span>
                 <span className="text-[10px] scale-90 opacity-80 whitespace-nowrap">{size.label}</span>
               </button>
             ))}
          </div>
        </div>

        {/* Section 3: Visual Assets */}
        <div className="space-y-4">
          <h3 className="text-sm font-semibold text-slate-400 uppercase tracking-wider flex items-center gap-2">
            <Upload className="w-4 h-4" /> 素材资源
          </h3>
          
          <div className="grid grid-cols-2 gap-3">
            {/* Logo Upload */}
            <div 
              onClick={() => logoInputRef.current?.click()}
              className="aspect-square border-2 border-dashed border-slate-200 rounded-xl flex flex-col items-center justify-center cursor-pointer hover:border-black hover:bg-slate-50 transition-all relative overflow-hidden group"
            >
              {state.logo ? (
                <>
                   <img src={state.logo} className="w-full h-full object-contain p-4" />
                   <div className="absolute inset-0 bg-black/50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                      <span className="text-white text-xs font-bold">更换 Logo</span>
                   </div>
                </>
              ) : (
                <>
                  <Upload className="w-6 h-6 text-slate-300 mb-2" />
                  <span className="text-xs text-slate-500 font-medium">上传 Logo</span>
                </>
              )}
              <input ref={logoInputRef} type="file" accept="image/*" className="hidden" onChange={(e) => onImageUpload(e, true)} />
            </div>

            {/* Content Images Upload */}
            <div 
              onClick={() => imagesInputRef.current?.click()}
              className="aspect-square border-2 border-dashed border-slate-200 rounded-xl flex flex-col items-center justify-center cursor-pointer hover:border-black hover:bg-slate-50 transition-all relative"
            >
               <div className="absolute top-2 right-2 bg-black text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full">
                  {state.images.length}
               </div>
               <ImagePlus className="w-6 h-6 text-slate-300 mb-2" />
               <span className="text-xs text-slate-500 font-medium text-center px-2">添加/上传图片</span>
               <input ref={imagesInputRef} type="file" accept="image/*" multiple className="hidden" onChange={(e) => onImageUpload(e, false)} />
            </div>
          </div>

          {/* Image Manager List */}
          {state.images.length > 0 && (
            <div className="space-y-2">
               <label className="text-xs font-medium text-slate-600 block">已上传 ({state.images.length})</label>
               <div className="grid grid-cols-4 gap-2">
                  {state.images.map((img) => (
                    <div key={img.id} className="relative aspect-square rounded-lg overflow-hidden border border-slate-200 group bg-slate-100">
                      <img src={img.image} className="w-full h-full object-cover" />
                      <button 
                        onClick={(e) => { e.stopPropagation(); handleDeleteImage(img.id); }}
                        className="absolute inset-0 bg-black/60 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                        title="删除"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
               </div>
            </div>
          )}

          {/* Color Display & Picker */}
          <div className="flex items-center justify-between p-3 bg-slate-50 rounded-lg border border-slate-100">
             <div className="flex items-center gap-3">
                <div className="relative w-10 h-10 rounded-full shadow-sm border border-slate-200 overflow-hidden shrink-0">
                  <input 
                    type="color" 
                    value={state.brandColor} 
                    onChange={(e) => updateState({ brandColor: e.target.value })}
                    className="absolute -top-1/2 -left-1/2 w-[200%] h-[200%] cursor-pointer p-0 m-0 border-0"
                  />
                </div>
                <div className="text-xs overflow-hidden">
                   <p className="font-bold text-slate-700">主色调</p>
                   <p className="text-slate-400 uppercase truncate">{state.brandColor}</p>
                </div>
             </div>
             <div className="text-xs text-slate-400">点击修改</div>
          </div>
        </div>

        {/* Section 4: Style */}
        <div className="space-y-4">
          <h3 className="text-sm font-semibold text-slate-400 uppercase tracking-wider flex items-center gap-2">
            <Layout className="w-4 h-4" /> 选择风格
          </h3>
          <div className="grid grid-cols-2 gap-3">
             {styles.map((style) => (
                <button
                  key={style.id}
                  onClick={() => updateState({ selectedStyle: style.id })}
                  className={`relative p-3 rounded-xl border-2 text-left transition-all ${
                    state.selectedStyle === style.id 
                    ? 'border-black bg-slate-50 ring-1 ring-black/5' 
                    : 'border-slate-100 hover:border-slate-300'
                  }`}
                >
                   <div className={`w-full h-12 rounded-lg mb-2 ${style.color} opacity-80 border border-black/5`}></div>
                   <span className={`text-sm font-bold ${state.selectedStyle === style.id ? 'text-black' : 'text-slate-600'}`}>
                     {style.label}
                   </span>
                </button>
             ))}
          </div>
        </div>

      </div>

      {/* Footer / Action */}
      <div className="p-6 border-t border-gray-200 bg-white">
        <button
          onClick={onGenerate}
          disabled={state.images.length === 0 || state.isGenerating}
          className="w-full bg-black hover:bg-slate-800 text-white py-4 rounded-xl font-bold text-lg shadow-xl shadow-slate-200 flex items-center justify-center gap-3 disabled:opacity-50 disabled:cursor-not-allowed transition-all active:scale-95"
        >
          {state.isGenerating ? (
            <>
              <Loader2 className="w-5 h-5 animate-spin" />
              渲染中...
            </>
          ) : (
            <>
              <Download className="w-5 h-5" />
              导出海报
            </>
          )}
        </button>
      </div>
    </div>
  );
};

export default Controls;