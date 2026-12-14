<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('lookup_values', function (Blueprint $table) {
            $table->id();

            $table->foreignId('group_id')
                ->constrained('lookup_groups')
                ->restrictOnDelete();

            $table->foreignId('parent_id')
                ->nullable()
                ->constrained('lookup_values')
                ->restrictOnDelete();

            $table->string('code', 100);
            $table->json('metadata')->nullable();
            $table->boolean('is_system')->default(false);
            $table->boolean('is_active')->default(true);
            $table->unsignedInteger('sort_order')->default(0);
            $table->timestamps();

            $table->unique(['group_id', 'code'], 'lookup_value_group_code_unique');
            $table->index(['group_id', 'is_active', 'sort_order'], 'lookup_values_group_active_sort_idx');
            $table->index(['parent_id', 'is_active'], 'lookup_values_parent_active_idx');
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('lookup_values');
    }
};
