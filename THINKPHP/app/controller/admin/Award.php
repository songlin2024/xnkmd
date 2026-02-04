<?php
namespace app\controller\admin;

use app\controller\admin\AdminBase;
use app\model\Award as AwardModel;

class Award extends AdminBase
{
    public function index()
    {
        $awards = AwardModel::with(['lantern', 'prize'])->select();
        return json($awards);
    }
    
    public function read($id)
    {
        $award = AwardModel::with(['lantern', 'prize'])->find($id);
        return json($award);
    }
}
