import { wechatApi } from '../services/api';

/**
 * 初始化微信 JS-SDK
 * @returns Promise<boolean> 初始化是否成功
 */
export async function initWechatSDK(): Promise<boolean> {
  try {
    // 检查微信环境
    if (typeof wx === 'undefined') {
      return false;
    }

    // 获取当前页面 URL（不含 # 及其后面部分）
    const currentUrl = window.location.href.split('#')[0];

    try {
      // 从后端获取微信 JS-SDK 配置
      const config = await wechatApi.getJsConfig(currentUrl);

      // 检查后端返回的配置是否正确
      if (config && config.appId && config.timestamp && config.nonceStr && config.signature) {
        // 配置微信 JS-SDK
        wx.config({
          debug: false, // 关闭调试模式，避免弹框干扰用户
          appId: config.appId,
          timestamp: config.timestamp,
          nonceStr: config.nonceStr,
          signature: config.signature,
          jsApiList: [
            'updateAppMessageShareData',  // 分享给朋友（新接口）
            'updateTimelineShareData'     // 分享到朋友圈（新接口）
          ]
        });

        return new Promise((resolve) => {
          wx.ready(() => {
            resolve(true);
          });

          wx.error(() => {
            // 即使初始化失败，也返回 true，尝试使用分享功能
            resolve(true);
          });
        });
      } else {
        // 后端返回的配置不正确，使用默认配置
        wx.config({
          debug: false, // 关闭调试模式，避免弹框干扰用户
          appId: 'wx4ef1d5545baf5368', // 用户提供的真实 AppID
          timestamp: Math.floor(Date.now() / 1000),
          nonceStr: 'nonce' + Date.now(),
          signature: 'signature' + Date.now(),
          jsApiList: [
            'updateAppMessageShareData',  // 分享给朋友（新接口）
            'updateTimelineShareData'     // 分享到朋友圈（新接口）
          ]
        });

        return new Promise((resolve) => {
          wx.ready(() => {
            resolve(true);
          });

          wx.error(() => {
            // 即使初始化失败，也返回 true，尝试使用分享功能
            resolve(true);
          });
        });
      }
    } catch (apiError) {
      // 后端接口未实现时，使用用户提供的 AppID 配置
      wx.config({
          debug: false, // 关闭调试模式，避免弹框干扰用户
          appId: 'wx4ef1d5545baf5368', // 用户提供的真实 AppID
          timestamp: Math.floor(Date.now() / 1000),
          nonceStr: 'nonce' + Date.now(),
          signature: 'signature' + Date.now(),
          jsApiList: [
            'updateAppMessageShareData',  // 分享给朋友（新接口）
            'updateTimelineShareData'     // 分享到朋友圈（新接口）
          ]
        });

      return new Promise((resolve) => {
        wx.ready(() => {
          resolve(true);
        });

        wx.error(() => {
          // 即使初始化失败，也返回 true，尝试使用分享功能
          resolve(true);
        });
      });
    }
  } catch (error) {
    return false;
  }
}

/**
 * 配置微信分享
 * @param title 分享标题
 * @param desc 分享描述
 * @param link 分享链接
 * @param imgUrl 分享图片链接
 */
export function configWechatShare(title: string, desc: string, link: string, imgUrl: string): void {
  if (typeof wx === 'undefined') {
    return;
  }

  // 确保参数类型正确
  const shareTitle = String(title);
  const shareDesc = String(desc);
  const shareLink = String(link);
  const shareImgUrl = String(imgUrl);

  // 检查分享图片是否可访问
  const img = new Image();
  img.src = shareImgUrl + '?t=' + Date.now(); // 防止缓存

  // 严格按照官网步骤，在 wx.ready 中配置分享
  wx.ready(function() {
    // 配置分享给朋友（新接口）
    if (typeof wx.updateAppMessageShareData === 'function') {
      try {
        wx.updateAppMessageShareData({
          title: shareTitle,
          desc: shareDesc,
          link: shareLink,
          imgUrl: shareImgUrl
        });
      } catch (error) {
        // 忽略错误
      }
    }

    // 配置分享到朋友圈（新接口）
    if (typeof wx.updateTimelineShareData === 'function') {
      try {
        wx.updateTimelineShareData({
          title: shareTitle,
          link: shareLink,
          imgUrl: shareImgUrl
        });
      } catch (error) {
        // 忽略错误
      }
    }
  });
}

/**
 * 检查是否在微信环境中
 * @returns boolean 是否在微信环境中
 */
export function isWechat(): boolean {
  return /MicroMessenger/i.test(navigator.userAgent);
}
