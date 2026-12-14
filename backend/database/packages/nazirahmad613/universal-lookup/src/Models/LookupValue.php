<?php

namespace NazirAhmad\UniversalLookup\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

class LookupValue extends Model
{
    protected $table = 'lookup_values';

    protected $fillable = [
        'group_id',
        'parent_id',
        'code',
        'metadata',
        'is_system',
        'is_active',
        'sort_order',
    ];

    protected function casts(): array
    {
        return [
            'metadata' => 'array',
            'is_system' => 'boolean',
            'is_active' => 'boolean',
            'sort_order' => 'integer',
        ];
    }

    public function group(): BelongsTo
    {
        return $this->belongsTo(LookupGroup::class, 'group_id');
    }

    public function parent(): BelongsTo
    {
        return $this->belongsTo(self::class, 'parent_id');
    }

    public function children(): HasMany
    {
        return $this->hasMany(self::class, 'parent_id')->orderBy('sort_order');
    }

    public function translations(): HasMany
    {
        return $this->hasMany(LookupValueTranslation::class, 'value_id');
    }

    public function translation(?string $locale = null): ?LookupValueTranslation
    {
        $locale ??= app()->getLocale();
        $fallback = config('universal-lookup.fallback_locale', 'en');

        return $this->translations->firstWhere('locale', $locale)
            ?? $this->translations->firstWhere('locale', $fallback);
    }

    public function getNameAttribute(): ?string
    {
        return $this->translation()?->name;
    }

    public function getDescriptionAttribute(): ?string
    {
        return $this->translation()?->description;
    }
}
