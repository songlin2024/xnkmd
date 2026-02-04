import React from 'react';
import { X, ShieldCheck } from 'lucide-react';

interface RulesModalProps {
  onClose: () => void;
}

export const RulesModal: React.FC<RulesModalProps> = ({ onClose }) => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center px-6 animate-in fade-in duration-300">
      <div className="absolute inset-0 bg-black/80 backdrop-blur-md" onClick={onClose} />
      
      <div className="relative w-full max-w-sm glass-panel rounded-[32px] overflow-hidden flex flex-col max-h-[80vh]">
        {/* Header */}
        <div className="p-6 border-b border-white/10 flex justify-between items-center bg-white/5">
           <div className="flex items-center gap-3">
              <ShieldCheck className="text-neon-orange" size={24} />
              <h2 className="text-xl font-bold text-white">活动规则</h2>
           </div>
           <button onClick={onClose} className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center hover:bg-white/10">
             <X size={18} className="text-white/60" />
           </button>
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto text-white/80 space-y-6">
           <div className="space-y-4">
              <h3 className="text-base font-bold text-white">一、活动时间</h3>
              <p className="text-sm leading-relaxed">
                 2026年2月13日-2026年3月3日
              </p>
           </div>
           
           <div className="space-y-4">
              <h3 className="text-base font-bold text-white">二、活动介绍</h3>
              <p className="text-sm leading-relaxed">
                 用户可点击页面任意孔明灯查看他人新年愿望，也可以点击“开启祈福之旅”按钮许下自己的愿望。活动期间，每位用户仅限完成一次许愿。
              </p>
           </div>

           <div className="space-y-4">
              <h3 className="text-base font-bold text-white">三、注意事项</h3>
              <p className="text-sm leading-relaxed">
                 愿望内容需积极向上、健康正能量，严禁提交涉及暴力、色情、低俗、反动、诽谤、商业广告、恶意诋毁等违规内容。请用户发布前自行检查，确保内容合规，平台保留对违规内容的处置权利。
              </p>
           </div>

           <div className="space-y-4">
              <h3 className="text-base font-bold text-white">四、奖项设置</h3>
              <p className="text-sm leading-relaxed">
                 本次活动奖项有：
              </p>
              <ul className="list-decimal list-inside space-y-2 text-sm leading-relaxed ml-4">
               <li>巴厘岛7天双人游</li>
               <li>华为 Mate 70 Pro</li>
               <li>华为 MatePad Pro</li>
                 <li>投融对接</li>
                 <li>行业研讨会</li>
                 <li>商业计划书撰写指导</li>
                 <li>知识产权布局指导</li>
                 <li>政策解读活动</li>
                 <li>企业服务咨询</li>
                 <li>研发费用归集指导</li>
              </ul>
              <p className="text-sm leading-relaxed mt-4">
                 本活动最终解释权归成都科创通股份有限公司所有。
              </p>
           </div>

           <div className="pt-6 mt-2 border-t border-white/10 text-center">
              <button onClick={onClose} className="px-8 py-2 rounded-full bg-white/10 hover:bg-white/20 text-sm font-medium transition-colors">
                我了解了
              </button>
           </div>
        </div>
      </div>
    </div>
  );
};