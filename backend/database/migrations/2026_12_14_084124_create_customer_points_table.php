<?php
// database/migrations/2026_12_14_000050_create_customer_points_table.php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('customer_points', function (Blueprint $table) {
            $table->id('point_id');

            // مشتری (از registrations.reg_id یا accounts.id — بسته به سیستم شما)
            $table->unsignedBigInteger('cust_id');

            // ارجاع به فروش (اختیاری — برای بدهی امتیاز از فروش)
            $table->unsignedBigInteger('sales_id')->nullable();

            // 📊 نوع تراکنش
            // earn     = کسب امتیاز از فروش
            // redeem   = دریافت (خرج) امتیاز
            // carry    = انتقال امتیاز فروش قبلی (تجمیع)
            // adjust   = اصلاح دستی
            $table->enum('type', ['earn', 'redeem', 'carry', 'adjust']);

            // مقدار (مثبت = کسب، منفی = خرج)
            $table->decimal('points', 15, 2);

            // موجودی مشتری بعد از این تراکنش
            $table->decimal('balance_after', 15, 2)->default(0);

            $table->string('description')->nullable();

            $table->timestamps();

            $table->index('cust_id');
            $table->index('sales_id');
            $table->index('type');
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('customer_points');
    }
};