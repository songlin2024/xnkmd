<?php
namespace app\controller\api;

use app\BaseController;
use app\model\Award;
use app\model\Prize;
use think\response\Json;

class Lottery extends BaseController
{
    /**
     * 执行抽奖
     * @return Json
     */
    public function draw(): Json
    {
        try {
            $data = $this->request->post();
            
            // 验证数据
            if (empty($data['lantern_id'])) {
                return json([
                    'code' => 400,
                    'message' => '缺少必要参数',
                    'data' => null
                ]);
            }
            
            // 获取所有可用奖品
            $prizes = Prize::where('status', 1)->select();
            
            if (empty($prizes)) {
                return json([
                    'code' => 400,
                    'message' => '暂无可用奖品',
                    'data' => null
                ]);
            }
            
            // 计算总概率
            $totalProbability = 0;
            foreach ($prizes as $prize) {
                $totalProbability += $prize->probability;
            }
            
            // 处理总概率为0的情况
            if ($totalProbability <= 0) {
                // 如果总概率为0，表示没有可中奖的奖品，返回未中奖
                return json([
                    'code' => 200,
                    'message' => 'success',
                    'data' => [
                        'prize' => [
                            'id' => '0',
                            'name' => '谢谢参与',
                            'description' => '继续努力，下次好运！',
                            'icon' => '🎁'
                        ],
                        'award_id' => null
                    ]
                ]);
            } else {
                // 生成随机数
                $random = mt_rand(1, $totalProbability);
                
                // 根据概率计算中奖奖品
                $currentProbability = 0;
                $winningPrize = null;
                
                foreach ($prizes as $prize) {
                    $currentProbability += $prize->probability;
                    if ($random <= $currentProbability) {
                        $winningPrize = $prize;
                        break;
                    }
                }
            }
            
            if (!$winningPrize) {
                return json([
                    'code' => 400,
                    'message' => '抽奖失败，请重试',
                    'data' => null
                ]);
            }
            
            // 检查奖品库存
            if ($winningPrize->stock <= 0) {
                return json([
                    'code' => 400,
                    'message' => '该奖品已被抽完',
                    'data' => null
                ]);
            }
            
            // 减少奖品库存
            $winningPrize->stock -= 1;
            $winningPrize->save();
            
            // 记录中奖信息
            $award = new Award();
            $award->lantern_id = $data['lantern_id']; // 使用lantern_id关联用户信息
            $award->prize_id = $winningPrize->id;
            $award->status = 0; // 初始状态为待领奖
            $award->save();
            
            // 获取奖品图标
            $icon = $this->getPrizeIcon($winningPrize);
            
            return json([
                'code' => 200,
                'message' => 'success',
                'data' => [
                    'prize' => [
                        'id' => $winningPrize->id,
                        'name' => $winningPrize->name,
                        'description' => $winningPrize->description,
                        'icon' => $icon
                    ],
                    'award_id' => $award->id
                ]
            ]);
        } catch (\Exception $e) {
            return json([
                'code' => 500,
                'message' => '服务器内部错误：' . $e->getMessage(),
                'data' => null
            ]);
        }
    }
    
    /**
     * 获取奖品图标
     * @param Prize $prize
     * @return string
     */
    private function getPrizeIcon($prize): string
    {
        // 如果有cover字段，使用cover作为图标
        if (!empty($prize->cover)) {
            return $prize->cover;
        }
        
        // 根据奖品名称返回默认图标
        $iconMap = [
            '红包' => '🧧',
            '优惠券' => '🎫',
            '实物奖品' => '🎁',
            '积分' => '⭐',
            '企业服务' => '🏢'
        ];
        
        return $iconMap[$prize->name] ?? '🎁';
    }
}