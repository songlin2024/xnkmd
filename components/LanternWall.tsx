import React, { useState, useMemo } from 'react';
import { Wish } from '../types';
import { Lantern } from './Lantern';
import { X } from 'lucide-react';

interface LanternWallProps {
  wishes: Wish[];
}

// 生成显示名称的辅助函数
const getDisplayName = (wish: Wish): string => {
  // 优先展示公司名称
  if (wish.company && wish.company.trim()) {
    return wish.company;
  }
  
  // 没有公司名称则显示电话，电话号码中间用*代替
  if (wish.phone && wish.phone.trim()) {
    const phone = wish.phone.trim();
    if (phone.length >= 7) {
      const first = phone.slice(0, 3);
      const last = phone.slice(-4);
      const middleLength = phone.length - 7;
      const middle = '*'.repeat(middleLength);
      return `${first}${middle}${last}`;
    }
    return phone;
  }
  
  // 都没有则显示原来的author字段
  return wish.author || '';
};

export const LanternWall: React.FC<LanternWallProps> = ({ wishes }) => {
  const [selectedWish, setSelectedWish] = useState<Wish | null>(null);

  // Generate a static set of lantern particles to avoid re-render jumps
  // Reduced number for better mobile performance
  const particles = useMemo(() => {
    return Array.from({ length: 15 }).map((_, i) => ({
      id: i,
      left: Math.random() * 100, // Percentage 0-100
      scale: 0.3 + Math.random() * 0.5, // 0.3 to 0.8
      duration: 20 + Math.random() * 20, // 20s to 40s (slow rise)
      delay: -(Math.random() * 40), // Negative delay to pre-populate screen
    }));
  }, []);

  return (
    <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
      {/* 
        We use a wrapper for the container that is pointer-events-auto ONLY on the lanterns
        so clicks pass through empty space.
      */}
      
      {particles.map((p, i) => {
        // Assign a wish to this lantern. 
        // We cycle through the wishes array. 
        // We can also make some lanterns "empty" (decorative) if we want, 
        // but user asked for "more lanterns", assuming they want to see the scene filled.
        // Let's attach wishes to most of them.
        
        // If we have wishes, use them. If i exceeds length, loop back.
        // If wishes is empty (unlikely with mocks), handle gracefully.
        const wish = wishes.length > 0 ? wishes[i % wishes.length] : null;
        
        // To add variety, maybe every 3rd lantern is just decorative (no text) if we have enough density?
        // Or keep text on all. Let's keep text on all for "blessing wall" feel, 
        // but maybe truncate text more for smaller ones.
        const displayText = wish ? wish.content.substring(0, 4) + '...' : '';

        return (
          <div
            key={p.id}
            className="absolute animate-rise pointer-events-auto hover:z-50"
            style={{
              left: `${p.left}%`,
              top: '100%', // Start just below the screen
              animationDuration: `${p.duration}s`,
              animationDelay: `${p.delay}s`,
            }}
          >
            {/* Inner container for scaling to avoid transforming the moving element directly if it interferes */}
            <div 
                className="transform transition-transform hover:scale-110 cursor-pointer hover:brightness-125"
                style={{ transform: `scale(${p.scale})` }}
                onClick={() => wish && setSelectedWish(wish)}
            >
                <Lantern 
                    size="md"
                    text={displayText}
                    // Only glow if it's a larger lantern or randomly
                    isGlowing={p.scale > 0.5} 
                />
                
                {wish && p.scale > 0.4 && (
                    <div className="mt-1 text-[10px] text-white/60 text-center tracking-wider whitespace-nowrap overflow-hidden text-ellipsis px-1">
                        {getDisplayName(wish)}
                    </div>
                )}
            </div>
          </div>
        );
      })}

      {/* Modern Glass Detail Popup */}
      {selectedWish && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 animate-in fade-in duration-200 pointer-events-auto">
           <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setSelectedWish(null)}></div>
           
           <div className="relative glass-panel w-72 p-8 rounded-[32px] text-center transform scale-100 flex flex-col items-center shadow-2xl border-t border-white/20">
              <button onClick={() => setSelectedWish(null)} className="absolute right-4 top-4 w-8 h-8 rounded-full bg-white/5 flex items-center justify-center hover:bg-white/10 transition-colors">
                <X size={16} className="text-white/70" />
              </button>
              
              <div className="w-14 h-14 rounded-full bg-gradient-to-tr from-neon-red/20 to-neon-orange/20 text-neon-red flex items-center justify-center text-2xl mb-5 border border-neon-red/30 shadow-[0_0_15px_rgba(255,77,77,0.3)]">
                 ✨
              </div>

              <h3 className="text-xs font-bold text-white/50 mb-6 uppercase tracking-[0.2em]">Blessing Card</h3>
              
              <div className="mb-8 relative">
                <span className="text-4xl text-white/10 absolute -top-4 -left-2 font-serif">“</span>
                <p className="text-white text-xl font-medium leading-relaxed font-calligraphy tracking-wide">
                    {selectedWish.content}
                </p>
                <span className="text-4xl text-white/10 absolute -bottom-8 -right-2 font-serif">”</span>
              </div>
              
              <div className="w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent mb-5"></div>
              
              <p className="text-xs text-neon-gold font-bold tracking-widest flex items-center gap-2">
                <span>FROM</span>
                <span className="bg-white/10 px-2 py-0.5 rounded text-white">{getDisplayName(selectedWish)}</span>
            </p>
           </div>
        </div>
      )}
    </div>
  );
};