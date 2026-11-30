<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;
use Illuminate\Support\Facades\Log;

return new class extends Migration
{
    public function up(): void
    {
        DB::statement("DROP VIEW IF EXISTS v_account_summary");
        DB::statement("DROP VIEW IF EXISTS v_account_journal_detail");

        // ✅ منبع مبلغ نسخه: prescription_fees.total_amount - discount
        $prescriptionAmountExpr = $this->resolvePrescriptionAmountExpression();
        Log::info('[v_account_summary] prescription amount expr: ' . $prescriptionAmountExpr);

        DB::statement("
            CREATE VIEW v_account_summary AS
            SELECT
                sub.account_key,
                sub.account_id,
                sub.account_type,
                sub.account_name,
                sub.tazkira_number,
                SUM(sub.journal_count)   AS journal_count,
                SUM(sub.paid_amount)     AS total_credit,
                SUM(sub.total_amount)    AS total_debit,
                SUM(sub.total_amount) - SUM(sub.paid_amount) AS balance,
                SUM(sub.paid_amount)     AS amount,
                SUM(sub.paid_amount)     AS paid_amount,
                SUM(sub.total_amount)    AS total_amount,
                SUM(sub.total_amount) - SUM(sub.paid_amount) AS due_amount
            FROM (
                SELECT
                    CASE
                        WHEN j.account_id IS NOT NULL
                            THEN 'acc_' || CAST(j.account_id AS TEXT)
                        ELSE j.ref_type || '_' || CAST(j.ref_id AS TEXT)
                    END AS account_key,
                    COALESCE(j.account_id, j.ref_id) AS account_id,
                    COALESCE(a.account_type, j.ref_type) AS account_type,
                    COALESCE(
                        a.account_name,
                        (SELECT NULLIF(TRIM(COALESCE(p.first_name,'') || ' ' || COALESCE(p.last_name,'')), '')
                         FROM patients p
                         WHERE p.id = COALESCE(j.patient_id, j.ref_id)
                         LIMIT 1),
                        (SELECT NULLIF(TRIM(COALESCE(p2.first_name,'') || ' ' || COALESCE(p2.last_name,'')), '')
                         FROM registrations r
                         INNER JOIN patients p2 ON p2.id = r.patient_id
                         WHERE r.reg_id = COALESCE(j.reg_id, j.ref_id)
                         LIMIT 1),
                        (SELECT NULLIF(TRIM(u.name), '')
                         FROM users u
                         WHERE u.id IN (j.doc_id, j.cust_id, j.supplier_id)
                         LIMIT 1),
                        (SELECT NULLIF(TRIM(ep.patient_name), '')
                         FROM external_prescriptions ep
                         WHERE ep.id = j.ref_id AND j.ref_type = 'external_prescription'
                         LIMIT 1),
                        NULLIF(TRIM(j.description), ''),
                        j.ref_type || ' #' || CAST(j.ref_id AS TEXT)
                    ) AS account_name,
                    COALESCE(
                        (SELECT p.national_id FROM patients p
                         WHERE p.id = COALESCE(j.patient_id, j.ref_id) LIMIT 1),
                        (SELECT p2.national_id
                         FROM registrations r
                         INNER JOIN patients p2 ON p2.id = r.patient_id
                         WHERE r.reg_id = COALESCE(j.reg_id, j.ref_id)
                         LIMIT 1),
                        (SELECT ep.tazkira_number FROM external_prescriptions ep
                         WHERE ep.id = j.ref_id AND j.ref_type = 'external_prescription'
                         LIMIT 1),
                        j.tazkira_number
                    ) AS tazkira_number,
                    1 AS journal_count,
                    COALESCE(j.amount, 0) AS paid_amount,
                    CASE
                        WHEN j.ref_type = 'external_prescription' THEN
                            COALESCE(
                                (SELECT ep.total_amount - COALESCE(ep.discount, 0)
                                 FROM external_prescriptions ep
                                 WHERE ep.id = j.ref_id
                                 LIMIT 1),
                                COALESCE(j.amount, 0)
                            )

                        WHEN j.ref_type = 'prescription_fee' AND j.pres_id IS NOT NULL THEN
                            COALESCE(
                                ({$prescriptionAmountExpr}),
                                COALESCE(j.amount, 0)
                            )

                        WHEN j.ref_type = 'sale' THEN
                            COALESCE(
                                (SELECT s.net_sales FROM sales s
                                 WHERE s.id = j.ref_id
                                 LIMIT 1),
                                COALESCE(j.amount, 0)
                            )

                        WHEN j.ref_type = 'parchase' THEN
                            COALESCE(
                                (SELECT pa.total_parchase FROM parchases pa
                                 WHERE pa.parchase_id = j.ref_id
                                 LIMIT 1),
                                COALESCE(j.amount, 0)
                            )

                        WHEN j.ref_type = 'laboratory_fee' THEN
                            COALESCE(
                                (SELECT lf.amount FROM laboratory_fees lf
                                 WHERE lf.id = j.ref_id
                                 LIMIT 1),
                                COALESCE(j.amount, 0)
                            )

                        WHEN j.ref_type = 'patient' THEN
                            COALESCE(
                                (SELECT r.registration_fee FROM registrations r
                                 WHERE r.reg_id = COALESCE(j.reg_id, j.ref_id)
                                 LIMIT 1),
                                COALESCE(j.amount, 0)
                            )

                        ELSE COALESCE(j.amount, 0)
                    END AS total_amount
                FROM journals j
                LEFT JOIN accounts a ON a.id = j.account_id
            ) AS sub
            GROUP BY
                sub.account_key,
                sub.account_id,
                sub.account_type,
                sub.account_name,
                sub.tazkira_number
        ");

        DB::statement("
            CREATE VIEW v_account_journal_detail AS
            SELECT
                j.id            AS journal_id,
                j.journal_date  AS journal_date,
                j.entry_type    AS entry_type,
                j.amount        AS amount,
                j.description   AS description,
                j.ref_type      AS ref_type,
                j.ref_id        AS ref_id,
                j.account_id    AS account_id,
                j.reg_id        AS reg_id,
                j.patient_id    AS patient_id,
                j.pres_id       AS pres_id,
                j.pres_num      AS pres_num,
                j.tazkira_number AS tazkira_number,
                j.parent_journal_id AS parent_journal_id,
                CASE
                    WHEN j.account_id IS NOT NULL
                        THEN 'acc_' || CAST(j.account_id AS TEXT)
                    ELSE j.ref_type || '_' || CAST(j.ref_id AS TEXT)
                END AS account_key
            FROM journals j
        ");
    }

    /**
     * ✅ تشخیص خودکار منبع مبلغ نسخه
     * اولویت:
     *   1) prescription_fees.total_amount - discount (منبع اصلی)
     *   2) prescription_fees.amount
     *   3) fallback: 0
     */
    private function resolvePrescriptionAmountExpression(): string
    {
        if (Schema::hasTable('prescription_fees')) {
            $feeCols = collect(Schema::getColumnListing('prescription_fees'));

            // ✅ مورد اصلی: total_amount - discount
            if ($feeCols->contains('total_amount')) {
                $discountExpr = $feeCols->contains('discount')
                    ? "COALESCE(pf.discount, 0)"
                    : "0";

                return "SELECT (COALESCE(pf.total_amount, 0) - {$discountExpr})
                        FROM prescription_fees pf
                        WHERE pf.pres_id = j.pres_id
                        LIMIT 1";
            }

            // اگر ستون pres_id در prescription_fees نیست، از ref_id استفاده کن
            if (!$feeCols->contains('pres_id') && $feeCols->contains('ref_id')) {
                $discountExpr = $feeCols->contains('discount')
                    ? "COALESCE(pf.discount, 0)"
                    : "0";

                return "SELECT (COALESCE(pf.total_amount, 0) - {$discountExpr})
                        FROM prescription_fees pf
                        WHERE pf.ref_id = j.pres_id
                          AND pf.ref_type = 'prescription'
                        LIMIT 1";
            }

            // ستون amount
            foreach (['net_amount', 'amount', 'fee_amount', 'total_fee'] as $col) {
                if ($feeCols->contains($col)) {
                    return "SELECT pf.{$col}
                            FROM prescription_fees pf
                            WHERE pf.pres_id = j.pres_id
                            LIMIT 1";
                }
            }
        }

        // Fallback
        Log::warning(
            '[v_account_summary] هیچ منبع مبلغی برای نسخه یافت نشد؛ مقدار 0 استفاده می‌شود.'
        );

        return "SELECT 0";
    }

    public function down(): void
    {
        DB::statement("DROP VIEW IF EXISTS v_account_journal_detail");
        DB::statement("DROP VIEW IF EXISTS v_account_summary");
    }
};