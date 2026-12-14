# Universal Lookup for Laravel

Reusable lookup/reference-data package. The package owns only its four lookup tables and does not modify application business tables.

## Requirements

- PHP 8.2+
- Laravel 11 or 12
- SQLite, MySQL, or PostgreSQL supported by Laravel migrations

## Local installation in a Laravel application

Copy this package folder into:

`packages/nazirahmad/universal-lookup`

Add a path repository to the application's root `composer.json`:

```json
{
    "repositories": [
        {
            "type": "path",
            "url": "packages/nazirahmad/universal-lookup",
            "options": {
                "symlink": true
            }
        }
    ]
}
```

Keep any existing `repositories` entries; add this entry rather than replacing them.

Then run:

```bash
composer require nazirahmad613/universal-lookup:@dev
php artisan migrate
```

Laravel package discovery registers the service provider. The package migrations use the application's configured database connection, so the four tables are created in the same SQLite database by default.

## Read data

```php
use NazirAhmad\UniversalLookup\LookupService;

$lookups = app(LookupService::class);

$units = $lookups->values('measurement_units');
$meter = $lookups->value('measurement_units', 'meter');
```

Set the application's locale before reading translated names:

```php
app()->setLocale('fa');

foreach ($units as $unit) {
    echo $unit->code;
    echo $unit->name;
}
```

Translations are eager-loaded by `LookupService` to avoid N+1 queries.

## Important rules

- `code` is a permanent machine identifier. Do not use translated names as identifiers.
- Do not physically delete values used by business records. Deactivate them instead.
- `parent_id` is optional. Parent-child group consistency and cycle prevention must be validated in the write service before hierarchical editing is enabled.
- `metadata` is for optional non-critical attributes, not a replacement for proper business tables or typed columns.
- This first foundation release intentionally does not seed domain-specific groups, add API routes, or alter existing application tables.
- Authentication and authorization remain the responsibility of the host application.
