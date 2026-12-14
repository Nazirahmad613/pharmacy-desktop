<?php
// database/migrations/2026_12_14_000052_add_points_balance_to_accounts.php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('accounts', function (Blueprint $table) {
            if (!Schema::hasColumn('accounts', 'points_balance')) {
                $table->decimal('points_balance', 15, 2)
                      ->default(0)
                      ->after('id');
            }
        });
    }

    public function down(): void
    {
        Schema::table('accounts', function (Blueprint $table) {
            if (Schema::hasColumn('accounts', 'points_balance')) {
                $table->dropColumn('points_balance');
            }
        });
    }
};