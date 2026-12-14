<?php

namespace NazirAhmad\UniversalLookup;

use Illuminate\Database\Eloquent\Collection;
use NazirAhmad\UniversalLookup\Models\LookupGroup;
use NazirAhmad\UniversalLookup\Models\LookupValue;

class LookupService
{
    /**
     * Get one active group by its permanent code.
     */
    public function group(string $groupCode): ?LookupGroup
    {
        return LookupGroup::query()
            ->where('code', $groupCode)
            ->where('is_active', true)
            ->with('translations')
            ->first();
    }

    /**
     * Get active values for an active group.
     * Translations are eager-loaded to avoid N+1 queries.
     */
    public function values(string $groupCode): Collection
    {
        return LookupValue::query()
            ->where('is_active', true)
            ->whereHas('group', function ($query) use ($groupCode) {
                $query->where('code', $groupCode)
                    ->where('is_active', true);
            })
            ->with(['translations', 'parent.translations'])
            ->orderBy('sort_order')
            ->orderBy('id')
            ->get();
    }

    /**
     * Get one active value by group code and permanent value code.
     */
    public function value(string $groupCode, string $valueCode): ?LookupValue
    {
        return LookupValue::query()
            ->where('code', $valueCode)
            ->where('is_active', true)
            ->whereHas('group', function ($query) use ($groupCode) {
                $query->where('code', $groupCode)
                    ->where('is_active', true);
            })
            ->with(['translations', 'parent.translations'])
            ->first();
    }
}
