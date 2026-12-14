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
import SettingsSuggestIcon from "@mui/icons-material/SettingsSuggest";
import BackupIcon from "@mui/icons-material/Backup";

export const ROLES = {
  ADMIN: "Admin", SUPER_ADMIN: "super_admin", HOSPITAL_HEAD: "hospital_head",
  DOCTOR: "Doctor", PHARMACIST: "Pharmacist", LAB_TECH: "LabTechnician",
  LAB_TECHNICIAN: "LabTechnician", RADIOLOGIST: "Radiologist",
  RECEPTIONIST: "Receptionist", ACCOUNTANT: "Accountant", USER: "User",
};

export const PERMISSIONS = {
  LAB_VIEW: "lab.view", LAB_MANAGE: "lab.manage",
  RADIOLOGY_VIEW: "radiology.view", RADIOLOGY_MANAGE: "radiology.manage",
  PHARMACY_VIEW: "pharmacy.view", PHARMACY_MANAGE: "pharmacy.manage",
  EXAM_VIEW: "examination.view", EXAM_MANAGE: "examination.manage",
  FINANCE_VIEW: "finance.view", FINANCE_MANAGE: "finance.manage",
  REPORTS_VIEW: "reports.view", USERS_MANAGE: "users.manage",
  SETTINGS_MANAGE: "settings.manage", PAYROLL_VIEW: "payroll.view",
  PAYROLL_MANAGE: "payroll.manage", PAYROLL_PAY: "payroll.pay",
  PAYROLL_SETTINGS: "payroll.settings",
};

// =====================================================
// دیکشنری فارسی — برای nameهایی که label فارسی ندارند
// =====================================================
export const FA_LABELS = {
  // section labels
  pages: "صفحات",
  users_section: "بخش کاربران",
  registration_section: "بخش پذیرش",
  laboratory_section: "بخش آزمایشگاه",
  radiology_section: "بخش رادیولوژی",
  pharmacy_section: "بخش داروخانه",
  finance_section: "بخش مالی",
  payroll_section: "بخش حقوق و دستمزد",
  settings_section: "بخش تنظیمات",
  system_management_section: "بخش مدیریت سیستم",
  treatment_section: "بخش درمان",
  system_settings: "تنظیمات سیستم",
system_backup: "پشتیبان‌گیری و بازیابی",

  // groups
  dashboard: "داشبورد",
  session_auth: "احراز هویت",
  user_management: "مدیریت کاربران",
  registration_menu: "پذیرش",
  laboratory_menu: "آزمایشگاه",
  radiology_menu: "رادیولوژی",
  pharmacy_menu: "داروخانه",
  finance_management: "مدیریت مالی",
  payroll_management: "حقوق و دستمزد",
  settings: "تنظیمات",
  system_management: "مدیریت سیستم",
  stock_management: "مدیریت انبار",
  account_management: "مدیریت حساب‌ها",
  reports_menu: "گزارش‌ها",
  
  medication_stock_group: "موجودی دارو",
  sales_group: "فروش",
  daily_report_group: "گزارش روزانه",
  financial_reports: "گزارش‌های مالی",
  treatment_menu: "درمان",
  documentation: "مستندات",

  // session
  sign_in: "ورود",
  sign_up: "ثبت‌نام",
  forgot_password: "فراموشی رمز عبور",
  error: "خطا",

  // users
  roles_permissions_management: "نقش‌ها و دسترسی‌ها",

  // registration
  RegistationForm: "فرم پذیرش",

  // lab
  lab_hematology: "هماتولوژی",
  lab_results: "نتایج آزمایش",

  // radiology
  radiology_page: "صفحه رادیولوژی",

  // pharmacy
  pharmacy_dashboard: "داشبورد داروخانه",
  pharmacy_sales: "فروش داروخانه",
  pharmacy_prescriptions: "نسخه‌ها",
  pharmacy_inventory: "موجودی داروخانه",
  pharmacy_medications: "داروها",
  pharmacy_history: "تاریخچه",
  pharmacy_executions: "اجرای نسخه‌ها",

  // finance
  finance_dashboard: "داشبورد مالی",
  parchases: "خریدها",
  sales_insert: "ثبت فروش",
  addchanges: "تغییرات",

  // payroll
  payroll_dashboard: "داشبورد حقوق",
  employee_salaries: "حقوق کارکنان",
  pay_salaries: "پرداخت حقوق",
  salary_advances: "علی‌الحساب",
  payroll_reports: "گزارش‌های حقوق",
  payroll_settings: "تنظیمات حقوق",

  // settings
  settings_dashboard: "داشبورد تنظیمات",
  addmedication: "افزودن دارو",
  addcatagory: "افزودن دسته‌بندی",
  department_management: "مدیریت دپارتمان‌ها",
  logs: "گزارش وقایع",

  // stock / accounts
  stock_dashboard: "داشبورد انبار",
  accounts_list: "لیست حساب‌ها",

  // reports
  hospital_Report: "گزارش بیمارستان",
  AccountSummaryPage: "خلاصه حساب‌ها",
  MedicationStockTable: "جدول موجودی دارو",
  MedicationStockChart: "نمودار موجودی دارو",
  SalesTable: "جدول فروش",
  SalesChart: "نمودار فروش",
  daily_report_table: "جدول گزارش روزانه",
  daily_report_chart: "نمودار گزارش روزانه",
  benefits_table: "جدول فواید",
  benefits_chart_menu: "نمودار فواید",

  // treatment
  doctor_treatment: "درمان پزشک",
};

