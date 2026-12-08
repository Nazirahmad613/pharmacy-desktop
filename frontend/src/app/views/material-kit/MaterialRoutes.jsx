// src/app/routes/materialRoutes.js
import { lazy } from "react";
import Loadable from "app/components/Loadable";
import RoleRoute from "./RoleRoute";
import NavigationHub from "../../../modules/NavigationHub";
import { ROLES } from "app/navigations";

// ===== Material UI Samples =====
const AppForm = Loadable(lazy(() => import("./forms/AppForm")));
const AppMenu = Loadable(lazy(() => import("./menu/AppMenu")));
const AppIcon = Loadable(lazy(() => import("./icons/AppIcon")));
const AppProgress = Loadable(lazy(() => import("./AppProgress")));
const AppRadio = Loadable(lazy(() => import("./radio/AppRadio")));
const AppSwitch = Loadable(lazy(() => import("./switch/AppSwitch")));
const AppSlider = Loadable(lazy(() => import("./slider/AppSlider")));
const AppDialog = Loadable(lazy(() => import("./dialog/AppDialog")));
const AppCheckbox = Loadable(lazy(() => import("./checkbox/AppCheckbox")));
const AppSnackbar = Loadable(lazy(() => import("./snackbar/AppSnackbar")));
const AppExpansionPanel = Loadable(
  lazy(() => import("./expansion-panel/AppExpansionPanel"))
);

// ===== Forms & Data Entry =====
const AppAddcatagory = Loadable(lazy(() => import("./addcatagory/addcatagory")));
const AppAddmedication = Loadable(
  lazy(() => import("./addinformation/addmedication"))
);
const AppUsersPage = Loadable(lazy(() => import("./users/UsersPage")));
const AppRolesPermissionsPage = Loadable(
  lazy(() => import("./users/RolesPermissionsPage"))
);
const AppAddchanges = Loadable(lazy(() => import("./changes/addchanges")));
const AppAddprescriptions = Loadable(
  lazy(() => import("./pres_insert/pres_insert"))
);
const AppAddsales = Loadable(lazy(() => import("./sales_insert/sales_insert")));
const AppAddparchases = Loadable(lazy(() => import("./parchases/parchases")));
const AppRegistrationForm = Loadable(
  lazy(() => import("./registrations/RegistrationForm"))
);

// ===== Reports =====
const AppHospital_report = Loadable(
  lazy(() => import("./reports/Hospital_Report"))
);
const AppAccountSummaryPage = Loadable(
  lazy(() => import("./reports/AccountSummaryPage.jsx"))
);
const AppAddlogs = Loadable(lazy(() => import("./logs/logs")));
const AppMedicationStockTable = Loadable(
  lazy(() => import("./reports/medication-stock/MedicationStockTable"))
);
const AppMedicationStockChart = Loadable(
  lazy(() => import("./reports/medication-stock/MedicationStockChart"))
);
const AppSalesTable = Loadable(
  lazy(() => import("./reports/sales/SalesTable"))
);
const AppSalesChart = Loadable(
  lazy(() => import("./reports/sales/SalesChart"))
);
const AppDashboardDailyChart = Loadable(
  lazy(() => import("./reports/dashboard/DashboardDailyChart"))
);
const AppDashboardDailyTable = Loadable(
  lazy(() => import("./reports/dashboard/DashboardDailyTable"))
);
const ExaminationPage = Loadable(
  lazy(() => import("./examinations/ExaminationPage"))
);

// ===== Stock =====
const AppStock = Loadable(lazy(() => import("./stock/Stock")));

// ===== Laboratory =====
const AppLabHematology = Loadable(
  lazy(() => import("./laboratory/LabHematology"))
);
const AppLabResults = Loadable(lazy(() => import("./laboratory/LabResults")));

// ===== Radiology =====
const AppRadiology = Loadable(lazy(() => import("./radiology/Radiology")));

// ===== Accounts =====
const AppAccounts = Loadable(lazy(() => import("./accounts/accounts")));

