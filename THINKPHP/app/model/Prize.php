<?php
namespace app\model;

use think\Model;

class Prize extends Model
{
    protected $table = 'prize';
    protected $pk = 'id';
    protected $autoWriteTimestamp = true;
    protected $createTime = 'created_at';
    protected $updateTime = 'updated_at';
    
    protected $schema = [
        'id'          => 'int',
        'name'        => 'string',
        'description' => 'string',
        'stock'       => 'int',
        'probability' => 'float',
        'status'      => 'int',
        'cover'       => 'string',
        'created_at'  => 'datetime',
        'updated_at'  => 'datetime'
    ];
}
