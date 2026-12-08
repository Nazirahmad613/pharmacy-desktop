// src/app/components/NavigationHub.jsx
import React, { useMemo, useCallback, useEffect, useRef, useState } from "react";
import { useLocation, useNavigate, Outlet } from "react-router-dom";
import {
  Grid,
  Card,
  Typography,
  Box,
  Alert,
  Chip,
  Breadcrumbs,
  Link as MuiLink,
  Button,
  Divider,
} from "@mui/material";
import HomeIcon from "@mui/icons-material/Home";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import navigationsData, {
  getLogicalParentPath,
  findNavigationGroupChainByPath,
} from "app/navigations";
import { useNavigation } from "app/contexts/NavigationContext";
import useNavigationFilter, {
  isRenderableInHub,
  normalizePath,
} from "app/hooks/useNavigationFilter";

// =====================================================
// ICON
// =====================================================
const renderIcon = (icon, size = 48) => {
  if (!icon) return null;
  if (React.isValidElement(icon)) {
    return (
      <Box
        sx={{
          width: size,
          height: size,
          fontSize: size,
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          lineHeight: 1,
          "& svg": { fontSize: size, width: size, height: size },
        }}
      >
        {icon}
      </Box>
    );
  }
  if (typeof icon === "string") {
    return (
      <i className="material-icons" style={{ fontSize: size, lineHeight: 1 }}>
        {icon}
      </i>
    );
  }
  return null;
};

// =====================================================
// HELPERS
// =====================================================
const getFirstLeafPath = (item) => {
  if (!item) return null;
  if (item.path) return item.path;
  if (Array.isArray(item.children)) {
    for (const child of item.children) {
      const found = getFirstLeafPath(child);
      if (found) return found;
    }
  }
  return null;
};

const isMainPath = (p) => {
  const clean = normalizePath(p);
  return (
    clean === "/navigation-hub" ||
    clean === "/dashboard/default" ||
    clean === "/"
  );
};

const findItemByRef = (items, target) => {
  if (!items || !target) return null;
  for (const node of items) {
    if (!node) continue;
    if (
      (target.path && node.path &&
        normalizePath(target.path) === normalizePath(node.path)) ||
      (target.name && node.name === target.name) ||
      (target.label && node.label === target.label)
    ) {
      return node;
    }
    if (Array.isArray(node.children) && node.children.length > 0) {
      const found = findItemByRef(node.children, target);
      if (found) return found;
    }
  }
  return null;
};

const findItemByName = (items, name) => {
  if (!items || !name) return null;
  for (const node of items) {
    if (!node) continue;
    if (node.name === name || node.label === name) return node;
    if (Array.isArray(node.children) && node.children.length > 0) {
      const found = findItemByName(node.children, name);
      if (found) return found;
    }
  }
  return null;
};

const getGroupKey = (item) => {
  if (!item) return null;
  if (item.path) return item.path;
  if (item.name) return `GROUP:${item.name}`;
  if (item.label) return `GROUP:${item.label}`;
  return null;
};

// ⭐ نگاشت groupKey → مسیر hub (route) — کامل
const HUB_PATHS = {
  // System modules (already existed)
  payroll_management: "/material/payroll",
  pharmacy_menu: "/material/pharmacy",
  user_management: "/material/users",
  reports_menu: "/material/reports",
  medication_stock_group: "/material/reports/medication-stock",
  sales_group: "/material/reports/sales",
  daily_report_group: "/material/reports/dashboard",

  // ⭐ New modules (همه بخش‌ها)
  finance_management: "/material/finance",
  settings: "/material/settings",
  laboratory_menu: "/material/laboratory",
  radiology_menu: "/material/radiology",
  registration_menu: "/material/registration",
  treatment_menu: "/material/treatment",
  stock_management: "/material/stock",
  account_management: "/material/accounts",
  session_auth: "/session/signin",
};