// ===== Payroll =====
const AppPayrollDashboard = Loadable(
  lazy(() => import("./payroll/PayrollDashboard"))
);
const AppEmployeeSalaries = Loadable(
  lazy(() => import("./payroll/EmployeeSalaries"))
);
const AppSalaryPayment = Loadable(
  lazy(() => import("./payroll/SalaryPayment"))
);
const AppSalaryAdvances = Loadable(
  lazy(() => import("./payroll/SalaryAdvances"))
);
const AppPayrollReports = Loadable(
  lazy(() => import("./payroll/PayrollReports"))
);
const AppSalarySettings = Loadable(
  lazy(() => import("./payroll/SalarySettings"))
);

// ===== Pharmacy =====
const AppPharmacy = Loadable(lazy(() => import("./pharmacy/pharmacy")));
const AppPharmacySales = Loadable(
  lazy(() => import("./pharmacy/sales/PharmacySales"))
);
const AppPharmacyPrescriptions = Loadable(
  lazy(() => import("./pharmacy/prescriptions/PharmacyPrescriptions"))
);
const AppPharmacyInventory = Loadable(
  lazy(() => import("./pharmacy/inventory/inventory"))
);
const AppPharmacyMedications = Loadable(
  lazy(() => import("./pharmacy/medications/PharmacyMedications"))
);
const AppPharmacyHistory = Loadable(
  lazy(() => import("./pharmacy/history/PharmacyHistory"))
);
const AppPharmacyExecutions = Loadable(
  lazy(() => import("./pharmacy/executions/PharmacyPrescriptionExecutions"))
);

// ===== Departments =====
const AppDepartmentsPage = Loadable(
  lazy(() => import("./departments/DepartmentsPage"))
);

const ADMINS = [ROLES.ADMIN, ROLES.SUPER_ADMIN];

