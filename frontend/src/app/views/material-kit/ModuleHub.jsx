// src/app/components/ModuleHub.jsx
import React, { useMemo, useCallback } from "react";
import { useLocation, useNavigate, Outlet } from "react-router-dom";
import { Grid, Card, Typography, Box, Chip, Button, Alert, Divider } from "@mui/material";
import HomeIcon from "@mui/icons-material/Home";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import { useTranslation } from "react-i18next";
import navigations from "app/navigations";
import { normalizePath } from "app/hooks/useNavigationFilter";

// =====================================================
// ICON RENDERER
// =====================================================
const renderIcon = (icon, size = 40) => {
  if (!icon) return null;
  if (React.isValidElement(icon)) {
    return (
      <Box sx={{
        width: size, height: size, fontSize: size,
        display: "flex", justifyContent: "center", alignItems: "center",
        lineHeight: 1, "& svg": { fontSize: size, width: size, height: size },
      }}>
        {icon}
      </Box>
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

const findItemByName = (items, name) => {
  if (!items || !name) return null;
  for (const node of items) {
    if (!node || node.type === "label") continue;
    if (node.name === name) return node;
    if (Array.isArray(node.children) && node.children.length > 0) {
      const found = findItemByName(node.children, name);
      if (found) return found;
    }
  }
  return null;
};

const isRenderable = (item) => {
  if (!item || item.type === "label") return false;
  return Boolean(item.path) || (Array.isArray(item.children) && item.children.length > 0);
};

// =====================================================
// COMPONENT
// =====================================================
export default function ModuleHub({ groupKey }) {
  const navigate = useNavigate();
  const location = useLocation();
  const { t } = useTranslation();

  const currentPath = normalizePath(location.pathname);

  const group = useMemo(() => findItemByName(navigations, groupKey), [groupKey]);

  const HUB_PATHS = {
    payroll_management: "/material/payroll",
    pharmacy_menu: "/material/pharmacy",
    user_management: "/material/users",
    reports_menu: "/material/reports",
    medication_stock_group: "/material/reports/medication-stock",
    sales_group: "/material/reports/sales",
    daily_report_group: "/material/reports/dashboard",
  };

  const hubPath = HUB_PATHS[groupKey] || "/";
  const isIndex = normalizePath(hubPath) === currentPath;

  const childItems = useMemo(() => {
    if (!group || !Array.isArray(group.children)) return [];
    return group.children.filter(isRenderable);
  }, [group]);

  const handleHomeClick = useCallback(() => {
    if (currentPath !== "/dashboard/default") navigate("/dashboard/default");
  }, [navigate, currentPath]);

  const handleCardClick = useCallback((item) => {
    if (!item) return;
    const targetPath = item.path || getFirstLeafPath(item);
    if (!targetPath) return;
    const clean = normalizePath(targetPath);
    if (currentPath !== clean) navigate(clean);
  }, [navigate, currentPath]);

  if (!group) {
    return (
      <Box sx={{ p: 3 }} dir="rtl">
        <Alert severity="error">
          گروه «{groupKey}» در منو یافت نشد.
        </Alert>
      </Box>
    );
  }

  return (
    <Box dir="rtl" sx={{ p: 3 }}>
      {/* نوار مسیر کوچک */}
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
        {isIndex ? (
          <Typography variant="body2" sx={{ fontWeight: 700, color: "primary.main" }}>
            {t(group.name || group.label || "")}
          </Typography>
        ) : (
          <Button
            size="small"
            onClick={() => navigate(hubPath)}
            sx={{ color: "primary.main", textTransform: "none", fontWeight: 700 }}
          >
            {t(group.name || group.label || "")}
          </Button>
        )}
      </Box>

      {/* ⭐ کارت‌های زیرماژول‌ها — در هر دو حالت (index و زیرصفحه) */}
      <Box sx={{ mb: 2 }}>
        <Typography variant="h5" sx={{ fontWeight: "bold" }}>
          {t(group.name || group.label || "")}
        </Typography>
        <Typography variant="caption" sx={{ color: "text.secondary" }}>
          یکی از زیربخش‌ها را انتخاب کنید
        </Typography>
      </Box>

      {childItems.length > 0 && (
        <Grid container spacing={2} sx={{ mb: 3 }}>
          {childItems.map((item, index) => {
            const hasChildren =
              Array.isArray(item.children) && item.children.length > 0;
            const key = item.path || `${item.name || item.label || "item"}-${index}`;
            const targetPath = item.path || getFirstLeafPath(item);
            const isActive =
              targetPath && normalizePath(targetPath) === currentPath;

            return (
              <Grid item xs={6} sm={4} md={3} lg={2} key={key} sx={{ display: "flex" }}>
                <Card
                  onClick={() => handleCardClick(item)}
                  sx={{
                    transition: "0.2s",
                    "&:hover": { transform: "translateY(-4px)", boxShadow: 4 },
                    width: "100%", height: 140,
                    display: "flex", flexDirection: "column",
                    justifyContent: "center", alignItems: "center",
                    textAlign: "center", cursor: "pointer", p: 1.5,
                    outline: isActive ? "2px solid" : "none",
                    outlineColor: isActive ? "primary.main" : "transparent",
                  }}
                >
                  <Box sx={{
                    mb: 1,
                    color: hasChildren ? "primary.main" : "secondary.main",
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                  }}>
                    {renderIcon(item.icon, 40)}
                  </Box>
                  <Typography variant="body2" fontWeight="bold"
                    sx={{ fontSize: "0.9rem", textAlign: "center", lineHeight: 1.3 }}>
                    {t(item.name || item.label || "")}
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

      <Divider sx={{ mb: 2 }} />

      {/* ⭐ دکمه بازگشت فقط در زیرصفحه */}
      {!isIndex && (
        <Button
          size="small"
          startIcon={<ArrowBackIcon />}
          onClick={() => navigate(hubPath)}
          sx={{ mb: 2, textTransform: "none" }}
        >
          بازگشت به لیست {t(group.name || group.label || "")}
        </Button>
      )}

      {/* ⭐⭐⭐ Outlet در هر دو حالت — برای نمایش PayrollDashboard (index) یا SalaryPayment (زیرصفحه) */}
      <Outlet />
    </Box>
  );
}