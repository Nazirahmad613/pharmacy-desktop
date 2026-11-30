<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Log;

class ViewInventoryController extends Controller
{
    /**
     * GET /api/inventory
     * لیست کامل موجودی
     */
    public function index(Request $request)
    {
        try {
            // اگر ویو دارید از آن استفاده کنید، وگرنه مستقیم از جدول
            $rows = DB::table('medication_stock_report_view')
                ->orderBy('medication_name')
                ->get();

            return response()->json([
                'success' => true,
                'data'    => $rows,
            ]);
        } catch (\Throwable $e) {
            // اگر ویو وجود نداشت، مستقیم از جدول medications و stock بخوانید
            try {
                $rows = DB::table('medications as m')
                    ->leftJoin('stock as s', 's.med_id', '=', 'm.med_id')
                    ->selectRaw('
                        m.med_id as medication_id,
                        m.gen_name as medication_name,
                        COALESCE(SUM(s.quantity), 0) as available_stock
                    ')
                    ->groupBy('m.med_id', 'm.gen_name')
                    ->get();

                return response()->json([
                    'success' => true,
                    'data'    => $rows,
                ]);
            } catch (\Throwable $e2) {
                Log::error('ViewInventory@index: ' . $e2->getMessage());
                return response()->json([
                    'success' => false,
                    'message' => 'خطا در دریافت موجودی',
                    'data'    => [],
                ], 500);
            }
        }
    }

    /**
     * GET /api/inventory/summary
     */
    public function summary(Request $request)
    {
        try {
            $summary = DB::table('stock')
                ->selectRaw('
                    COUNT(DISTINCT med_id) as total_medications,
                    COALESCE(SUM(quantity), 0) as total_quantity,
                    SUM(CASE WHEN quantity <= 10 THEN 1 ELSE 0 END) as severe_shortage,
                    SUM(CASE WHEN quantity > 10 AND quantity <= 50 THEN 1 ELSE 0 END) as medium_stock
                ')
                ->first();

            return response()->json([
                'total_medications' => (int)   ($summary->total_medications ?? 0),
                'total_quantity'    => (float) ($summary->total_quantity    ?? 0),
                'severe_shortage'   => (int)   ($summary->severe_shortage   ?? 0),
                'medium_stock'      => (int)   ($summary->medium_stock      ?? 0),
            ]);
        } catch (\Throwable $e) {
            Log::error('ViewInventory@summary: ' . $e->getMessage());
            return response()->json([
                'total_medications' => 0,
                'total_quantity'    => 0,
                'severe_shortage'   => 0,
                'medium_stock'      => 0,
            ]);
        }
    }

    /**
     * GET /api/inventory/low-stock
     */
    public function lowStock(Request $request)
    {
        try {
            $rows = DB::table('medication_stock_report_view')
                ->whereIn('stock_status', ['SEVERE_SHORTAGE', 'MEDIUM'])
                ->orderBy('available_stock')
                ->get();

            return response()->json([
                'success' => true,
                'data'    => $rows,
            ]);
        } catch (\Throwable $e) {
            Log::error('ViewInventory@lowStock: ' . $e->getMessage());
            return response()->json([
                'success' => false,
                'data'    => [],
            ]);
        }
    }

    /**
     * GET /api/inventory/movements
     */
    public function movements(Request $request)
    {
        try {
            $rows = DB::table('stock')
                ->selectRaw('
                    med_id as medication_id,
                    quantity,
                    created_at,
                    exp_date
                ')
                ->orderBy('created_at', 'desc')
                ->limit(100)
                ->get();

            return response()->json([
                'success' => true,
                'data'    => $rows,
            ]);
        } catch (\Throwable $e) {
            Log::error('ViewInventory@movements: ' . $e->getMessage());
            return response()->json([
                'success' => false,
                'data'    => [],
            ]);
        }
    }
}