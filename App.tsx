import React, { useState, useEffect, useRef } from 'react';
import { Wish, AppState } from './types';
import { LanternWall } from './components/LanternWall';
import { Lantern } from './components/Lantern';
import { WishForm } from './components/WishForm';
import { BackgroundSky } from './components/BackgroundSky';
import { LotteryWidget } from './components/LotteryWidget';
import { RulesModal } from './components/RulesModal';
import { PrizeGallery } from './components/PrizeGallery';
import { Music, Cloud, ShieldAlert, Gift, Rocket, RefreshCw } from 'lucide-react';
import { wishApi } from './services/api';
import { initWechatSDK, configWechatShare, isWechat } from './utils/wechat';

export default function App() {
  const [appState, setAppState] = useState<AppState>(AppState.LANDING);
  const [myWish, setMyWish] = useState<string>('');
  const [myName, setMyName] = useState<string>('');
  const [myPhone, setMyPhone] = useState<string>('');
  const [myWishId, setMyWishId] = useState<string>('');
  const [wishes, setWishes] = useState<Wish[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [isMusicPlaying, setIsMusicPlaying] = useState<boolean>(false);
  const [hasSubmittedWish, setHasSubmittedWish] = useState(false);
  const [hasDrawnLottery, setHasDrawnLottery] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  // 从localStorage加载用户状态
  useEffect(() => {
    const savedWish = localStorage.getItem('user_wish');
    const hasSubmitted = localStorage.getItem('has_submitted_wish');
    const hasDrawn = localStorage.getItem('has_drawn_lottery');
    
    if (savedWish && hasSubmitted === 'true') {
      try {
        const parsedWish = JSON.parse(savedWish);
        setMyWish(parsedWish.content || '');
        setMyName(parsedWish.name || '');
        setMyPhone(parsedWish.phone || '');
        setHasSubmittedWish(true);
      } catch (error) {
        console.error('Failed to parse saved wish:', error);
      }
    }
    
    if (hasDrawn === 'true') {
      setHasDrawnLottery(true);
    }
  }, []);
  
  // Modal states
  const [showRules, setShowRules] = useState(false);
  const [showPrizes, setShowPrizes] = useState(false);
  
  // 从API获取愿望列表
  useEffect(() => {
    const fetchWishes = async () => {
      try {
        setLoading(true);
        const data = await wishApi.getWishes();
        setWishes(data);
      } catch (error) {
        console.error('获取愿望列表失败:', error);
        // 失败时使用空数组
        setWishes([]);
      } finally {
        setLoading(false);
      }
    };
    
    fetchWishes();
  }, []);

  // 初始化微信 JS-SDK 和分享配置
  useEffect(() => {
    const initializeWechat = async () => {
      try {
        console.log('开始初始化微信 JS-SDK');
        const success = await initWechatSDK();
        if (success) {
          console.log('微信 JS-SDK 初始化成功');
          
          // 初始化分享配置
          console.log('开始初始化微信分享配置');
          // 使用固定的分享链接和图片路径
          const shareLink = 'https://h5.kct.cn/';
          const shareImgUrl = 'https://h5.kct.cn/logo.jpg';
          
          console.log('应用微信分享配置:', { shareLink, shareImgUrl });
          configWechatShare('科创通股份邀您来放孔明灯', '灯起，愿至；新年，新启。', shareLink, shareImgUrl);
        } else {
          console.warn('微信 JS-SDK 初始化失败');
        }
      } catch (error) {
        console.error('初始化微信 JS-SDK 出错:', error);
      }
    };

    // 检查是否在微信环境中
    if (isWechat()) {
      initializeWechat();
    } else {
      console.log('非微信环境，跳过微信 JS-SDK 初始化');
    }
  }, []);

  const handleStart = () => {
    if (hasSubmittedWish) {
      // 如果用户已经提交过愿望，直接跳转到显示愿望和抽奖的状态
      setAppState(AppState.POST_WISH);
    } else {
      setAppState(AppState.WRITING);
    }
  };

  const handleConfirmWish = async (data: { content: string; name: string; phone: string; company: string }) => {
    setMyWish(data.content);
    setMyName(data.name);
    setMyPhone(data.phone);
    setHasSubmittedWish(true);
    setAppState(AppState.RELEASING);
    
    try {
      // 调用API创建新愿望
      const newWish = await wishApi.createWish(data);
      
      // 保存愿望ID
      setMyWishId(newWish.id);
      
      // 更新愿望列表
      setWishes(prev => [newWish, ...prev]);
    } catch (error) {
      console.error('创建愿望失败:', error);
      // 失败时仍继续流程，使用本地创建的愿望对象
      const fallbackWish: Wish = {
        id: Date.now().toString(),
        content: data.content,
        author: data.name,
        realName: data.name,
        phone: data.phone,
        company: data.company,
        timestamp: Date.now()
      };
      
      // 保存本地生成的愿望ID
      setMyWishId(fallbackWish.id);
      
      setWishes(prev => [fallbackWish, ...prev]);
    }

    // Transition Logic
    setTimeout(() => {
      setAppState(AppState.POST_WISH);
    }, 4500); 
  };

  const handleLotteryFinish = () => {
      setAppState(AppState.RESULT);
  };

  const handleReset = () => {
    // 只重置状态，不清除用户的许愿内容
    setAppState(AppState.LANDING);
  };

  // 处理音乐播放/暂停
  const toggleMusic = () => {
    if (audioRef.current) {
      if (isMusicPlaying) {
        audioRef.current.pause();
        setIsMusicPlaying(false);
      } else {
        // 如果音乐已暂停，播放它
        if (audioRef.current.paused) {
          audioRef.current.play().then(() => {
            setIsMusicPlaying(true);
          }).catch(error => {
            console.log('播放失败:', error);
          });
        } else {
          // 如果音乐正在播放但静音，只需要取消静音
          audioRef.current.muted = false;
          setIsMusicPlaying(true);
        }
      }
    }
  };

  // 初始化背景音乐（使用静音自动播放技巧）
  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = 0.3;
      audioRef.current.loop = true;
      
      // 使用静音自动播放技巧：先静音，播放后再恢复音量
      audioRef.current.muted = true;
      audioRef.current.play().then(() => {
        console.log('静音自动播放成功');
        // 保持静音状态，等待用户交互后再取消静音
      }).catch(error => {
        console.log('自动播放失败:', error);
      });
      
      // 添加用户交互事件监听器，在首次交互时取消静音
      const handleUserInteraction = () => {
        if (audioRef.current) {
          audioRef.current.muted = false;
          setIsMusicPlaying(true);
        }
        
        // 移除监听器，只在首次交互时执行
        document.removeEventListener('click', handleUserInteraction);
        document.removeEventListener('touchstart', handleUserInteraction);
      };
      
      // 添加多种交互事件监听器，确保在任何用户交互时都能触发
      document.addEventListener('click', handleUserInteraction);
      document.addEventListener('touchstart', handleUserInteraction);
      
      // 清理函数
      return () => {
        document.removeEventListener('click', handleUserInteraction);
        document.removeEventListener('touchstart', handleUserInteraction);
      };
    }
  }, []);

  return (
    <div className="relative w-full h-[100dvh] overflow-hidden text-white font-sans selection:bg-neon-red selection:text-white">
      <BackgroundSky />
      
      {/* 背景音乐元素 */}
      <audio ref={audioRef} src="/music.mp3" className="hidden" />
      
      {/* 1. Interactive Lantern Wall (Background Layer) */}
      <div className={`absolute inset-0 transition-all duration-1000 ${appState === AppState.LANDING ? 'opacity-100 blur-0' : 'opacity-20 blur-sm pointer-events-none'}`}>
         {loading ? (
           <div className="w-full h-full flex items-center justify-center">
             <div className="flex flex-col items-center">
               <RefreshCw size={32} className="text-white animate-spin" />
               <p className="text-white/60 text-sm mt-2">加载愿望中...</p>
             </div>
           </div>
         ) : (
           <LanternWall wishes={wishes} />
         )}
      </div>

      {/* Top Navigation */}
      <div className={`absolute top-0 left-0 w-full p-4 z-30 flex justify-between items-start transition-opacity duration-500 ${appState === AppState.LANDING ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}>
        <div className="flex gap-3">
            <button onClick={() => setShowRules(true)} className="glass-btn w-10 h-10 rounded-full flex items-center justify-center text-white">
                <ShieldAlert size={18} />
            </button>
            <button onClick={() => setShowPrizes(true)} className="glass-btn w-10 h-10 rounded-full flex items-center justify-center text-white">
                <Gift size={18} />
            </button>
        </div>
        <button onClick={toggleMusic} className="glass-btn w-10 h-10 rounded-full flex items-center justify-center">
            <Music size={18} className={isMusicPlaying ? 'animate-spin-slow' : ''} />
        </button>
      </div>

      {/* Main UI Container */}
      <div className="relative w-full h-full flex flex-col items-center justify-between pb-12 pt-24 pointer-events-none">
        
        {/* Landing Header */}
        {appState === AppState.LANDING && (
            <div className="text-center space-y-2 pointer-events-auto">
                <div className="inline-block px-3 py-1 rounded-full bg-white/10 border border-white/20 text-[10px] text-white/80 tracking-[0.2em] backdrop-blur-md mb-2">
                    DIGITAL WISH 2026
                </div>
                <h1 className="text-4xl md:text-5xl font-black italic tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-white via-white to-white/50 drop-shadow-[0_0_15px_rgba(255,255,255,0.5)]">
                    科创通股份<br/>
                    <span className="text-neon-red text-2xl md:text-3xl">邀您来放孔明灯</span>
                </h1>
                <p className="text-white/60 text-sm mt-4 tracking-widest font-light">
                    灯起，愿至；新年，新启。
                </p>
            </div>
        )}

        {/* Releasing Phase Title */}
        {appState === AppState.RELEASING && (
             <div className="text-center mt-20 animate-pulse">
                <h2 className="text-2xl font-bold text-white tracking-widest">愿望上传中...</h2>
                <p className="text-white/50 text-xs mt-2">Connecting to Universe</p>
             </div>
        )}

        {/* Center Stage: Lantern Animation or Widget */}
        <div className="flex-1 w-full flex items-center justify-center relative perspective-[1000px] pointer-events-none">
           {/* The Hero Lantern (Animation) */}
           <div className={`
             transition-all duration-[4500ms] ease-out
             ${appState === AppState.RELEASING 
               ? 'transform -translate-y-[150vh] scale-50 opacity-0' 
               : (appState === AppState.LANDING ? 'translate-y-20 opacity-0' : 'hidden') 
             }
          `}>
             {appState === AppState.RELEASING && (
                <Lantern 
                    size="lg" 
                    text={myWish} 
                    isGlowing={true}
                    className="drop-shadow-[0_0_50px_rgba(255,77,77,0.6)]"
                />
             )}
          </div>
          
          {/* Widgets */}
          {(appState === AppState.POST_WISH || appState === AppState.LOTTERY || appState === AppState.RESULT) && (
             <div className="w-full px-6 absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 pointer-events-auto">
                 <LotteryWidget 
                    onFinish={handleLotteryFinish}
                    onReset={handleReset}
                    userWish={myWish}
                    userName={myName}
                    userPhone={myPhone}
                    wishId={myWishId}
                 />
             </div>
          )}
        </div>

        {/* Landing CTA Button */}
        <div className={`
          w-full px-8 transition-all duration-500 transform
          ${appState === AppState.LANDING ? 'translate-y-0 opacity-100 pointer-events-auto' : 'translate-y-20 opacity-0 pointer-events-none'}
        `}>
           <button 
             onClick={handleStart}
             className="w-full relative group bg-btn-gradient text-white font-bold text-xl py-5 rounded-[24px] shadow-[0_10px_30px_rgba(255,75,43,0.4)] active:scale-95 transition-all flex items-center justify-center gap-3"
           >
             <span className="relative z-10 flex items-center gap-2">
               <Gift size={24} className="group-hover:translate-x-1 transition-transform" />
               开启祈福之旅
             </span>
             {/* Glossy overlay */}
             <div className="absolute top-0 left-0 w-full h-1/2 bg-white/10 rounded-t-[24px]"></div>
           </button>
           <p className="text-center text-white/30 text-[10px] mt-6 tracking-widest uppercase">
               主办单位：成都科创通股份有限公司
           </p>
        </div>

      </div>

      {/* Modals */}
      {appState === AppState.WRITING && (
        <WishForm 
          onConfirm={handleConfirmWish}
          onCancel={() => setAppState(AppState.LANDING)}
        />
      )}

      {showRules && <RulesModal onClose={() => setShowRules(false)} />}
      {showPrizes && <PrizeGallery onClose={() => setShowPrizes(false)} />}

    </div>
  );
}