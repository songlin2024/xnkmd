<?php
namespace app\model;

use think\Model;

class User extends Model
{
    protected $table = 'user';
    protected $pk = 'id';
    protected $autoWriteTimestamp = true;
    protected $createTime = 'created_at';
    protected $updateTime = 'updated_at';
    
    protected $schema = [
        'id'          => 'int',
        'username'    => 'string',
        'phone'       => 'string',
        'created_at'  => 'datetime',
        'updated_at'  => 'datetime'
    ];
    
    public function lanterns()
    {
        return $this->hasMany(Lantern::class, 'user_id', 'id');
    }
    
    public function awards()
    {
        return $this->hasMany(Award::class, 'user_id', 'id');
    }
}
