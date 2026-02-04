import { Wish, Prize } from '../types';

// Always use absolute URL since CORS headers are now configured on the backend
const API_BASE_URL = 'https://h5admin.kct.cn/api';

/**
 * 统一的API请求函数
 */
async function request<T>(url: string, options: RequestInit = {}): Promise<T> {
  try {
    const response = await fetch(`${API_BASE_URL}${url}`, {
      ...options,
      headers: {
        'Content-Type': 'application/json',
        ...options.headers,
      },
    });

    const data = await response.json();

    if (data.code !== 200) {
      throw new Error(data.message || '请求失败');
    }

    return data.data;
  } catch (error) {
    console.error('API请求错误:', error);
    throw error;
  }
}

/**
 * 愿望相关API
 */
export const wishApi = {
  /**
   * 获取愿望列表
   */
  getWishes: async (): Promise<Wish[]> => {
    return request<Wish[]>('/wishes');
  },

  /**
   * 创建新愿望
   */
  createWish: async (data: {
    content: string;
    name: string;
    phone: string;
    company?: string;
  }): Promise<Wish> => {
    return request<Wish>('/wishes', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  },
};

/**
 * 奖品相关API
 */
export const prizeApi = {
  /**
   * 获取奖品列表
   */
  getPrizes: async (): Promise<Prize[]> => {
    return request<Prize[]>('/prizes');
  },
};

/**
 * 抽奖相关API
 */
export const lotteryApi = {
  /**
   * 执行抽奖
   */
  draw: async (data: {
    lantern_id: string;
  }): Promise<{
    prize: Prize;
    award_id: string;
  }> => {
    return request<{
      prize: Prize;
      award_id: string;
    }>('/lottery/draw', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  },
};

/**
 * 微信相关API
 */
export const wechatApi = {
  /**
   * 获取微信JS-SDK配置
   */
  getJsConfig: async (url: string): Promise<{
    appId: string;
    timestamp: number;
    nonceStr: string;
    signature: string;
  }> => {
    try {
      const response = await request<{
        appId: string;
        timestamp: number;
        nonceStr: string;
        signature: string;
      }>('/wechat/jsconfig', {
        method: 'POST',
        body: JSON.stringify({ url }),
      });
      
      return response;
    } catch (error) {
      throw error;
    }
  },
};
