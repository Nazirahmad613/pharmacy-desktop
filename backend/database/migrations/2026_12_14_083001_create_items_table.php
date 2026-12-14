<?php
// database/migrations/2026_12_14_000040_create_items_table.php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('items', function (Blueprint $table) {
            $table->increments('item_id');

            // شناسه و نام
            $table->string('name');                           // نام عمومی قلم
            $table->string('barcode')->nullable();
            $table->string('code')->nullable();               // کد داخلی (اختیاری)

            // 🔗 واحد اندازه‌گیری (فی متر، فی کیلو، فی دانه، ...)
            $table->unsignedInteger('unit_id')->nullable();

            // 🔗 دسته‌بندی
            $table->unsignedInteger('category_id');

            // نوع قلم (پودری، فلزی، ...)
            $table->string('type')->nullable();

            // 💰 قیمت فی واحد (قیمت هر متر، هر کیلو، هر دانه)
            $table->decimal('price_per_unit', 15, 2)->default(0);

            // 🎯 امتیاز فروش (به ازای هر واحد)
            $table->decimal('sales_points', 12, 2)->default(0);

            // 📦 حداقل موجودی
            $table->integer('minimum_quantity')->default(10);

            // 👤 ثبت‌کننده
            $table->unsignedInteger('added_by')->nullable();

            $table->timestamps();

            // ایندکس‌ها
            $table->index('type');
            $table->index('category_id');
            $table->index('unit_id');

            // FKها
            $table->foreign('unit_id')
                  ->references('unit_id')->on('measurement_units')
                  ->nullOnDelete();

            $table->foreign('category_id')
                  ->references('category_id')->on('categories')
                  ->cascadeOnDelete();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('items');
    }
};