<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Support\Facades\DB;

return new class extends Migration
{
    public function up(): void
    {
        DB::statement("DROP VIEW IF EXISTS view_sales_summary");

        // ✅ ویو از جدول journals + sales + registrations + patients + users
        //    برای هر journal از نوع sale یک ردیف با اطلاعات کامل
        DB::statement(<<<'SQL'
            CREATE VIEW view_sales_summary AS
            SELECT
                j.id                    AS id,
                j.journal_date          AS journal_date,
                j.amount                AS amount,
                j.entry_type            AS entry_type,
                j.ref_type              AS ref_type,
                j.ref_id                AS ref_id,
                j.reg_id                AS reg_id,
                j.patient_id            AS patient_id,
                j.doc_id                AS doc_id,
                j.cust_id               AS cust_id,
                j.user_id               AS user_id,
                j.description           AS description,
                j.tazkira_number        AS tazkira_number,

                -- ✅ اطلاعات فروش (اگر موجود باشد)
                s.sales_id              AS sale_id,
                s.total_sales           AS total_sales,
                s.discount              AS discount,
                s.net_sales             AS net_sales,
                s.total_paid            AS total_paid,
                s.remaining_amount      AS remaining_amount,

                -- ✅ نام مشتری
                COALESCE(
                    (SELECT NULLIF(TRIM(COALESCE(p.first_name,'') || ' ' || COALESCE(p.last_name,'')), '')
                     FROM registrations r
                     INNER JOIN patients p ON p.id = r.patient_id
                     WHERE r.reg_id = j.cust_id
                     LIMIT 1),
                    (SELECT NULLIF(TRIM(COALESCE(p2.first_name,'') || ' ' || COALESCE(p2.last_name,'')), '')
                     FROM patients p2
                     WHERE p2.id = j.cust_id
                     LIMIT 1),
                    'نامشخص'
                ) AS customer_name,

                -- ✅ نام داکتر
                COALESCE(
                    (SELECT NULLIF(TRIM(u.name), '')
                     FROM users u
                     WHERE u.id = j.doc_id
                     LIMIT 1),
                    'نامشخص'
                ) AS doctor_name,

                -- ✅ نام دوا
                COALESCE(
                    (SELECT NULLIF(TRIM(m.gen_name), '')
                     FROM medications m
                     WHERE m.med_id = j.ref_id
                     LIMIT 1),
                    NULLIF(TRIM(j.description), ''),
                    '-'
                ) AS gen_name

            FROM journals j
            LEFT JOIN sales s ON s.sales_id = j.ref_id
            WHERE j.ref_type = 'sale'
        SQL);
    }

    public function down(): void
    {
        DB::statement("DROP VIEW IF EXISTS view_sales_summary");
    }
};