import React from 'react';
import { PosterData, PosterTheme } from '../types';
import { MapPin, User, Phone, QrCode } from 'lucide-react';

interface PosterProps {
  data: PosterData;
  theme: PosterTheme;
  scale?: number;
}

const Poster: React.FC<PosterProps> = ({ data, theme, scale = 1 }) => {
  // Theme-based color configurations
  const getThemeStyles = () => {
    switch (theme) {
      case PosterTheme.MINIMALIST:
        return {
          bg: "bg-gray-100",
          text: "text-gray-900",
          accent: "bg-black text-white", // Name badge
          accentText: "text-indigo-600",
          titleColor: "text-gray-900",
          dateColor: "text-gray-400",
          featureIcon: "text-gray-900",
          gradient: "from-white via-gray-100 to-gray-300",
          footerBg: "bg-white/60 border-gray-200"
        };
      case PosterTheme.CYBERPUNK:
        return {
          bg: "bg-gray-900",
          text: "text-cyan-100",
          accent: "bg-yellow-400 text-black shadow-[0_0_15px_rgba(250,204,21,0.6)]",
          accentText: "text-yellow-400",
          titleColor: "text-white drop-shadow-[0_0_10px_rgba(6,182,212,0.8)]",
          dateColor: "text-cyan-600",
          featureIcon: "text-pink-500",
          gradient: "from-gray-900 via-purple-900 to-black",
          footerBg: "bg-black/60 border-cyan-500/30"
        };
      case PosterTheme.ACADEMIC:
        return {
          bg: "bg-[#f5f5dc]",
          text: "text-stone-800",
          accent: "bg-stone-800 text-[#f5f5dc]",
          accentText: "text-amber-700",
          titleColor: "text-stone-900",
          dateColor: "text-stone-400",
          featureIcon: "text-amber-700",
          gradient: "from-orange-50 to-stone-200",
          footerBg: "bg-[#f5f5dc]/80 border-stone-300"
        };
      case PosterTheme.ELEGANT:
        return {
          bg: "bg-[#fff0f5]",
          text: "text-rose-950",
          accent: "bg-rose-950 text-white",
          accentText: "text-rose-600",
          titleColor: "text-rose-900",
          dateColor: "text-rose-400",
          featureIcon: "text-rose-500",
          gradient: "from-rose-50 via-white to-rose-100",
          footerBg: "bg-white/60 border-rose-200"
        };
      case PosterTheme.CREATIVE:
        return {
          bg: "bg-yellow-50",
          text: "text-slate-900",
          accent: "bg-purple-600 text-white shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]",
          accentText: "text-purple-600",
          titleColor: "text-black",
          dateColor: "text-purple-500",
          featureIcon: "text-pink-600",
          gradient: "from-yellow-100 via-pink-100 to-purple-100",
          footerBg: "bg-white/70 border-purple-200"
        };
      default: // Corporate / Blue
        return {
          bg: "bg-slate-900",
          text: "text-slate-100",
          accent: "bg-blue-600 text-white shadow-lg",
          accentText: "text-blue-400",
          titleColor: "text-white",
          dateColor: "text-slate-500",
          featureIcon: "text-blue-500",
          gradient: "from-slate-800 to-slate-900",
          footerBg: "bg-slate-900/60 border-blue-500/30"
        };
    }
  };

  const styles = getThemeStyles();

  // Helper to make the date look cool like "2025 (top) / 1月 / 28日"
  const renderDate = () => {
    const match = data.date.match(/(\d{1,2})月/);
    const month = match ? match[1] : "12";
    // Try to find day range or day
    const dayMatch = data.date.match(/(\d{1,2})[日号]/) || data.date.match(/(\d{1,2})-(\d{1,2})/);
    const day = dayMatch ? dayMatch[1] : "11";
    const yearMatch = data.date.match(/(\d{4})/);
    const year = yearMatch ? yearMatch[1] : "2025";

    return (
      <div className="flex flex-col leading-none font-black tracking-tighter select-none">
        {/* Year display moved to top */}
        <div className={`text-xl font-medium tracking-widest uppercase mb-1 ${styles.text} opacity-70 pl-0`}>
           {year}
        </div>
        <div className={`text-6xl ${styles.accentText} opacity-80 pl-0`}>{month}<span className="text-3xl align-top ml-1 opacity-50">月</span></div>
        <div className={`text-8xl -mt-2 ${styles.titleColor} pl-0`}>{day}<span className="text-3xl align-top ml-0 opacity-50">日</span></div>
        
        {/* Time Display under date */}
        {data.time && (
            <div className={`text-xl mt-6 font-bold ${styles.accentText} tracking-wide whitespace-pre-wrap pl-0`}>
                {data.time}
            </div>
        )}
      </div>
    );
  };

  return (
    <div 
      className={`relative overflow-hidden shadow-2xl flex flex-col ${styles.bg}`}
      style={{
        width: '500px',
        height: '667px', // ~3:4 aspect ratio
        transform: `scale(${scale})`,
        transformOrigin: 'top left',
        fontFamily: '"Noto Sans TC", sans-serif'
      }}
    >
      {/* 0. Background Image Layer */}
      <div 
        className="absolute inset-0 z-0 bg-cover bg-center opacity-40 transition-all duration-700 mix-blend-overlay"
        style={{
            backgroundImage: data.backgroundImage ? `url(${data.backgroundImage})` : 'none',
        }}
      />
      {!data.backgroundImage && (
        <div className={`absolute inset-0 z-0 bg-gradient-to-br ${styles.gradient}`} />
      )}
      
      {/* Gradient Overlay for text readability at bottom */}
      <div className={`absolute inset-0 z-0 bg-gradient-to-t from-black/90 via-transparent to-transparent opacity-80 pointer-events-none`} />


      {/* 1. Instructor Hero Image (Right Side) */}
      {data.instructorImage ? (
         <div className="absolute bottom-[-5%] right-[-20%] h-[95%] w-[90%] z-10 pointer-events-none">
            <img 
                src={data.instructorImage} 
                alt="Instructor" 
                className="w-full h-full object-cover object-top"
                style={{
                    // Fade left side slightly to blend with text and fade bottom
                    maskImage: 'linear-gradient(to right, transparent 0%, black 30%, black 100%), linear-gradient(to bottom, black 80%, transparent 100%)',
                    WebkitMaskImage: 'linear-gradient(to right, transparent 0%, black 30%, black 100%), linear-gradient(to bottom, black 80%, transparent 100%)'
                }}
            />
         </div>
      ) : (
          // Fallback silhouette if no image
          <div className="absolute bottom-0 right-[-20%] h-[70%] w-[80%] z-10 opacity-20 pointer-events-none">
             <User className="w-full h-full text-white" />
          </div>
      )}


      {/* 2. Content Layout Grid */}
      <div className="absolute inset-0 z-20 flex flex-col justify-between p-8">
        
        {/* TOP SECTION: Date Only */}
        <div className="flex justify-between items-start">
          {/* Date Block - Moved up with negative margin */}
          <div className="relative z-30 -mt-6">
             <div className="absolute -left-4 -top-4 w-32 h-32 bg-white/5 blur-3xl rounded-full pointer-events-none"></div>
             {renderDate()}
          </div>
        </div>

        {/* MIDDLE LEFT: Instructor Name & Features */}
        <div className="mt-8 w-2/3 relative z-30">
           {/* Name Badge */}
           <div className="mb-4 transform -skew-x-6 origin-left inline-block">
              <div className={`${styles.accent} px-6 py-3 shadow-xl`}>
                 <h2 className="text-3xl font-black transform skew-x-6 tracking-wider">
                    {data.instructor || "講師姓名"}
                 </h2>
              </div>
           </div>

           {/* Feature List (mimicking titles) */}
           <ul className="space-y-1 mt-2 pl-1">
              {data.features.map((feature, idx) => (
                <li key={idx} className={`flex items-start gap-3 text-sm font-medium ${styles.text} drop-shadow-md`}>
                  <span className={`mt-1.5 w-1.5 h-1.5 rounded-full flex-shrink-0 ${styles.featureIcon.replace('text-', 'bg-')}`} />
                  <span className="leading-relaxed opacity-90">{feature}</span>
                </li>
              ))}
           </ul>
        </div>

        {/* BOTTOM SECTION: Title & Footer */}
        <div className="mt-auto pt-2 relative z-30">
           
           {/* Main Title - Huge & Heavy - Reduced margin to move it down */}
           <div className="relative mb-4">
              {/* Decorative line/shape behind title */}
              <div className={`absolute -left-8 top-1/2 w-32 h-24 -translate-y-1/2 ${styles.accentText} opacity-20 -skew-x-12 mix-blend-screen`}></div>
              
              <h1 className={`text-5xl font-black leading-[1.1] tracking-tight ${styles.titleColor} mb-2 drop-shadow-lg`}>
                {data.title || "課程主標題"}
              </h1>
              {/* Subtitle with whitespace-pre-line to support line breaks */}
              <p className={`text-lg font-medium ${styles.text} opacity-95 pl-1 border-l-4 ${styles.accentText} border-opacity-50 whitespace-pre-line drop-shadow-md`}>
                {data.subtitle || "副標題內容位置"}
              </p>
           </div>

           {/* Footer Info Row - Enhanced for Readability */}
           {/* Added backdrop-blur and border to separate it from background */}
           <div className={`flex items-center justify-between p-4 rounded-xl backdrop-blur-md border ${styles.footerBg} shadow-2xl mb-[12%]`}>
              
              {/* Left: Target Audience */}
              <div className="flex-1 pr-2 flex flex-col justify-center">
                 {/* Label: Matches Phone size (text-xl) */}
                 <h3 className={`text-xl font-black ${styles.accentText} mb-1 flex items-center gap-1 leading-none`}>
                    <User className="w-4 h-4" /> 適合對象:
                 </h3>
                 {/* Content: Matches Address size (text-xs) */}
                 <p className={`text-xs font-bold leading-tight ${styles.text} opacity-90`}>
                    {data.targetAudience || "相關行業從業者"}
                 </p>
              </div>

              {/* Right: Contact & QR - Combined Block */}
              <div className="flex items-center gap-3">
                 {/* Contact Info Text (Right Aligned) */}
                 <div className="flex flex-col items-end justify-center text-right">
                    {/* Phone: Large and Bold (text-xl) */}
                    <div className={`flex items-center gap-1 text-xl font-black ${styles.text} drop-shadow-sm leading-none mb-1`}>
                        <Phone className="w-4 h-4" /> {data.phone}
                    </div>
                    {/* Address: No Icon, Single Line, Small (text-xs) */}
                    <div className={`text-xs font-bold ${styles.text} opacity-90 leading-tight mb-3 whitespace-nowrap`}>
                         {data.location}
                    </div>
                    {/* Prominent CTA Button */}
                    <div className={`text-xs font-bold px-4 py-1.5 rounded shadow-md transition-all duration-300 hover:scale-105 hover:brightness-110 cursor-pointer flex items-center justify-center leading-none ${styles.accent} mb-1`}>
                       {data.cta}
                    </div>
                 </div>

                 {/* QR Code Image */}
                 <div className="bg-white p-1 rounded-lg shadow-lg flex-shrink-0">
                     {data.qrCodeImage ? (
                         <img src={data.qrCodeImage} alt="QR" className="w-14 h-14 object-cover" />
                     ) : (
                         <QrCode className="w-14 h-14 text-black" />
                     )}
                 </div>
              </div>

           </div>
        </div>

      </div>
    </div>
  );
};

export default Poster;