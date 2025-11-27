import React, { useState, useEffect, useRef } from 'react';
import { PosterData, PosterTheme, AIState } from './types';
import { generatePosterCopy, generatePosterImage } from './services/gemini';
import Poster from './components/Poster';
import EditorPanel from './components/EditorPanel';
import { Sparkles, Eye, EyeOff, Download } from 'lucide-react';
import html2canvas from 'html2canvas';

const INITIAL_DATA: PosterData = {
  title: "美業 AI 行銷必修課",
  subtitle: `技術好 ≠ 客人自己會來
別執著做更多內容，而是做出「能觸發行動」的內容
3 小時帶你從「作品」變「客源」，從「技術好」到「滿單」`,
  instructor: "吳金融老師",
  instructorImage: "https://images.unsplash.com/photo-1560250097-0b93528c311a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
  date: "12月11日",
  time: "週四上午 9:30～12:30",
  location: "高雄市三民區河堤社區發展協會",
  phone: "07-3456789",
  features: [
    "第一堂 — 美業行銷關鍵字",
    "第二堂 — 社群行銷佈局 × 文案技巧",
    "第三堂 — AI 工具實作：生成美業照片"
  ],
  targetAudience: "美甲、美睫、美體、美容從業者",
  cta: "立即報名",
  themeColor: "#be185d",
  backgroundImage: "",
  qrCodeImage: "",
  referenceLayoutImage: ""
};

