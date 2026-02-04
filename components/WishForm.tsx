import React, { useState, useEffect } from 'react';
import { BLESSING_TEMPLATES } from '../constants';
import { X, User, Phone, Building2, Send, Sparkles, CheckCircle } from 'lucide-react';

interface WishFormProps {
  onConfirm: (data: { content: string; name: string; phone: string; company: string }) => void;
  onCancel: () => void;
}

export const WishForm: React.FC<WishFormProps> = ({ onConfirm, onCancel }) => {
  const [content, setContent] = useState('');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [company, setCompany] = useState('');
  const [hasSubmittedWish, setHasSubmittedWish] = useState(false);
  const [phoneError, setPhoneError] = useState('');

  // 从localStorage加载已保存的愿望
  useEffect(() => {
    const savedWish = localStorage.getItem('user_wish');
    if (savedWish) {
      try {
        const parsedWish = JSON.parse(savedWish);
        setContent(parsedWish.content || '');
        setName(parsedWish.name || '');
        setPhone(parsedWish.phone || '');
        setCompany(parsedWish.company || '');
        setHasSubmittedWish(true);
      } catch (error) {
        console.error('Failed to parse saved wish:', error);
      }
    }
  }, []);

  // 验证手机号码格式
  const validatePhone = (phoneNumber: string) => {
    const phoneRegex = /^1[3-9]\d{9}$/;
    if (!phoneNumber.trim()) {
      return '请输入手机号码';
    } else if (!phoneRegex.test(phoneNumber)) {
      return '请输入正确的手机号码';
    }
    return '';
  };

  // 处理手机号码输入变化
  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newPhone = e.target.value;
    setPhone(newPhone);
    setPhoneError(validatePhone(newPhone));
  };

  const isValid = content.trim() && name.trim() && phone.trim() && !phoneError;

  const handleSubmit = () => {
    // 提交前再次验证
    const error = validatePhone(phone);
    setPhoneError(error);
    
    if (isValid && !hasSubmittedWish && !error) {
      // 保存愿望到localStorage
      localStorage.setItem('user_wish', JSON.stringify({ content, name, phone, company }));
      localStorage.setItem('has_submitted_wish', 'true');
      setHasSubmittedWish(true);
      onConfirm({ content, name, phone, company });
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center px-4 animate-in fade-in zoom-in-95 duration-300">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onCancel} />
      
      {/* Modern Glass Card */}
      <div className="relative w-full max-w-sm glass-panel rounded-[32px] overflow-hidden flex flex-col p-6 shadow-2xl">
        
        {/* Header */}
        <div className="flex justify-between items-center mb-6">
            <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-neon-red to-neon-orange flex items-center justify-center shadow-lg">
                    <Sparkles size={16} className="text-white" />
                </div>
                <h2 className="text-xl font-bold text-white">许下心愿</h2>
            </div>
            <button onClick={onCancel} className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors">
                <X size={18} className="text-white/80" />
            </button>
        </div>

        {/* Input Area */}
        <div className="space-y-4">
            <div className="relative">
                <textarea
                    value={content}
                    onChange={(e) => setContent(e.target.value)}
                    placeholder="写下你2025年的美好愿望..."
                    maxLength={30}
                    disabled={hasSubmittedWish}
                    className={`w-full h-28 bg-black/20 rounded-2xl p-4 text-white placeholder-white/30 border ${hasSubmittedWish ? 'border-green-500/50' : 'border-white/10 focus:border-neon-red/50 focus:ring-2 focus:ring-neon-red/20'} outline-none resize-none transition-all`}
                />
                {hasSubmittedWish && (
                    <div className="absolute top-3 right-3 flex items-center gap-1 text-green-400 text-xs">
                        <CheckCircle size={14} />
                        <span>已提交</span>
                    </div>
                )}
                <div className="absolute bottom-3 right-3 text-xs text-white/30">{content.length}/30</div>
            </div>

            {/* Quick Tags */}
            {!hasSubmittedWish && (
                <div className="flex flex-wrap gap-2">
                    {BLESSING_TEMPLATES.slice(0, 4).map((text, idx) => (
                        <button
                            key={idx}
                            onClick={() => setContent(text)}
                            className="px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs text-white/70 hover:bg-neon-red/20 hover:text-white hover:border-neon-red/30 transition-all"
                        >
                            {text}
                        </button>
                    ))}
                </div>
            )}

            {/* Form Fields */}
            <div className="space-y-3 pt-2">
                <div className="flex items-center gap-3 bg-white/5 rounded-xl px-4 py-3 border border-white/10 focus-within:border-white/30 transition-colors">
                    <User size={18} className="text-neon-orange" />
                    <input 
                        type="text" 
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="您的称呼"
                        disabled={hasSubmittedWish}
                        className="bg-transparent w-full text-sm text-white placeholder-white/30 outline-none"
                    />
                </div>
                <div className="flex flex-col gap-1">
                    <div className="flex items-center gap-3 bg-white/5 rounded-xl px-4 py-3 border border-white/10 focus-within:border-white/30 transition-colors">
                        <Phone size={18} className="text-neon-orange" />
                        <input 
                            type="tel" 
                            value={phone}
                            onChange={handlePhoneChange}
                            placeholder="手机号码 (用于兑奖)"
                            disabled={hasSubmittedWish}
                            className="bg-transparent w-full text-sm text-white placeholder-white/30 outline-none"
                        />
                    </div>
                    {phoneError && (
                        <p className="text-xs text-red-400 ml-10">{phoneError}</p>
                    )}
                </div>
                <div className="flex items-center gap-3 bg-white/5 rounded-xl px-4 py-3 border border-white/10 focus-within:border-white/30 transition-colors">
                    <Building2 size={18} className="text-white/40" />
                    <input 
                        type="text" 
                        value={company}
                        onChange={(e) => setCompany(e.target.value)}
                        placeholder="公司名称 (选填)"
                        disabled={hasSubmittedWish}
                        className="bg-transparent w-full text-sm text-white placeholder-white/30 outline-none"
                    />
                </div>
            </div>
        </div>

        {/* Action Button */}
        {!hasSubmittedWish ? (
            <button
                onClick={handleSubmit}
                disabled={!isValid}
                className="w-full mt-6 bg-btn-gradient text-white font-bold py-3.5 rounded-2xl shadow-lg shadow-neon-red/30 active:scale-95 transition-all disabled:opacity-50 disabled:grayscale flex items-center justify-center gap-2"
            >
                <span>放飞愿望</span>
                <Send size={18} />
            </button>
        ) : (
            <div className="w-full mt-6 bg-green-500/20 border border-green-500/30 rounded-2xl p-4 flex items-center justify-center gap-2">
                <CheckCircle size={18} className="text-green-400" />
                <span className="text-green-400 text-sm font-medium">您已经许下了心愿，感谢参与！</span>
            </div>
        )}

      </div>
    </div>
  );
};