// =====================================================
// getNavLabel — همیشه یک رشتهٔ فارسی (هرگز name انگلیسی)
// =====================================================
const isFa = (s) => typeof s === "string" && /[\u0600-\u06FF]/.test(s);

export function getNavLabel(node, t) {
  if (!node) return "";
  // 1) label فارسی
  if (isFa(node.label)) return node.label;
  // 2) name فارسی
  if (isFa(node.name)) return node.name;
  // 3) دیکشنری فارسی داخلی
  const key = node.name || node.label;
  if (key && FA_LABELS[key]) return FA_LABELS[key];
  // 4) t(key) — فقط اگر ترجمهٔ فارسی واقعی برگرداند
  if (typeof t === "function" && key) {
    const translated = t(key);
    if (translated && translated !== key && isFa(translated)) return translated;
  }
  // 5) fallback — هرگز name انگلیسی را برنگردان
  return "";
}

// =====================================================
// دادهٔ ناوبری
// =====================================================
const navigations = [
  { name: "dashboard", path: "/dashboard/default", icon: <DashboardIcon />, hideInHub: true, sidebarOnly: true, isMainPage: true },
  { label: "pages", type: "label", roles: [ROLES.ADMIN, ROLES.SUPER_ADMIN] },

  // ===== Authentication =====
  {
    name: "session_auth", icon: <LoginIcon />, roles: [ROLES.ADMIN, ROLES.SUPER_ADMIN],
    children: [
      { name: "sign_in", path: "/session/signin", roles: [ROLES.ADMIN, ROLES.SUPER_ADMIN] },
      { name: "sign_up", path: "/session/signup", roles: [ROLES.ADMIN, ROLES.SUPER_ADMIN] },
      { name: "forgot_password", path: "/session/forgot-password", roles: [ROLES.ADMIN, ROLES.SUPER_ADMIN] },
      { name: "error", path: "/session/404", roles: [ROLES.ADMIN, ROLES.SUPER_ADMIN] },
    ],
  },

  // ===== Users =====
  { label: "users_section", type: "label", roles: [ROLES.ADMIN, ROLES.SUPER_ADMIN] },
  {
    name: "user_management", icon: <PeopleIcon />, roles: [ROLES.ADMIN, ROLES.SUPER_ADMIN],
    children: [
      { name: "user_management", path: "/material/users", icon: <PeopleIcon />, roles: [ROLES.ADMIN, ROLES.SUPER_ADMIN] },
      { name: "roles_permissions_management", path: "/material/users/roles-permissions", icon: <PeopleIcon />, roles: [ROLES.ADMIN, ROLES.SUPER_ADMIN] },
    ],
  },

  // ===== Registration =====
  { label: "registration_section", type: "label", roles: [ROLES.ADMIN, ROLES.SUPER_ADMIN, ROLES.RECEPTIONIST] },
  {
    name: "registration_menu", icon: <AppRegistrationIcon />, roles: [ROLES.ADMIN, ROLES.SUPER_ADMIN, ROLES.RECEPTIONIST],
    children: [
      { name: "RegistationForm", path: "/material/registrations", icon: <AppRegistrationIcon />, roles: [ROLES.ADMIN, ROLES.SUPER_ADMIN, ROLES.RECEPTIONIST] },
    ],
  },

  // ===== Laboratory =====
  { label: "laboratory_section", type: "label", roles: [ROLES.ADMIN, ROLES.SUPER_ADMIN, ROLES.LAB_TECH] },
  {
    name: "laboratory_menu", icon: <ScienceIcon />, roles: [ROLES.ADMIN, ROLES.SUPER_ADMIN, ROLES.LAB_TECH],
    children: [
      { name: "lab_hematology", path: "/material/laboratory/hematology", icon: <ScienceIcon />, roles: [ROLES.ADMIN, ROLES.SUPER_ADMIN, ROLES.LAB_TECH] },
      { name: "lab_results", path: "/material/laboratory/results", icon: <ScienceIcon />, roles: [ROLES.ADMIN, ROLES.SUPER_ADMIN, ROLES.LAB_TECH] },
    ],
  },

  // ===== Radiology =====
  { label: "radiology_section", type: "label", roles: [ROLES.ADMIN, ROLES.SUPER_ADMIN, ROLES.RADIOLOGIST] },
  {
    name: "radiology_menu", icon: <RadioIcon />, roles: [ROLES.ADMIN, ROLES.SUPER_ADMIN, ROLES.RADIOLOGIST],
    children: [
      { name: "radiology_page", path: "/material/radiology", icon: <RadioIcon />, roles: [ROLES.ADMIN, ROLES.SUPER_ADMIN, ROLES.RADIOLOGIST] },
    ],
  },

  // ===== Pharmacy =====
  { label: "pharmacy_section", type: "label", roles: [ROLES.ADMIN, ROLES.SUPER_ADMIN, ROLES.PHARMACIST] },
  {
    name: "pharmacy_menu", icon: <LocalPharmacyIcon />, roles: [ROLES.ADMIN, ROLES.SUPER_ADMIN, ROLES.PHARMACIST],
    children: [
      { name: "pharmacy_dashboard", path: "/material/pharmacy", icon: <DashboardIcon />, roles: [ROLES.ADMIN, ROLES.SUPER_ADMIN, ROLES.PHARMACIST, ROLES.ACCOUNTANT] },
      { name: "pharmacy_sales", path: "/material/pharmacy/sales", icon: <PointOfSaleIcon />, roles: [ROLES.ADMIN, ROLES.SUPER_ADMIN, ROLES.PHARMACIST] },
      { name: "pharmacy_prescriptions", path: "/material/pharmacy/prescriptions", icon: <DescriptionIcon />, roles: [ROLES.ADMIN, ROLES.SUPER_ADMIN, ROLES.PHARMACIST, ROLES.DOCTOR] },
      { name: "pharmacy_inventory", path: "/material/pharmacy/inventory", icon: <InventoryIcon />, roles: [ROLES.ADMIN, ROLES.SUPER_ADMIN, ROLES.PHARMACIST] },
      { name: "pharmacy_medications", path: "/material/pharmacy/medications", icon: <VaccinesIcon />, roles: [ROLES.ADMIN, ROLES.SUPER_ADMIN, ROLES.PHARMACIST] },
      { name: "pharmacy_history", path: "/material/pharmacy/history", icon: <DescriptionIcon />, roles: [ROLES.ADMIN, ROLES.SUPER_ADMIN, ROLES.PHARMACIST, ROLES.ACCOUNTANT] },
      { name: "pharmacy_executions", path: "/material/pharmacy/executions", icon: <ReceiptLongIcon />, roles: [ROLES.ADMIN, ROLES.SUPER_ADMIN, ROLES.PHARMACIST] },
    ],
  },

  // ===== Finance =====
  { label: "finance_section", type: "label", roles: [ROLES.ADMIN, ROLES.SUPER_ADMIN, ROLES.ACCOUNTANT] },
  {
    name: "finance_management", icon: <PaymentIcon />, roles: [ROLES.ADMIN, ROLES.SUPER_ADMIN, ROLES.ACCOUNTANT],
    children: [
      { name: "finance_dashboard", path: "/material/finance", icon: <DashboardIcon />, roles: [ROLES.ADMIN, ROLES.SUPER_ADMIN, ROLES.ACCOUNTANT] },
      { name: "parchases", path: "/material/finance/parchases", icon: <ShoppingCartIcon />, roles: [ROLES.ADMIN, ROLES.SUPER_ADMIN, ROLES.ACCOUNTANT] },
      { name: "sales_insert", path: "/material/finance/sales_insert", icon: <PointOfSaleIcon />, roles: [ROLES.ADMIN, ROLES.SUPER_ADMIN, ROLES.ACCOUNTANT] },
      { name: "addchanges", path: "/material/finance/changes", icon: <ChangeCircleIcon />, roles: [ROLES.ADMIN, ROLES.SUPER_ADMIN, ROLES.ACCOUNTANT] },
    ],
  },

  // ===== Payroll =====
  { label: "payroll_section", type: "label", roles: [ROLES.ADMIN, ROLES.SUPER_ADMIN, ROLES.ACCOUNTANT] },
  {
    name: "payroll_management", icon: <PaymentsIcon />, roles: [ROLES.ADMIN, ROLES.SUPER_ADMIN, ROLES.ACCOUNTANT],
    children: [
      { name: "payroll_dashboard", path: "/material/payroll", icon: <DashboardIcon />, roles: [ROLES.ADMIN, ROLES.SUPER_ADMIN, ROLES.ACCOUNTANT] },
      { name: "employee_salaries", path: "/material/payroll/employees", icon: <PeopleAltIcon />, roles: [ROLES.ADMIN, ROLES.SUPER_ADMIN, ROLES.ACCOUNTANT] },
      { name: "pay_salaries", path: "/material/payroll/payment", icon: <AttachMoneyIcon />, roles: [ROLES.ADMIN, ROLES.SUPER_ADMIN, ROLES.ACCOUNTANT] },
      { name: "salary_advances", path: "/material/payroll/advances", icon: <AttachMoneyIcon />, roles: [ROLES.ADMIN, ROLES.SUPER_ADMIN, ROLES.ACCOUNTANT] },
      { name: "payroll_reports", path: "/material/payroll/reports", icon: <ReceiptLongIcon />, roles: [ROLES.ADMIN, ROLES.SUPER_ADMIN, ROLES.ACCOUNTANT] },
      { name: "payroll_settings", path: "/material/payroll/settings", icon: <SettingsIcon />, roles: [ROLES.ADMIN, ROLES.SUPER_ADMIN] },
    ],
  },

  // ===== Settings =====
  { label: "settings_section", type: "label", roles: [ROLES.ADMIN, ROLES.SUPER_ADMIN] },
  {
    name: "settings", icon: <CategoryIcon />, roles: [ROLES.ADMIN, ROLES.SUPER_ADMIN],
    children: [
      { name: "settings_dashboard", path: "/material/settings", icon: <SettingsIcon />, roles: [ROLES.ADMIN, ROLES.SUPER_ADMIN] },
      { name: "addmedication", path: "/material/settings/addinformation", icon: <VaccinesIcon />, roles: [ROLES.ADMIN, ROLES.SUPER_ADMIN] },
      { name: "addcatagory", path: "/material/settings/addcatagory", icon: <CategoryIcon />, roles: [ROLES.ADMIN, ROLES.SUPER_ADMIN] },
      { name: "department_management", path: "/material/settings/departments", icon: <BusinessIcon />, roles: [ROLES.ADMIN, ROLES.SUPER_ADMIN] },
      { name: "logs", path: "/material/settings/logs", icon: <DescriptionIcon />, roles: [ROLES.ADMIN, ROLES.SUPER_ADMIN] },
    ],
  },

  // ===== System Management =====
  { label: "system_management_section", type: "label", roles: [ROLES.ADMIN, ROLES.SUPER_ADMIN, ROLES.ACCOUNTANT] },
  {
    name: "system_management", icon: <DashboardIcon />, roles: [ROLES.ADMIN, ROLES.SUPER_ADMIN, ROLES.ACCOUNTANT],
    children: [
      {
        name: "stock_management", icon: <InventoryIcon />, roles: [ROLES.ADMIN, ROLES.SUPER_ADMIN, ROLES.PHARMACIST],
        children: [
          { name: "stock_dashboard", path: "/material/stock", icon: <InventoryIcon />, roles: [ROLES.ADMIN, ROLES.SUPER_ADMIN, ROLES.PHARMACIST, ROLES.ACCOUNTANT] },
        ],
      },
      {
        name: "account_management", icon: <AccountBalanceWalletIcon />, roles: [ROLES.ADMIN, ROLES.SUPER_ADMIN, ROLES.ACCOUNTANT],
        children: [
          { name: "accounts_list", path: "/material/accounts", icon: <AccountBalanceWalletIcon />, roles: [ROLES.ADMIN, ROLES.SUPER_ADMIN, ROLES.ACCOUNTANT] },
        ],
      },
      {
  name: "system_settings",
  path: "/material/system-settings",
  icon: <SettingsSuggestIcon />,
  roles: [ROLES.ADMIN, ROLES.SUPER_ADMIN],
  children: [
    {
      name: "system_backup",
      path: "/material/system-settings/backup",
      icon: <BackupIcon />,
      roles: [ROLES.ADMIN, ROLES.SUPER_ADMIN],
    },
    {
      name: "lookup_management",
      path: "/material/settings/lookups",
      icon: <CategoryIcon />,
      roles: [ROLES.ADMIN, ROLES.SUPER_ADMIN],
    },
  ],
},
      {
        name: "reports_menu", icon: <AssessmentIcon />, roles: [ROLES.ADMIN, ROLES.SUPER_ADMIN, ROLES.ACCOUNTANT, ROLES.DOCTOR],
        children: [
          { name: "hospital_Report", path: "/material/reports/hospital", icon: <LocalHospitalIcon />, roles: [ROLES.ADMIN, ROLES.SUPER_ADMIN, ROLES.DOCTOR] },
          { name: "AccountSummaryPage", path: "/material/reports/account-summary", icon: <AccountBalanceIcon />, roles: [ROLES.ADMIN, ROLES.SUPER_ADMIN, ROLES.ACCOUNTANT] },
          {
            name: "medication_stock_group", icon: <BarChartIcon />, roles: [ROLES.ADMIN, ROLES.SUPER_ADMIN, ROLES.PHARMACIST, ROLES.ACCOUNTANT],
            children: [
              { name: "MedicationStockTable", path: "/material/reports/medication-stock/table", icon: <BarChartIcon />, roles: [ROLES.ADMIN, ROLES.SUPER_ADMIN, ROLES.PHARMACIST] },
              { name: "MedicationStockChart", path: "/material/reports/medication-stock/chart", icon: <BarChartIcon />, roles: [ROLES.ADMIN, ROLES.SUPER_ADMIN, ROLES.PHARMACIST] },
            ],
          },
          {
            name: "sales_group", icon: <BarChartIcon />, roles: [ROLES.ADMIN, ROLES.SUPER_ADMIN, ROLES.ACCOUNTANT],
            children: [
              { name: "SalesTable", path: "/material/reports/sales/table", icon: <BarChartIcon />, roles: [ROLES.ADMIN, ROLES.SUPER_ADMIN, ROLES.ACCOUNTANT] },
              { name: "SalesChart", path: "/material/reports/sales/chart", icon: <BarChartIcon />, roles: [ROLES.ADMIN, ROLES.SUPER_ADMIN, ROLES.ACCOUNTANT] },
            ],
          },
          {
            name: "daily_report_group", icon: <BarChartIcon />, roles: [ROLES.ADMIN, ROLES.SUPER_ADMIN, ROLES.ACCOUNTANT, ROLES.DOCTOR],
            children: [
              { name: "daily_report_table", path: "/material/reports/dashboard/daily-table", icon: <BarChartIcon />, roles: [ROLES.ADMIN, ROLES.SUPER_ADMIN, ROLES.ACCOUNTANT] },
              { name: "daily_report_chart", path: "/material/reports/dashboard/daily-chart", icon: <BarChartIcon />, roles: [ROLES.ADMIN, ROLES.SUPER_ADMIN, ROLES.ACCOUNTANT] },
            ],
          },
          {
            name: "financial_reports", icon: <BarChartIcon />, roles: [ROLES.ADMIN, ROLES.SUPER_ADMIN, ROLES.ACCOUNTANT],
            children: [
              { name: "benefits_table", path: "/reports/benefits", icon: <BarChartIcon />, roles: [ROLES.ADMIN, ROLES.SUPER_ADMIN, ROLES.ACCOUNTANT] },
              { name: "benefits_chart_menu", path: "/reports/benefits-chart", icon: <BarChartIcon />, roles: [ROLES.ADMIN, ROLES.SUPER_ADMIN, ROLES.ACCOUNTANT] },
            ],
          },
        ],
      },
    ],
  },

  // ===== Treatment =====
  { label: "treatment_section", type: "label", roles: [ROLES.ADMIN, ROLES.SUPER_ADMIN, ROLES.DOCTOR] },
  {
    name: "treatment_menu", icon: <LocalHospitalIcon />, roles: [ROLES.ADMIN, ROLES.SUPER_ADMIN, ROLES.DOCTOR],
    children: [
      { name: "doctor_treatment", path: "/material/treatment", icon: <LocalHospitalIcon />, roles: [ROLES.ADMIN, ROLES.SUPER_ADMIN, ROLES.DOCTOR] },
    ],
  },

  { name: "documentation", path: "/documentation", icon: <MenuBookIcon />, roles: [ROLES.ADMIN, ROLES.SUPER_ADMIN] },
];

