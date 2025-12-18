import React, { useState, useRef, useEffect } from 'react';
import html2canvas from 'html2canvas';
import JSZip from 'jszip';
import saveAs from 'file-saver';
import Controls from './components/Controls';
import { BananaTemplate, NeonTemplate, MinimalTemplate, EditorialTemplate, SaaSDataTemplate, GlassTemplate } from './components/Templates';
import { AppState, PosterData, PosterStyle, PosterSize } from './types';
import { fileToBase64, extractColorFromImage, generateId, getDemoImage } from './utils';
import { Loader2, Plus } from 'lucide-react';

// Define supported sizes
const SIZES: PosterSize[] = [
  { id: '3:4', label: '小红书', width: 1080, height: 1440, icon: 'xhs' },
  { id: '4:5', label: '朋友圈/IG', width: 1080, height: 1350, icon: 'ig' },
  { id: '9:16', label: '抖音/快拍', width: 1080, height: 1920, icon: 'story' },
  { id: '1:1', label: '正方形', width: 1080, height: 1080, icon: 'square' },
  { id: '16:9', label: '横屏视频', width: 1920, height: 1080, icon: 'video' },
];

const App: React.FC = () => {
  const [state, setState] = useState<AppState>({
    productName: 'Flux AI',
    tagline: '定义下一代智能设计',
    website: 'flux.studio',
    logo: null,
    brandColor: '#FDE047',
    accentColor: '#000000',
    selectedStyle: 'saas',
    selectedSize: '3:4', // Default to XHS size
    images: [], 
    isGenerating: false,
  });

  // Get current size dimensions
  const currentSize = SIZES.find(s => s.id === state.selectedSize) || SIZES[0];

  // Initialize with a demo image on mount
  useEffect(() => {
    setState(prev => ({
      ...prev,
      images: [{ id: 'demo-1', image: getDemoImage() }]
    }));
  }, []);

  const exportContainerRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const updateState = (updates: Partial<AppState>) => {
    setState(prev => ({ ...prev, ...updates }));
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>, isLogo: boolean = false) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    if (isLogo) {
      const file = files[0];
      const base64 = await fileToBase64(file);
      const color = await extractColorFromImage(base64);
      updateState({ logo: base64, brandColor: color });
    } else {
      const newImages: PosterData[] = [];
      for (let i = 0; i < files.length; i++) {
        const base64 = await fileToBase64(files[i]);
        newImages.push({
          id: generateId(),
          image: base64
        });
      }
      const isDemo = state.images.length === 1 && state.images[0].id === 'demo-1';
      updateState({ 
        images: isDemo ? newImages : [...state.images, ...newImages] 
      });
    }
  };

  const renderTemplate = (style: PosterStyle, data: PosterData, index: number, total: number) => {
    const props = {
      data,
      productName: state.productName,
      tagline: state.tagline,
      website: state.website,
      logo: state.logo,
      brandColor: state.brandColor,
      accentColor: state.accentColor,
      index,
      total,
      width: currentSize.width,
      height: currentSize.height
    };

    switch (style) {
      case 'banana': return <BananaTemplate {...props} />;
      case 'neon': return <NeonTemplate {...props} />;
      case 'minimal': return <MinimalTemplate {...props} />;
      case 'editorial': return <EditorialTemplate {...props} />;
      case 'saas': return <SaaSDataTemplate {...props} />;
      case 'glass': return <GlassTemplate {...props} />;
      default: return <SaaSDataTemplate {...props} />;
    }
  };

  const handleGenerate = async () => {
    if (!exportContainerRef.current || state.images.length === 0) return;

    updateState({ isGenerating: true });

    try {
      await new Promise(resolve => setTimeout(resolve, 500));

      const zip = new JSZip();
      const exportElements = exportContainerRef.current.children;

      for (let i = 0; i < exportElements.length; i++) {
        const element = exportElements[i] as HTMLElement;
        
        const canvas = await html2canvas(element, {
          scale: 1.5, // slightly lower scale if image is huge, but 1.5x on 1080p is plenty (1620p width)
          useCORS: true,
          logging: false,
          backgroundColor: null, 
          width: currentSize.width,
          height: currentSize.height
        });

        const blob = await new Promise<Blob | null>(resolve => canvas.toBlob(resolve, 'image/png'));
        if (blob) {
          zip.file(`flux-${state.productName}-${currentSize.id.replace(':','-')}-${i + 1}.png`, blob);
        }
      }

      const content = await zip.generateAsync({ type: "blob" });
      saveAs(content, `${state.productName}-Posters.zip`);

    } catch (err) {
      console.error("Generation failed", err);
      alert("生成图片失败。请检查控制台了解详情。");
    } finally {
      updateState({ isGenerating: false });
    }
  };

  const hasImages = state.images.length > 0;

  // Calculate preview scale to fit in the UI container
  // We want the preview box to be roughly 360px wide or 500px tall max
  const PREVIEW_MAX_WIDTH = 400;
  const PREVIEW_MAX_HEIGHT = 550;
  
  // Logic: 
  // 1. If it's tall (9:16), limit by height
  // 2. If it's wide (16:9), limit by width
  let previewScale = Math.min(PREVIEW_MAX_WIDTH / currentSize.width, PREVIEW_MAX_HEIGHT / currentSize.height);

  return (
    <div className="flex h-screen w-screen overflow-hidden bg-gray-100 font-sans text-slate-900">
      
      <Controls 
        state={state} 
        updateState={updateState} 
        onImageUpload={handleImageUpload}
        onGenerate={handleGenerate}
        sizes={SIZES}
      />

      <div className="flex-1 flex flex-col h-full relative">
        
        <div className="h-16 bg-white border-b border-gray-200 flex items-center justify-between px-8 shadow-sm z-10">
          <div className="flex items-center gap-2 text-sm text-slate-500">
             <span className="font-semibold text-slate-800">Preview Mode</span>
             <span>•</span>
             <span>{state.images.length} {state.images.length === 1 ? 'Page' : 'Pages'}</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-xs font-mono text-slate-400 bg-slate-100 px-2 py-1 rounded">
               {currentSize.label} ({currentSize.width}x{currentSize.height}px)
            </span>
          </div>
        </div>

        <div className="flex-1 overflow-auto bg-slate-100 p-12 flex flex-wrap gap-12 justify-center content-start">
           
           {!hasImages && (
             <div className="flex flex-col items-center justify-center w-full h-full">
                <div 
                  className="bg-white p-8 rounded-2xl shadow-sm border border-dashed border-gray-300 flex flex-col items-center text-center cursor-pointer hover:border-blue-500 hover:bg-blue-50 transition-all"
                  onClick={() => fileInputRef.current?.click()}
                >
                   <div className="w-16 h-16 bg-slate-900 text-white rounded-full flex items-center justify-center mb-4">
                      <Plus className="w-8 h-8" />
                   </div>
                   <h3 className="text-lg font-bold text-slate-800">Start Creating</h3>
                   <p className="text-slate-500 max-w-xs mt-2 mb-6">Upload your product images to generate Flux posters.</p>
                   <button className="px-6 py-2 bg-slate-900 text-white rounded-lg font-bold text-sm">
                      Upload Assets
                   </button>
                   <input 
                      ref={fileInputRef}
                      type="file" 
                      accept="image/*" 
                      multiple 
                      className="hidden" 
                      onChange={(e) => handleImageUpload(e, false)} 
                   />
                </div>
             </div>
           )}

           {state.images.map((imgData, idx) => (
             <div 
               key={imgData.id} 
               className="relative group shadow-2xl transition-all duration-300 hover:shadow-[0_20px_50px_rgba(0,0,0,0.1)] bg-white"
               style={{
                 width: currentSize.width * previewScale,
                 height: currentSize.height * previewScale,
               }}
             >
                <div className="overflow-hidden rounded-lg border border-gray-200 w-full h-full">
                   <div 
                     style={{ 
                        width: currentSize.width,
                        height: currentSize.height,
                        transform: `scale(${previewScale})`,
                        transformOrigin: 'top left',
                        pointerEvents: 'none'
                     }} 
                   >
                      {renderTemplate(state.selectedStyle, imgData, idx, state.images.length)}
                   </div>
                </div>
             </div>
           ))}
        </div>

        {/* Hidden Render Container */}
        <div 
          ref={exportContainerRef}
          style={{ 
            position: 'absolute', 
            top: 0, 
            left: '-9999px',
            // It allows html2canvas to render full size without layout issues
          }}
        >
          {state.images.map((imgData, idx) => (
            <div 
              key={`export-${imgData.id}`} 
              style={{
                width: currentSize.width,
                height: currentSize.height,
                marginBottom: '40px'
              }}
            >
              {renderTemplate(state.selectedStyle, imgData, idx, state.images.length)}
            </div>
          ))}
        </div>
        
        {state.isGenerating && (
          <div className="absolute inset-0 bg-white/80 backdrop-blur-sm z-50 flex flex-col items-center justify-center">
            <Loader2 className="w-12 h-12 text-slate-900 animate-spin mb-4" />
            <h2 className="text-xl font-bold text-slate-800">Rendering Flux Posters...</h2>
            <p className="text-slate-500 mt-2">Generating {currentSize.label} ({currentSize.id}) exports.</p>
          </div>
        )}

      </div>
    </div>
  );
};

export default App;