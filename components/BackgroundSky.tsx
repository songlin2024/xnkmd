import React from 'react';

// =================================================================
// 在此处替换背景图片链接
// 如果是本地图片，请放入 public 文件夹，然后填写文件名 (例如 "/bg.jpg")
// =================================================================
const BG_IMAGE_URL = "/WishBg.jpg"; 

export const BackgroundSky: React.FC = () => {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
      
      {/* 1. 背景图片层 */}
      <div className="absolute inset-0">
        <img 
            src={BG_IMAGE_URL} 
            className="w-full h-full object-cover opacity-90" // opacity 控制亮度
            alt="Background" 
        />
        {/* 黑色遮罩层：数值越大越黑 (bg-black/60 表示 60% 透明度)，用于确保文字清晰 */}
        <div className="absolute inset-0 bg-night-start/60 mix-blend-multiply"></div>
        {/* 颜色叠加层：增加一点紫色氛围 */}
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-purple-900/20 to-black/80"></div>
      </div>

      {/* 2. 装饰性光点 (保留以增加氛围) */}
      <div className="absolute top-[-10%] left-[-10%] w-[50vh] h-[50vh] rounded-full bg-purple-600/20 blur-[100px] animate-pulse"></div>
      
      {/* 3. 星光粒子效果 */}
      <div className="absolute inset-0">
          {[...Array(20)].map((_, i) => (
              <div 
                key={i}
                className="absolute bg-white rounded-full animate-twinkle shadow-[0_0_4px_white]"
                style={{
                    left: `${Math.random() * 100}%`,
                    top: `${Math.random() * 100}%`,
                    width: `${Math.random() * 2 + 1}px`,
                    height: `${Math.random() * 2 + 1}px`,
                    opacity: Math.random() * 0.5 + 0.3,
                    animationDuration: `${Math.random() * 3 + 2}s`,
                    animationDelay: `${Math.random() * 5}s`
                }}
              />
          ))}
      </div>
    </div>
  );
};