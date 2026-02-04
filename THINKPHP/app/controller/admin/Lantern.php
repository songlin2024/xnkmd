<?php
namespace app\controller\admin;

use app\controller\admin\AdminBase;
use app\model\Lantern as LanternModel;
use think\facade\Db;
use think\facade\Request;

class Lantern extends AdminBase
{
    public function index()
    {
        $lanterns = LanternModel::select();
        return json($lanterns);
    }
    
    public function pending()
    {
        // 增加调试信息
        error_log('开始查询待审核的灯笼');
        
        // 使用原生SQL语句确保条件生效
        $lanterns = Db::query('SELECT * FROM lantern WHERE status = ?', [0]);
        
        // 增加调试信息
        error_log('查询到 ' . count($lanterns) . ' 个待审核的灯笼');
        
        return json($lanterns);
    }
    
    public function approve($id)
    {
        $lantern = LanternModel::find($id);
        if ($lantern) {
            $lantern->status = 1;
            $lantern->save();
        }
        return json($lantern);
    }
    
    public function reject($id)
    {
        $lantern = LanternModel::find($id);
        if ($lantern) {
            $lantern->status = 2;
            $lantern->save();
        }
        return json($lantern);
    }
    
    public function read($id)
    {
        $lantern = LanternModel::find($id);
        return json($lantern);
    }
}