export const ROOT_PATHS = [
  "/dashboard/default",
  "/material/payroll", "/material/pharmacy", "/material/finance",
  "/material/settings", "/material/laboratory", "/material/radiology",
  "/material/registration", "/material/treatment", "/material/stock",
  "/material/accounts", "/material/users", "/material/reports",
  "/material/system-settings",
];

const PARENT_OVERRIDES = {
  // Payroll
  "/material/payroll/employees": "/material/payroll",
  "/material/payroll/payment": "/material/payroll",
  "/material/payroll/advances": "/material/payroll",
  "/material/payroll/reports": "/material/payroll",
  "/material/payroll/settings": "/material/payroll",
  // Pharmacy
  "/material/pharmacy/sales": "/material/pharmacy",
  "/material/pharmacy/prescriptions": "/material/pharmacy",
  "/material/pharmacy/inventory": "/material/pharmacy",
  "/material/pharmacy/medications": "/material/pharmacy",
  "/material/pharmacy/history": "/material/pharmacy",
  "/material/pharmacy/executions": "/material/pharmacy",
  // Finance
  "/material/finance/parchases": "/material/finance",
  "/material/finance/sales_insert": "/material/finance",
  "/material/finance/changes": "/material/finance",
  // Settings
  "/material/settings/addinformation": "/material/settings",
  "/material/settings/addcatagory": "/material/settings",
  "/material/settings/departments": "/material/settings",
  "/material/settings/logs": "/material/settings",
  // Laboratory
  "/material/laboratory/hematology": "/material/laboratory",
  "/material/laboratory/results": "/material/laboratory",
  // Reports
  "/material/reports/medication-stock/table": "/material/reports/medication-stock",
  "/material/reports/medication-stock/chart": "/material/reports/medication-stock",
  "/material/reports/sales/table": "/material/reports/sales",
  "/material/reports/sales/chart": "/material/reports/sales",
  "/material/reports/dashboard/daily-table": "/material/reports/dashboard",
  "/material/reports/dashboard/daily-chart": "/material/reports/dashboard",
  "/material/users/roles-permissions": "/material/users",
  "/reports/benefits": "/reports/benefits",
  "/reports/benefits-chart": "/reports/benefits",
  // session
  "/session/signup": "/session/signin",
  "/session/forgot-password": "/session/signin",
  "/session/404": "/session/signin",
  "/material/system-settings/backup": "/material/system-settings",
  "/material/settings/lookups": "/material/system-settings",
};

