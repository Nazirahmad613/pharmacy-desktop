
<?php

use Illuminate\Support\Facades\Route;
use NazirAhmad\UniversalLookup\Http\Controllers\LookupController;

Route::middleware('auth:sanctum')
    ->prefix('api/lookups')
    ->group(function () {

        Route::get('/groups', [LookupController::class, 'indexGroups']);
        Route::post('/groups', [LookupController::class, 'storeGroup']);

        Route::put('/groups/{groupCode}', [LookupController::class, 'updateGroup']);

        Route::get('/groups/{groupCode}/values', [LookupController::class, 'indexValues']);
        Route::post('/groups/{groupCode}/values', [LookupController::class, 'storeValue']);

        Route::put('/values/{id}', [LookupController::class, 'updateValue']);
        Route::delete('/values/{id}', [LookupController::class, 'destroyValue']);
    });
