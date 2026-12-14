<?php
// app/Services/CostService.php

namespace App\Services;

use Illuminate\Support\Facades\DB;

class CostService
{
    /**
     * قیمت خرید فی واحد — میانگین وزنی از همه خریدها
     * (مجموع مبلغ خرید ÷ مجموع تعداد خرید)
     */
    public static function getWeightedAverageCost(int $itemId, ?int $supplierId = null): float
    {
        $q = DB::table('parchaseitems')
            ->where('med_id', $itemId)
            ->where('quantity', '>', 0);

        if ($supplierId) {
            $q->where('supplier_id', $supplierId);
        }

        $sumQty   = (float) $q->sum('quantity');
        $sumTotal = (float) $q->sum('total_price');

        if ($sumQty <= 0) {
            // اگر خریدی ثبت نشده، آخرین قیمت خرید را بده
            $last = DB::table('parchaseitems')
                ->where('med_id', $itemId)
                ->orderByDesc('parchase_it_id')
                ->value('unit_price');
            return (float) ($last ?? 0);
        }

        return $sumTotal / $sumQty;
    }

    /**
     * قیمت آخرین خرید (اگر بخواهید به‌جای میانگین استفاده کنید)
     */
    public static function getLastCost(int $itemId, ?int $supplierId = null): float
    {
        $q = DB::table('parchaseitems')->where('med_id', $itemId);
        if ($supplierId) {
            $q->where('supplier_id', $supplierId);
        }
        return (float) ($q->orderByDesc('parchase_it_id')->value('unit_price') ?? 0);
    }
}