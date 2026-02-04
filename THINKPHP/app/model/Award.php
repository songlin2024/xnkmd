<?php
namespace app\model;

use think\Model;

class Award extends Model
{
    protected $table = 'award';
    protected $pk = 'id';
    protected $autoWriteTimestamp = true;
    protected $createTime = 'created_at';
    protected $updateTime = 'updated_at';
    
    protected $schema = [
        'id'          => 'int',
        'lantern_id'  => 'int',
        'prize_id'    => 'int',
        'status'      => 'int',
        'created_at'  => 'datetime',
        'updated_at'  => 'datetime',
        'cover'       => 'string'
    ];
    
    public function lantern()
    {
        return $this->belongsTo(Lantern::class, 'lantern_id', 'id');
    }
    
    public function prize()
    {
        return $this->belongsTo(Prize::class, 'prize_id', 'id');
    }
}
