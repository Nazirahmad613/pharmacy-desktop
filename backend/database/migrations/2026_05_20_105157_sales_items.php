<?php
// database/migrations/2026_12_14_000031_create_sales_items_table.php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('sales_items', function (Blueprint $table) {

            $table->id('sales_it_id');

            // ================= کلیدهای خارجی =================
            $table->unsignedBigInteger('sales_id');
            $table->unsignedBigInteger('item_id');       // 🔄 جای med_id → items.item_id
            $table->unsignedBigInteger('supplier_id');   // → registrations.reg_id
            $table->unsignedBigInteger('category_id');   // → categories.category_id

            // ================= نوع =================
            $table->string('type')->nullable()->after('item_id');

            // ================= مقادیر =================
            // 🔄 decimal برای متر/کیلو (اعشاری) — جای integer قبلی
            $table->decimal('quantity', 12, 3);
            $table->decimal('unit_sales', 15, 2);
            $table->decimal('total_sales', 15, 2);

            // ================= تاریخ انقضا (اختیاری) =================
            $table->date('exp_date')->nullable();

            $table->timestamps();

            // ================= ایندکس‌ها =================
            $table->index('type');
            $table->index('item_id');
            $table->index('supplier_id');
            $table->index('category_id');
            $table->index('sales_id');

            // ================= FKها =================
            $table->foreign('sales_id')
                  ->references('sales_id')->on('sales')
                  ->cascadeOnDelete();

            $table->foreign('item_id')
                  ->references('item_id')->on('items')
                  ->cascadeOnDelete();

            $table->foreign('supplier_id')
                  ->references('reg_id')->on('registrations')
                  ->cascadeOnDelete();

            $table->foreign('category_id')
                  ->references('category_id')->on('categories')
                  ->cascadeOnDelete();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('sales_items');
    }
};