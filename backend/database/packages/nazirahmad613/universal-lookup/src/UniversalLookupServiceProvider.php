<?php

namespace NazirAhmad\UniversalLookup;

use Illuminate\Support\ServiceProvider;

class UniversalLookupServiceProvider extends ServiceProvider
{
    public function register(): void
    {
        $this->mergeConfigFrom(
            __DIR__ . '/../config/universal-lookup.php',
            'universal-lookup'
        );

        $this->app->singleton(LookupService::class, function () {
            return new LookupService();
        });
    }

     
public function boot(): void
{
    $this->loadMigrationsFrom(
        __DIR__ . '/../database/migrations'
    );

    $this->loadRoutesFrom(
        __DIR__ . '/../routes/api.php'
    );

    $this->publishes([
        __DIR__ . '/../config/universal-lookup.php'
            => config_path('universal-lookup.php'),
    ], 'universal-lookup-config');
}

}
