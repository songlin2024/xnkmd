import React, { useState, useEffect } from 'react';
import { X, Trophy, RefreshCw } from 'lucide-react';
import { Prize } from '../types';
import { prizeApi } from '../services/api';

interface PrizeGalleryProps {
  onClose: () => void;
}

export const PrizeGallery: React.FC<PrizeGalleryProps> = ({ onClose }) => {
  const [prizes, setPrizes] = useState<Prize[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    const fetchPrizes = async () => {
      try {
        setLoading(true);
        console.log('开始获取奖品列表...');
        const data = await prizeApi.getPrizes();
        console.log('获取奖品列表成功:', data);
        setPrizes(data);
        console.log('设置奖品数据成功');
      } catch (error) {
        console.error('获取奖品列表失败:', error);
        // 失败时使用默认奖品
        console.log('使用默认奖品数据');
        setPrizes([
          { id: 'p1', name: '88元现金红包', icon: '🧧', type: 'money' },
          { id: 'p2', name: '精美孔明灯挂件', icon: '🏮', type: 'gift' },
          { id: 'p3', name: '5元话费券', icon: '🎫', type: 'coupon' },
          { id: 'p4', name: '祝福签', icon: '📜', type: 'gift' }
        ]);
      } finally {
        setLoading(false);
        console.log('加载完成');
      }
    };

    fetchPrizes();
  }, []);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center px-6 animate-in fade-in duration-300">
      <div className="absolute inset-0 bg-black/80 backdrop-blur-md" onClick={onClose} />
      
      <div className="relative w-full max-w-sm glass-panel rounded-[32px] overflow-hidden flex flex-col bg-[#0f0c29]/50">
        
        <div className="p-6 pb-2 flex justify-between items-start">
            <div>
                <h2 className="text-2xl font-bold text-white mb-1 flex items-center gap-2">
                    <Trophy className="text-neon-gold" />
                    奖品池
                </h2>
                <p className="text-xs text-white/40 uppercase tracking-widest">Rewards Pool</p>
            </div>
            <button onClick={onClose} className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center hover:bg-white/10">
                <X size={18} className="text-white/60" />
            </button>
        </div>

        <div className="p-6 grid grid-cols-2 gap-3">
            {loading ? (
              <div className="col-span-2 flex items-center justify-center py-12">
                <div className="flex flex-col items-center">
                  <RefreshCw size={24} className="text-white animate-spin" />
                  <p className="text-white/60 text-sm mt-2">加载奖品中...</p>
                </div>
              </div>
            ) : (
              prizes.map((prize) => (
                <div key={prize.id} className="bg-white/5 hover:bg-white/10 border border-white/5 rounded-2xl p-4 flex flex-col items-center justify-center text-center transition-all group relative overflow-hidden">
                    {/* Hover Glow */}
                    <div className="absolute inset-0 bg-neon-red/20 blur-xl opacity-0 group-hover:opacity-100 transition-opacity"></div>
                    
                    {prize.icon.startsWith('http') ? (
                      // 如果是完整URL，直接使用
                      <div className="w-12 h-12 mb-3 relative z-10 scale-100 group-hover:scale-110 transition-transform">
                        <img 
                          src={prize.icon} 
                          alt={prize.name} 
                          className="w-full h-full object-contain"
                        />
                      </div>
                    ) : prize.icon.startsWith('/') ? (
                      // 如果是相对路径，添加后端API域名
                      <div className="w-12 h-12 mb-3 relative z-10 scale-100 group-hover:scale-110 transition-transform">
                        <img 
                          src={`https://h5admin.kct.cn${prize.icon}`} 
                          alt={prize.name} 
                          className="w-full h-full object-contain"
                        />
                      </div>
                    ) : (
                      // 如果是emoji图标，直接显示
                      <div className="text-3xl mb-3 relative z-10 scale-100 group-hover:scale-110 transition-transform">{prize.icon}</div>
                    )}
                    <div className="text-xs text-white/90 font-medium relative z-10">{prize.name}</div>
                    
                    {prize.type === 'money' && (
                        <div className="absolute top-2 right-2 w-1.5 h-1.5 bg-neon-red rounded-full shadow-[0_0_5px_#ff4d4d]"></div>
                    )}
                </div>
              ))
            )}
        </div>

        <div className="p-6 pt-0">
            <button 
                onClick={onClose}
                className="w-full py-3 rounded-xl bg-white/10 hover:bg-white/15 text-white/60 text-sm transition-colors"
            >
                关闭
            </button>
        </div>
      </div>
    </div>
  );
};