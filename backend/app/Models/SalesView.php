<?php
// app/Models/SalesView.php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class SalesView extends Model
{
    /**
     * ✅ نام ویو در دیتابیس
     * ویوی view_sales_summary باید توسط migration ساخته شده باشد.
     */
    protected $table = 'view_sales_summary';

    /**
     * ✅ ویو یک ستون id دارد (journal id)
     */
    protected $primaryKey = 'id';

    /**
     * ✅ ویو auto-increment ندارد
     */
    public $incrementing = false;

    /**
     * ✅ نوع کلید عددی است
     */
    protected $keyType = 'int';

    /**
     * ✅ ویو timestamps ندارد
     */
    public $timestamps = false;

    /**
     * ✅ ویو فقط خواندنی است — همه ستون‌ها mass-assignable
     */
    protected $guarded = [];

    /**
     * ✅ تبدیل خودکار انواع داده
     */
    protected $casts = [
        'id'                => 'integer',
        'journal_date'      => 'string',
        'amount'            => 'float',
        'total_sales'       => 'float',
        'discount'          => 'float',
        'net_sales'         => 'float',
        'total_paid'        => 'float',
        'remaining_amount'  => 'float',
        'ref_id'            => 'integer',
        'reg_id'            => 'integer',
        'patient_id'        => 'integer',
        'doc_id'            => 'integer',
        'cust_id'           => 'integer',
        'user_id'           => 'integer',
    ];

    /*
    |--------------------------------------------------------------------------
    | Relations
    |--------------------------------------------------------------------------
    */

    public function customer()
    {
        // مشتری از جدول registrations
        return $this->belongsTo(Registrations::class, 'cust_id', 'reg_id');
    }

    public function doctor()
    {
        // داکتر از جدول users
        return $this->belongsTo(User::class, 'doc_id', 'id');
    }

    public function medication()
    {
        // دوا از جدول medications
        return $this->belongsTo(Medication::class, 'ref_id', 'med_id');
    }

    public function user()
    {
        // کاربری که ژورنال را ایجاد کرد
        return $this->belongsTo(User::class, 'user_id', 'id');
    }

    public function registration()
    {
        return $this->belongsTo(Registrations::class, 'reg_id', 'reg_id');
    }

    public function patient()
    {
        return $this->belongsTo(Patient::class, 'patient_id', 'id');
    }
}