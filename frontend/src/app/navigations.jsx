// src/app/navigations.jsx
import DashboardIcon from "@mui/icons-material/Dashboard";
import LoginIcon from "@mui/icons-material/Login";
import AppRegistrationIcon from "@mui/icons-material/AppRegistration";
import VaccinesIcon from "@mui/icons-material/Vaccines";
import ChangeCircleIcon from "@mui/icons-material/ChangeCircle";
import DescriptionIcon from "@mui/icons-material/Description";
import PointOfSaleIcon from "@mui/icons-material/PointOfSale";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import CategoryIcon from "@mui/icons-material/Category";
import PaymentIcon from "@mui/icons-material/Payment";
import PeopleIcon from "@mui/icons-material/People";
import AssessmentIcon from "@mui/icons-material/Assessment";
import LocalHospitalIcon from "@mui/icons-material/LocalHospital";
import AccountBalanceIcon from "@mui/icons-material/AccountBalance";
import BarChartIcon from "@mui/icons-material/BarChart";
import MenuBookIcon from "@mui/icons-material/MenuBook";
import InventoryIcon from "@mui/icons-material/Inventory";
import ScienceIcon from "@mui/icons-material/Science";
import RadioIcon from "@mui/icons-material/Radio";
import AccountBalanceWalletIcon from "@mui/icons-material/AccountBalanceWallet";
import LocalPharmacyIcon from "@mui/icons-material/LocalPharmacy";
import BusinessIcon from "@mui/icons-material/Business";
import PaymentsIcon from "@mui/icons-material/Payments";
import AttachMoneyIcon from "@mui/icons-material/AttachMoney";
import ReceiptLongIcon from "@mui/icons-material/ReceiptLong";
import SettingsIcon from "@mui/icons-material/Settings";
import PeopleAltIcon from "@mui/icons-material/PeopleAlt";

// ============================================================
// ✅ رول‌ها (هماهنگ با materialRoutes.js)
// ============================================================
export const ROLES = {
  ADMIN: "Admin",
  SUPER_ADMIN: "super_admin",
  HOSPITAL_HEAD: "hospital_head",
  DOCTOR: "Doctor",
  PHARMACIST: "Pharmacist",
  LAB_TECH: "LabTechnician",
  LAB_TECHNICIAN: "LabTechnician",
  RADIOLOGIST: "Radiologist",
  RECEPTIONIST: "Receptionist",
  ACCOUNTANT: "Accountant",
  USER: "User",
};

export const PERMISSIONS = {
  LAB_VIEW: "lab.view",
  LAB_MANAGE: "lab.manage",
  RADIOLOGY_VIEW: "radiology.view",
  RADIOLOGY_MANAGE: "radiology.manage",
  PHARMACY_VIEW: "pharmacy.view",
  PHARMACY_MANAGE: "pharmacy.manage",
  EXAM_VIEW: "examination.view",
  EXAM_MANAGE: "examination.manage",
  FINANCE_VIEW: "finance.view",
  FINANCE_MANAGE: "finance.manage",
  REPORTS_VIEW: "reports.view",
  USERS_MANAGE: "users.manage",
  SETTINGS_MANAGE: "settings.manage",
  PAYROLL_VIEW: "payroll.view",
  PAYROLL_MANAGE: "payroll.manage",
  PAYROLL_PAY: "payroll.pay",
  PAYROLL_SETTINGS: "payroll.settings",
};

