<?php
namespace app\controller\admin;

use app\controller\admin\AdminBase;
use think\facade\Env;

class Index extends AdminBase
{
    public function index()
    {
        // 尝试多种方式获取根路径
        $rootPath1 = Env::get('root_path');
        $rootPath2 = $_SERVER['DOCUMENT_ROOT'] ?? '';
        $currentDir = __DIR__;
        $projectRoot = realpath($currentDir . DIRECTORY_SEPARATOR . '..' . DIRECTORY_SEPARATOR . '..' . DIRECTORY_SEPARATOR . '..');
        
        // 调试信息
        error_log('Env::get("root_path"): ' . $rootPath1);
        error_log('$_SERVER["DOCUMENT_ROOT"]: ' . $rootPath2);
        error_log('__DIR__: ' . $currentDir);
        error_log('计算的项目根目录: ' . $projectRoot);
        
        // 使用计算的项目根目录
        $filePath = $projectRoot . DIRECTORY_SEPARATOR . 'public' . DIRECTORY_SEPARATOR . 'admin.html';
        error_log('最终文件路径: ' . $filePath);
        error_log('文件是否存在: ' . (file_exists($filePath) ? '是' : '否'));
        
        if (file_exists($filePath)) {
            $html = file_get_contents($filePath);
            return $html;
        } else {
            // 如果文件不存在，返回错误信息
            return '错误: 找不到 admin.html 文件，路径: ' . $filePath;
        }
    }
}
