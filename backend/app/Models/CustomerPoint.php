<?php
// app/Models/CustomerPoint.php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class CustomerPoint extends Model
{
    protected $table = 'customer_points';
    protected $primaryKey = 'point_id';
    public $timestamps = true;

    protected $fillable = [
        'cust_id', 'sales_id', 'type', 'points', 'balance_after', 'description',
    ];

    protected $casts = [
        'points'        => 'decimal:2',
        'balance_after' => 'decimal:2',
    ];

    public function sale()
    {
        return $this->belongsTo(Sales::class, 'sales_id', 'sales_id');
    }

    public function customer()
    {
        return $this->belongsTo(Registration::class, 'cust_id', 'reg_id');
    }
}