<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('lookup_groups', function (Blueprint $table) {
            $table->id();
            $table->string('code', 100)->unique();
            $table->boolean('is_system')->default(false);
            $table->boolean('is_active')->default(true);
            $table->unsignedInteger('sort_order')->default(0);
            $table->timestamps();

            $table->index(['is_active', 'sort_order'], 'lookup_groups_active_sort_idx');
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('lookup_groups');
    }
};
