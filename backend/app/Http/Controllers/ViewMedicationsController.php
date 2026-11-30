<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Log;

class ViewMedicationsController extends Controller
{
    /**
     * GET /api/medications-view
     */
    public function index(Request $request)
    {
        try {
            $page  = max(1, (int) $request->query('page', 1));
            $limit = min(100, max(1, (int) $request->query('limit', 10)));
            $offset = ($page - 1) * $limit;

            $search = $request->query('search');

            $query = DB::table('medications as m')
                ->leftJoin('medication_stock_report_view as s', 's.medication_id', '=', 'm.med_id')
                ->select([
                    'm.med_id as medication_id',
                    'm.gen_name as medication_name',
                    'm.type as medication_type',
                    's.available_stock',
                    's.nearest_expiry_date',
                    's.expiry_status',
                    's.stock_status',
                ]);

            if (!empty($search)) {
                $query->where('m.gen_name', 'like', "%{$search}%");
            }

            $total = (clone $query)->count();

            $rows = $query
                ->orderBy('m.med_id', 'desc')
                ->offset($offset)
                ->limit($limit)
                ->get();

            return response()->json([
                'success' => true,
                'data'    => $rows,
                'meta'    => [
                    'total'      => $total,
                    'page'       => $page,
                    'limit'      => $limit,
                    'totalPages' => (int) ceil($total / $limit),
                ],
            ]);
        } catch (\Throwable $e) {
            Log::error('ViewMedications@index: ' . $e->getMessage());

            // fallback: فقط از جدول medications
            try {
                $rows = DB::table('medications')->orderBy('med_id', 'desc')->limit(10)->get();
                return response()->json([
                    'success' => true,
                    'data'    => $rows,
                ]);
            } catch (\Throwable $e2) {
                return response()->json([
                    'success' => false,
                    'message' => 'خطا در دریافت ادویه‌جات',
                    'data'    => [],
                ], 500);
            }
        }
    }

    /**
     * GET /api/medications-view/{id}
     */
    public function show($id)
    {
        try {
            $row = DB::table('medications as m')
                ->leftJoin('medication_stock_report_view as s', 's.medication_id', '=', 'm.med_id')
                ->where('m.med_id', $id)
                ->select([
                    'm.med_id as medication_id',
                    'm.gen_name as medication_name',
                    'm.type as medication_type',
                    's.available_stock',
                    's.nearest_expiry_date',
                    's.expiry_status',
                ])
                ->first();

            if (!$row) {
                return response()->json([
                    'success' => false,
                    'message' => 'ادویه یافت نشد',
                ], 404);
            }

            return response()->json([
                'success' => true,
                'data'    => $row,
            ]);
        } catch (\Throwable $e) {
            return response()->json([
                'success' => false,
                'message' => $e->getMessage(),
            ], 500);
        }
    }
}