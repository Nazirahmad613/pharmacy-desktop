// src/app/components/Sidenav.jsx
import React, {
  useMemo,
  useState,
  useRef,
  useEffect,
  useLayoutEffect,
  useCallback,
} from "react";

import { useLocation, useNavigate } from "react-router-dom";

import styled from "@mui/material/styles/styled";
import { keyframes } from "@mui/system";

import {
  Box,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Collapse,
  Typography,
  Divider,
} from "@mui/material";

import ExpandLess from "@mui/icons-material/ExpandLess";
import ExpandMore from "@mui/icons-material/ExpandMore";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import DashboardIcon from "@mui/icons-material/Dashboard";

import { useTranslation } from "react-i18next";

import { useNavigation } from "app/contexts/NavigationContext";
import { useAuth } from "app/contexts/AuthContext";

import useBackNavigation from "../hooks/useBackNavigation";

import defaultNavigations, {
  getLogicalParentPath,
} from "app/navigations";

// ⭐⭐ نوار زنجیره — از همین پوشه (components) import می‌شود
  import NavigationTrailBar from "../views/material-kit/NavigationTrailBar";

// =====================================================
// ANIMATIONS
// =====================================================

const swingAnimation = keyframes`
  0% { transform: rotate(0deg); }
  25% { transform: rotate(6deg); }
  50% { transform: rotate(-5deg); }
  75% { transform: rotate(2.5deg); }
  100% { transform: rotate(0deg); }
`;

const flickerAnimation = keyframes`
  0%, 100% { opacity: 0.95; transform: scale(1); }
  50% { opacity: 0.78; transform: scale(0.94); }
`;

const LanternViewport = styled(Box)(() => ({
  position: "relative",
  height: "calc(100vh - 80px)",
  overflow: "hidden",
  userSelect: "none",
  touchAction: "none",
  direction: "rtl",
  paddingLeft: "12px",
  paddingRight: "12px",
}));

// =====================================================
// LANTERN SVG
// =====================================================

function HangingLanternSVG({ isSwinging, isDragging }) {
  return (
    <Box
      sx={{
        transformOrigin: "top center",
        animation: isSwinging ? `${swingAnimation} 0.85s ease-out` : "none",
        transform: isDragging ? "scale(1.08)" : "scale(1)",
        transition: "transform 0.15s ease",
        filter: isDragging
          ? "drop-shadow(0 10px 28px rgba(100, 116, 139, 0.95))"
          : "drop-shadow(0 8px 22px rgba(71, 85, 105, 0.65))",
      }}
    >
      <svg width="36" height="58" viewBox="0 0 36 58" fill="none">
        <circle cx="18" cy="4" r="3" stroke="#cbd5e1" strokeWidth="1.5" />
        <path d="M11 12L18 7L25 12H11Z" fill="#1e293b" stroke="#94a3b8" strokeWidth="1" />
        <rect x="9" y="12" width="18" height="3" rx="1.5" fill="#334155" />
        <rect x="11" y="15" width="14" height="24" rx="2" fill="url(#lanternGlow)" stroke="#64748b" strokeWidth="1.5" />
        <line x1="15" y1="15" x2="15" y2="39" stroke="#1e293b" strokeWidth="1.2" />
        <line x1="21" y1="15" x2="21" y2="39" stroke="#1e293b" strokeWidth="1.2" />
        <ellipse cx="18" cy="28" rx="3.2" ry="5.5" fill="#ffffff"
          style={{ animation: `${flickerAnimation} 1.8s infinite ease-in-out` }} />
        <rect x="9" y="39" width="18" height="3" rx="1.5" fill="#334155" />
        <path d="M12 42L18 47L24 42H12Z" fill="#1e293b" />
        <defs>
          <radialGradient id="lanternGlow" cx="50%" cy="55%" r="55%">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="35%" stopColor="#94a3b8" />
            <stop offset="85%" stopColor="#475569" />
            <stop offset="100%" stopColor="#1e293b" />
          </radialGradient>
        </defs>
      </svg>
    </Box>
  );
}

// =====================================================
// HELPERS
// =====================================================

