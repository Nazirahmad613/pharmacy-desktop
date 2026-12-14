<?php

namespace App\Http\Controllers;

use App\Services\PointService;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class CustomerPointController extends Controller
{
    // موجودی امتیاز مشتری
    public function balance($custId): JsonResponse
    {
        return response()->json([
            'cust_id' => (int) $custId,
            'balance' => PointService::getBalance((int) $custId),
        ]);
    }

    // تاریخچه امتیازات
    public function history($custId): JsonResponse
    {
        return response()->json([
            'cust_id' => (int) $custId,
            'balance' => PointService::getBalance((int) $custId),
            'history' => PointService::history((int) $custId),
        ]);
    }

    // دریافت دستی امتیاز
    public function redeem(Request $request, $custId): JsonResponse
    {
        $request->validate([
            'points' => 'required|numeric|min:0.01',
            'note'   => 'nullable|string',
        ]);

        try {
            $newBalance = PointService::redeem(
                (int) $custId,
                (float) $request->points,
                null,
                $request->note ?? 'دریافت دستی امتیاز'
            );

            return response()->json([
                'success'      => true,
                'message'      => 'امتیاز با موفقیت کسر شد',
                'new_balance'  => $newBalance,
            ]);
        } catch (\Throwable $e) {
            return response()->json([
                'success' => false,
                'message' => $e->getMessage(),
            ], 422);
        }
    }
}