// ============================================================
// ===== Routes =====
// ============================================================
const materialRoutes = [
  // ===== Material UI Samples (فقط Admin) =====
  {
    path: "/material/form",
    element: (
      <RoleRoute allowedRoles={ADMINS}>
        <AppForm />
      </RoleRoute>
    ),
  },
  {
    path: "/material/icons",
    element: (
      <RoleRoute allowedRoles={ADMINS}>
        <AppIcon />
      </RoleRoute>
    ),
  },
  {
    path: "/material/progress",
    element: (
      <RoleRoute allowedRoles={ADMINS}>
        <AppProgress />
      </RoleRoute>
    ),
  },
  {
    path: "/material/menu",
    element: (
      <RoleRoute allowedRoles={ADMINS}>
        <AppMenu />
      </RoleRoute>
    ),
  },
  {
    path: "/material/checkbox",
    element: (
      <RoleRoute allowedRoles={ADMINS}>
        <AppCheckbox />
      </RoleRoute>
    ),
  },
  {
    path: "/material/switch",
    element: (
      <RoleRoute allowedRoles={ADMINS}>
        <AppSwitch />
      </RoleRoute>
    ),
  },
  {
    path: "/material/radio",
    element: (
      <RoleRoute allowedRoles={ADMINS}>
        <AppRadio />
      </RoleRoute>
    ),
  },
  {
    path: "/material/slider",
    element: (
      <RoleRoute allowedRoles={ADMINS}>
        <AppSlider />
      </RoleRoute>
    ),
  },
  {
    path: "/material/expansion-panel",
    element: (
      <RoleRoute allowedRoles={ADMINS}>
        <AppExpansionPanel />
      </RoleRoute>
    ),
  },
  {
    path: "/material/dialog",
    element: (
      <RoleRoute allowedRoles={ADMINS}>
        <AppDialog />
      </RoleRoute>
    ),
  },
  {
    path: "/material/snackbar",
    element: (
      <RoleRoute allowedRoles={ADMINS}>
        <AppSnackbar />
      </RoleRoute>
    ),
  },

  // ===== Examinations (Admin + Doctor) =====
  {
    path: "/material/examinations",
    element: (
      <RoleRoute allowedRoles={[...ADMINS, ROLES.DOCTOR]}>
        <ExaminationPage />
      </RoleRoute>
    ),
  },

  // ===== Forms & Data Entry =====
  {
    path: "/material/addinformation",
    element: (
      <RoleRoute allowedRoles={ADMINS}>
        <AppAddmedication />
      </RoleRoute>
    ),
  },
  {
    path: "/material/changes",
    element: (
      <RoleRoute allowedRoles={[...ADMINS, ROLES.ACCOUNTANT]}>
        <AppAddchanges />
      </RoleRoute>
    ),
  },
  {
    path: "/material/pres_insert",
    element: (
      <RoleRoute allowedRoles={[...ADMINS, ROLES.DOCTOR]}>
        <AppAddprescriptions />
      </RoleRoute>
    ),
  },
  {
    path: "/material/sales_insert",
    element: (
      <RoleRoute allowedRoles={[...ADMINS, ROLES.ACCOUNTANT]}>
        <AppAddsales />
      </RoleRoute>
    ),
  },
  {
    path: "/material/parchases",
    element: (
      <RoleRoute allowedRoles={[...ADMINS, ROLES.ACCOUNTANT]}>
        <AppAddparchases />
      </RoleRoute>
    ),
  },
  {
    path: "/material/addcatagory",
    element: (
      <RoleRoute allowedRoles={ADMINS}>
        <AppAddcatagory />
      </RoleRoute>
    ),
  },
  {
    path: "/material/registrations",
    element: (
      <RoleRoute allowedRoles={[...ADMINS, ROLES.RECEPTIONIST]}>
        <AppRegistrationForm />
      </RoleRoute>
    ),
  },
  {
    path: "/material/logs",
    element: (
      <RoleRoute allowedRoles={ADMINS}>
        <AppAddlogs />
      </RoleRoute>
    ),
  },

  // ============================================================
  // ===== ✅ Payroll Routes (تودرتو) =====
  // ============================================================
  {
    path: "/material/payroll",
    element: (
      <RoleRoute allowedRoles={[...ADMINS, ROLES.ACCOUNTANT]}>
        <NavigationHub groupKey="payroll_management" />
      </RoleRoute>
    ),
    children: [
      { index: true, element: <AppPayrollDashboard /> },
      { path: "employees", element: <AppEmployeeSalaries /> },
      { path: "payment", element: <AppSalaryPayment /> },
      { path: "advances", element: <AppSalaryAdvances /> },
      { path: "reports", element: <AppPayrollReports /> },
      { path: "settings", element: <AppSalarySettings /> },
    ],
  },

  // ============================================================
  // ===== ✅ Pharmacy Routes (تودرتو) =====
  // ============================================================
  {
    path: "/material/pharmacy",
    element: (
      <RoleRoute
        allowedRoles={[...ADMINS, ROLES.PHARMACIST, ROLES.ACCOUNTANT]}
      >
        <NavigationHub groupKey="pharmacy_menu" />
      </RoleRoute>
    ),
    children: [
      { index: true, element: <AppPharmacy /> },
      { path: "sales", element: <AppPharmacySales /> },
      { path: "prescriptions", element: <AppPharmacyPrescriptions /> },
      { path: "inventory", element: <AppPharmacyInventory /> },
      { path: "medications", element: <AppPharmacyMedications /> },
      { path: "history", element: <AppPharmacyHistory /> },
      { path: "executions", element: <AppPharmacyExecutions /> },
    ],
  },

  // ============================================================
  // ===== ✅ Finance Routes (تودرتو) — جدید =====
  // ============================================================
  {
    path: "/material/finance",
    element: (
      <RoleRoute allowedRoles={[...ADMINS, ROLES.ACCOUNTANT]}>
        <NavigationHub groupKey="finance_management" />
      </RoleRoute>
    ),
    children: [
      { path: "parchases", element: <AppAddparchases /> },
      { path: "sales_insert", element: <AppAddsales /> },
      { path: "changes", element: <AppAddchanges /> },
      // ⭐ payment حذف شد چون AppPaymentForm تعریف نشده
    ],
  },

  // ============================================================
  // ===== ✅ Settings Routes (تودرتو) — جدید =====
  // ============================================================
  {
    path: "/material/settings",
    element: (
      <RoleRoute allowedRoles={ADMINS}>
        <NavigationHub groupKey="settings" />
      </RoleRoute>
    ),
    children: [
      { path: "addinformation", element: <AppAddmedication /> },
      { path: "addcatagory", element: <AppAddcatagory /> },
      { path: "departments", element: <AppDepartmentsPage /> },
      { path: "logs", element: <AppAddlogs /> },
    ],
  },

  // ============================================================
  // ===== ✅ Laboratory Routes (تودرتو) — جدید =====
  // ============================================================
  {
    path: "/material/laboratory",
    element: (
      <RoleRoute allowedRoles={[...ADMINS, ROLES.DOCTOR, ROLES.LAB_TECH]}>
        <NavigationHub groupKey="laboratory_menu" />
      </RoleRoute>
    ),
    children: [
      { path: "hematology", element: <AppLabHematology /> },
      { path: "results", element: <AppLabResults /> },
    ],
  },

  // ============================================================
  // ===== ✅ Stock Routes =====
  // ============================================================
  {
    path: "/material/stock",
    element: (
      <RoleRoute
        allowedRoles={[...ADMINS, ROLES.PHARMACIST, ROLES.ACCOUNTANT]}
      >
        <AppStock />
      </RoleRoute>
    ),
  },

  // ============================================================
  // ===== ✅ Radiology Routes =====
  // ============================================================
  {
    path: "/material/radiology",
    element: (
      <RoleRoute
        allowedRoles={[...ADMINS, ROLES.DOCTOR, ROLES.RADIOLOGIST]}
      >
        <AppRadiology />
      </RoleRoute>
    ),
  },

  // ============================================================
  // ===== ✅ Accounts Routes =====
  // ============================================================
  {
    path: "/material/accounts",
    element: (
      <RoleRoute allowedRoles={[...ADMINS, ROLES.ACCOUNTANT]}>
        <AppAccounts />
      </RoleRoute>
    ),
  },
  {
    path: "/material/reports/account-summary",
    element: (
      <RoleRoute allowedRoles={[...ADMINS, ROLES.ACCOUNTANT]}>
        <AppAccountSummaryPage />
      </RoleRoute>
    ),
  },

  // ============================================================
  // ===== ✅ Reports Routes (تودرتو) =====
  // ============================================================
  {
    path: "/material/reports",
    element: (
      <RoleRoute allowedRoles={[...ADMINS, ROLES.DOCTOR, ROLES.ACCOUNTANT, ROLES.PHARMACIST]}>
        <NavigationHub groupKey="reports_menu" />
      </RoleRoute>
    ),
    children: [
      { path: "hospital", element: <AppHospital_report /> },
      { path: "account-summary", element: <AppAccountSummaryPage /> },

      {
        path: "medication-stock",
        element: (
          <RoleRoute allowedRoles={[...ADMINS, ROLES.PHARMACIST, ROLES.ACCOUNTANT]}>
            <NavigationHub groupKey="medication_stock_group" />
          </RoleRoute>
        ),
        children: [
          { path: "table", element: <AppMedicationStockTable /> },
          { path: "chart", element: <AppMedicationStockChart /> },
        ],
      },

      {
        path: "sales",
        element: (
          <RoleRoute allowedRoles={[...ADMINS, ROLES.ACCOUNTANT]}>
            <NavigationHub groupKey="sales_group" />
          </RoleRoute>
        ),
        children: [
          { path: "table", element: <AppSalesTable /> },
          { path: "chart", element: <AppSalesChart /> },
        ],
      },

      {
        path: "dashboard",
        element: (
          <RoleRoute allowedRoles={[...ADMINS, ROLES.DOCTOR, ROLES.ACCOUNTANT]}>
            <NavigationHub groupKey="daily_report_group" />
          </RoleRoute>
        ),
        children: [
          { path: "daily-table", element: <AppDashboardDailyTable /> },
          { path: "daily-chart", element: <AppDashboardDailyChart /> },
        ],
      },
    ],
  },

  // ============================================================
  // ===== ✅ Users & Permissions (تودرتو) =====
  // ============================================================
  {
    path: "/material/users",
    element: (
      <RoleRoute allowedRoles={ADMINS}>
        <NavigationHub groupKey="user_management" />
      </RoleRoute>
    ),
    children: [
      { index: true, element: <AppUsersPage /> },
      { path: "roles-permissions", element: <AppRolesPermissionsPage /> },
    ],
  },

  // ============================================================
  // ===== ✅ Departments Routes =====
  // ============================================================
  {
    path: "/material/departments",
    element: (
      <RoleRoute allowedRoles={ADMINS}>
        <AppDepartmentsPage />
      </RoleRoute>
    ),
  },
];

export default materialRoutes;