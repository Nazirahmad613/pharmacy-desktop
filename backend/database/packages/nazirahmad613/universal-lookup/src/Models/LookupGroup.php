<?php

namespace NazirAhmad\UniversalLookup\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;

class LookupGroup extends Model
{
    protected $table = 'lookup_groups';

    protected $fillable = [
        'code',
        'is_system',
        'is_active',
        'sort_order',
    ];

    protected function casts(): array
    {
        return [
            'is_system' => 'boolean',
            'is_active' => 'boolean',
            'sort_order' => 'integer',
        ];
    }

    public function translations(): HasMany
    {
        return $this->hasMany(LookupGroupTranslation::class, 'group_id');
    }

    public function values(): HasMany
    {
        return $this->hasMany(LookupValue::class, 'group_id');
    }

    public function translation(?string $locale = null): ?LookupGroupTranslation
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
