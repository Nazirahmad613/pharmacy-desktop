<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Support\Facades\DB;

return new class extends Migration
{
    public function up(): void
    {
        DB::statement("DROP VIEW IF EXISTS view_profit_loss");

        DB::statement("
            CREATE VIEW view_profit_loss AS
            SELECT
                DATE(j.journal_date) AS report_date,
                COALESCE(SUM(CASE WHEN j.entry_type = 'debit'  THEN j.amount ELSE 0 END), 0) AS total_income,
                COALESCE(SUM(CASE WHEN j.entry_type = 'credit' THEN j.amount ELSE 0 END), 0) AS total_expense,
                COALESCE(SUM(CASE WHEN j.entry_type = 'debit'  THEN j.amount ELSE 0 END), 0)
                -
                COALESCE(SUM(CASE WHEN j.entry_type = 'credit' THEN j.amount ELSE 0 END), 0) AS net_profit
            FROM journals j
            WHERE j.journal_date IS NOT NULL
            GROUP BY DATE(j.journal_date)
        ");
    }

    public function down(): void
    {
        DB::statement("DROP VIEW IF EXISTS view_profit_loss");
    }
};