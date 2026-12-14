<?php

namespace NazirAhmad\UniversalLookup\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class LookupGroupTranslation extends Model
{
    protected $table = 'lookup_group_translations';

    public $timestamps = false;

    protected $fillable = [
        'group_id',
        'locale',
        'name',
        'description',
    ];

    public function group(): BelongsTo
    {
        return $this->belongsTo(LookupGroup::class, 'group_id');
    }
}
