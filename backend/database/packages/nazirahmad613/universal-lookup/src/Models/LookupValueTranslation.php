<?php

namespace NazirAhmad\UniversalLookup\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class LookupValueTranslation extends Model
{
    protected $table = 'lookup_value_translations';

    public $timestamps = false;

    protected $fillable = [
        'value_id',
        'locale',
        'name',
        'description',
    ];

    public function value(): BelongsTo
    {
        return $this->belongsTo(LookupValue::class, 'value_id');
    }
}
