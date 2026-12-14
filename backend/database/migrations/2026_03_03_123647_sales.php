<?php
// database/migrations/2026_12_14_000030_create_sales_table.php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;
use Illuminate\Support\Facades\DB;

return new class extends Migration
{
    public function up(): void
    {
        $isSqlite = DB::getDriverName() === 'sqlite';

        Schema::create('sales', function (Blueprint $table) use ($isSqlite) {

            $table->id('sales_id');

            // 📅 تاریخ فروش
            $table->date('sales_date');

            // 🔗 مشتری (registrations.reg_id)
            $table->unsignedBigInteger('cust_id');
            $table->string('tazkira_number')->nullable();

            // 🔗 کاربر فروشنده (users.id)
            $table->unsignedBigInteger('sales_user');

            // 💰 مبالغ
            $table->decimal('total_sales', 15, 2)->default(0);
            $table->decimal('discount', 15, 2)->default(0);
            $table->decimal('net_sales', 15, 2)->default(0);

            // 💳 پرداخت
            $table->decimal('total_paid', 15, 2)->default(0);

            // باقی‌مانده — به‌جای virtualAs از ستون عادی استفاده می‌کنیم
            // چون SQLite از virtualAs با FK combo پشتیبانی محدود دارد
            $table->decimal('remaining_amount', 15, 2)->default(0);

            // وضعیت پرداخت — به‌صورت string (نه enum virtual)
            // چون enum + virtualAs در SQLite مشکل‌ساز است
            $table->string('payment_status', 50)->default('پرداخت نشده');

            $table->timestamps();

            // ایندکس‌ها
            $table->index('sales_date');
            $table->index('cust_id');
            $table->index('sales_user');
            $table->index('payment_status');

            // FKها
            $table->foreign('cust_id')
                  ->references('reg_id')->on('registrations')
                  ->cascadeOnDelete();

            $table->foreign('sales_user')
                  ->references('id')->on('users')
                  ->restrictOnDelete();
        });

        // اگر MySQL/PostgreSQL بود، می‌توانیم virtual column اضافه کنیم
        if (!$isSqlite) {
            DB::statement("
                ALTER TABLE sales
                ADD COLUMN payment_status_calc AS (
                    CASE
                        WHEN total_paid = 0 THEN 'پرداخت نشده'
                        WHEN total_paid < net_sales THEN 'پرداخت جزئی'
                        ELSE 'پرداخت کامل شده'
                    END
                ) STORED
            ");
        }
    }

    public function down(): void
    {
        Schema::dropIfExists('sales');
    }
};