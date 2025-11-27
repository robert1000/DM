import React from 'react';
import { PosterData, PosterTheme, AIState } from '../types';
import { Wand2, Image as ImageIcon, Type, Loader2, User, Upload, QrCode, Phone, LayoutTemplate, Eye, Clock } from 'lucide-react';

interface EditorPanelProps {
  data: PosterData;
  onChange: (key: keyof PosterData, value: any) => void;
  onGenerateText: () => void;
  onGenerateImage: () => void;
  onThemeChange: (theme: PosterTheme) => void;
  currentTheme: PosterTheme;
  aiState: AIState;
  topic: string;
  setTopic: (t: string) => void;
  showReference?: boolean;
  setShowReference?: (show: boolean) => void;
}

const themeNames: Record<PosterTheme, string> = {
  [PosterTheme.CYBERPUNK]: '賽博龐克',
  [PosterTheme.MINIMALIST]: '極簡主義',
  [PosterTheme.CORPORATE]: '商務科技',
  [PosterTheme.ACADEMIC]: '學術人文',
  [PosterTheme.ELEGANT]: '優雅美學',
  [PosterTheme.CREATIVE]: '活力創意',
};

const EditorPanel: React.FC<EditorPanelProps> = ({
  data,
  onChange,
  onGenerateText,
  onGenerateImage,
  onThemeChange,
  currentTheme,
  aiState,
  topic,
  setTopic,
  showReference,
  setShowReference
}) => {
  
  const handleFeatureChange = (index: number, value: string) => {
    const newFeatures = [...data.features];
    newFeatures[index] = value;
    onChange('features', newFeatures);
  };

  const addFeature = () => {
    onChange('features', [...data.features, '']);
  };

  const removeFeature = (index: number) => {
    const newFeatures = data.features.filter((_, i) => i !== index);
    onChange('features', newFeatures);
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        onChange('backgroundImage', reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleInstructorImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        onChange('instructorImage', reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleQrCodeUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        onChange('qrCodeImage', reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleReferenceUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        onChange('referenceLayoutImage', reader.result as string);
        if (setShowReference) setShowReference(true);
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="h-full overflow-y-auto bg-gray-900 border-r border-gray-800 p-6 space-y-8 text-gray-300 w-full max-w-md">
      <div>
        <h2 className="text-2xl font-bold text-white mb-1">海報設定</h2>
        <p className="text-sm text-gray-500">自訂您的 AI 課程招生海報。</p>
      </div>

      {/* AI Command Center */}
      <div className="bg-gray-800/50 rounded-xl p-4 border border-gray-700 space-y-4">
        <h3 className="text-sm font-bold text-indigo-400 uppercase tracking-wider flex items-center gap-2">
          <Wand2 className="w-4 h-4" /> AI 生成工具
        </h3>
        
        <div className="space-y-2">
          <label className="text-xs font-medium text-gray-400">課程主題 / 關鍵字</label>
          <input 
            type="text" 
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            placeholder="例如：美業 AI 行銷"
            className="w-full bg-gray-950 border border-gray-700 rounded-lg px-3 py-2 text-white focus:ring-2 focus:ring-indigo-500 focus:outline-none"
          />
        </div>

         <div className="space-y-2">
          <label className="text-xs font-medium text-gray-400">視覺風格</label>
          <div className="grid grid-cols-2 gap-2">
            {Object.values(PosterTheme).map((theme) => (
              <button
                key={theme}
                onClick={() => onThemeChange(theme)}
                className={`px-3 py-2 rounded-md text-xs font-medium transition-all ${
                  currentTheme === theme 
                    ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-900/20' 
                    : 'bg-gray-800 text-gray-400 hover:bg-gray-700'
                }`}
              >
                {themeNames[theme]}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3 pt-2">
          <button
            onClick={onGenerateText}
            disabled={aiState.isGeneratingText || !topic}
            className="flex items-center justify-center gap-2 bg-gray-700 hover:bg-gray-600 text-white py-2.5 rounded-lg text-sm font-medium transition-all disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {aiState.isGeneratingText ? <Loader2 className="w-4 h-4 animate-spin" /> : <Type className="w-4 h-4" />}
            生成文案
          </button>
          <button
            onClick={onGenerateImage}
            disabled={aiState.isGeneratingImage || !topic}
            className="flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-500 text-white py-2.5 rounded-lg text-sm font-medium transition-all shadow-lg shadow-indigo-900/20 disabled:opacity-50 disabled:cursor-not-allowed"
          >
             {aiState.isGeneratingImage ? <Loader2 className="w-4 h-4 animate-spin" /> : <ImageIcon className="w-4 h-4" />}
            生成圖片
          </button>
        </div>
        {aiState.error && (
           <div className="text-red-400 text-xs bg-red-950/30 p-2 rounded border border-red-900/50">
             {aiState.error}
           </div>
        )}
      </div>

      {/* Manual Editing Fields */}
      <div className="space-y-5">
        <h3 className="text-sm font-bold text-gray-400 uppercase tracking-wider border-b border-gray-800 pb-2">內容詳情</h3>
        
        <div className="space-y-3">
          <div className="space-y-1">
            <label className="text-xs text-gray-500">主標題</label>
            <input 
              value={data.title} 
              onChange={(e) => onChange('title', e.target.value)}
              className="w-full bg-transparent border-b border-gray-700 py-1 text-white focus:border-indigo-500 focus:outline-none transition-colors font-bold text-lg" 
              placeholder="課程標題"
            />
          </div>
          <div className="space-y-1">
            <label className="text-xs text-gray-500">副標題 (支援換行)</label>
            <textarea 
              value={data.subtitle} 
              onChange={(e) => onChange('subtitle', e.target.value)}
              className="w-full bg-transparent border-b border-gray-700 py-1 text-gray-300 focus:border-indigo-500 focus:outline-none transition-colors text-sm h-24 resize-none leading-relaxed" 
              placeholder="吸引人的副標題或口號..."
            />
          </div>
        </div>

        {/* Instructor Name and Date in one row */}
        <div className="grid grid-cols-2 gap-4">
           <div className="space-y-1">
            <label className="text-xs text-gray-500">講師姓名</label>
            <input 
              value={data.instructor} 
              onChange={(e) => onChange('instructor', e.target.value)}
              className="w-full bg-transparent border-b border-gray-700 py-1 text-white focus:border-indigo-500 focus:outline-none text-sm" 
              placeholder="姓名"
            />
          </div>
          <div className="space-y-1">
            <label className="text-xs text-gray-500">日期</label>
            <input 
              value={data.date} 
              onChange={(e) => onChange('date', e.target.value)}
              className="w-full bg-transparent border-b border-gray-700 py-1 text-white focus:border-indigo-500 focus:outline-none text-sm" 
              placeholder="什麼時候？"
            />
          </div>
        </div>

        {/* Time and Instructor Photo in one row */}
        <div className="grid grid-cols-[1fr_auto] gap-4 items-end">
            <div className="space-y-1">
                <label className="text-xs text-gray-500 flex items-center gap-1"><Clock className="w-3 h-3"/> 上課時間</label>
                <input 
                  value={data.time} 
                  onChange={(e) => onChange('time', e.target.value)}
                  className="w-full bg-transparent border-b border-gray-700 py-1 text-white focus:border-indigo-500 focus:outline-none text-sm" 
                  placeholder="例如：09:00 - 16:00"
                />
            </div>
            
            <div className="space-y-1 flex flex-col items-center pb-1">
                <label className="text-[10px] text-gray-500 mb-1">講師照片</label>
                <label className="cursor-pointer text-gray-400 hover:text-white transition-colors group relative" title="上傳講師照片">
                    <div className="w-9 h-9 rounded-full bg-gray-800 border border-gray-600 flex items-center justify-center overflow-hidden group-hover:border-indigo-500 transition-colors">
                        {data.instructorImage ? (
                             <img src={data.instructorImage} alt="" className="w-full h-full object-cover" />
                        ) : (
                             <User className="w-4 h-4" />
                        )}
                    </div>
                    <div className="absolute -bottom-1 -right-1 bg-gray-900 rounded-full p-0.5">
                        <div className="bg-indigo-600 w-3 h-3 rounded-full flex items-center justify-center">
                            <span className="text-[8px] leading-none text-white font-bold">+</span>
                        </div>
                    </div>
                    <input type="file" accept="image/*" onChange={handleInstructorImageUpload} className="hidden" />
                </label>
            </div>
        </div>

        <div className="space-y-1">
            <label className="text-xs text-gray-500">地點</label>
            <input 
              value={data.location} 
              onChange={(e) => onChange('location', e.target.value)}
              className="w-full bg-transparent border-b border-gray-700 py-1 text-white focus:border-indigo-500 focus:outline-none text-sm" 
              placeholder="地點在哪裡？"
            />
        </div>

        <div className="space-y-1">
            <label className="text-xs text-gray-500 flex items-center gap-1"><Phone className="w-3 h-3"/> 報名電話</label>
            <input 
              value={data.phone} 
              onChange={(e) => onChange('phone', e.target.value)}
              className="w-full bg-transparent border-b border-gray-700 py-1 text-white focus:border-indigo-500 focus:outline-none text-sm" 
              placeholder="聯絡電話"
            />
        </div>

        <div className="space-y-2">
           <div className="flex justify-between items-center">
             <label className="text-xs text-gray-500">課程亮點</label>
             <button onClick={addFeature} className="text-xs text-indigo-400 hover:text-indigo-300">+ 新增</button>
           </div>
           {data.features.map((feat, idx) => (
             <div key={idx} className="flex gap-2">
               <input 
                 value={feat}
                 onChange={(e) => handleFeatureChange(idx, e.target.value)}
                 className="flex-1 bg-gray-800/50 border border-gray-700 rounded px-2 py-1.5 text-xs text-gray-300 focus:border-indigo-500 outline-none"
               />
               <button onClick={() => removeFeature(idx)} className="text-gray-600 hover:text-red-400 text-xs px-1">&times;</button>
             </div>
           ))}
        </div>

        <div className="space-y-1">
            <label className="text-xs text-gray-500">行動呼籲 (CTA)</label>
            <input 
              value={data.cta} 
              onChange={(e) => onChange('cta', e.target.value)}
              className="w-full bg-transparent border-b border-gray-700 py-1 text-white focus:border-indigo-500 focus:outline-none text-sm font-bold" 
              placeholder="按鈕文字"
            />
        </div>

        <div className="grid grid-cols-2 gap-4 pt-4 border-t border-gray-800">
           <div className="space-y-2">
             <label className="block text-xs text-gray-500">背景圖片</label>
             <label className="flex items-center gap-2 px-3 py-2 bg-gray-800 hover:bg-gray-700 rounded cursor-pointer text-xs text-gray-300 transition-colors">
                <Upload className="w-3 h-3" />
                <span>上傳背景</span>
                <input type="file" accept="image/*" onChange={handleImageUpload} className="hidden" />
             </label>
           </div>
           <div className="space-y-2">
             <label className="block text-xs text-gray-500">QR Code</label>
             <label className="flex items-center gap-2 px-3 py-2 bg-gray-800 hover:bg-gray-700 rounded cursor-pointer text-xs text-gray-300 transition-colors">
                <QrCode className="w-3 h-3" />
                <span>上傳 QR</span>
                <input type="file" accept="image/*" onChange={handleQrCodeUpload} className="hidden" />
             </label>
           </div>
        </div>

        {/* Reference Layout Section */}
        <div className="space-y-2 pt-4 border-t border-gray-800">
             <div className="flex justify-between items-center">
                <label className="block text-xs text-gray-500">參考排版圖 (洋蔥皮模式)</label>
                {data.referenceLayoutImage && setShowReference && (
                    <button onClick={() => setShowReference(!showReference)} className="text-xs text-indigo-400 hover:text-indigo-300 flex items-center gap-1">
                        {showReference ? <Eye className="w-3 h-3"/> : <Eye className="w-3 h-3 opacity-50"/>}
                        {showReference ? "顯示中" : "已隱藏"}
                    </button>
                )}
             </div>
             <label className="flex items-center justify-center gap-2 px-3 py-2 bg-gray-800/50 border border-dashed border-gray-700 hover:bg-gray-800 hover:border-gray-500 rounded cursor-pointer text-xs text-gray-400 transition-all group">
                <LayoutTemplate className="w-4 h-4 group-hover:text-white" />
                <span className="group-hover:text-white">上傳參考設計圖</span>
                <input type="file" accept="image/*" onChange={handleReferenceUpload} className="hidden" />
             </label>
             <p className="text-[10px] text-gray-600">
                上傳後將覆蓋在海報上方，方便您對照排版位置。
             </p>
        </div>

      </div>
    </div>
  );
};

export default EditorPanel;