import React, { useState, useEffect } from 'react';
import { Prize } from '../types';
import { lotteryApi } from '../services/api';
import { Gift, Share2, MessageCircle, Home, Sparkles, ShieldAlert } from 'lucide-react';
import { Lantern } from './Lantern';
import { initWechatSDK, configWechatShare, isWechat } from '../utils/wechat';

interface LotteryWidgetProps {
    onFinish: () => void;
    onReset: () => void;
    userWish: string;
    userName: string;
    userPhone: string;
    wishId: string;
}

export const LotteryWidget: React.FC<LotteryWidgetProps> = ({ onFinish, onReset, userWish, userName, userPhone, wishId }) => {
    const [step, setStep] = useState<'PREVIEW' | 'SPINNING' | 'RESULT'>('PREVIEW');
    const [prize, setPrize] = useState<Prize | null>(null);
    const [showShareModal, setShowShareModal] = useState<boolean>(false);
    const [hasDrawnLottery, setHasDrawnLottery] = useState(false);
    const [savedPrize, setSavedPrize] = useState<Prize | null>(null);

    // 从localStorage加载抽奖状态
    useEffect(() => {
        const hasDrawn = localStorage.getItem('has_drawn_lottery');
        const savedPrizeData = localStorage.getItem('user_prize');
        
        if (hasDrawn === 'true' && savedPrizeData) {
            try {
                const parsedPrize = JSON.parse(savedPrizeData);
                setHasDrawnLottery(true);
                setSavedPrize(parsedPrize);
                setPrize(parsedPrize);
                // 不要直接设置step为'RESULT'，保持step为'PREVIEW'，确保用户能看到愿望内容
            } catch (error) {
                console.error('Failed to parse saved prize:', error);
            }
        }
    }, []);

    // 分享到微信
  const shareToWechat = async () => {
    console.log('点击了分享到微信');
    
    // 关闭分享模态框
    setShowShareModal(false);
    
    // 检查是否在微信环境中
    if (!isWechat()) {
      alert('请在微信浏览器中打开');
      return;
    }
    
    // 使用固定的分享链接和图片路径
    const shareLink = 'https://h5.kct.cn/';
    const shareImgUrl = 'https://h5.kct.cn/logo.jpg';
    
    console.log('分享参数:', { shareLink, shareImgUrl });
    
    // 确保微信 JS-SDK 已初始化
    await initWechatSDK();
    
    // 配置分享
    configWechatShare('祈福孔明灯', '点亮心灯，链接未来', shareLink, shareImgUrl);
    
    // 提示用户点击右上角分享
    alert('请点击右上角菜单分享给好友');
  };

  // 分享到朋友圈
  const shareToMoment = async () => {
    console.log('点击了分享到朋友圈');
    
    // 关闭分享模态框
    setShowShareModal(false);
    
    // 检查是否在微信环境中
    if (!isWechat()) {
      alert('请在微信浏览器中打开');
      return;
    }
    
    // 使用固定的分享链接和图片路径
    const shareLink = 'https://h5.kct.cn/';
    const shareImgUrl = 'https://h5.kct.cn/logo.jpg';
    
    console.log('分享参数:', { shareLink, shareImgUrl });
    
    // 确保微信 JS-SDK 已初始化
    await initWechatSDK();
    
    // 配置分享
    configWechatShare('祈福孔明灯 - 点亮心灯，链接未来', '点亮心灯，链接未来', shareLink, shareImgUrl);
    
    // 提示用户点击右上角分享
    alert('请点击右上角菜单分享到朋友圈');
  };

    // 前往公众号
    const goToOfficialAccount = () => {
        // 打开兑奖流程图片（使用自适应页面）
        const imageUrl = '/gz.html'; // 自适应页面路径
        
        // 在新窗口中打开图片
        window.open(imageUrl, '_blank');
        
        // 关闭分享模态框
        setShowShareModal(false);
    };

    const startLottery = async () => {
        if (hasDrawnLottery && savedPrize) {
            // 如果用户已经抽过奖，直接显示抽奖结果
            setStep('RESULT');
            onFinish();
            return;
        } else if (hasDrawnLottery) {
            alert('您已经参与过抽奖了，每人只能抽奖一次哦！');
            return;
        }
        
        setStep('SPINNING');
        try {
            console.log('开始抽奖，wishId:', wishId);
            const result = await lotteryApi.draw({
                lantern_id: wishId
            });
            
            // 保存抽奖结果到localStorage
            localStorage.setItem('has_drawn_lottery', 'true');
            localStorage.setItem('user_prize', JSON.stringify(result.prize));
            setHasDrawnLottery(true);
            
            setTimeout(() => {
                setPrize(result.prize);
                setStep('RESULT');
                onFinish();
            }, 2500);
        } catch (error) {
            console.error('抽奖失败:', error);
            // 失败时使用默认奖品
            const defaultPrize = {
                id: '0',
                name: '谢谢参与',
                description: '继续努力，下次好运！',
                icon: '🎁'
            };
            
            // 保存默认奖品到localStorage
            localStorage.setItem('has_drawn_lottery', 'true');
            localStorage.setItem('user_prize', JSON.stringify(defaultPrize));
            setHasDrawnLottery(true);
            
            setTimeout(() => {
                setPrize(defaultPrize);
                setStep('RESULT');
                onFinish();
            }, 2500);
        }
    };

    if (step === 'PREVIEW') {
        return (
            <div className="w-full max-w-xs mx-auto animate-in slide-in-from-bottom-10 fade-in duration-700">
                <div className="glass-panel rounded-[32px] p-6 text-center relative overflow-hidden group">
                    {/* Background Shine */}
                    <div className="absolute top-0 -left-full w-full h-full bg-gradient-to-r from-transparent via-white/10 to-transparent skew-x-[-20deg] animate-[shine_3s_infinite]"></div>

                    <div className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-green-500/20 text-green-400 text-xs font-bold mb-4 border border-green-500/30">
                        <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse"></span>
                        祈福成功
                    </div>

                    <div className="mb-8 relative">
                        <div className="text-xl md:text-2xl font-bold text-white leading-relaxed text-glow break-words">
                            {userWish}
                        </div>
                        <div className="text-xs text-white/50 mt-2 tracking-widest uppercase">
                             - {userName} -
                        </div>
                    </div>

                    <div className="w-full h-px bg-gradient-to-r from-transparent via-white/20 to-transparent mb-6"></div>

                    <button 
                        onClick={startLottery}
                        className="w-full bg-btn-gradient py-4 rounded-2xl font-bold text-white shadow-lg shadow-neon-red/40 animate-pulse flex items-center justify-center gap-2 hover:scale-105 transition-transform active:scale-95"
                    >
                        <Gift size={20} />
                        <span>{hasDrawnLottery ? '查看奖品' : '开启好运盲盒'}</span>
                    </button>
                    
                    <p className="text-[10px] text-white/30 mt-3">Good Luck for 2026</p>
                </div>
            </div>
        );
    }

    if (step === 'SPINNING') {
        return (
            <div className="flex flex-col items-center justify-center">
                <div className="relative w-32 h-32 flex items-center justify-center">
                    <div className="absolute inset-0 border-4 border-t-neon-red border-r-transparent border-b-neon-orange border-l-transparent rounded-full animate-spin"></div>
                    <div className="absolute inset-2 border-4 border-t-transparent border-r-purple-500 border-b-transparent border-l-purple-500 rounded-full animate-spin" style={{ animationDirection: 'reverse', animationDuration: '2s' }}></div>
                    <Gift size={40} className="text-white animate-bounce" />
                </div>
                <p className="mt-6 text-lg font-bold text-white tracking-widest animate-pulse">
                    正在连线幸运星...
                </p>
            </div>
        );
    }

    if (step === 'RESULT' && prize) {
        return (
            <>
                <div className="w-full max-w-xs mx-auto animate-in zoom-in-95 duration-500">
                    <div className="glass-panel rounded-[32px] p-1 bg-gradient-to-b from-neon-gold/50 to-transparent">
                        <div className="bg-[#1a1a2e]/90 backdrop-blur-xl rounded-[28px] p-6 text-center h-full relative overflow-hidden">
                            
                            {/* Confetti / Rays */}
                            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-neon-gold/20 blur-[60px] rounded-full"></div>

                            <div className="relative z-10">
                                <h2 className="text-2xl font-black text-transparent bg-clip-text bg-gradient-to-r from-neon-gold to-orange-300 italic mb-1">
                                    CONGRATS!
                                </h2>
                                <p className="text-white/60 text-xs mb-6">鸿运当头 · 万事如意</p>

                                <div className="w-24 h-24 mx-auto bg-gradient-to-br from-white/10 to-white/5 rounded-2xl flex items-center justify-center border border-white/10 shadow-[0_0_30px_rgba(255,215,0,0.3)] mb-4 animate-[float_4s_ease-in-out_infinite]">
                                    {prize.icon.startsWith('http') ? (
                                        <img src={prize.icon} alt={prize.name} className="w-16 h-16 object-contain" />
                                    ) : prize.icon.startsWith('/') ? (
                                        <img src={`https://h5admin.kct.cn${prize.icon}`} alt={prize.name} className="w-16 h-16 object-contain" />
                                    ) : (
                                        <span className="text-5xl">{prize.icon}</span>
                                    )}
                                </div>

                                <h3 className="text-xl font-bold text-white mb-2">{prize.name}</h3>
                                
                                <div className="bg-white/5 border border-white/10 rounded-lg py-2 px-3 mb-6">
                                    <p className="text-xs text-neon-gold">恭喜中奖，点击下方关注公众号，领奖</p>
                                </div>

                                <div className="space-y-3">
                                    <button onClick={() => setShowShareModal(true)} className="w-full bg-[#07c160] hover:bg-[#06a050] text-white py-3 rounded-xl font-bold text-sm flex items-center justify-center gap-2 transition-colors">
                                        <Share2 size={16} />
                                        <span>分享好运</span>
                                    </button>
                                    <button onClick={goToOfficialAccount} className="w-full bg-white/10 hover:bg-white/20 text-white py-3 rounded-xl font-bold text-sm flex items-center justify-center gap-2 transition-colors">
                                        <MessageCircle size={16} />
                                        <span>关注公众号，领奖</span>
                                    </button>
                                    <button 
                                        onClick={onReset}
                                        className="w-full text-white/40 hover:text-white py-2 text-xs flex items-center justify-center gap-1 transition-colors"
                                    >
                                        <Home size={12} />
                                        <span>返回首页</span>
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* 分享模态框 */}
                {showShareModal && (
                    <div className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-6 animate-in fade-in duration-300">
                        <div className="w-full max-w-xs bg-[#1a1a2e]/95 backdrop-blur-xl rounded-3xl border border-white/10 shadow-2xl animate-in slide-in-from-bottom-10 duration-500">
                            <div className="p-6">
                                <div className="text-center mb-6">
                                    <h3 className="text-lg font-bold text-white mb-2">分享好运</h3>
                                    <p className="text-xs text-white/50">传递你的幸运给朋友</p>
                                </div>
                                
                                <div className="space-y-4">
                                    <button onClick={shareToWechat} className="w-full bg-[#07c160] hover:bg-[#06a050] text-white py-3 rounded-xl font-bold text-sm flex items-center justify-center gap-2 transition-colors">
                                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                            <path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 0 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"/>
                                            <path d="M15 11c0 1.657-2.239 3-5 3s-5-1.343-5-3 2.239-3 5-3 5 1.343 5 3z"/>
                                        </svg>
                                        <span>分享到微信</span>
                                    </button>
                                    
                                    <button onClick={shareToMoment} className="w-full bg-[#07c160] hover:bg-[#06a050] text-white py-3 rounded-xl font-bold text-sm flex items-center justify-center gap-2 transition-colors">
                                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                            <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
                                            <path d="M8 12h8"/>
                                            <path d="M8 16h8"/>
                                            <path d="M10 8h4"/>
                                        </svg>
                                        <span>分享到朋友圈</span>
                                    </button>
                                </div>
                                
                                <button 
                                    onClick={() => setShowShareModal(false)}
                                    className="w-full mt-6 text-white/40 hover:text-white py-2 text-xs transition-colors"
                                >
                                    取消
                                </button>
                            </div>
                        </div>
                    </div>
                )}
            </>
        );
    }

    return null;
};