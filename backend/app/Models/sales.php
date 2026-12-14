<?php
// app/Models/Sales.php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Factories\HasFactory;

class Sales extends Model
{
    use HasFactory;

    protected $table = 'sales';
    protected $primaryKey = 'sales_id';
    public $timestamps = true;

    protected $fillable = [
        'cust_id',
        'tazkira_number',
        'sales_date',
        'total_sales',
        'discount',
        'net_sales',
        'sales_user',
        'total_paid',
    ];

    protected $casts = [
        'sales_date'  => 'date',
        'total_sales' => 'decimal:2',
        'discount'    => 'decimal:2',
        'net_sales'   => 'decimal:2',
        'total_paid'  => 'decimal:2',
    ];

    protected $appends = [
        'remaining_amount',
        'payment_status',
    ];

    /* ============================================================
     * محاسبه خودکار net_sales قبل از ذخیره
     * ============================================================ */
    protected static function booted(): void
    {
        static::saving(function (Sales $sale) {
            $sale->net_sales = (float) $sale->total_sales - (float) $sale->discount;
        });
    }

    /* ============================================================
     * روابط
     * ============================================================ */

    // ✅ رابطه مشتری متصل به جدول accounts
    public function customer()
    {
        return $this->belongsTo(\App\Models\Account::class, 'cust_id', 'id');
    }

    // آیتم‌های فروش
    public function items()
    {
        return $this->hasMany(SalesItem::class, 'sales_id', 'sales_id');
    }

    // کاربر فروشنده
    public function user()
    {
        return $this->belongsTo(User::class, 'sales_user', 'id');
    }

    /* ============================================================
     * Accessors
     * ============================================================ */

    // محاسبه باقی‌مانده
    public function getRemainingAmountAttribute(): float
    {
        return (float) $this->net_sales - (float) $this->total_paid;
    }

    // وضعیت پرداخت
    public function getPaymentStatusAttribute(): string
    {
        if ((float) $this->total_paid <= 0) {
            return 'پرداخت نشده';
        }

        if ((float) $this->total_paid < (float) $this->net_sales) {
            return 'پرداخت جزئی';
        }

        return 'پرداخت کامل شده';
    }
}