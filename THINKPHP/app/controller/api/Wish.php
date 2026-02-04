<?php
namespace app\controller\api;

use app\BaseController;
use app\model\Lantern;
use think\response\Json;

class Wish extends BaseController
{
    /**
     * 获取愿望列表
     * @return Json
     */
    public function index(): Json
    {
        try {
            $wishes = Lantern::where('status', 1)->order('created_at', 'desc')->limit(15)->select();
            
            $result = [];
            foreach ($wishes as $wish) {
                $result[] = [
                    'id' => (string)$wish->id,
                    'content' => $wish->content,
                    'author' => '用户' . substr($wish->id, -4),
                    'phone' => $wish->phone,
                    'company' => $wish->company,
                    'timestamp' => strtotime($wish->created_at) * 1000
                ];
            }
            
            return json([
                'code' => 200,
                'message' => 'success',
                'data' => $result
            ]);
        } catch (\Exception $e) {
            return json([
                'code' => 500,
                'message' => '服务器内部错误',
                'data' => []
            ]);
        }
    }
    
    /**
     * 保存新愿望
     * @return Json
     */
    public function save(): Json
    {
        try {
            // 记录请求开始
            error_log('开始保存愿望');
            
            $data = $this->request->post();
            
            // 记录请求数据
            error_log('请求数据：' . json_encode($data));
            
            // 验证数据
            if (empty($data['content']) || empty($data['name']) || empty($data['phone'])) {
                error_log('缺少必要参数');
                return json([
                    'code' => 400,
                    'message' => '缺少必要参数',
                    'data' => null
                ]);
            }
            
            // 检查该手机号码是否已经许愿并完成抽奖
            $existingLantern = Lantern::where('phone', $data['phone'])->where('status', 1)->find();
            
            if ($existingLantern) {
                // 检查是否已经完成抽奖
                $existingAward = \app\model\Award::where('lantern_id', $existingLantern->id)->find();
                
                if ($existingAward) {
                    // 已经完成抽奖，返回之前的抽奖结果
                    $prize = \app\model\Prize::find($existingAward->prize_id);
                    
                    if ($prize) {
                        // 获取奖品图标
                        $icon = '';
                        if (!empty($prize->cover)) {
                            $icon = $prize->cover;
                        } else {
                            // 根据奖品名称返回默认图标
                            $iconMap = [
                                '红包' => '🧧',
                                '优惠券' => '🎫',
                                '实物奖品' => '🎁',
                                '积分' => '⭐',
                                '企业服务' => '🏢'
                            ];
                            $icon = $iconMap[$prize->name] ?? '🎁';
                        }
                        
                        return json([
                            'code' => 200,
                            'message' => '该手机号码已经许愿并完成抽奖',
                            'data' => [
                                'id' => (string)$existingLantern->id,
                                'content' => $existingLantern->content,
                                'author' => '用户' . substr($existingLantern->id, -4),
                                'phone' => $existingLantern->phone,
                                'company' => $existingLantern->company,
                                'timestamp' => strtotime($existingLantern->created_at) * 1000,
                                'prize' => [
                                    'id' => $prize->id,
                                    'name' => $prize->name,
                                    'description' => $prize->description,
                                    'icon' => $icon
                                ],
                                'award_id' => $existingAward->id
                            ]
                        ]);
                    }
                }
            }
            
            // 创建愿望
            $lantern = new Lantern();
            $lantern->content = $data['content'];
            $lantern->name = $data['name'];
            $lantern->phone = $data['phone'];
            $lantern->company = $data['company'] ?? '';
            $lantern->status = 0; // 设置为待审核状态
            $lantern->user_id = null; // 公共抽奖，不需要用户ID
            
            // 记录保存前的数据
            error_log('保存前的数据：' . json_encode($lantern->toArray()));
            
            // 保存愿望
            $saved = $lantern->save();
            
            // 记录保存结果
            error_log('保存结果：' . ($saved ? '成功' : '失败'));
            
            if (!$saved) {
                throw new \Exception('保存愿望失败');
            }
            
            // 检查保存后的数据
            $id = $lantern->id;
            error_log('保存后的ID：' . $id);
            
            $createdWish = Lantern::find($id);
            error_log('找到刚保存的数据：' . ($createdWish ? '是' : '否'));
            
            if (!$createdWish) {
                throw new \Exception('保存愿望失败：无法找到刚保存的数据');
            }
            
            // 记录找到的数据
            error_log('找到的数据：' . json_encode($createdWish->toArray()));
            
            return json([
                'code' => 200,
                'message' => 'success',
                'data' => [
                    'id' => (string)$lantern->id,
                    'content' => $lantern->content,
                    'author' => '用户' . substr($lantern->id, -4),
                    'phone' => $lantern->phone,
                    'company' => $lantern->company,
                    'timestamp' => strtotime($lantern->created_at) * 1000
                ]
            ]);
        } catch (\Exception $e) {
            // 记录错误信息
            error_log('保存愿望错误：' . $e->getMessage());
            error_log('错误堆栈：' . $e->getTraceAsString());
            
            return json([
                'code' => 500,
                'message' => '服务器内部错误：' . $e->getMessage(),
                'data' => null
            ]);
        }
    }
}