const navigations = [
  {
    name: "dashboard",
    path: "/dashboard/default",
    icon: <DashboardIcon />,
    hideInHub: true,
    sidebarOnly: true,
    isMainPage: true,
  },
  {
    label: "pages",
    type: "label",
    roles: [ROLES.ADMIN, ROLES.SUPER_ADMIN],
  },
  {
    name: "session_auth",
    icon: <LoginIcon />,
    roles: [ROLES.ADMIN, ROLES.SUPER_ADMIN],
    children: [
      { name: "sign_in", path: "/session/signin", roles: [ROLES.ADMIN, ROLES.SUPER_ADMIN] },
      { name: "sign_up", path: "/session/signup", roles: [ROLES.ADMIN, ROLES.SUPER_ADMIN] },
      { name: "forgot_password", path: "/session/forgot-password", roles: [ROLES.ADMIN, ROLES.SUPER_ADMIN] },
      { name: "error", path: "/session/404", roles: [ROLES.ADMIN, ROLES.SUPER_ADMIN] },
    ],
  },
  {
    label: "users_section",
    type: "label",
    roles: [ROLES.ADMIN, ROLES.SUPER_ADMIN],
  },
  {
    name: "user_management",
    icon: <PeopleIcon />,
    roles: [ROLES.ADMIN, ROLES.SUPER_ADMIN],
    children: [
      { name: "user_management", path: "/material/users", icon: <PeopleIcon />, roles: [ROLES.ADMIN, ROLES.SUPER_ADMIN] },
      { name: "roles_permissions_management", path: "/material/users/roles-permissions", icon: <PeopleIcon />, roles: [ROLES.ADMIN, ROLES.SUPER_ADMIN] },
    ],
  },
  {
    label: "registration_section",
    type: "label",
    roles: [ROLES.ADMIN, ROLES.SUPER_ADMIN, ROLES.RECEPTIONIST],
  },
  {
    name: "registration_menu",
    icon: <AppRegistrationIcon />,
    roles: [ROLES.ADMIN, ROLES.SUPER_ADMIN, ROLES.RECEPTIONIST],
    children: [
      { name: "RegistationForm", path: "/material/registrations", icon: <AppRegistrationIcon />, roles: [ROLES.ADMIN, ROLES.SUPER_ADMIN, ROLES.RECEPTIONIST] },
    ],
  },
  {
    label: "laboratory_section",
    type: "label",
    roles: [ROLES.ADMIN, ROLES.SUPER_ADMIN, ROLES.LAB_TECH],
  },
  {
    name: "laboratory_menu",
    icon: <ScienceIcon />,
    path: "/material/laboratory/hematology",
    roles: [ROLES.ADMIN, ROLES.SUPER_ADMIN, ROLES.LAB_TECH],
  },
  {
    label: "radiology_section",
    type: "label",
    roles: [ROLES.ADMIN, ROLES.SUPER_ADMIN, ROLES.RADIOLOGIST],
  },
  {
    name: "radiology_menu",
    icon: <RadioIcon />,
    path: "/material/radiology",
    roles: [ROLES.ADMIN, ROLES.SUPER_ADMIN, ROLES.RADIOLOGIST],
  },
  {
    label: "pharmacy_section",
    type: "label",
    roles: [ROLES.ADMIN, ROLES.SUPER_ADMIN, ROLES.PHARMACIST],
  },
  {
    name: "pharmacy_menu",
    icon: <LocalPharmacyIcon />,
    path: "/material/pharmacy",
    roles: [ROLES.ADMIN, ROLES.SUPER_ADMIN, ROLES.PHARMACIST],
  },
  {
    label: "finance_section",
    type: "label",
    roles: [ROLES.ADMIN, ROLES.SUPER_ADMIN, ROLES.ACCOUNTANT],
  },
  {
    name: "finance_management",
    icon: <PaymentIcon />,
    roles: [ROLES.ADMIN, ROLES.SUPER_ADMIN, ROLES.ACCOUNTANT],
    children: [
      { name: "parchases", path: "/material/parchases", icon: <ShoppingCartIcon />, roles: [ROLES.ADMIN, ROLES.SUPER_ADMIN, ROLES.ACCOUNTANT] },
      { name: "sales_insert", path: "/material/sales_insert", icon: <PointOfSaleIcon />, roles: [ROLES.ADMIN, ROLES.SUPER_ADMIN, ROLES.ACCOUNTANT] },
      { name: "addchanges", path: "/material/changes", icon: <ChangeCircleIcon />, roles: [ROLES.ADMIN, ROLES.SUPER_ADMIN, ROLES.ACCOUNTANT] },
      { name: "PaymentForm", path: "/material/payment", icon: <PaymentIcon />, roles: [ROLES.ADMIN, ROLES.SUPER_ADMIN, ROLES.ACCOUNTANT] },
    ],
  },
  {
    label: "payroll_section",
    type: "label",
    roles: [ROLES.ADMIN, ROLES.SUPER_ADMIN, ROLES.ACCOUNTANT],
  },
  {
    name: "payroll_management",
    icon: <PaymentsIcon />,
    roles: [ROLES.ADMIN, ROLES.SUPER_ADMIN, ROLES.ACCOUNTANT],
    children: [
      { name: "payroll_dashboard", path: "/material/payroll", icon: <DashboardIcon />, roles: [ROLES.ADMIN, ROLES.SUPER_ADMIN, ROLES.ACCOUNTANT] },
      { name: "employee_salaries", path: "/material/payroll/employees", icon: <PeopleAltIcon />, roles: [ROLES.ADMIN, ROLES.SUPER_ADMIN, ROLES.ACCOUNTANT] },
      { name: "pay_salaries", path: "/material/payroll/payment", icon: <AttachMoneyIcon />, roles: [ROLES.ADMIN, ROLES.SUPER_ADMIN, ROLES.ACCOUNTANT] },
      { name: "salary_advances", path: "/material/payroll/advances", icon: <AttachMoneyIcon />, roles: [ROLES.ADMIN, ROLES.SUPER_ADMIN, ROLES.ACCOUNTANT] },
      { name: "payroll_reports", path: "/material/payroll/reports", icon: <ReceiptLongIcon />, roles: [ROLES.ADMIN, ROLES.SUPER_ADMIN, ROLES.ACCOUNTANT] },
      { name: "payroll_settings", path: "/material/payroll/settings", icon: <SettingsIcon />, roles: [ROLES.ADMIN, ROLES.SUPER_ADMIN] },
    ],
  },
  {
    label: "settings_section",
    type: "label",
    roles: [ROLES.ADMIN, ROLES.SUPER_ADMIN],
  },
  {
    name: "settings",
    icon: <CategoryIcon />,
    roles: [ROLES.ADMIN, ROLES.SUPER_ADMIN],
    children: [
      { name: "addmedication", path: "/material/addinformation", icon: <VaccinesIcon />, roles: [ROLES.ADMIN, ROLES.SUPER_ADMIN] },
      { name: "addcatagory", path: "/material/addcatagory", icon: <CategoryIcon />, roles: [ROLES.ADMIN, ROLES.SUPER_ADMIN] },
      { name: "department_management", path: "/material/departments", icon: <BusinessIcon />, roles: [ROLES.ADMIN, ROLES.SUPER_ADMIN] },
      { name: "logs", path: "/material/logs", icon: <DescriptionIcon />, roles: [ROLES.ADMIN, ROLES.SUPER_ADMIN] },
    ],
  },
  {
    label: "system_management_section",
    type: "label",
    roles: [ROLES.ADMIN, ROLES.SUPER_ADMIN, ROLES.ACCOUNTANT],
  },
  {
    name: "system_management",
    icon: <DashboardIcon />,
    roles: [ROLES.ADMIN, ROLES.SUPER_ADMIN, ROLES.ACCOUNTANT],
    children: [
      {
        name: "stock_management",
        icon: <InventoryIcon />,
        roles: [ROLES.ADMIN, ROLES.SUPER_ADMIN, ROLES.PHARMACIST],
        children: [
          { name: "stock_list", path: "/material/stock", icon: <InventoryIcon />, roles: [ROLES.ADMIN, ROLES.SUPER_ADMIN, ROLES.PHARMACIST] },
        ],
      },
      {
        name: "account_management",
        icon: <AccountBalanceWalletIcon />,
        roles: [ROLES.ADMIN, ROLES.SUPER_ADMIN, ROLES.ACCOUNTANT],
        children: [
          { name: "accounts_list", path: "/material/accounts", icon: <AccountBalanceWalletIcon />, roles: [ROLES.ADMIN, ROLES.SUPER_ADMIN, ROLES.ACCOUNTANT] },
        ],
      },
      {
        name: "reports_menu",
        icon: <AssessmentIcon />,
        roles: [ROLES.ADMIN, ROLES.SUPER_ADMIN, ROLES.ACCOUNTANT, ROLES.DOCTOR],
        children: [
          { name: "hospital_Report", path: "/material/reports/hospital", icon: <LocalHospitalIcon />, roles: [ROLES.ADMIN, ROLES.SUPER_ADMIN, ROLES.DOCTOR] },
          { name: "AccountSummaryPage", path: "/material/reports/account-summary", icon: <AccountBalanceIcon />, roles: [ROLES.ADMIN, ROLES.SUPER_ADMIN, ROLES.ACCOUNTANT] },
          { name: "MedicationStockTable", path: "/material/reports/medication-stock/table", icon: <BarChartIcon />, roles: [ROLES.ADMIN, ROLES.SUPER_ADMIN, ROLES.PHARMACIST] },
          { name: "SalesTable", path: "/material/reports/sales/table", icon: <BarChartIcon />, roles: [ROLES.ADMIN, ROLES.SUPER_ADMIN, ROLES.ACCOUNTANT] },
          { name: "daily_report_table", path: "/material/reports/dashboard/daily-table", icon: <BarChartIcon />, roles: [ROLES.ADMIN, ROLES.SUPER_ADMIN, ROLES.ACCOUNTANT] },
          {
            name: "financial_reports",
            icon: <BarChartIcon />,
            roles: [ROLES.ADMIN, ROLES.SUPER_ADMIN, ROLES.ACCOUNTANT],
            children: [
              { name: "benefits_table", path: "/reports/benefits", roles: [ROLES.ADMIN, ROLES.SUPER_ADMIN, ROLES.ACCOUNTANT] },
            ],
          },
        ],
      },
      {
        name: "charts",
        icon: <BarChartIcon />,
        roles: [ROLES.ADMIN, ROLES.SUPER_ADMIN, ROLES.ACCOUNTANT],
        children: [
          { name: "benefits_chart_menu", path: "/reports/benefits-chart", icon: <BarChartIcon />, roles: [ROLES.ADMIN, ROLES.SUPER_ADMIN, ROLES.ACCOUNTANT] },
          { name: "daily_report_chart", path: "/material/reports/dashboard/daily-chart", icon: <BarChartIcon />, roles: [ROLES.ADMIN, ROLES.SUPER_ADMIN, ROLES.ACCOUNTANT] },
          { name: "SalesChart", path: "/material/reports/sales/chart", icon: <BarChartIcon />, roles: [ROLES.ADMIN, ROLES.SUPER_ADMIN, ROLES.ACCOUNTANT] },
          { name: "MedicationStockChart", path: "/material/reports/medication-stock/chart", icon: <BarChartIcon />, roles: [ROLES.ADMIN, ROLES.SUPER_ADMIN, ROLES.PHARMACIST] },
        ],
      },
    ],
  },
  {
    label: "treatment_section",
    type: "label",
    roles: [ROLES.ADMIN, ROLES.SUPER_ADMIN, ROLES.DOCTOR],
  },
  {
    name: "treatment_menu",
    icon: <LocalHospitalIcon />,
    roles: [ROLES.ADMIN, ROLES.SUPER_ADMIN, ROLES.DOCTOR],
    children: [
      { name: "doctor_treatment", path: "/material/examinations", icon: <LocalHospitalIcon />, roles: [ROLES.ADMIN, ROLES.SUPER_ADMIN, ROLES.DOCTOR] },
    ],
  },
  {
    name: "documentation",
    path: "/documentation",
    icon: <MenuBookIcon />,
    roles: [ROLES.ADMIN, ROLES.SUPER_ADMIN],
  },
];

