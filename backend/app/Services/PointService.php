<?php
// app/Services/PointService.php

namespace App\Services;

use App\Models\CustomerPoint;
use App\Models\Account;
use Illuminate\Support\Facades\DB;

class PointService
{
    /**
     * موجودی فعلی امتیاز مشتری (از accounts)
     */
    public static function getBalance(int $custId): float
    {
        return (float) (Account::where('id', $custId)->value('points_balance') ?? 0);
    }

    /**
     * افزودن امتیاز (earn / carry)
     */
    public static function add(
        int $custId,
        float $points,
        ?int $salesId = null,
        string $type = 'earn',
        ?string $description = null
    ): float {
        if ($points == 0) {
            return self::getBalance($custId);
        }

        DB::beginTransaction();
        try {
            $account = Account::where('id', $custId)->lockForUpdate()->first();
            if (!$account) {
                throw new \Exception("مشتری/حساب با شناسه {$custId} یافت نشد");
            }

            $newBalance = (float) $account->points_balance + $points;
            $account->update(['points_balance' => $newBalance]);

            CustomerPoint::create([
                'cust_id'       => $custId,
                'sales_id'      => $salesId,
                'type'          => $type,
                'points'        => $points,
                'balance_after' => $newBalance,
                'description'   => $description,
            ]);

            DB::commit();
            return $newBalance;
        } catch (\Throwable $e) {
            DB::rollBack();
            throw $e;
        }
    }

    /**
     * کسر امتیاز (redeem) با بررسی موجودی
     */
    public static function redeem(
        int $custId,
        float $points,
        ?int $salesId = null,
        ?string $description = null
    ): float {
        if ($points <= 0) {
            return self::getBalance($custId);
        }

        DB::beginTransaction();
        try {
            $account = Account::where('id', $custId)->lockForUpdate()->first();
            if (!$account) {
                throw new \Exception("مشتری/حساب با شناسه {$custId} یافت نشد");
            }

            $balance = (float) $account->points_balance;
            if ($points > $balance) {
                throw new \Exception("امتیاز کافی نیست. موجودی: {$balance} - درخواستی: {$points}");
            }

            $newBalance = $balance - $points;
            $account->update(['points_balance' => $newBalance]);

            CustomerPoint::create([
                'cust_id'       => $custId,
                'sales_id'      => $salesId,
                'type'          => 'redeem',
                'points'        => -$points,
                'balance_after' => $newBalance,
                'description'   => $description ?? 'دریافت امتیاز',
            ]);

            DB::commit();
            return $newBalance;
        } catch (\Throwable $e) {
            DB::rollBack();
            throw $e;
        }
    }

    /**
     * تاریخچه امتیازات مشتری
     */
    public static function history(int $custId, int $limit = 50)
    {
        return CustomerPoint::where('cust_id', $custId)
            ->orderByDesc('point_id')
            ->limit($limit)
            ->get();
    }
}