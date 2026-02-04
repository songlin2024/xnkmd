import React from 'react';

// =================================================================
// 在此处替换灯笼图片链接
// 建议使用透明背景的 PNG 图片
// 如果是本地图片，放入 public 文件夹后填写路径 (例如 "/lantern.png")
// =================================================================
const DEFAULT_LANTERN_IMAGE = "/lantern.png";

interface LanternProps {
  size?: 'sm' | 'md' | 'lg';
  text?: string;
  className?: string;
  isGlowing?: boolean;
  onClick?: () => void;
  style?: React.CSSProperties;
  imageSrc?: string; // 允许从外部传入自定义图片
}

export const Lantern: React.FC<LanternProps> = React.memo(({ 
  size = 'md', 
  text, 
  className = '',
  isGlowing = true,
  onClick,
  style,
  imageSrc = DEFAULT_LANTERN_IMAGE
}) => {
  // 调整尺寸比例
  const sizeMap = {
    sm: { width: 60, height: 60, fontSize: 10 },
    md: { width: 100, height: 100, fontSize: 14 },
    lg: { width: 200, height: 200, fontSize: 24 },
  };

  const { width, height, fontSize } = sizeMap[size];

  return (
    <div 
      className={`relative select-none flex flex-col items-center justify-center ${className} ${onClick ? 'cursor-pointer transition-transform duration-300 hover:-translate-y-2' : ''}`}
      onClick={onClick}
      style={{
        ...style,
        width: width,
        height: height * 1.2, // 稍微留出一点高度给光晕
      }}
    >
      {/* 1. 动态光晕背景 (位于图片后方) */}
      {isGlowing && (
        <div className="absolute top-[15%] left-1/2 -translate-x-1/2 w-[80%] h-[70%] bg-neon-red/30 blur-[20px] rounded-full pointer-events-none"></div>
      )}

      {/* 2. 灯笼主体图片 */}
      <img 
        src={imageSrc} 
        alt="Lantern" 
        className="relative z-10 w-full h-full object-contain drop-shadow-[0_5px_15px_rgba(0,0,0,0.3)]"
        draggable={false}
      />

      {/* 3. 文字覆盖层 (定位在灯笼图片中心) */}
      {text && (
        <div className="absolute inset-0 z-20 flex items-center justify-center pt-4 pb-2">
            <div 
                className="font-calligraphy text-white/95 text-center leading-snug drop-shadow-md overflow-hidden flex items-center justify-center writing-vertical-rl"
                style={{ 
                    fontSize: `${fontSize}px`, 
                    width: '50%',      // 限制文字区域宽度，防止超出灯笼
                    height: '60%',     // 限制文字区域高度
                    textShadow: '0 1px 4px rgba(0,0,0,0.8)' // 增强文字阴影，防止背景太亮看不清
                }}
            >
                <span className="line-clamp-3">{text}</span>
            </div>
        </div>
      )}

      {/* 4. 底部微光 (尾焰效果) */}
      {isGlowing && (
         <div className="absolute bottom-[-10%] left-1/2 -translate-x-1/2 w-4 h-4 bg-orange-400/50 blur-md rounded-full"></div>
      )}

    </div>
  );
});