const normalizeRole = (role) => {
  if (!role) return "";
  if (typeof role === "object") role = role.name || role.role || "";
  return String(role).trim().toLowerCase();
};

const normalizePath = (path) => {
  if (!path) return "";
  return path.replace(/\/+$/, "") || "/";
};

const normalizeModuleKey = (key) => {
  if (!key) return "";
  return String(key).trim().toLowerCase().replace(/^\/+|\/+$/g, "").replace(/_/g, "-");
};

const getItemUniqueKey = (item) => {
  if (!item) return "";
  return item.path ? normalizePath(item.path) : `GROUP:${item.name || item.label}`;
};

const MODULE_PATH_MAP = {
  dashboard: "dashboard", notifications: "notifications",
  patients: "patients", patient: "patients",
  registrations: "registrations", registration: "registrations",
  followups: "follow-ups", "follow-ups": "follow-ups", followup: "follow-ups",
  treatment: "treatment-history", "treatment-history": "treatment-history",
  doctor: "doctor", doctors: "doctor",
  examinations: "examinations", examination: "examinations",
  departments: "departments", department: "departments",
  laboratory: "laboratory", lab: "laboratory",
  "laboratory-requests": "laboratory-requests", "lab-requests": "laboratory-requests",
  "laboratory-results": "laboratory-results", "lab-results": "laboratory-results",
  "laboratory-fees": "laboratory-fees", "lab-fees": "laboratory-fees",
  radiology: "radiology-requests", "radiology-requests": "radiology-requests",
  "radiology-results": "radiology-results", "radiology-fees": "radiology-fees",
  operations: "operations", operation: "operations", "operation-fees": "operation-fees",
  admissions: "admissions", admission: "admissions", "admission-fees": "admission-fees",
  wards: "wards", ward: "wards", beds: "beds", bed: "beds",
  emergency: "emergency", "emergency-triage": "emergency-triage", triage: "emergency-triage",
  prescriptions: "prescriptions", prescription: "prescriptions",
  "external-prescriptions": "external-prescriptions", "prescription-fees": "prescription-fees",
  "pharmacy-executions": "pharmacy-executions",
  medications: "medications", medication: "medications", medicine: "medications",
  stock: "stock", inventory: "inventory",
  purchases: "purchases", purchase: "purchases", parchases: "purchases",
  categories: "categories", category: "categories",
  sales: "sales", sale: "sales", customers: "customers", customer: "customers",
  accounts: "accounts", account: "accounts",
  "account-summary": "account-summary", journal: "journal", "journal-ref-sources": "journal-ref-sources",
  benefits: "benefits", "profit-loss": "profit-loss", payroll: "payroll",
  reports: "reports-hospital", "hospital-reports": "reports-hospital", "reports-hospital": "reports-hospital",
  "stock-reports": "stock-reports", "medication-stock": "stock-reports", "medication-stock-chart": "stock-reports",
  users: "users", user: "users", roles: "roles", permissions: "permissions", logs: "logs", settings: "settings",
};

const getModuleKeyFromItem = (item) => {
  if (!item) return null;
  const explicitKey = item.moduleKey || item.module_key || item.module;
  if (explicitKey) {
    return normalizeModuleKey(
      typeof explicitKey === "object" ? explicitKey.key || explicitKey.name : explicitKey
    );
  }
  if (!item.path || typeof item.path !== "string") return null;
  const segments = normalizePath(item.path).toLowerCase().split("/").filter(Boolean);
  if (segments.includes("profile") || segments.includes("user-profile")) return null;
  if (segments.includes("reports")) {
    if (segments.some((s) => ["medication-stock", "medication-stock-chart", "stock-reports"].includes(s))) return "stock-reports";
    if (segments.includes("benefits")) return "benefits";
    if (segments.includes("sales-table")) return "sales";
    return "reports-hospital";
  }
  for (const segment of segments) {
    if (segment === "material" || segment === "app" || segment === "views") continue;
    if (MODULE_PATH_MAP[segment]) return MODULE_PATH_MAP[segment];
  }
  return null;
};

const isModuleEnabled = (item, enabledModules) => {
  const moduleKey = getModuleKeyFromItem(item);
  if (!moduleKey) return true;
  return enabledModules.has(moduleKey);
};

