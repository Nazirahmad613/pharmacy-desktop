
<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('lookup_value_translations', function (Blueprint $table) {
            $table->id();

            $table->foreignId('value_id')
                ->constrained('lookup_values')
                ->cascadeOnDelete();

            $table->string('locale', 12);
            $table->string('name', 150);
            $table->text('description')->nullable();

            $table->unique(
                ['value_id', 'locale'],
                'lookup_value_locale_unique'
            );
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('lookup_value_translations');
    }
};