const App: React.FC = () => {
  const [data, setData] = useState<PosterData>(INITIAL_DATA);
  const [theme, setTheme] = useState<PosterTheme>(PosterTheme.ELEGANT);
  const [topic, setTopic] = useState<string>("美業 AI 行銷");
  const [scale, setScale] = useState(1);
  const [showReference, setShowReference] = useState(true);
  const previewContainerRef = useRef<HTMLDivElement>(null);
  const downloadRef = useRef<HTMLDivElement>(null);
  const [isDownloading, setIsDownloading] = useState(false);

  const [aiState, setAiState] = useState<AIState>({
    isGeneratingText: false,
    isGeneratingImage: false,
    error: null
  });

  // Responsive scaling logic for the poster preview
  useEffect(() => {
    const handleResize = () => {
      if (previewContainerRef.current) {
        const { clientWidth, clientHeight } = previewContainerRef.current;
        // Poster natural dimensions: 500x667
        const scaleX = (clientWidth - 64) / 500; // 64px padding
        const scaleY = (clientHeight - 64) / 667;
        const newScale = Math.min(scaleX, scaleY, 1); // Max scale 1
        setScale(Math.max(0.4, newScale)); // Min scale 0.4
      }
    };

    window.addEventListener('resize', handleResize);
    handleResize();
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const handleDataChange = (key: keyof PosterData, value: any) => {
    setData(prev => ({ ...prev, [key]: value }));
  };

  const handleGenerateText = async () => {
    setAiState(prev => ({ ...prev, isGeneratingText: true, error: null }));
    try {
      const generatedData = await generatePosterCopy(topic, theme);
      setData(prev => ({
        ...prev,
        ...generatedData,
        features: generatedData.features || prev.features // Safety fallback
      }));
    } catch (error) {
      setAiState(prev => ({ ...prev, error: "無法生成文字，請檢查 API Key 或稍後再試。" }));
    } finally {
      setAiState(prev => ({ ...prev, isGeneratingText: false }));
    }
  };

  const handleGenerateImage = async () => {
    setAiState(prev => ({ ...prev, isGeneratingImage: true, error: null }));
    try {
      const imageBase64 = await generatePosterImage(topic, theme);
      setData(prev => ({ ...prev, backgroundImage: imageBase64 }));
    } catch (error) {
      setAiState(prev => ({ ...prev, error: "無法生成圖片: " + (error as Error).message }));
    } finally {
      setAiState(prev => ({ ...prev, isGeneratingImage: false }));
    }
  };

  const handleDownload = async () => {
    if (!downloadRef.current) return;
    setIsDownloading(true);
    try {
      // Wait a bit for any images to load if needed, though usually they are ready
      await new Promise(resolve => setTimeout(resolve, 100));
      
      const canvas = await html2canvas(downloadRef.current, {
        scale: 2, // 2x scale for high resolution (Retina quality)
        useCORS: true, // Enable CORS for cross-origin images like Unsplash
        allowTaint: true,
        backgroundColor: null,
        logging: false
      });

      const link = document.createElement('a');
      link.download = `${topic || 'poster'}-${Date.now()}.png`;
      link.href = canvas.toDataURL('image/png');
      link.click();
    } catch (error) {
      console.error("Download failed:", error);
      alert("下載失敗，請檢查圖片來源是否允許跨域存取。");
    } finally {
      setIsDownloading(false);
    }
  };

  return (
    <div className="flex h-screen bg-gray-950 overflow-hidden">
      {/* Left Panel: Controls */}
      <div className="w-[400px] h-full flex-shrink-0 z-20 shadow-xl">
        <EditorPanel 
          data={data}
          onChange={handleDataChange}
          onGenerateText={handleGenerateText}
          onGenerateImage={handleGenerateImage}
          onThemeChange={setTheme}
          currentTheme={theme}
          aiState={aiState}
          topic={topic}
          setTopic={setTopic}
          showReference={showReference}
          setShowReference={setShowReference}
        />
      </div>

      {/* Right Panel: Preview */}
      <div 
        ref={previewContainerRef}
        className="flex-1 relative flex items-center justify-center bg-[url('https://www.transparenttextures.com/patterns/cube-coat.png')] bg-gray-900"
      >
        {/* Background Pattern Overlay */}
        <div className="absolute inset-0 opacity-5 pointer-events-none bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-gray-700 via-gray-900 to-black"></div>

        <div className="relative shadow-2xl border border-gray-800 rounded-sm" style={{ width: 500 * scale, height: 667 * scale }}>
           {/* Helper wrapper to handle scale origin properly centered */}
           <div style={{ width: 500, height: 667, position: 'absolute', top: 0, left: 0 }}>
              <Poster data={data} theme={theme} scale={scale} />
              
              {/* Reference Layout Overlay */}
              {data.referenceLayoutImage && showReference && (
                <div 
                  className="absolute inset-0 z-50 pointer-events-none opacity-50 mix-blend-difference border-2 border-dashed border-yellow-400"
                  style={{
                    backgroundImage: `url(${data.referenceLayoutImage})`,
                    backgroundSize: 'cover',
                    backgroundPosition: 'center'
                  }}
                />
              )}
           </div>
        </div>

        {/* Hidden Poster for Download (Scale 1 for clean capture) */}
        <div className="fixed left-[-9999px] top-0 overflow-hidden">
            <div ref={downloadRef}>
                <Poster data={data} theme={theme} scale={1} />
            </div>
        </div>

        {/* Floating Action Badge */}
        <div className="absolute bottom-8 right-8 flex flex-col items-end gap-2">
           {data.referenceLayoutImage && (
             <button 
               onClick={() => setShowReference(!showReference)}
               className="bg-gray-800 text-white text-xs px-3 py-2 rounded-full border border-gray-700 flex items-center gap-2 hover:bg-gray-700 transition-colors"
             >
               {showReference ? <Eye className="w-3 h-3 text-indigo-400" /> : <EyeOff className="w-3 h-3 text-gray-400" />}
               {showReference ? "隱藏參考圖" : "顯示參考圖"}
             </button>
           )}

           <div className="flex gap-2">
               <button 
                 onClick={handleDownload}
                 disabled={isDownloading}
                 className="bg-blue-600 hover:bg-blue-500 text-white text-xs px-4 py-2 rounded-full border border-blue-500 flex items-center gap-2 transition-all shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
               >
                 {isDownloading ? (
                    <span className="animate-spin">⟳</span>
                 ) : (
                    <Download className="w-3 h-3" />
                 )}
                 下載海報
               </button>

               <div className="bg-black/80 backdrop-blur text-white text-xs px-3 py-2 rounded-full border border-gray-700 flex items-center gap-2">
                 <Sparkles className="w-3 h-3 text-yellow-400" />
                 Powered by Gemini 2.5 & Imagen 4
               </div>
           </div>
        </div>
      </div>
    </div>
  );
};

export default App;