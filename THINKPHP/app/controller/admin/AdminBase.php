<?php
namespace app\controller\admin;

use app\BaseController;
use think\facade\Session;
use think\response\Redirect;

class AdminBase extends BaseController
{
    public function initialize()
    {
        parent::initialize();
        
        // 输出详细的Session调试信息
        error_log('=== AdminBase 初始化调试信息 ===');
        error_log('Session是否存在admin键: ' . (Session::has('admin') ? '是' : '否'));
        error_log('Session值: ' . Session::get('admin'));
        error_log('Session ID: ' . Session::getId());
        error_log('Session 所有数据: ' . json_encode(Session::all()));
        error_log('当前请求URL: ' . $_SERVER['REQUEST_URI'] ?? '');
        error_log('当前控制器: ' . __CLASS__);
        error_log('当前方法: ' . __FUNCTION__);
        
        // 添加后台登录验证逻辑
        if (!Session::has('admin')) {
            error_log('=== 未登录，准备重定向 ===');
            // 如果没有登录，重定向到登录页面
            return redirect('/admin/login');
        } else {
            error_log('=== 已登录，继续执行 ===');
        }
    }
}