function filterNavByModules(items, enabledModules) {
  if (!Array.isArray(items)) return [];
  return items.map((item) => {
    if (!item) return null;
    if (Array.isArray(item.children)) {
      const filteredChildren = filterNavByModules(item.children, enabledModules);
      if (filteredChildren.length === 0 && !item.path) return null;
      if (!isModuleEnabled(item, enabledModules)) return null;
      return { ...item, children: filteredChildren };
    }
    if (!isModuleEnabled(item, enabledModules)) return null;
    return item;
  }).filter(Boolean);
}

function filterNavByRoles(items, userRolesSet, isAdminOrSuper) {
  if (isAdminOrSuper) return items;
  return items.map((item) => {
    if (item.roles && Array.isArray(item.roles) && item.roles.length > 0) {
      const allowed = item.roles.some((role) => userRolesSet.has(normalizeRole(role)));
      if (!allowed) return null;
    }
    if (Array.isArray(item.children)) {
      const filteredChildren = filterNavByRoles(item.children, userRolesSet, isAdminOrSuper);
      if (filteredChildren.length === 0 && !item.path) return null;
      return { ...item, children: filteredChildren };
    }
    return item;
  }).filter(Boolean);
}

function findAncestorKeys(items, targetPathOrKey, parents = []) {
  const cleanTarget = normalizePath(targetPathOrKey);
  for (const item of items) {
    const key = getItemUniqueKey(item);
    if (key === targetPathOrKey || (item.path && normalizePath(item.path) === cleanTarget)) {
      return parents;
    }
    if (Array.isArray(item.children) && item.children.length > 0) {
      const found = findAncestorKeys(item.children, targetPathOrKey, [...parents, key]);
      if (found) return found;
    }
  }
  return null;
}

const isMainPageItem = (item) => {
  if (!item) return false;
  if (item.isMainPage || item.sidebarOnly) return true;
  if (!item.path) return false;
  const p = normalizePath(item.path);
  return p === "/dashboard/default" || p === "/navigation-hub" || p === "/";
};

function getNodeCenterInContent(contentEl, nodeEl) {
  if (!contentEl || !nodeEl) return 0;
  const contentRect = contentEl.getBoundingClientRect();
  const nodeRect = nodeEl.getBoundingClientRect();
  return nodeRect.top - contentRect.top + nodeRect.height / 2;
}

// =====================================================
// NAV ITEM
// =====================================================

