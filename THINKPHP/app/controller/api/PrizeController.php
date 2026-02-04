<?php
namespace app\controller\api;

use app\BaseController;
use think\response\Json;

class PrizeController extends BaseController
{
    /**
     * 获取奖品列表
     * @return Json
     */
    public function index(): Json
    {
        try {
            // 尝试从数据库获取奖品数据
            try {
                // 动态导入Prize模型，避免类名冲突
                $prizeModel = 'app\model\Prize';
                $prizes = $prizeModel::where('status', 1)->select();
                
                $result = [];
                foreach ($prizes as $prize) {
                    // 从数据库获取图标数据
                    // 直接使用cover字段作为图标
                    $icon = null;
                    if (isset($prize->cover) && !empty($prize->cover)) {
                        // 如果cover字段是图片路径，返回图片URL
                        $icon = $prize->cover;
                    } else {
                        // 如果没有cover字段，使用默认图标
                        $icon = $this->getPrizeIcon($prize->name);
                    }
                    
                    // 确保name字段存在且不为空
                    $name = isset($prize->name) && !empty($prize->name) ? $prize->name : '未命名奖品';
                    
                    $result[] = [
                        'id' => 'p' . $prize->id,
                        'name' => $name,
                        'icon' => $icon,
                        'type' => 'gift'
                    ];
                }
                
                // 如果数据库中没有奖品数据，返回默认奖品
                if (empty($result)) {
                    $result = [
                        ['id' => 'p1', 'name' => '88元现金红包', 'icon' => $this->getPrizeIcon('money'), 'type' => 'money'],
                        ['id' => 'p2', 'name' => '精美孔明灯挂件', 'icon' => $this->getPrizeIcon('gift'), 'type' => 'gift'],
                        ['id' => 'p3', 'name' => '5元话费券', 'icon' => $this->getPrizeIcon('coupon'), 'type' => 'coupon'],
                        ['id' => 'p4', 'name' => '祝福签', 'icon' => $this->getPrizeIcon('gift'), 'type' => 'gift']
                    ];
                }
            } catch (\Exception $dbError) {
                // 数据库操作失败时，使用默认奖品数据
                $result = [
                    ['id' => 'p1', 'name' => '88元现金红包', 'icon' => $this->getPrizeIcon('money'), 'type' => 'money'],
                    ['id' => 'p2', 'name' => '精美孔明灯挂件', 'icon' => $this->getPrizeIcon('gift'), 'type' => 'gift'],
                    ['id' => 'p3', 'name' => '5元话费券', 'icon' => $this->getPrizeIcon('coupon'), 'type' => 'coupon'],
                    ['id' => 'p4', 'name' => '祝福签', 'icon' => $this->getPrizeIcon('gift'), 'type' => 'gift']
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
     * 根据奖品类型获取图标
     * @param string|null $type
     * @return string
     */
    private function getPrizeIcon(?string $type): string
    {
        $iconMap = [
            'money' => '🧧',
            'gift' => '🏮',
            'coupon' => '🎫'
        ];
        
        return $iconMap[$type ?? 'gift'] ?? '📜';
    }
}
