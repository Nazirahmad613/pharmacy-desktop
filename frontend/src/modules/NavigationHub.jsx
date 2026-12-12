// src/app/components/NavigationHub.jsx
import React, { useMemo, useCallback, useEffect, useRef, useState } from "react";
import MainLayoutjur from "../components/Mainlayoutjur";
import { useLocation, useNavigate, Outlet } from "react-router-dom";
import {
  Grid, Card, Typography, Box, Alert, Chip, Breadcrumbs,
  Link as MuiLink, Divider,
} from "@mui/material";
import HomeIcon from "@mui/icons-material/Home";
import { useTranslation } from "react-i18next";
import navigationsData, {
  getLogicalParentPath,
  findNavigationGroupChainByPath,
  findNavigationTrailByPath,
  getNavLabel,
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
      <Box sx={{
        width: size, height: size, fontSize: size,
        display: "flex", justifyContent: "center", alignItems: "center",
        lineHeight: 1, "& svg": { fontSize: size, width: size, height: size },
      }}>{icon}</Box>
    );
  }
  if (typeof icon === "string") {
    return <i className="material-icons" style={{ fontSize: size, lineHeight: 1 }}>{icon}</i>;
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
  return clean === "/navigation-hub" || clean === "/dashboard/default" || clean === "/";
};