function NavItem({
  item, level = 0, openMap, setOpenMap,
  onLeafClick, onGroupToggle, currentPath, litKey,
}) {
  const { t } = useTranslation();
  const key = getItemUniqueKey(item);
  const isOpen = !!openMap[key];
  const hasChildren = Array.isArray(item.children) && item.children.length > 0;
  const isLit = Boolean(litKey && key === litKey);

  const handleClick = (event) => {
    const clickedEl = event.currentTarget;
    if (hasChildren) {
      const nextState = !isOpen;
      setOpenMap((prev) => ({ ...prev, [key]: nextState }));
      if (onGroupToggle) onGroupToggle(clickedEl, key, nextState, item);
    } else if (item.path) {
      onLeafClick(item, clickedEl);
    }
  };

  const textAlpha = isLit ? 1 : 0.35;
  const navPathAttr = item.path ? normalizePath(item.path) : `GROUP:${item.name || item.label}`;

  if (item.type === "label" || item.label) {
    return (
      <Typography variant="caption" sx={{
        display: "block", px: 2, pt: 2.2, pb: 0.6, pr: "44px",
        textAlign: "right", color: "rgba(255,255,255,0.28)",
        fontSize: "0.7rem", fontWeight: 700, letterSpacing: 1.2,
        transition: "color 0.2s ease",
      }}>
        {(t(item.label || item.name || "") || "").toUpperCase()}
      </Typography>
    );
  }

  return (
    <>
      <ListItemButton
        onClick={handleClick}
        data-nav-key={key}
        data-nav-path={navPathAttr}
        data-nav-has-children={hasChildren ? "1" : "0"}
        sx={{
          borderRadius: "10px", my: 0.3,
          pr: `${42 + level * 14}px`, pl: 1.5,
          py: level > 0 ? 0.7 : 0.95,
          position: "relative", textAlign: "right",
          color: `rgba(255, 255, 255, ${textAlpha})`,
          textShadow: isLit ? "0 0 14px rgba(255,255,255,0.9)" : "none",
          background: isLit
            ? "linear-gradient(270deg, rgba(255,255,255,0.22) 0%, rgba(255,255,255,0.05) 100%)"
            : "transparent",
          boxShadow: isLit ? "inset -3px 0 0 #ffffff" : "none",
          transition: "color 0.2s ease, text-shadow 0.2s ease, background 0.2s ease, box-shadow 0.2s ease",
          "&:hover": {
            bgcolor: "rgba(21, 11, 153, 0.12)",
            color: "#ffffff",
            textShadow: "0 0 12px rgba(255,255,255,0.85)",
          },
        }}
      >
        {item.icon && (
          <ListItemIcon sx={{
            color: `rgba(255, 255, 255, ${textAlpha})`,
            minWidth: 30, mr: 0, ml: 1,
            filter: isLit ? "drop-shadow(0 0 8px rgba(200, 220, 255, 0.95))" : "none",
            transition: "color 0.2s ease, filter 0.2s ease",
            "& .MuiSvgIcon-root": { fontSize: level > 0 ? 17 : 20 },
          }}>
            {item.icon}
          </ListItemIcon>
        )}
        <ListItemText
          primary={t(item.name)}
          primaryTypographyProps={{
            fontSize: level === 0 ? "0.9rem" : "0.82rem",
            fontWeight: isLit ? 700 : 400,
            color: "#ffffff", textAlign: "right", noWrap: true,
          }}
        />
        {isLit && (
          <Box sx={{
            width: 7, height: 7, borderRadius: "50%", bgcolor: "#ffffff",
            boxShadow: "0 0 12px 2px rgba(255, 255, 255, 0.95)", mr: 1,
          }} />
        )}
        {hasChildren && (
          <Box sx={{
            mr: 0.5, display: "flex", color: "#ffffff",
            opacity: textAlpha, transition: "opacity 0.2s ease",
          }}>
            {isOpen ? <ExpandLess fontSize="small" /> : <ExpandMore fontSize="small" />}
          </Box>
        )}
      </ListItemButton>
      {hasChildren && (
        <Collapse in={isOpen} timeout={180} unmountOnExit>
          <List component="div" disablePadding>
            {item.children.map((child, index) => (
              <NavItem
                key={getItemUniqueKey(child) || index}
                item={child} level={level + 1}
                openMap={openMap} setOpenMap={setOpenMap}
                onLeafClick={onLeafClick} onGroupToggle={onGroupToggle}
                currentPath={currentPath} litKey={litKey}
              />
            ))}
          </List>
        </Collapse>
      )}
    </>
  );
}

// =====================================================
// SIDENAV
// =====================================================

