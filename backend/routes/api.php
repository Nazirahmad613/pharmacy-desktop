<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use Illuminate\Support\Facades\DB;

// ==================== Controllers ====================
use App\Http\Controllers\AuthController;
use App\Http\Controllers\LogController;
use App\Http\Controllers\MedicationController;
use App\Http\Controllers\StockController;
use App\Http\Controllers\CustomersController;
use App\Http\Controllers\DoctorTreatmentController;
use App\Http\Controllers\SalesController;
use App\Http\Controllers\SalesDetailsController;
use App\Http\Controllers\ViewMedicationsController;
use App\Http\Controllers\ViewProfitLossController;
use App\Http\Controllers\NotificationController;
use App\Http\Controllers\CategoryController;
use App\Http\Controllers\DashboardController;
use App\Http\Controllers\StockReportController;
use App\Http\Controllers\ParchasesController;
use App\Http\Controllers\SalesFullDetailsController;
use App\Http\Controllers\RegistrationsController;
use App\Http\Controllers\JournalController;
use App\Http\Controllers\HospitalReportController;
use App\Http\Controllers\PrescriptionController;
use App\Http\Controllers\AccountSummaryController;
use App\Http\Controllers\UserController;
use App\Http\Controllers\RoleController;
use App\Http\Controllers\PermissionController;
use App\Http\Controllers\DepartmentController;
use App\Http\Controllers\BenefitController;
use App\Http\Controllers\ProfileController;
use App\Http\Controllers\ViewInventoryController;
use App\Http\Controllers\ExaminationController;
use App\Http\Controllers\LaboratoryRequestController;
use App\Http\Controllers\LaboratoryFeeController;
use App\Http\Controllers\PrescriptionFeeController;
use App\Http\Controllers\LaboratoryController;
use App\Http\Controllers\LaboratoryResultController;
use App\Http\Controllers\RadiologyRequestController;
use App\Http\Controllers\RadiologyFeeController;
use App\Http\Controllers\RadiologyResultController;
use App\Http\Controllers\OperationController;
use App\Http\Controllers\AdmissionRequestController;
use App\Http\Controllers\AdmissionFeeController;
use App\Http\Controllers\WardController;
use App\Http\Controllers\BedController;
use App\Http\Controllers\AccountController;
use App\Http\Controllers\PharmacyExecutionController;
use App\Http\Controllers\ExternalPrescriptionController;
use App\Http\Controllers\TreatmentHistoryController;
use App\Http\Controllers\PatientController;
use App\Http\Controllers\FollowUpController;
use App\Http\Controllers\JournalRefSourceController;
// ✅ Payroll
use App\Http\Controllers\PayrollModelController;
use App\Http\Controllers\HospitalSettingController;

// ✅ Emergency
use App\Http\Controllers\EmergencyController;
use App\Http\Controllers\EmergencyTriageController;
use App\Http\Controllers\EmergencyTreatmentController;
use App\Http\Controllers\EmergencyVitalController;

/*
|--------------------------------------------------------------------------
| API Test
|--------------------------------------------------------------------------
*/
Route::get('/test', function () {
    return response()->json(['message' => 'API is working', 'timestamp' => now()]);
});

/*
|--------------------------------------------------------------------------
| Authentication (PUBLIC)
|--------------------------------------------------------------------------
*/
Route::post('/register', [AuthController::class, 'register']);
Route::post('/login', [AuthController::class, 'login']);

Route::get('/sales-view', [SalesController::class, 'view']);
Route::get('/sales/chart', [SalesController::class, 'chart']);

/*
|--------------------------------------------------------------------------
| Stock Routes (PUBLIC)
|--------------------------------------------------------------------------
*/
Route::prefix('stock')->group(function () {
    Route::get('/', [StockController::class, 'index']);
    Route::get('/summary', [StockController::class, 'summary']);
    Route::get('/expiring', [StockController::class, 'expiring']);
    Route::get('/expired', [StockController::class, 'expired']);
    Route::get('/report', [StockController::class, 'report']);
    Route::post('/check', [StockController::class, 'check']);
    Route::get('/suppliers/{medId}', [StockController::class, 'getSuppliersByMedication']);
    Route::get('/details/{medId}', [StockController::class, 'getStockDetails']);
    Route::get('/types/{medId}', [StockController::class, 'getTypesByMedication']);

    Route::get('/reports/medication-stock',         [StockReportController::class, 'medicationStock']);
    Route::get('/reports/medication-stock/summary', [StockReportController::class, 'summary']);
});

