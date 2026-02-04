<?php
namespace app\controller\admin;

use app\controller\admin\AdminBase;
use app\model\Prize;
use think\facade\Request;

class PrizeController extends AdminBase
{
    public function index()
    {
        try {
            $prizes = Prize::select();
            return json($prizes);
        } catch (\Exception $e) {
            return json(['error' => $e->getMessage()], 500);
        }
    }
    
    public function add()
    {
        try {
            // 直接从$_POST获取表单数据
            $data = [
                'name' => $_POST['name'] ?? '',
                'description' => $_POST['description'] ?? '',
                'stock' => $_POST['stock'] ?? 0,
                'probability' => $_POST['probability'] ?? 0,
                'status' => $_POST['status'] ?? 0
            ];
            
            // 验证数据
            if ($data['stock'] < 0) {
                return json(['error' => '库存不能为负数'], 400);
            }
            if ($data['probability'] < 0 || $data['probability'] > 100) {
                return json(['error' => '概率必须在0到100之间'], 400);
            }
            
            // 处理文件上传
            if (isset($_FILES['cover'])) {
                if ($_FILES['cover']['error'] === UPLOAD_ERR_OK) {
                    $file = $_FILES['cover'];
                    
                    // 验证文件类型（使用文件扩展名）
                    $allowedExtensions = ['jpg', 'jpeg', 'png', 'gif'];
                    $extension = strtolower(pathinfo($file['name'], PATHINFO_EXTENSION));
                    
                    if (in_array($extension, $allowedExtensions)) {
                        // 验证文件大小
                        if ($file['size'] <= 2048000) { // 2MB
                            // 使用绝对路径
                            $uploadDir = __DIR__ . '/../../../public/uploads/prize/';
                            
                            // 确保上传目录存在
                            if (!is_dir($uploadDir)) {
                                mkdir($uploadDir, 0777, true);
                            }
                            
                            // 生成唯一文件名
                            $newFileName = time() . '_' . rand(1000, 9999) . '.' . $extension;
                            $savePath = $uploadDir . $newFileName;
                            
                            // 保存文件
                            if (move_uploaded_file($file['tmp_name'], $savePath)) {
                                $data['cover'] = '/uploads/prize/' . $newFileName;
                            } else {
                                return json(['error' => '文件上传失败: 无法保存文件'], 500);
                            }
                        } else {
                            return json(['error' => '文件上传失败: 文件大小超过限制'], 500);
                        }
                    } else {
                        return json(['error' => '文件上传失败: 文件类型不允许'], 500);
                    }
                }
                // 当没有上传新文件时，跳过文件上传处理，只更新其他字段
            }
            
            $prize = Prize::create($data);
            return json($prize);
        } catch (\Exception $e) {
            return json(['error' => '服务器错误: ' . $e->getMessage()], 500);
        }
    }
    
    public function edit($id)
    {
        try {
            // 直接从$_POST获取表单数据
            $data = [
                'name' => $_POST['name'] ?? '',
                'description' => $_POST['description'] ?? '',
                'stock' => $_POST['stock'] ?? 0,
                'probability' => $_POST['probability'] ?? 0,
                'status' => $_POST['status'] ?? 0
            ];
            
            // 验证数据
            if ($data['stock'] < 0) {
                return json(['error' => '库存不能为负数'], 400);
            }
            if ($data['probability'] < 0 || $data['probability'] > 100) {
                return json(['error' => '概率必须在0到100之间'], 400);
            }
            
            // 处理文件上传
            if (isset($_FILES['cover'])) {
                if ($_FILES['cover']['error'] === UPLOAD_ERR_OK) {
                    $file = $_FILES['cover'];
                    
                    // 验证文件类型（使用文件扩展名）
                    $allowedExtensions = ['jpg', 'jpeg', 'png', 'gif'];
                    $extension = strtolower(pathinfo($file['name'], PATHINFO_EXTENSION));
                    
                    if (in_array($extension, $allowedExtensions)) {
                        // 验证文件大小
                        if ($file['size'] <= 2048000) { // 2MB
                            // 使用绝对路径
                            $uploadDir = __DIR__ . '/../../../public/uploads/prize/';
                            
                            // 确保上传目录存在
                            if (!is_dir($uploadDir)) {
                                mkdir($uploadDir, 0777, true);
                            }
                            
                            // 生成唯一文件名
                            $newFileName = time() . '_' . rand(1000, 9999) . '.' . $extension;
                            $savePath = $uploadDir . $newFileName;
                            
                            // 保存文件
                            if (move_uploaded_file($file['tmp_name'], $savePath)) {
                                $data['cover'] = '/uploads/prize/' . $newFileName;
                            } else {
                                return json(['error' => '文件上传失败: 无法保存文件'], 500);
                            }
                        } else {
                            return json(['error' => '文件上传失败: 文件大小超过限制'], 500);
                        }
                    } else {
                        return json(['error' => '文件上传失败: 文件类型不允许'], 500);
                    }
                }
                // 当没有上传新文件时，跳过文件上传处理，只更新其他字段
            }
            
            $prize = Prize::find($id);
            if ($prize) {
                $prize->save($data);
            }
            return json($prize);
        } catch (\Exception $e) {
            return json(['error' => '服务器错误: ' . $e->getMessage()], 500);
        }
    }
    
    public function delete($id)
    {
        $result = Prize::destroy($id);
        return json(['success' => $result > 0]);
    }
    
    public function read($id)
    {
        // 添加日志，检查方法是否被调用以及id参数的值
        error_log('Read method called with id: ' . $id);
        
        // 确保使用正确的id参数查询
        $prize = Prize::where('id', $id)->find();
        
        // 添加日志，检查查询结果
        error_log('Query result: ' . json_encode($prize));
        
        // 确保返回的是单个对象，而不是数组
        return json($prize);
    }
}
