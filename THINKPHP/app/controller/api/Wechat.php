<?php
namespace app\controller\api;

use app\BaseController;
use think\response\Json;

class Wechat extends BaseController
{
    /**
     * 获取微信 JS-SDK 配置
     * @return Json
     */
    public function jsconfig(): Json
    {
        try {
            // 获取请求参数
            $data = $this->request->post();
            $url = isset($data['url']) ? $data['url'] : '';
            
            if (!$url) {
                return json([
                    'code' => 400,
                    'message' => '缺少 URL 参数',
                    'data' => null
                ]);
            }
            
            // 公众号配置（从环境变量读取）
            $appId = env('WECHAT_APPID', 'wx4ef1d5545baf5368');
            $appSecret = env('WECHAT_APPSECRET', '7e9c0879ef99bd84f0d0f1ef010b9713');
            
            if (!$appSecret) {
                return json([
                    'code' => 500,
                    'message' => '微信 AppSecret 未配置',
                    'data' => null
                ]);
            }
            
            // 生成微信 JS-SDK 配置
            $config = $this->getWechatJsConfig($appId, $appSecret, $url);
            
            if ($config && !isset($config['error'])) {
                return json([
                    'code' => 200,
                    'message' => 'success',
                    'data' => $config
                ]);
            } else {
                $errorMessage = $config['error'] ?? '获取微信配置失败';
                return json([
                    'code' => 500,
                    'message' => $errorMessage,
                    'data' => [
                        'debug' => array_merge(
                            [
                                'appId' => $appId,
                                'appSecret' => substr($appSecret, 0, 8) . '...',
                                'url' => $url,
                                'timestamp' => time(),
                                'nonceStr' => $this->createNonceStr()
                            ],
                            $config['debug'] ?? []
                        )
                    ]
                ]);
            }
        } catch (\Exception $e) {
            return json([
                'code' => 500,
                'message' => '服务器内部错误：' . $e->getMessage(),
                'data' => null
            ]);
        }
    }
    
    /**
     * 生成微信 JS-SDK 配置
     * @param string $appId
     * @param string $appSecret
     * @param string $url
     * @return array|null
     */
    private function getWechatJsConfig(string $appId, string $appSecret, string $url): ?array
    {
        try {
            // 1. 获取 access_token
            $accessTokenResult = $this->getAccessToken($appId, $appSecret);
            if (isset($accessTokenResult['error'])) {
                error_log('获取 access_token 失败: ' . $accessTokenResult['error']);
                return [
                    'error' => '获取 access_token 失败: ' . $accessTokenResult['error'],
                    'debug' => $accessTokenResult['debug'] ?? []
                ];
            }
            
            $accessToken = $accessTokenResult['access_token'];
            
            // 2. 获取 jsapi_ticket
            $jsapiTicketResult = $this->getJsapiTicket($accessToken);
            if (isset($jsapiTicketResult['error'])) {
                error_log('获取 jsapi_ticket 失败: ' . $jsapiTicketResult['error']);
                return [
                    'error' => '获取 jsapi_ticket 失败: ' . $jsapiTicketResult['error'],
                    'debug' => $jsapiTicketResult['debug'] ?? []
                ];
            }
            
            $jsapiTicket = $jsapiTicketResult['ticket'];
            
            // 3. 生成签名
            $timestamp = time();
            $nonceStr = $this->createNonceStr();
            
            // 签名参数
            $string1 = "jsapi_ticket={$jsapiTicket}&noncestr={$nonceStr}&timestamp={$timestamp}&url={$url}";
            $signature = sha1($string1);
            
            error_log('微信 JS-SDK 配置生成成功: ' . json_encode([
                'appId' => $appId,
                'timestamp' => $timestamp,
                'nonceStr' => $nonceStr,
                'signature' => $signature
            ]));
            
            return [
                'appId' => $appId,
                'timestamp' => $timestamp,
                'nonceStr' => $nonceStr,
                'signature' => $signature
            ];
        } catch (\Exception $e) {
            error_log('生成微信配置错误: ' . $e->getMessage());
            return [
                'error' => '生成微信配置错误: ' . $e->getMessage(),
                'debug' => [
                    'message' => $e->getMessage(),
                    'file' => $e->getFile(),
                    'line' => $e->getLine()
                ]
            ];
        }
    }
    