export default function Sidenav({ children }) {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const location = useLocation();

  const { user, enabledModules, setupCompleted, hospitalName, hospitalLogo } = useAuth();
  const { navigationsData, groupStack, breadcrumb, setBreadcrumb } = useNavigation();
  const { canGoBack, goBack } = useBackNavigation();

  const viewportRef = useRef(null);
  const contentRef = useRef(null);

  const [openMap, setOpenMap] = useState({});
  const [lanternY, setLanternY] = useState(20);
  const [scrollOffset, setScrollOffset] = useState(0);
  const [isSwinging, setIsSwinging] = useState(false);
  const [isDragging, setIsDragging] = useState(false);

  const [litKey, setLitKey] = useState(null);

  const swingTimeout = useRef(null);
  const dragStartY = useRef(0);
  const dragStartLanternY = useRef(20);
  const scrollOffsetRef = useRef(0);
  scrollOffsetRef.current = scrollOffset;

  const triggerSwing = useCallback(() => {
    setIsSwinging(true);
    if (swingTimeout.current) clearTimeout(swingTimeout.current);
    swingTimeout.current = setTimeout(() => setIsSwinging(false), 850);
  }, []);

  const moveLanternToNode = useCallback((targetNode, withSwing = true) => {
    if (!viewportRef.current || !contentRef.current || !targetNode) return;
    const viewportHeight = viewportRef.current.clientHeight;
    const contentHeight = contentRef.current.scrollHeight;
    const maxScroll = Math.max(0, contentHeight - viewportHeight + 140);

    const nodeCenter = getNodeCenterInContent(contentRef.current, targetNode);

    const idealViewportY = Math.min(
      Math.max(nodeCenter, 72),
      Math.max(120, viewportHeight * 0.45)
    );
    const desiredScroll = Math.min(maxScroll, Math.max(0, nodeCenter - idealViewportY));

    const minY = 16;
    const maxY = Math.max(60, viewportHeight - 85);
    const exactLanternY = Math.min(maxY, Math.max(minY, nodeCenter - desiredScroll - 28));

    setScrollOffset(desiredScroll);
    setLanternY(exactLanternY);
    if (withSwing) triggerSwing();
  }, [triggerSwing]);

  const syncLitKeyFromLantern = useCallback((currentLanternY) => {
    if (!contentRef.current) return;
    const beamCenterInContent = currentLanternY + 28;
    const nodes = contentRef.current.querySelectorAll("[data-nav-key]");
    let closestKey = null;
    let minDiff = Infinity;
    nodes.forEach((node) => {
      const nodeCenter = getNodeCenterInContent(contentRef.current, node);
      const diff = Math.abs(nodeCenter - beamCenterInContent);
      if (diff < minDiff) { minDiff = diff; closestKey = node.getAttribute("data-nav-key"); }
    });
    if (closestKey && minDiff < 60) setLitKey(closestKey);
  }, []);

  const updatePositionByLantern = useCallback((rawLanternY) => {
    if (!viewportRef.current || !contentRef.current) return;
    const viewportHeight = viewportRef.current.clientHeight;
    const contentHeight = contentRef.current.scrollHeight;
    const minY = 16;
    const maxY = Math.max(60, viewportHeight - 85);
    const clampedY = Math.min(maxY, Math.max(minY, rawLanternY));
    const progress = maxY > minY ? (clampedY - minY) / (maxY - minY) : 0;
    const maxScroll = Math.max(0, contentHeight - viewportHeight + 140);
    const syncedScroll = progress * maxScroll;
    setLanternY(clampedY);
    setScrollOffset(syncedScroll);
    requestAnimationFrame(() => syncLitKeyFromLantern(clampedY));
  }, [syncLitKeyFromLantern]);

  const handleLanternPointerDown = (event) => {
    event.stopPropagation();
    event.preventDefault();
    setIsDragging(true);
    const clientY = event.touches ? event.touches[0].clientY : event.clientY;
    dragStartY.current = clientY;
    dragStartLanternY.current = lanternY;
  };

  useEffect(() => {
    if (!isDragging) return;
    const handleMove = (event) => {
      const clientY = event.touches ? event.touches[0].clientY : event.clientY;
      const deltaY = clientY - dragStartY.current;
      updatePositionByLantern(dragStartLanternY.current + deltaY);
      triggerSwing();
    };
    const handleUp = () => setIsDragging(false);
    window.addEventListener("mousemove", handleMove);
    window.addEventListener("mouseup", handleUp);
    window.addEventListener("touchmove", handleMove, { passive: false });
    window.addEventListener("touchend", handleUp);
    return () => {
      window.removeEventListener("mousemove", handleMove);
      window.removeEventListener("mouseup", handleUp);
      window.removeEventListener("touchmove", handleMove);
      window.removeEventListener("touchend", handleUp);
    };
  }, [isDragging, updatePositionByLantern, triggerSwing]);

  const handleTrackClick = (event) => {
    if (!viewportRef.current) return;
    const rect = viewportRef.current.getBoundingClientRect();
    const clickY = event.clientY - rect.top - 28;
    updatePositionByLantern(clickY);
    triggerSwing();
  };

  const handleWheel = (event) => {
    const step = event.deltaY * 0.35;
    updatePositionByLantern(lanternY + step);
    triggerSwing();
  };

  const userRoles = useMemo(() => {
    if (!user) return [];
    const roleSet = new Set();
    (user.role_names || []).forEach((role) => { const n = normalizeRole(role); if (n) roleSet.add(n); });
    (user.roles || []).forEach((role) => { const n = normalizeRole(role); if (n) roleSet.add(n); });
    if (user.role) { const n = normalizeRole(user.role); if (n) roleSet.add(n); }
    return Array.from(roleSet);
  }, [user]);

  const roleFilteredNavigations = useMemo(() => {
    const source = Array.isArray(navigationsData) && navigationsData.length > 0 ? navigationsData : defaultNavigations;
    const roleSet = new Set(userRoles);
    const isAdminOrSuper = roleSet.has("admin") || roleSet.has("super_admin") || roleSet.size === 0;
    return filterNavByRoles(source, roleSet, isAdminOrSuper);
  }, [navigationsData, userRoles]);

  const enabledModuleSet = useMemo(() => {
    if (!Array.isArray(enabledModules)) return new Set();
    return new Set(enabledModules.map(normalizeModuleKey).filter(Boolean));
  }, [enabledModules]);

  const filteredNavigations = useMemo(() => {
    if (!setupCompleted) return roleFilteredNavigations;
    return filterNavByModules(roleFilteredNavigations, enabledModuleSet);
  }, [roleFilteredNavigations, enabledModuleSet, setupCompleted]);

  const currentPath = normalizePath(location.pathname);

  const mainPageItem = useMemo(() => {
    const found = filteredNavigations.find(isMainPageItem);
    if (found) return found;
    return { name: "dashboard", path: "/dashboard/default", icon: <DashboardIcon />, isMainPage: true };
  }, [filteredNavigations]);

  const syncTokenRef = useRef(0);

  useLayoutEffect(() => {
    const token = ++syncTokenRef.current;
    const targetPath = currentPath;

    const ancestorKeys = findAncestorKeys(filteredNavigations, targetPath) || [];
    if (ancestorKeys.length > 0) {
      setOpenMap((prev) => {
        let changed = false;
        const next = { ...prev };
        ancestorKeys.forEach((k) => { if (k && !next[k]) { next[k] = true; changed = true; } });
        return changed ? next : prev;
      });
    }

    setLitKey(targetPath);

    let cancelled = false;
    let attempts = 0;
    const maxAttempts = 40;
    let lastTop = null;
    let stableCount = 0;

    const tryMove = () => {
      if (cancelled || token !== syncTokenRef.current) return;
      if (!contentRef.current) {
        if (attempts++ < maxAttempts) requestAnimationFrame(tryMove);
        return;
      }

      let node = null;
      try {
        node = contentRef.current.querySelector(`[data-nav-path="${CSS.escape(targetPath)}"]`);
      } catch { node = null; }
      if (!node) {
        try {
          node = contentRef.current.querySelector(`[data-nav-key="${CSS.escape(targetPath)}"]`);
        } catch { node = null; }
      }

      if (!node) {
        if (attempts++ < maxAttempts) requestAnimationFrame(tryMove);
        return;
      }

      const rect = node.getBoundingClientRect();
      if (lastTop !== null && Math.abs(rect.top - lastTop) < 0.5) {
        stableCount += 1;
        if (stableCount >= 2) {
          moveLanternToNode(node, true);
          return;
        }
      } else {
        stableCount = 0;
      }
      lastTop = rect.top;

      if (attempts++ < maxAttempts) requestAnimationFrame(tryMove);
      else moveLanternToNode(node, true);
    };

    requestAnimationFrame(tryMove);

    return () => { cancelled = true; };
  }, [currentPath, filteredNavigations, moveLanternToNode]);

  useEffect(() => {
    if (!Array.isArray(breadcrumb) || breadcrumb.length === 0) return;
    const keysToOpen = [];
    breadcrumb.forEach((grp) => {
      if (!grp) return;
      const gKey = getItemUniqueKey(grp);
      if (gKey) keysToOpen.push(gKey);
    });
    if (keysToOpen.length === 0) return;
    setOpenMap((prev) => {
      let changed = false;
      const next = { ...prev };
      keysToOpen.forEach((k) => { if (!next[k]) { next[k] = true; changed = true; } });
      return changed ? next : prev;
    });
  }, [breadcrumb]);

  const handleLeafClick = useCallback(
    (item) => {
      if (!item?.path) return;
      const targetPath = normalizePath(item.path);
      if (isMainPageItem(item)) {
        if (typeof setBreadcrumb === "function") setBreadcrumb([]);
      }
      if (currentPath !== targetPath) {
        navigate(targetPath);
      }
    },
    [currentPath, navigate, setBreadcrumb]
  );

  const handleGroupToggle = useCallback(() => {}, []);

  return (
    <Box dir="rtl" sx={{ height: "100%", display: "flex", flexDirection: "column", bgcolor: "#010343d0", color: "#ffffff" }}>
      {(hospitalName || hospitalLogo) && (
        <Box sx={{ px: 1.5, py: 1, display: "flex", alignItems: "center", justifyContent: "space-between", borderBottom: "1px solid rgba(255,255,255,0.08)" }}>
          <Box sx={{ display: "flex", alignItems: "center", gap: 1, minWidth: 0 }}>
            {hospitalLogo && (
              <Box component="img" src={hospitalLogo} alt={hospitalName || "Logo"}
                sx={{ width: 28, height: 28, borderRadius: 1, objectFit: "cover" }} />
            )}
            {hospitalName && (
              <Typography variant="subtitle2" noWrap sx={{ color: "#ffffff", fontWeight: 700 }}>
                {hospitalName}
              </Typography>
            )}
          </Box>
          {canGoBack && (
            <ListItemButton onClick={goBack} sx={{ flex: "0 0 auto", borderRadius: 1, py: 0.4, px: 0.8, color: "#ffffff" }}>
              <ArrowBackIcon fontSize="small" />
            </ListItemButton>
          )}
        </Box>
      )}

      {!hospitalName && !hospitalLogo && canGoBack && (
        <Box sx={{ px: 1.5, py: 0.75, display: "flex", justifyContent: "flex-start", borderBottom: "1px solid rgba(255,255,255,0.08)" }}>
          <ListItemButton onClick={goBack} sx={{ flex: "0 0 auto", borderRadius: 1, py: 0.4, px: 0.8, color: "#ffffff" }}>
            <ArrowBackIcon fontSize="small" />
          </ListItemButton>
        </Box>
      )}

      <Divider sx={{ borderColor: "rgba(31, 38, 161, 0.06)" }} />

      <LanternViewport ref={viewportRef} onClick={handleTrackClick} onWheel={handleWheel}>
        <Box
          onMouseDown={handleLanternPointerDown}
          onTouchStart={handleLanternPointerDown}
          onClick={(e) => e.stopPropagation()}
          sx={{
            position: "absolute",
            right: 4,
            top: lanternY,
            zIndex: 10,
            cursor: isDragging ? "grabbing" : "grab",
            transition: isDragging ? "none" : "top 0.35s cubic-bezier(0.22, 1, 0.36, 1)",
          }}
        >
          <HangingLanternSVG isSwinging={isSwinging} isDragging={isDragging} />
        </Box>

        <Box
          ref={contentRef}
          sx={{
            transform: `translateY(${-scrollOffset}px)`,
            transition: isDragging ? "none" : "transform 0.35s cubic-bezier(0.22, 1, 0.36, 1)",
            pb: 12,
          }}
        >
          {/* ⭐ نوار زنجیره — بالای محتوای همه صفحات */}
          <NavigationTrailBar />

          {children}

          <List component="nav" dense disablePadding>
            {mainPageItem && (
              <NavItem item={mainPageItem} level={0}
                openMap={openMap} setOpenMap={setOpenMap}
                onLeafClick={handleLeafClick} onGroupToggle={handleGroupToggle}
                currentPath={currentPath} litKey={litKey} />
            )}
            {filteredNavigations.filter((item) => !isMainPageItem(item)).map((item, idx) => (
              <NavItem key={getItemUniqueKey(item) || idx}
                item={item} level={0}
                openMap={openMap} setOpenMap={setOpenMap}
                onLeafClick={handleLeafClick} onGroupToggle={handleGroupToggle}
                currentPath={currentPath} litKey={litKey} />
            ))}
          </List>
        </Box>
      </LanternViewport>
    </Box>
  );
}