const cleanPath = (p) => (!p ? "" : String(p).replace(/\/+$/, "") || "/");

export function findNavigationTrailByPath(pathname, items = navigations) {
  const target = cleanPath(pathname);
  if (!target || !Array.isArray(items)) return [];
  const search = (list, trail) => {
    for (const item of list) {
      if (!item || item.type === "label") continue;
      const itemPath = cleanPath(item.path);
      const nextTrail = [...trail, item];
      if (itemPath && itemPath === target) return nextTrail;
      if (Array.isArray(item.children) && item.children.length > 0) {
        const found = search(item.children, nextTrail);
        if (found.length > 0) return found;
      }
    }
    return [];
  };
  let trail = search(items, []);
  if (trail.length > 0) return trail;
  const prefixMatch = (list, trail) => {
    let best = [];
    for (const item of list) {
      if (!item || item.type === "label") continue;
      const itemPath = cleanPath(item.path);
      const nextTrail = [...trail, item];
      if (itemPath && itemPath !== "/" && target.startsWith(itemPath + "/")) {
        if (nextTrail.length > best.length) best = nextTrail;
      }
      if (Array.isArray(item.children) && item.children.length > 0) {
        const childBest = prefixMatch(item.children, nextTrail);
        if (childBest.length > best.length) best = childBest;
      }
    }
    return best;
  };
  trail = prefixMatch(items, []);
  if (trail.length > 0) return trail;
  if (PARENT_OVERRIDES[target]) return findNavigationTrailByPath(PARENT_OVERRIDES[target], items);
  return [];
}