    /**
     * 获取 access_token
     * @param string $appId
     * @param string $appSecret
     * @return array
     */
    private function getAccessToken(string $appId, string $appSecret): array
    {
        try {
            $url = "https://api.weixin.qq.com/cgi-bin/token?grant_type=client_credential&appid={$appId}&secret={$appSecret}";
            error_log('获取 access_token 请求 URL: ' . $url);
            
            $response = file_get_contents($url);
            error_log('获取 access_token 响应: ' . $response);
            
            $data = json_decode($response, true);
            
            if (isset($data['errcode'])) {
                error_log('获取 access_token 错误: ' . $data['errmsg']);
                return [
                    'error' => $data['errmsg'],
                    'debug' => [
                        'errcode' => $data['errcode'],
                        'errmsg' => $data['errmsg'],
                        'url' => $url
                    ]
                ];
            }
            
            if (!isset($data['access_token'])) {
                return [
                    'error' => '响应中没有 access_token',
                    'debug' => [
                        'response' => $response,
                        'url' => $url
                    ]
                ];
            }
            
            return [
                'access_token' => $data['access_token'],
                'expires_in' => $data['expires_in'] ?? 7200
            ];
        } catch (\Exception $e) {
            error_log('获取 access_token 异常: ' . $e->getMessage());
            return [
                'error' => $e->getMessage(),
                'debug' => [
                    'message' => $e->getMessage(),
                    'file' => $e->getFile(),
                    'line' => $e->getLine()
                ]
            ];
        }
    }
    
    /**
     * 获取 jsapi_ticket
     * @param string $accessToken
     * @return array
     */
    private function getJsapiTicket(string $accessToken): array
    {
        try {
            $url = "https://api.weixin.qq.com/cgi-bin/ticket/getticket?access_token={$accessToken}&type=jsapi";
            error_log('获取 jsapi_ticket 请求 URL: ' . $url);
            
            $response = file_get_contents($url);
            error_log('获取 jsapi_ticket 响应: ' . $response);
            
            $data = json_decode($response, true);
            
            if (isset($data['errcode']) && $data['errcode'] != 0) {
                error_log('获取 jsapi_ticket 错误: ' . $data['errmsg']);
                return [
                    'error' => $data['errmsg'],
                    'debug' => [
                        'errcode' => $data['errcode'],
                        'errmsg' => $data['errmsg'],
                        'url' => $url
                    ]
                ];
            }
            
            if (!isset($data['ticket'])) {
                return [
                    'error' => '响应中没有 ticket',
                    'debug' => [
                        'response' => $response,
                        'url' => $url
                    ]
                ];
            }
            
            return [
                'ticket' => $data['ticket'],
                'expires_in' => $data['expires_in'] ?? 7200
            ];
        } catch (\Exception $e) {
            error_log('获取 jsapi_ticket 异常: ' . $e->getMessage());
            return [
                'error' => $e->getMessage(),
                'debug' => [
                    'message' => $e->getMessage(),
                    'file' => $e->getFile(),
                    'line' => $e->getLine()
                ]
            ];
        }
    }
    
    /**
     * 生成随机字符串
     * @param int $length
     * @return string
     */
    private function createNonceStr(int $length = 16): string
    {
        $chars = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
        $str = "";
        for ($i = 0; $i < $length; $i++) {
            $str .= substr($chars, mt_rand(0, strlen($chars) - 1), 1);
        }
        return $str;
    }
}