// =====================================================
// COMPONENT
// =====================================================
export default function NavigationHub({ groupKey = null }) {
  const navigate = useNavigate();
  const location = useLocation();
  const { setBreadcrumb } = useNavigation();
  const { user, loading, userRoles, hubNavigations } =
    useNavigationFilter(navigationsData);

  const currentPath = normalizePath(location.pathname);
  const logicalParent = useMemo(
    () => getLogicalParentPath(location.pathname),
    [location.pathname]
  );

  // ⭐ حالت ModuleHub (با groupKey)
  const isModuleMode = Boolean(groupKey);

  // گروه در حالت ModuleHub — از hubNavigations (ترجمه‌شده) یا fallback به navigationsData
  const moduleGroup = useMemo(() => {
    if (!isModuleMode) return null;
    return (
      findItemByName(hubNavigations, groupKey) ||
      findItemByName(navigationsData, groupKey)
    );
  }, [isModuleMode, groupKey, hubNavigations]);

  // مسیر hub و تشخیص index
  const hubPath = isModuleMode ? HUB_PATHS[groupKey] || "/" : null;
  const isModuleIndex = isModuleMode && normalizePath(hubPath) === currentPath;

  // ============================================================
  // حالت NavigationHub (بدون groupKey) — همان کد قبلی
  // ============================================================
  const [browsingGroupKey, setBrowsingGroupKey] = useState(null);
  const manualBrowseRef = useRef(false);
  const lastPathnameRef = useRef(normalizePath(location.pathname));

  useEffect(() => {
    if (isModuleMode) return;
    if (!Array.isArray(hubNavigations) || hubNavigations.length === 0) return;

    const currentClean = normalizePath(location.pathname);
    if (lastPathnameRef.current === currentClean) return;
    lastPathnameRef.current = currentClean;
    manualBrowseRef.current = false;

    if (isMainPath(currentClean)) {
      setBrowsingGroupKey(null);
      if (typeof setBreadcrumb === "function") setBreadcrumb([]);
      return;
    }

    const groups = findNavigationGroupChainByPath(currentClean, hubNavigations);
    if (Array.isArray(groups) && groups.length > 0) {
      setBrowsingGroupKey(getGroupKey(groups[groups.length - 1]));
    } else {
      setBrowsingGroupKey(null);
    }
    if (typeof setBreadcrumb === "function") {
      setBreadcrumb(Array.isArray(groups) ? groups : []);
    }
  }, [location.pathname, location.key, hubNavigations, setBreadcrumb, isModuleMode]);

  const topLevelItems = useMemo(
    () => hubNavigations.filter(isRenderableInHub),
    [hubNavigations]
  );

  const activeGroup = useMemo(() => {
    if (isModuleMode) return moduleGroup;
    if (!browsingGroupKey) return null;
    if (browsingGroupKey.startsWith("GROUP:")) {
      const raw = browsingGroupKey.slice(6);
      return (
        findItemByRef(topLevelItems, { name: raw }) ||
        findItemByRef(topLevelItems, { label: raw }) ||
        null
      );
    }
    return findItemByRef(topLevelItems, { path: browsingGroupKey }) || null;
  }, [browsingGroupKey, topLevelItems, isModuleMode, moduleGroup]);

  const currentItems = useMemo(() => {
    if (isModuleMode) {
      if (!moduleGroup || !Array.isArray(moduleGroup.children)) return [];
      return moduleGroup.children.filter(isRenderableInHub);
    }
    if (!activeGroup) return topLevelItems;
    if (Array.isArray(activeGroup.children) && activeGroup.children.length > 0) {
      return activeGroup.children.filter(isRenderableInHub);
    }
    return topLevelItems;
  }, [activeGroup, topLevelItems, isModuleMode, moduleGroup]);

  const breadcrumbTrail = useMemo(() => {
    if (isModuleMode) return [];
    const currentClean = normalizePath(location.pathname);
    if (manualBrowseRef.current && activeGroup) {
      const groupPath = activeGroup.path || getFirstLeafPath(activeGroup);
      if (groupPath) {
        const chain = findNavigationGroupChainByPath(groupPath, hubNavigations);
        if (Array.isArray(chain) && chain.length > 0) return chain;
      }
      return [activeGroup];
    }
    if (isMainPath(currentClean)) return [];
    const chain = findNavigationGroupChainByPath(currentClean, hubNavigations);
    return Array.isArray(chain) ? chain : [];
  }, [location.pathname, hubNavigations, activeGroup, isModuleMode]);

  // ============================================================
  // هندلر کلیک روی کارت
  // ============================================================
  const handleItemClick = useCallback(
    (item) => {
      if (!item) return;
      const hasChildren = Array.isArray(item.children) && item.children.length > 0;

      if (hasChildren) {
        if (isModuleMode) {
          // در ModuleHub → به hubPath همان گروه برو (اولین leaf)
          const targetPath = item.path || getFirstLeafPath(item);
          if (targetPath && normalizePath(targetPath) !== currentPath) {
            navigate(targetPath);
          }
        } else {
          // در NavigationHub → فقط مرور (بدون navigate)
          const key = getGroupKey(item);
          if (key) {
            manualBrowseRef.current = true;
            setBrowsingGroupKey(key);
            const groupPath = item.path || getFirstLeafPath(item);
            if (groupPath) {
              const chain = findNavigationGroupChainByPath(groupPath, hubNavigations);
              if (Array.isArray(chain) && typeof setBreadcrumb === "function") {
                setBreadcrumb(chain);
              }
            }
          }
        }
        return;
      }

      if (item.path) {
        const cleanPath = normalizePath(item.path);
        if (normalizePath(location.pathname) !== cleanPath) {
          if (!isModuleMode) manualBrowseRef.current = false;
          navigate(cleanPath);
        }
        return;
      }

      const firstLeaf = getFirstLeafPath(item);
      if (firstLeaf) {
        const cleanPath = normalizePath(firstLeaf);
        if (normalizePath(location.pathname) !== cleanPath) {
          if (!isModuleMode) manualBrowseRef.current = false;
          navigate(cleanPath);
        }
      }
    },
    [navigate, location.pathname, hubNavigations, setBreadcrumb, isModuleMode, currentPath]
  );

  const handleBreadcrumbClick = useCallback(
    (grp, idx) => {
      if (!grp) return;
      const key = getGroupKey(grp);
      if (key) {
        manualBrowseRef.current = true;
        setBrowsingGroupKey(key);
        const groupPath = grp.path || getFirstLeafPath(grp);
        if (groupPath) {
          const chain = findNavigationGroupChainByPath(groupPath, hubNavigations);
          if (Array.isArray(chain) && typeof setBreadcrumb === "function") {
            setBreadcrumb(chain);
          }
        }
      }
    },
    [hubNavigations, setBreadcrumb]
  );

  const handleHomeClick = useCallback(() => {
    manualBrowseRef.current = false;
    setBrowsingGroupKey(null);
    if (typeof setBreadcrumb === "function") setBreadcrumb([]);
    if (normalizePath(location.pathname) !== "/dashboard/default") {
      navigate("/dashboard/default");
    }
  }, [navigate, setBreadcrumb, location.pathname]);

  // ============================================================
  // رندر شرطی
  // ============================================================
  if (loading) {
    return (
      <Box sx={{ p: 3 }} dir="rtl">
        <Alert severity="info">در حال بارگذاری...</Alert>
      </Box>
    );
  }
  if (!user) {
    return (
      <Box sx={{ p: 3 }} dir="rtl">
        <Alert severity="warning">لطفاً وارد شوید.</Alert>
      </Box>
    );
  }

  // ============================================================
  // رندر
  // ============================================================
  return (
    <Box sx={{ p: 3, direction: "rtl" }} dir="rtl">
      {/* نوار breadcrumb — فقط در حالت NavigationHub (بدون groupKey) */}
      {!isModuleMode && (
        <Breadcrumbs
          separator="›"
          sx={{ mb: 2, direction: "rtl", fontSize: "0.9rem" }}
        >
          <MuiLink
            component="button"
            underline="hover"
            color="inherit"
            onClick={handleHomeClick}
            sx={{
              display: "flex", alignItems: "center", gap: 0.5,
              cursor: "pointer", background: "none", border: "none", font: "inherit",
            }}
          >
            <HomeIcon fontSize="small" />
            خانه
          </MuiLink>
          {breadcrumbTrail.map((grp, idx) => {
            const isLast = idx === breadcrumbTrail.length - 1;
            if (isLast) {
              return (
                <Typography key={`bc-${idx}`} color="text.primary">
                  {grp.name || grp.label}
                </Typography>
              );
            }
            return (
              <MuiLink
                key={`bc-${idx}`}
                component="button"
                underline="hover"
                color="inherit"
                onClick={() => handleBreadcrumbClick(grp, idx)}
                sx={{ cursor: "pointer", background: "none", border: "none", font: "inherit" }}
              >
                {grp.name || grp.label}
              </MuiLink>
            );
          })}
        </Breadcrumbs>
      )}

      {/* نوار مسیر کوچک — فقط در حالت ModuleHub (با groupKey) */}
      {isModuleMode && (
        <Box sx={{ mb: 2, display: "flex", alignItems: "center", gap: 1 }}>
          <Button
            size="small"
            startIcon={<HomeIcon />}
            onClick={handleHomeClick}
            sx={{ color: "text.secondary", textTransform: "none" }}
          >
            خانه
          </Button>
          <Typography variant="caption" sx={{ color: "text.disabled" }}>›</Typography>
          {isModuleIndex ? (
            <Typography variant="body2" sx={{ fontWeight: 700, color: "primary.main" }}>
              {moduleGroup?.name || moduleGroup?.label}
            </Typography>
          ) : (
            <Button
              size="small"
              onClick={() => navigate(hubPath)}
              sx={{ color: "primary.main", textTransform: "none", fontWeight: 700 }}
            >
              {moduleGroup?.name || moduleGroup?.label}
            </Button>
          )}
        </Box>
      )}

      {/* عنوان گروه */}
      {!isModuleMode && activeGroup && (
        <Box sx={{ mb: 3 }}>
          <Typography variant="h5" sx={{ fontWeight: "bold" }}>
            {activeGroup.name || activeGroup.label || "دسته‌بندی"}
          </Typography>
        </Box>
      )}

      {isModuleMode && moduleGroup && (
        <Box sx={{ mb: 3 }}>
          <Typography variant="h5" sx={{ fontWeight: "bold" }}>
            {moduleGroup.name || moduleGroup.label || "دسته‌بندی"}
          </Typography>
          <Typography variant="caption" sx={{ color: "text.secondary" }}>
            یکی از زیربخش‌ها را انتخاب کنید
          </Typography>
        </Box>
      )}

      {/* ⭐ محتوای index (PayrollDashboard) در حالت ModuleHub، قبل از کارت‌ها */}
      {isModuleMode && isModuleIndex && (
        <Box sx={{ mb: 3 }}>
          <Outlet />
          <Divider sx={{ my: 3 }} />
        </Box>
      )}

      {/* گرید کارت‌ها */}
      {currentItems.length > 0 && (
        <Grid
          container
          spacing={2}
          sx={{
            direction: "rtl",
            justifyContent: "center",
            alignItems: "stretch",
          }}
        >
          {currentItems.map((item, index) => {
            const hasChildren =
              Array.isArray(item.children) && item.children.length > 0;
            const key = item.path || `${item.name || item.label || "item"}-${index}`;
            const isActive =
              item.path && normalizePath(item.path) === normalizePath(location.pathname);

            return (
              <Grid item xs={6} sm={4} md={3} lg={2} key={key} sx={{ display: "flex" }}>
                <Card
                  onClick={() => handleItemClick(item)}
                  sx={{
                    textDecoration: "none",
                    transition: "0.2s",
                    "&:hover": { transform: "translateY(-4px)", boxShadow: 4 },
                    width: "100%",
                    height: 140,
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "center",
                    alignItems: "center",
                    textAlign: "center",
                    cursor: "pointer",
                    p: 1.5,
                    outline: isActive ? "2px solid" : "none",
                    outlineColor: isActive ? "primary.main" : "transparent",
                  }}
                >
                  <Box
                    sx={{
                      mb: 1,
                      color: hasChildren ? "primary.main" : "secondary.main",
                      display: "flex",
                      justifyContent: "center",
                      alignItems: "center",
                    }}
                  >
                    {renderIcon(item.icon, 40)}
                  </Box>
                  <Typography
                    variant="body1"
                    fontWeight="bold"
                    sx={{ fontSize: "0.95rem", textAlign: "center", lineHeight: 1.3 }}
                  >
                    {item.name || item.label}
                  </Typography>
                  {hasChildren && (
                    <Chip
                      label={`${item.children.length} زیرمجموعه`}
                      size="small"
                      sx={{ mt: 0.5, fontSize: "0.7rem", height: 20 }}
                    />
                  )}
                </Card>
              </Grid>
            );
          })}
        </Grid>
      )}

      {/* ⭐ محتوای زیرصفحه — در حالت ModuleHub، بعد از کارت‌ها */}
      {isModuleMode && !isModuleIndex && (
        <Box sx={{ mt: 3 }}>
          <Divider sx={{ mb: 2 }} />
          <Outlet />
        </Box>
      )}
    </Box>
  );
}