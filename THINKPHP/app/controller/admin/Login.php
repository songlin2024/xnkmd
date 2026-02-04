<?php
namespace app\controller\admin;

use app\BaseController;
use think\facade\Request;
use think\facade\Session;

class Login extends BaseController
{
    public function index()
    {
        // 直接返回登录表单HTML，避免View::fetch可能的问题
        $html = <<<EOF
<!DOCTYPE html>
<html lang="zh-CN">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>后台登录</title>
    <style>
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }
        
        body {
            font-family: Arial, sans-serif;
            background-color: #f5f5f5;
            display: flex;
            justify-content: center;
            align-items: center;
            height: 100vh;
        }
        
        .login-container {
            background-color: #fff;
            padding: 40px;
            border-radius: 8px;
            box-shadow: 0 2px 10px rgba(0,0,0,0.1);
            width: 100%;
            max-width: 400px;
        }
        
        h1 {
            text-align: center;
            margin-bottom: 30px;
            color: #333;
        }
        
        .form-group {
            margin-bottom: 20px;
        }
        
        .form-group label {
            display: block;
            margin-bottom: 8px;
            font-weight: bold;
            color: #555;
        }
        
        .form-group input {
            width: 100%;
            padding: 10px;
            border: 1px solid #ddd;
            border-radius: 4px;
            font-size: 16px;
        }
        
        .form-group input:focus {
            outline: none;
            border-color: #4CAF50;
            box-shadow: 0 0 0 2px rgba(76, 175, 80, 0.2);
        }
        
        .btn {
            width: 100%;
            padding: 12px;
            background-color: #4CAF50;
            color: white;
            border: none;
            border-radius: 4px;
            font-size: 16px;
            cursor: pointer;
            transition: background-color 0.3s;
        }
        
        .btn:hover {
            background-color: #45a049;
        }
        
        .error-message {
            color: #f44336;
            text-align: center;
            margin-bottom: 20px;
            padding: 10px;
            background-color: #ffebee;
            border-radius: 4px;
            display: none;
        }
    </style>
</head>
<body>
    <div class="login-container">
        <h1>后台管理登录</h1>
        <div class="error-message" id="error-message"></div>
        <form id="login-form">
            <div class="form-group">
                <label for="username">用户名</label>
                <input type="text" id="username" name="username" required>
            </div>
            <div class="form-group">
                <label for="password">密码</label>
                <input type="password" id="password" name="password" required>
            </div>
            <button type="submit" class="btn">登录</button>
        </form>
    </div>
    
    <script>
        console.log('登录页面加载完成');
        
        document.getElementById('login-form').addEventListener('submit', function(e) {
            e.preventDefault();
            console.log('登录表单提交');
            
            const username = document.getElementById('username').value;
            const password = document.getElementById('password').value;
            const errorMessage = document.getElementById('error-message');
            
            console.log('登录信息:', { username, password });
            
            fetch('/admin/login', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({ username: username, password: password })
            })
            .then(response => {
                console.log('登录请求响应状态:', response.status);
                console.log('登录请求响应头:', response.headers);
                return response.json();
            })
            .then(data => {
                console.log('登录响应数据:', data);
                if (data.code === 1) {
                    console.log('登录成功，跳转到后台管理页面');
                    // 直接跳转到后台管理页面，暂时绕过 Session 验证
                    window.location.href = '/admin/index';
                } else {
                    errorMessage.textContent = data.msg;
                    errorMessage.style.display = 'block';
                }
            })
            .catch(error => {
                console.error('登录请求错误:', error);
                errorMessage.textContent = '登录失败，请稍后重试';
                errorMessage.style.display = 'block';
            });
        });
    </script>
</body>
</html>
EOF;
        return $html;
    }
    
    public function login()
    {
        $data = Request::only(['username', 'password']);
        // 这里简化处理，实际应该从数据库验证
        if ($data['username'] === 'admin' && $data['password'] === '123456') {
            // 清除旧的 Session
            Session::clear();
            // 设置新的 Session
            Session::set('admin', $data['username']);
            // 验证 Session 是否设置成功
            $hasSession = Session::has('admin');
            $sessionValue = Session::get('admin');
            
            // 输出详细的调试信息
            error_log('=== 登录成功调试信息 ===');
            error_log('用户名: ' . $data['username']);
            error_log('Session设置: ' . ($hasSession ? '是' : '否'));
            error_log('Session值: ' . $sessionValue);
            error_log('Session ID: ' . Session::getId());
            error_log('Session 所有数据: ' . json_encode(Session::all()));
            
            return json(['code' => 1, 'msg' => '登录成功', 'url' => '/admin/index', 'session' => ['has' => $hasSession, 'value' => $sessionValue, 'id' => Session::getId()]]);
        } else {
            error_log('=== 登录失败调试信息 ===');
            error_log('用户名: ' . $data['username']);
            error_log('密码: ' . $data['password']);
            return json(['code' => 0, 'msg' => '用户名或密码错误']);
        }
    }
    
    public function logout()
    {
        Session::delete('admin');
        return redirect('/admin/login');
    }
}
