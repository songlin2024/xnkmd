import { Wish, Prize } from './types';

export const MOCK_WISHES: Wish[] = [
  { id: '1', content: '愿家人身体健康，平平安安', author: '张**', timestamp: Date.now() },
  { id: '2', content: '2025年业绩翻倍！', author: '李总', timestamp: Date.now() },
  { id: '3', content: '希望能考上理想的大学', author: '小王', timestamp: Date.now() },
  { id: '4', content: '世界和平', author: 'W**', timestamp: Date.now() },
  { id: '5', content: '工作顺利，升职加薪', author: '陈**', timestamp: Date.now() },
  { id: '6', content: '找到另一半', author: '刘*', timestamp: Date.now() },
  { id: '7', content: '公司上市', author: '赵**', timestamp: Date.now() },
  { id: '8', content: '身体健康', author: '孙*', timestamp: Date.now() },
];

export const PRIZES: Prize[] = [
  { id: 'p1', name: '88元现金红包', icon: '🧧', type: 'money' },
  { id: 'p2', name: '精美孔明灯挂件', icon: '🏮', type: 'gift' },
  { id: 'p3', name: '5元话费券', icon: '🎫', type: 'coupon' },
  { id: 'p4', name: '祝福签', icon: '📜', type: 'gift' },
];

export const BLESSING_TEMPLATES = [
  "身体健康，万事如意",
  "财源滚滚，事业有成",
  "学业进步，金榜题名",
  "阖家欢乐，幸福美满",
  "心想事成，好运连连"
];