Route::post('/sales/check-stock', [SalesController::class, 'checkStockBeforeSale']);
Route::post('/sales/check-multiple-stock', [SalesController::class, 'checkMultipleStockBeforeSale']);
Route::get('/low-stock', [StockController::class, 'lowStock']);

/*
|--------------------------------------------------------------------------
| Protected Routes (Token-based)
|--------------------------------------------------------------------------
*/
Route::middleware('auth:sanctum')->group(function () {

    Route::put('/profile', [ProfileController::class, 'updateProfile']);
    Route::get('/profile', [ProfileController::class, 'getProfile']);

    // ===== Logs =====
    Route::get('/logs', [LogController::class, 'index']);

    // ============================================================
    // ✅ Users Management
    // ============================================================
    Route::get('/users/by-role', [UserController::class, 'getByRole']);
    Route::get('/users', [UserController::class, 'index']);
    Route::post('/users', [UserController::class, 'store']);
    Route::get('/users/{user}', [UserController::class, 'show']);
    Route::put('/users/{user}', [UserController::class, 'update']);
    Route::post('/users/{user}', [UserController::class, 'update']);
    Route::delete('/users/{user}', [UserController::class, 'destroy']);

    // ===== Auth =====
    Route::get('/me', [AuthController::class, 'me']);
    Route::post('/logout', [AuthController::class, 'logout']);

    // ===== Roles Management =====
    Route::get('/roles', [RoleController::class, 'index']);
    Route::post('/roles', [RoleController::class, 'store']);
    Route::delete('/roles/{id}', [RoleController::class, 'destroy']);
    Route::post('/roles/{id}/permissions', [RoleController::class, 'assignPermissions']);
    Route::delete('/roles/{id}/permissions/{permissionId}', [RoleController::class, 'removePermission']);

    // ===== Permissions Management =====
    Route::get('/permissions', [PermissionController::class, 'index']);
    Route::post('/permissions', [PermissionController::class, 'store']);
    Route::delete('/permissions/{id}', [PermissionController::class, 'destroy']);

    // ============================================================
    // ✅ Departments
    // ============================================================
    Route::prefix('departments')->name('departments.')->group(function () {

        Route::get('/active',       [DepartmentController::class, 'active'])->name('active');
        Route::get('/statistics',   [DepartmentController::class, 'statistics'])->name('statistics');
        Route::get('/search',       [DepartmentController::class, 'search'])->name('search');
        Route::get('/doctors/{id}', [DepartmentController::class, 'doctors'])->name('doctors')
            ->where('id', '[0-9]+');

        Route::get('/',      [DepartmentController::class, 'index'])->name('index');
        Route::post('/',     [DepartmentController::class, 'store'])->name('store');
        Route::get('/{id}',  [DepartmentController::class, 'show'])->name('show')
            ->where('id', '[0-9]+');
        Route::put('/{id}',  [DepartmentController::class, 'update'])->name('update')
            ->where('id', '[0-9]+');
        Route::patch('/{id}', [DepartmentController::class, 'update'])->name('update.patch')
            ->where('id', '[0-9]+');
        Route::delete('/{id}', [DepartmentController::class, 'destroy'])->name('destroy')
            ->where('id', '[0-9]+');

        Route::patch('/{id}/toggle-status', [DepartmentController::class, 'toggleStatus'])
            ->name('toggle-status')
            ->where('id', '[0-9]+');
    });

    // ===== Dashboard =====
    Route::get('/dashboard', [DashboardController::class, 'index']);
    Route::get('/dashboard-daily', [DashboardController::class, 'index']);
    Route::get('/dashboard-sales', [DashboardController::class, 'sales']);

    // ===== Medications =====
    Route::get('/medications', [MedicationController::class, 'index']);
    Route::post('/medications', [MedicationController::class, 'store']);
    Route::get('/medications/{med_id}', [MedicationController::class, 'show']);
    Route::put('/medications/{med_id}', [MedicationController::class, 'update']);
    Route::delete('/medications/{med_id}', [MedicationController::class, 'destroy']);

    // ============================================================
 
    
    
    });
 
 

    // ✅ مسیرهای بخش‌ها (Wards)
    Route::prefix('wards')->name('wards.')->group(function () {
        Route::get('/statistics', [WardController::class, 'getStatistics'])->name('statistics');

        Route::get('/', [WardController::class, 'index'])->name('index');
        Route::post('/', [WardController::class, 'store'])->name('store');
        Route::get('/{id}', [WardController::class, 'show'])->name('show');
        Route::put('/{id}', [WardController::class, 'update'])->name('update');
        Route::delete('/{id}', [WardController::class, 'destroy'])->name('destroy');

        Route::get('/{wardId}/beds', [WardController::class, 'getBeds'])->name('beds');
    });
 
  
  
 
 
    // ============================================================
    // ✅ Registrations
    // ============================================================
    Route::prefix('registrations')->group(function () {
        Route::get('/today',       [RegistrationsController::class, 'today']);
        Route::get('/by-doctor',   [RegistrationsController::class, 'byDoctor']);
        Route::get('/statistics',  [RegistrationsController::class, 'statistics']);
        Route::get('/patient/{patientId}', [RegistrationsController::class, 'byPatient'])
            ->where('patientId', '[0-9]+');

        Route::put('/{id}/status', [RegistrationsController::class, 'updateStatus'])
            ->where('id', '[0-9]+');

        Route::get('/',     [RegistrationsController::class, 'index']);
        Route::post('/',    [RegistrationsController::class, 'store']);
        Route::get('/{id}', [RegistrationsController::class, 'show'])->where('id', '[0-9]+');
        Route::put('/{id}', [RegistrationsController::class, 'update'])->where('id', '[0-9]+');
        Route::delete('/{id}', [RegistrationsController::class, 'destroy'])->where('id', '[0-9]+');
    });

    // ============================================================
    // ✅ Customers
    // ============================================================
    Route::prefix('customers')->group(function () {
        Route::get('/', [CustomersController::class, 'index']);
        Route::post('/', [CustomersController::class, 'store']);
        Route::get('/{id}', [CustomersController::class, 'show'])->where('id', '[0-9]+');
        Route::put('/{id}', [CustomersController::class, 'update'])->where('id', '[0-9]+');
        Route::delete('/{id}', [CustomersController::class, 'destroy'])->where('id', '[0-9]+');
    });

    // ============================================================
    // ✅ Categories
    // ============================================================
    Route::prefix('categories')->group(function () {
        Route::get('/', [CategoryController::class, 'index']);
        Route::post('/', [CategoryController::class, 'store']);
        Route::get('/{id}', [CategoryController::class, 'show'])->where('id', '[0-9]+');
        Route::put('/{id}', [CategoryController::class, 'update'])->where('id', '[0-9]+');
        Route::delete('/{id}', [CategoryController::class, 'destroy'])->where('id', '[0-9]+');
    });

    // ============================================================
    // ✅ Sales
    // ============================================================
    Route::prefix('sales')->group(function () {
        Route::get('/statistics', [SalesController::class, 'statistics']);
        Route::get('/report', [SalesController::class, 'report']);

        Route::get('/', [SalesController::class, 'index']);
        Route::post('/', [SalesController::class, 'store']);
        Route::get('/{id}', [SalesController::class, 'show'])->where('id', '[0-9]+');
        Route::put('/{id}', [SalesController::class, 'update'])->where('id', '[0-9]+');
        Route::delete('/{id}', [SalesController::class, 'destroy'])->where('id', '[0-9]+');
    });

    Route::prefix('sales-details')->group(function () {
        Route::get('/sale/{saleId}', [SalesDetailsController::class, 'bySale'])->where('saleId', '[0-9]+');

        Route::get('/', [SalesDetailsController::class, 'index']);
        Route::post('/', [SalesDetailsController::class, 'store']);
        Route::get('/{id}', [SalesDetailsController::class, 'show'])->where('id', '[0-9]+');
        Route::put('/{id}', [SalesDetailsController::class, 'update'])->where('id', '[0-9]+');
        Route::delete('/{id}', [SalesDetailsController::class, 'destroy'])->where('id', '[0-9]+');
    });

    Route::prefix('sales-full-details')->group(function () {
        Route::get('/', [SalesFullDetailsController::class, 'index']);
        Route::get('/{saleId}', [SalesFullDetailsController::class, 'show'])->where('saleId', '[0-9]+');
    });

    // ============================================================
    // ✅ Purchases
    // ============================================================
    Route::prefix('purchases')->group(function () {
        Route::get('/statistics', [ParchasesController::class, 'statistics']);

        Route::get('/', [ParchasesController::class, 'index']);
        Route::post('/', [ParchasesController::class, 'store']);
        Route::get('/{id}', [ParchasesController::class, 'show'])->where('id', '[0-9]+');
        Route::put('/{id}', [ParchasesController::class, 'update'])->where('id', '[0-9]+');
        Route::patch('/{id}', [ParchasesController::class, 'update'])->where('id', '[0-9]+');
        Route::delete('/{id}', [ParchasesController::class, 'destroy'])->where('id', '[0-9]+');
    });

    Route::prefix('parchases')->group(function () {
        Route::get('/statistics', [ParchasesController::class, 'statistics']);

        Route::get('/', [ParchasesController::class, 'index']);
        Route::post('/', [ParchasesController::class, 'store']);
        Route::get('/{id}', [ParchasesController::class, 'show'])->where('id', '[0-9]+');
        Route::put('/{id}', [ParchasesController::class, 'update'])->where('id', '[0-9]+');
        Route::patch('/{id}', [ParchasesController::class, 'update'])->where('id', '[0-9]+');
        Route::delete('/{id}', [ParchasesController::class, 'destroy'])->where('id', '[0-9]+');
    });

    // ============================================================
    // ✅ Inventory
    // ============================================================
    Route::prefix('inventory')->group(function () {
        Route::get('/summary', [ViewInventoryController::class, 'summary']);
        Route::get('/movements', [ViewInventoryController::class, 'movements']);
        Route::get('/low-stock', [ViewInventoryController::class, 'lowStock']);
        Route::get('/', [ViewInventoryController::class, 'index']);
    });

    Route::get('/medications-view', [ViewMedicationsController::class, 'index']);
    Route::get('/medications-view/{id}', [ViewMedicationsController::class, 'show'])->where('id', '[0-9]+');

    // ============================================================
    // ✅ Profit & Loss
    // ============================================================
    Route::prefix('profit-loss')->group(function () {
        Route::get('/', [ViewProfitLossController::class, 'index']);
        Route::get('/summary', [ViewProfitLossController::class, 'summary']);
        Route::get('/by-date', [ViewProfitLossController::class, 'byDateRange']);
    });

    // ============================================================
    // ✅ Notifications
    // ============================================================
    Route::prefix('notifications')->group(function () {
        Route::get('/', [NotificationController::class, 'index']);
        Route::get('/unread-count', [NotificationController::class, 'unreadCount']);
        Route::post('/', [NotificationController::class, 'store']);
        Route::post('/{id}/read', [NotificationController::class, 'markAsRead'])->where('id', '[0-9]+');
        Route::post('/read-all', [NotificationController::class, 'markAllAsRead']);
        Route::delete('/{id}', [NotificationController::class, 'destroy'])->where('id', '[0-9]+');
    });

    // ============================================================
    // ✅ Accounts / Account Summary / Journal
    // ============================================================
    Route::prefix('accounts')->group(function () {
        Route::get('/statistics', [AccountController::class, 'statistics']);

        Route::get('/', [AccountController::class, 'index']);
        Route::post('/', [AccountController::class, 'store']);
        Route::get('/{id}', [AccountController::class, 'show'])->where('id', '[0-9]+');
        Route::put('/{id}', [AccountController::class, 'update'])->where('id', '[0-9]+');
        Route::delete('/{id}', [AccountController::class, 'destroy'])->where('id', '[0-9]+');
    });

    Route::prefix('account-summary')->group(function () {
        Route::get('/', [AccountSummaryController::class, 'index']);
        Route::get('/by-account/{accountId}', [AccountSummaryController::class, 'byAccount'])->where('accountId', '[0-9]+');
        Route::get('/by-date', [AccountSummaryController::class, 'byDateRange']);
    });

    Route::prefix('journal')->group(function () {
        Route::get('/statistics', [JournalController::class, 'statistics']);
        Route::get('/by-source', [JournalController::class, 'bySource']);

        Route::get('/', [JournalController::class, 'index']);
        Route::post('/', [JournalController::class, 'store']);
        Route::get('/{id}', [JournalController::class, 'show'])->where('id', '[0-9]+');
        Route::put('/{id}', [JournalController::class, 'update'])->where('id', '[0-9]+');
        Route::delete('/{id}', [JournalController::class, 'destroy'])->where('id', '[0-9]+');
    });

    // ✅ روت‌های کامل journals برای صفحه ثبت و مدیریت محاسبات (JournalPage)
    Route::prefix('journals')->group(function () {
        Route::get('/statistics',          [JournalController::class, 'statistics']);
        Route::get('/by-source',           [JournalController::class, 'bySource']);
        Route::get('/account-ref-groups',  [JournalController::class, 'accountRefGroups']);
        Route::get('/user-role-groups',    [JournalController::class, 'userRoleGroups']);
        Route::get('/ref-sources-dynamic', [JournalController::class, 'refSourcesDynamic']);

        Route::post('/upsert',             [JournalController::class, 'upsert']);
        Route::post('/upsert/{id}',        [JournalController::class, 'upsert'])->where('id', '[0-9]+');

        Route::get('/',                    [JournalController::class, 'index']);
        Route::post('/',                   [JournalController::class, 'store']);
        Route::get('/{id}',                [JournalController::class, 'show'])->where('id', '[0-9]+');
        Route::put('/{id}',                [JournalController::class, 'update'])->where('id', '[0-9]+');
        Route::delete('/{id}',             [JournalController::class, 'destroy'])->where('id', '[0-9]+');
    });

    Route::prefix('journal-ref-sources')->group(function () {
        Route::get('/', [JournalRefSourceController::class, 'index']);
        Route::post('/', [JournalRefSourceController::class, 'store']);
        Route::get('/{id}', [JournalRefSourceController::class, 'show'])->where('id', '[0-9]+');
        Route::put('/{id}', [JournalRefSourceController::class, 'update'])->where('id', '[0-9]+');
        Route::delete('/{id}', [JournalRefSourceController::class, 'destroy'])->where('id', '[0-9]+');
    });

    // ============================================================
    // ✅ Reports
    // ============================================================
    Route::prefix('reports')->group(function () {
        Route::get('/hospital', [HospitalReportController::class, 'index']);
        Route::get('/hospital/summary', [HospitalReportController::class, 'summary']);
        Route::get('/hospital/by-date', [HospitalReportController::class, 'byDateRange']);
        Route::get('/hospital/export', [HospitalReportController::class, 'export']);

        Route::get('/laboratory', [LaboratoryResultController::class, 'getRequestsWithResults']);
        Route::get('/laboratory/requests', [LaboratoryRequestController::class, 'getAllRequests']);
        Route::get('/laboratory/fees', [LaboratoryFeeController::class, 'getAllRequests']);

        Route::get('/radiology', [RadiologyResultController::class, 'getRequestsWithResults']);
        Route::get('/radiology/requests', [RadiologyRequestController::class, 'getAllRequests']);
        Route::get('/radiology/fees', [RadiologyFeeController::class, 'getAllRequests']);

        Route::get('/sales', [SalesController::class, 'report']);
        Route::get('/sales/statistics', [SalesController::class, 'statistics']);
        Route::get('/purchases', [ParchasesController::class, 'statistics']);

        Route::get('/patients', [PatientController::class, 'statistics']);
        Route::get('/registrations', [RegistrationsController::class, 'statistics']);
        Route::get('/registrations/today', [RegistrationsController::class, 'today']);
        Route::get('/registrations/by-doctor', [RegistrationsController::class, 'byDoctor']);

        Route::get('/profit-loss', [ViewProfitLossController::class, 'index']);
        Route::get('/profit-loss/summary', [ViewProfitLossController::class, 'summary']);
        Route::get('/profit-loss/by-date', [ViewProfitLossController::class, 'byDateRange']);
        Route::get('/account-summary', [AccountSummaryController::class, 'index']);
        Route::get('/account-summary/by-date', [AccountSummaryController::class, 'byDateRange']);

        Route::get('/inventory', [ViewInventoryController::class, 'index']);
        Route::get('/inventory/summary', [ViewInventoryController::class, 'summary']);
        Route::get('/inventory/low-stock', [ViewInventoryController::class, 'lowStock']);

        // ✅ medication-stock اضافه شد
        Route::get('/medication-stock', [StockReportController::class, 'medicationStock']);
        Route::get('/medication-stock/summary', [StockReportController::class, 'summary']);
    });

    // ✅ مسیرهای جایگزین برای سازگاری با فرانت‌های قدیمی
    Route::get('/hospital-reports', [HospitalReportController::class, 'index']);
    Route::get('/sales-report', [SalesController::class, 'report']);

    // ============================================================
    // ✅ Benefits
    // ============================================================
    Route::prefix('benefits')->group(function () {
        // ⚠️ روت‌های خاص قبل از /{id}
        Route::get('/chart', [BenefitController::class, 'chart']);
        Route::get('/summary', [BenefitController::class, 'summary']);

        Route::get('/', [BenefitController::class, 'index']);
        Route::post('/', [BenefitController::class, 'store']);
        Route::get('/{id}', [BenefitController::class, 'show'])->where('id', '[0-9]+');
        Route::put('/{id}', [BenefitController::class, 'update'])->where('id', '[0-9]+');
        Route::delete('/{id}', [BenefitController::class, 'destroy'])->where('id', '[0-9]+');
    });

    // ============================================================
    // ✅ Payroll (معاشات)
    // ============================================================
    Route::prefix('payroll')->group(function () {
        Route::get('/dashboard', [PayrollModelController::class, 'getDashboard']);

        Route::get('/employees',          [PayrollModelController::class, 'getEmployees']);
        Route::post('/employees',         [PayrollModelController::class, 'createEmployee']);
        Route::get('/employees/{id}',     [PayrollModelController::class, 'getEmployee']);
        Route::put('/employees/{id}',     [PayrollModelController::class, 'updateEmployee']);
        Route::post('/employees/{id}',    [PayrollModelController::class, 'updateEmployee']);
        Route::delete('/employees/{id}',  [PayrollModelController::class, 'deleteEmployee']);

        Route::post('/salaries/pay-bulk', [PayrollModelController::class, 'paySalariesBulk']);
        Route::post('/salaries/generate', [PayrollModelController::class, 'generateSalaries']);
        Route::get('/salaries',           [PayrollModelController::class, 'getSalaries']);

        Route::post('/payments',          [PayrollModelController::class, 'paySalariesBulk']);
        Route::get('/payments',           [PayrollModelController::class, 'getSalaries']);

        Route::get('/advances',                   [PayrollModelController::class, 'getAdvances']);
        Route::post('/advances',                  [PayrollModelController::class, 'createAdvance']);
        Route::get('/advances/balances',          [PayrollModelController::class, 'getEmployeeAdvanceBalances']);
        Route::post('/advances/{id}/approve',     [PayrollModelController::class, 'approveAdvance'])->where('id', '[0-9]+');
        Route::post('/advances/{id}/reject',      [PayrollModelController::class, 'rejectAdvance'])->where('id', '[0-9]+');

        Route::get('/reports',           [PayrollModelController::class, 'getReports']);
        Route::get('/reports/periods',   [PayrollModelController::class, 'getReportPeriods']);

        Route::get('/settings',          [PayrollModelController::class, 'getSettings']);
        Route::post('/settings',         [PayrollModelController::class, 'updateSettings']);
        Route::put('/settings',          [PayrollModelController::class, 'updateSettings']);

        Route::get('/debug/advance',     [PayrollModelController::class, 'debugAdvance']);
    });
// Route::prefix('customers/{custId}/points')->group(function () {
//     Route::get('/balance',  [CustomerPointController::class, 'balance']);
//     Route::get('/history',  [CustomerPointController::class, 'history']);
//     Route::post('/redeem',  [CustomerPointController::class, 'redeem']);
// });
    // ============================================================
    
      

 