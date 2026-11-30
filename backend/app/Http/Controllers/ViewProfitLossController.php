<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Log;

class ViewProfitLossController extends Controller
{
    /**
     * GET /api/profit-loss
     * لیست کامل سود و زیان
     */
    public function index(Request $request)
    {
        try {
            if (!DB::getSchemaBuilder()->hasTable('view_profit_loss')) {
                return response()->json([
                    'success' => false,
                    'message' => 'ویو view_profit_loss در دیتابیس وجود ندارد',
                    'data'    => [],
                ]);
            }

            $query = DB::table('view_profit_loss');

            if ($request->filled('from')) {
                $query->where('report_date', '>=', $request->from);
            }
            if ($request->filled('to')) {
                $query->where('report_date', '<=', $request->to);
            }

            $rows = $query->orderBy('report_date', 'desc')->get();

            return response()->json([
                'success' => true,
                'data'    => $rows,
            ]);
        } catch (\Throwable $e) {
            Log::error('ViewProfitLoss@index: ' . $e->getMessage());
            return response()->json([
                'success' => false,
                'message' => 'خطا در دریافت گزارش سود و زیان',
                'data'    => [],
                'error'   => config('app.debug') ? $e->getMessage() : null,
            ], 500);
        }
    }

    /**
     * GET /api/profit-loss/summary
     */
    public function summary(Request $request)
    {
        try {
            if (!DB::getSchemaBuilder()->hasTable('view_profit_loss')) {
                return response()->json([
                    'total_income'  => 0,
                    'total_expense' => 0,
                    'net_profit'    => 0,
                ]);
            }

            $query = DB::table('view_profit_loss');

            if ($request->filled('from')) {
                $query->where('report_date', '>=', $request->from);
            }
            if ($request->filled('to')) {
                $query->where('report_date', '<=', $request->to);
            }

            $summary = $query->selectRaw('
                COALESCE(SUM(total_income), 0)  as total_income,
                COALESCE(SUM(total_expense), 0) as total_expense,
                COALESCE(SUM(net_profit), 0)    as net_profit
            ')->first();

            return response()->json([
                'total_income'  => (float) ($summary->total_income  ?? 0),
                'total_expense' => (float) ($summary->total_expense ?? 0),
                'net_profit'    => (float) ($summary->net_profit    ?? 0),
            ]);
        } catch (\Throwable $e) {
            Log::error('ViewProfitLoss@summary: ' . $e->getMessage());
            return response()->json([
                'total_income'  => 0,
                'total_expense' => 0,
                'net_profit'    => 0,
            ]);
        }
    }

    /**
     * GET /api/profit-loss/by-date
     */
    public function byDateRange(Request $request)
    {
        $request->validate([
            'from' => 'required|date',
            'to'   => 'required|date|after_or_equal:from',
        ]);

        return $this->index($request);
    }
}