export function getLogicalParentPath(pathname) {
  if (!pathname) return null;
  const path = cleanPath(pathname);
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

export function findNavigationItemByPath(pathname, items = navigations) {
  const target = cleanPath(pathname);
  if (!target || !Array.isArray(items)) return null;
  const search = (list) => {
    for (const item of list) {
      if (!item || item.type === "label") continue;
      if (item.path && cleanPath(item.path) === target) return item;
      if (Array.isArray(item.children) && item.children.length > 0) {
        const found = search(item.children);
        if (found) return found;
      }
    }
    return null;
  };
  return search(items);
}

export function findNavigationGroupChainByPath(pathname, items = navigations) {
  const target = cleanPath(pathname);
  if (!target || !Array.isArray(items)) return [];

  const search = (list, chain) => {
    for (const item of list) {
      if (!item || item.type === "label") continue;
      const isGroup = Array.isArray(item.children) && item.children.length > 0;
      const nextChain = isGroup ? [...chain, item] : chain;

      if (item.path && cleanPath(item.path) === target) return nextChain;

      if (isGroup) {
        const found = search(item.children, nextChain);
        if (found && found.length > 0) return found;
      }
    }
    return [];
  };

  const exact = search(items, []);
  if (exact.length > 0) return exact;

  const parent = getLogicalParentPath(target);
  if (parent && parent !== target) {
    return findNavigationGroupChainByPath(parent, items);
  }
  return [];
}

export default navigations;