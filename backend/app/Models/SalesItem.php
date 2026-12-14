<?php
// app/Models/SalesItem.php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class SalesItem extends Model
{
    use HasFactory;

    protected $table = 'sales_items';
    protected $primaryKey = 'sales_it_id';
    public $timestamps = true;

    protected $fillable = [
        'sales_id',
        'med_id',
        'supplier_id',
        'category_id',
        'type',
        'quantity',
        'unit_sales',
        'total_sales',
        'exp_date',
    ];

    protected $casts = [
        'quantity'    => 'integer',
        'unit_sales'  => 'decimal:2',
        'total_sales' => 'decimal:2',
        'exp_date'    => 'date',
    ];

    // 👇 نام قلم و واحد همیشه در JSON
    protected $with = ['medication.unit'];
    protected $appends = ['med_name', 'unit_name', 'unit_symbol'];

    /* ============================================================
     * محاسبه خودکار total_sales قبل از ذخیره
     * ============================================================ */
    protected static function booted(): void
    {
        static::saving(function (SalesItem $item) {
            $item->total_sales = (float) $item->quantity * (float) $item->unit_sales;
        });
    }

    /* ============================================================
     * Accessors
     * ============================================================ */
    public function getMedNameAttribute(): ?string
    {
        return $this->medication?->gen_name;
    }

    public function getUnitNameAttribute(): ?string
    {
        return $this->medication?->unit?->name;
    }

    public function getUnitSymbolAttribute(): ?string
    {
        return $this->medication?->unit?->symbol;
    }

    /* ============================================================
     * روابط
     * ============================================================ */

    // ارتباط با فروش
    public function sale(): BelongsTo
    {
        return $this->belongsTo(Sales::class, 'sales_id', 'sales_id');
    }

    // ارتباط با دوا / قلم
    public function medication(): BelongsTo
    {
        return $this->belongsTo(Medication::class, 'med_id', 'med_id');
    }

    // ارتباط با تأمین‌کننده از جدول registrations
    public function supplier(): BelongsTo
    {
        return $this->belongsTo(Registrations::class, 'supplier_id', 'reg_id');
    }

    // ارتباط با کتگوری
    public function category(): BelongsTo
    {
        return $this->belongsTo(Category::class, 'category_id', 'category_id');
    }

    // ارتباط با استاک (نسخه اصلاح‌شده)
    public function stock(): BelongsTo
    {
        return $this->belongsTo(Stock::class, 'med_id', 'med_id');
    }

    /* ============================================================
     * متد کمکی برای گرفتن type از stock
     * ============================================================ */
    public function getTypeFromStockAttribute(): ?string
    {
        if (!$this->med_id) {
            return $this->type;
        }

        $stock = Stock::query()
            ->where('med_id', $this->med_id)
            ->where('supplier_id', $this->supplier_id)
            ->first();

        return $stock->type ?? $this->type;
    }
}