// ============================================================
// ✅ Helper: والد منطقی برای Breadcrumb و همگام‌سازی سایدبار
// ============================================================
export const ROOT_PATHS = [
  "/dashboard/default",
  "/material/payroll",
  "/material/laboratory/hematology",
  "/material/radiology",
  "/material/pharmacy",
  "/material/examinations",
  "/material/users",
  "/material/registrations",
  "/material/parchases",
  "/material/sales_insert",
  "/material/stock",
  "/material/accounts",
];

const PARENT_OVERRIDES = {
  "/material/payroll/employees": "/material/payroll",
  "/material/payroll/payment": "/material/payroll",
  "/material/payroll/advances": "/material/payroll",
  "/material/payroll/reports": "/material/payroll",
  "/material/payroll/settings": "/material/payroll",
  "/material/pharmacy/sales": "/material/pharmacy",
  "/material/pharmacy/prescriptions": "/material/pharmacy",
  "/material/pharmacy/inventory": "/material/pharmacy",
  "/material/pharmacy/medications": "/material/pharmacy",
  "/material/pharmacy/history": "/material/pharmacy",
  "/material/pharmacy/executions": "/material/pharmacy",
  "/material/laboratory/results": "/material/laboratory/hematology",
  "/material/users/roles-permissions": "/material/users",
};

export function getLogicalParentPath(pathname) {
  if (!pathname) return null;
  const path = pathname.replace(/\/+$/, "") || "/";

  if (ROOT_PATHS.includes(path)) return null;
  if (PARENT_OVERRIDES[path]) return PARENT_OVERRIDES[path];

  const findParent = (items, parentPath = null) => {
    for (const item of items) {
      if (item.path === path) return parentPath;
      if (item.children) {
        const found = findParent(item.children, item.path ?? parentPath);
        if (found !== undefined) return found;
      }
    }
    return undefined;
  };

  const parent = findParent(navigations);
  if (parent) return parent;

  const segments = path.split("/").filter(Boolean);
  if (segments.length <= 2) return null;
  return "/" + segments.slice(0, -1).join("/");
}

export function shouldShowBackButton(pathname) {
  return getLogicalParentPath(pathname) !== null;
}

export default navigations;