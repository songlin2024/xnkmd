<?php
// +----------------------------------------------------------------------
// | ThinkPHP [ WE CAN DO IT JUST THINK ]
// +----------------------------------------------------------------------
// | Copyright (c) 2006~2018 http://thinkphp.cn All rights reserved.
// +----------------------------------------------------------------------
// | Licensed ( http://www.apache.org/licenses/LICENSE-2.0 )
// +----------------------------------------------------------------------
// | Author: liu21st <liu21st@gmail.com>
// +----------------------------------------------------------------------

use think\facade\Route;

Route::get('think', function () {
    return 'hello,ThinkPHP6!';
});

Route::get('hello/:name', 'index/hello');

// 前端API路由
Route::get('api/wishes', 'api.Wish/index');
Route::post('api/wishes', 'api.Wish/save');
Route::get('api/prizes', 'api.PrizeController/index');
Route::post('api/lottery/draw', 'api.Lottery/draw');
// 微信 JS-SDK 配置路由
Route::post('api/wechat/jsconfig', 'api.Wechat/jsconfig');

// 后台管理路由
// 登录相关路由
Route::get('admin/login', 'admin.Login/index');
Route::post('admin/login', 'admin.Login/login');
Route::get('admin/login/logout', 'admin.Login/logout');

// 后台功能路由
Route::get('admin/index', 'admin.Index/index');
// 带参数的路由应该放在前面，避免被无参数路由匹配
Route::get('admin/prize/:id', 'admin.PrizeController/read');
Route::post('admin/prize/:id/edit', 'admin.PrizeController/edit');
Route::delete('admin/prize/:id/delete', 'admin.PrizeController/delete');
// 无参数路由放在后面
Route::get('admin/prize', 'admin.PrizeController/index');
Route::post('admin/prize/add', 'admin.PrizeController/add');
Route::get('admin/lantern/pending', 'admin.Lantern/pending');
Route::get('admin/lantern/:id', 'admin.Lantern/read');
Route::get('admin/lantern', 'admin.Lantern/index');
Route::post('admin/lantern/:id/approve', 'admin.Lantern/approve');
Route::post('admin/lantern/:id/reject', 'admin.Lantern/reject');
Route::get('admin/award', 'admin.Award/index');
Route::get('admin/award/:id', 'admin.Award/read');
