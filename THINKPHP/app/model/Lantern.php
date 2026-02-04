<?php
namespace app\model;

use think\Model;

class Lantern extends Model
{
    protected $table = 'lantern';
    protected $pk = 'id';
    protected $autoWriteTimestamp = true;
    protected $createTime = 'created_at';
    protected $updateTime = 'updated_at';
    
    protected $schema = [
        'id'          => 'int',
        'user_id'     => 'int',
        'content'     => 'string',
        'name'        => 'string',
        'phone'       => 'string',
        'company'     => 'string',
        'status'      => 'int',
        'created_at'  => 'datetime',
        'updated_at'  => 'datetime'
    ];
    

}
