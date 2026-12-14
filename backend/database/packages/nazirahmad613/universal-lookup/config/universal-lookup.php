<?php

return [
    /*
    |--------------------------------------------------------------------------
    | Language fallback
    |--------------------------------------------------------------------------
    */
    'fallback_locale' => env('LOOKUP_FALLBACK_LOCALE', 'en'),

    /*
    |--------------------------------------------------------------------------
    | Cache
    |--------------------------------------------------------------------------
    | Disabled in the first release. Cache support will be added after the
    | read/write contracts and invalidation rules are tested.
    */
    'cache' => [
        'enabled' => false,
        'prefix' => 'universal_lookup',
        'ttl' => 3600,
    ],
];