const findItemByRef = (items, target) => {
  if (!items || !target) return null;
  for (const node of items) {
    if (!node) continue;
    if (
      (target.path && node.path && normalizePath(target.path) === normalizePath(node.path)) ||
      (target.name && node.name === target.name) ||
      (target.label && node.label === target.label)
    ) return node;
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

const HUB_PATHS = {
  system_settings: "/material/system-settings",
  payroll_management: "/material/payroll",
  pharmacy_menu: "/material/pharmacy",
  user_management: "/material/users",
  reports_menu: "/material/reports",
  medication_stock_group: "/material/reports/medication-stock",
  sales_group: "/material/reports/sales",
  daily_report_group: "/material/reports/dashboard",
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

const CRUMB_COLORS = { home: "#1976d2", group: "#2e7d32", leaf: "#c2185b" };

// =====================================================
// Breadcrumb — گره‌های بدون متن فارسی حذف می‌شوند
// =====================================================
function HubBreadcrumb({ trail, onHome, onCrumb, t, currentColor }) {
  const items = trail
    .map((grp) => ({ grp, label: getNavLabel(grp, t) }))
    .filter(({ label }) => Boolean(label));

  return (
    <Breadcrumbs separator="‹" sx={{ mb: 1.5, direction: "rtl", fontSize: "0.9rem", flexWrap: "wrap" }}>
      <MuiLink
        component="button" underline="hover" onClick={onHome}
        sx={{
          display: "flex", alignItems: "center", gap: 0.5,
          cursor: "pointer", background: "none", border: "none", font: "inherit",
          color: CRUMB_COLORS.home, fontWeight: 600,
        }}
      >
        <HomeIcon fontSize="small" sx={{ color: CRUMB_COLORS.home }} />
        {t("خانه")}
      </MuiLink>
      {items.map(({ grp, label }, idx) => {
        const isLast = idx === items.length - 1;
        const color = isLast ? (currentColor || CRUMB_COLORS.leaf) : CRUMB_COLORS.group;
        const content = (
          <Box sx={{ display: "flex", alignItems: "center", gap: 0.5 }}>
            {grp.icon && renderIcon(grp.icon, 18)}
            <Typography component="span" sx={{ color, fontWeight: isLast ? 700 : 500, fontSize: "0.9rem" }}>
              {label}
            </Typography>
          </Box>
        );
        if (isLast) return <Box key={`bc-${idx}`}>{content}</Box>;
        return (
          <MuiLink key={`bc-${idx}`} component="button" underline="hover"
            onClick={() => onCrumb(grp)}
            sx={{ cursor: "pointer", background: "none", border: "none", font: "inherit" }}>
            {content}
          </MuiLink>
        );
      })}
    </Breadcrumbs>
  );
}

// =====================================================
// COMPONENT
// =====================================================
export default function NavigationHub({ groupKey = null, wrapWithLayout = true }) {
  const navigate = useNavigate();
  const location = useLocation();
  const { t } = useTranslation();
  const { setBreadcrumb } = useNavigation();
  const { user, loading, hubNavigations } = useNavigationFilter(navigationsData);

  const currentPath = normalizePath(location.pathname);
  const logicalParent = useMemo(() => getLogicalParentPath(location.pathname), [location.pathname]);

  const isModuleMode = Boolean(groupKey);
  const shouldUseLayout = wrapWithLayout || isModuleMode;

  const withLayout = useCallback(
    (node) => (shouldUseLayout ? <MainLayoutjur>{node}</MainLayoutjur> : node),
    [shouldUseLayout]
  );

  const moduleGroup = useMemo(() => {
    if (!isModuleMode) return null;
    return findItemByName(hubNavigations, groupKey) || findItemByName(navigationsData, groupKey);
  }, [isModuleMode, groupKey, hubNavigations]);

  const hubPath = isModuleMode ? HUB_PATHS[groupKey] || "/" : null;
  const isModuleIndex = isModuleMode && normalizePath(hubPath) === currentPath;

  // ============================================================
  // حالت NavigationHub (بدون groupKey)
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

  const topLevelItems = useMemo(() => hubNavigations.filter(isRenderableInHub), [hubNavigations]);

  const activeGroup = useMemo(() => {
    if (isModuleMode) return moduleGroup;
    if (!browsingGroupKey) return null;
    if (browsingGroupKey.startsWith("GROUP:")) {
      const raw = browsingGroupKey.slice(6);
      return findItemByRef(topLevelItems, { name: raw }) || findItemByRef(topLevelItems, { label: raw }) || null;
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
    const currentClean = normalizePath(location.pathname);

    const dedupeByLabel = (arr) => {
      const seen = new Set();
      const out = [];
      for (const it of arr) {
        if (!it) continue;
        const label = getNavLabel(it, t);
        if (!label || seen.has(label)) continue;
        seen.add(label);
        out.push(it);
      }
      return out;
    };

    if (isModuleMode) {
      if (!moduleGroup) return [];
      if (isModuleIndex) return [moduleGroup];
      const full = findNavigationTrailByPath(currentClean, hubNavigations);
      return dedupeByLabel([moduleGroup, ...full]);
    }

    if (isMainPath(currentClean)) return [];

    if (manualBrowseRef.current && activeGroup) {
      const groupPath = activeGroup.path || getFirstLeafPath(activeGroup);
      if (groupPath) {
        const chain = findNavigationGroupChainByPath(groupPath, hubNavigations);
        if (Array.isArray(chain) && chain.length > 0) return dedupeByLabel(chain);
      }
      return [activeGroup];
    }

    const full = findNavigationTrailByPath(currentClean, hubNavigations);
    if (full.length > 0) {
      const groups = full.filter((it) => Array.isArray(it.children) && it.children.length > 0);
      return dedupeByLabel(groups.length > 0 ? groups : full);
    }
    const chain = findNavigationGroupChainByPath(currentClean, hubNavigations);
    return dedupeByLabel(Array.isArray(chain) ? chain : []);
  }, [location.pathname, hubNavigations, activeGroup, isModuleMode, moduleGroup, isModuleIndex, t]);

  // ============================================================
  // هندلرها
  // ============================================================
  const handleItemClick = useCallback((item) => {
    if (!item) return;
    const hasChildren = Array.isArray(item.children) && item.children.length > 0;

    if (hasChildren) {
      if (isModuleMode) {
        const targetPath = item.path || getFirstLeafPath(item);
        if (targetPath && normalizePath(targetPath) !== currentPath) navigate(targetPath);
      } else {
        const key = getGroupKey(item);
        if (key) {
          manualBrowseRef.current = true;
          setBrowsingGroupKey(key);
          const groupPath = item.path || getFirstLeafPath(item);
          if (groupPath) {
            const chain = findNavigationGroupChainByPath(groupPath, hubNavigations);
            if (Array.isArray(chain) && typeof setBreadcrumb === "function") setBreadcrumb(chain);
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
  }, [navigate, location.pathname, hubNavigations, setBreadcrumb, isModuleMode, currentPath]);

  const handleBreadcrumbClick = useCallback((grp) => {
    if (!grp) return;
    if (isModuleMode) {
      const target = grp.path || HUB_PATHS[grp.name] || hubPath;
      if (target && normalizePath(target) !== currentPath) navigate(target);
      return;
    }
    const key = getGroupKey(grp);
    if (key) {
      manualBrowseRef.current = true;
      setBrowsingGroupKey(key);
      const groupPath = grp.path || getFirstLeafPath(grp);
      if (groupPath) {
        const chain = findNavigationGroupChainByPath(groupPath, hubNavigations);
        if (Array.isArray(chain) && typeof setBreadcrumb === "function") setBreadcrumb(chain);
      }
    }
  }, [hubNavigations, setBreadcrumb, isModuleMode, hubPath, currentPath, navigate]);

  const handleHomeClick = useCallback(() => {
    manualBrowseRef.current = false;
    setBrowsingGroupKey(null);
    if (typeof setBreadcrumb === "function") setBreadcrumb([]);
    if (normalizePath(location.pathname) !== "/dashboard/default") navigate("/dashboard/default");
  }, [navigate, setBreadcrumb, location.pathname]);

  // ============================================================
  // رندر شرطی
  // ============================================================
  if (loading) {
    return withLayout(
      <Box sx={{ p: 2 }} dir="rtl"><Alert severity="info">در حال بارگذاری...</Alert></Box>
    );
  }
  if (!user) {
    return withLayout(
      <Box sx={{ p: 2 }} dir="rtl"><Alert severity="warning">لطفاً وارد شوید.</Alert></Box>
    );
  }

  const showCards = currentItems.length > 0 && (!isModuleMode || isModuleIndex);

  return withLayout(
    <Box
      dir="rtl"
      sx={{
        p: isModuleMode ? 3 : 0,
        minHeight: isModuleMode ? "100vh" : "auto",
        direction: "rtl",
        backgroundColor: "transparent",
        borderRadius: 2,
        display: "flex",
        flexDirection: "column",
      }}
    >
      <HubBreadcrumb
        trail={breadcrumbTrail}
        onHome={handleHomeClick}
        onCrumb={handleBreadcrumbClick}
        t={t}
        currentColor={isModuleMode ? CRUMB_COLORS.leaf : CRUMB_COLORS.group}
      />

      {activeGroup && (
        <Box sx={{ mb: 1.5, display: "flex", alignItems: "center", gap: 1 }}>
          {activeGroup.icon && renderIcon(activeGroup.icon, 32)}
          <Typography variant="h5" sx={{ fontWeight: "bold", color: "primary.main" }}>
            {getNavLabel(activeGroup, t)}
          </Typography>
        </Box>
      )}

      {showCards && (
        <Box sx={{ mb: isModuleMode ? 2 : 0 }}>
          <Grid container spacing={2} sx={{ direction: "rtl", justifyContent: "center", alignItems: "stretch" }}>
            {currentItems.map((item, index) => {
              const hasChildren = Array.isArray(item.children) && item.children.length > 0;
              const key = item.path || `${item.name || item.label || "item"}-${index}`;
              const isActive = item.path && normalizePath(item.path) === normalizePath(location.pathname);

              return (
                <Grid item xs={6} sm={4} md={3} lg={2} key={key} sx={{ display: "flex" }}>
                  <Card
                    onClick={() => handleItemClick(item)}
                    sx={{
                      transition: "0.2s",
                      "&:hover": { transform: "translateY(-4px)", boxShadow: 4 },
                      width: "100%", height: 140,
                      display: "flex", flexDirection: "column",
                      justifyContent: "center", alignItems: "center",
                      textAlign: "center", cursor: "pointer", p: 1.5,
                      outline: isActive ? "2px solid" : "none",
                      outlineColor: isActive ? "primary.main" : "transparent",
                      backgroundColor: "rgba(255,255,255,0.88)",
                      backdropFilter: "blur(4px)",
                    }}
                  >
                    <Box sx={{
                      mb: 1,
                      color: hasChildren ? "primary.main" : "secondary.main",
                      display: "flex", justifyContent: "center", alignItems: "center",
                    }}>
                      {renderIcon(item.icon, 40)}
                    </Box>
                    <Typography variant="body1" fontWeight="bold"
                      sx={{ fontSize: "0.95rem", textAlign: "center", lineHeight: 1.3, color: "text.primary" }}>
                      {getNavLabel(item, t)}
                    </Typography>
                    {hasChildren && (
                      <Chip label={`${item.children.length} زیرمجموعه`} size="small"
                        sx={{ mt: 0.5, fontSize: "0.7rem", height: 20 }} />
                    )}
                  </Card>
                </Grid>
              );
            })}
          </Grid>
        </Box>
      )}

      {isModuleMode && <Divider sx={{ my: 2 }} />}

      {isModuleMode && (
        <Box
          sx={{
            flex: 1,
            minHeight: 0,
            backgroundColor: "rgba(255,255,255,0.65)",
            backdropFilter: "blur(3px)",
            borderRadius: 2,
            p: 2,
          }}
        >
          <Outlet />
        </Box>
      )}
    </Box>
  );
}