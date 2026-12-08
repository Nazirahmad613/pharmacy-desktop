// src/app/hooks/useNavigationFilter.js
import { useMemo, useCallback } from "react";
import { useTranslation } from "react-i18next";
import { useAuth } from "app/contexts/AuthContext";
import defaultNavigations from "app/navigations";

export const normalizeRole = (role) => {
  if (!role) return "";
  if (typeof role === "object") {
    role = role.name || role.role || "";
  }
  return String(role).trim().toLowerCase();
};

export const normalizePath = (path) => {
  if (!path) return "";
  return String(path).replace(/\/+$/, "") || "/";
};

export const isHiddenInCenterHub = (item) => {
  if (!item) return true;
  if (item.hideInHub || item.sidebarOnly || item.isMainPage) return true;
  if (item.path) {
    const cleanPath = normalizePath(item.path);
    if (
      cleanPath === "/dashboard/default" ||
      cleanPath === "/navigation-hub" ||
      cleanPath === "/"
    ) {
      return true;
    }
  }
  return false;
};

export const isRenderableInHub = (item) => {
  if (!item || item.type === "label") return false;
  if (isHiddenInCenterHub(item)) return false;
  return (
    Boolean(item.path) ||
    (Array.isArray(item.children) && item.children.length > 0)
  );
};

export const useNavigationFilter = (rawNavigations = defaultNavigations) => {
  const { t } = useTranslation();
  const { user, loading } = useAuth();

  const userRoles = useMemo(() => {
    if (!user) return [];
    const rolesSet = new Set();
    (user.role_names || []).forEach((r) => {
      const normalized = normalizeRole(r);
      if (normalized) rolesSet.add(normalized);
    });
    (user.roles || []).forEach((r) => {
      const normalized = normalizeRole(r);
      if (normalized) rolesSet.add(normalized);
    });
    if (user.role) {
      const normalized = normalizeRole(user.role);
      if (normalized) rolesSet.add(normalized);
    }
    return Array.from(rolesSet);
  }, [user]);

  const isAdminUser = useMemo(() => {
    if (!user) return false;
    return (
      user.isAdmin === true ||
      user.isSuperAdmin === true ||
      userRoles.includes("admin") ||
      userRoles.includes("super_admin")
    );
  }, [user, userRoles]);

  const hasAccess = useCallback(
    (item) => {
      if (!item) return false;
      if (!Array.isArray(item.roles) || item.roles.length === 0) return true;
      if (isAdminUser) return true;
      return item.roles
        .map(normalizeRole)
        .some((role) => userRoles.includes(role));
    },
    [isAdminUser, userRoles]
  );

  const sidebarNavigations = useMemo(() => {
    if (!Array.isArray(rawNavigations) || !user) return [];
    const filterTree = (items) => {
      const result = [];
      for (const item of items) {
        if (!item) continue;
        const filteredChildren = Array.isArray(item.children)
          ? filterTree(item.children)
          : undefined;
        const translatedItem = {
          ...item,
          name: item.name ? t(item.name) : undefined,
          label: item.label ? t(item.label) : undefined,
          children: filteredChildren,
        };
        if (item.type === "label") {
          if (!hasAccess(item)) continue;
          result.push(translatedItem);
          continue;
        }
        if (!hasAccess(item)) continue;
        if (
          Array.isArray(item.children) &&
          item.children.length > 0 &&
          (!filteredChildren || filteredChildren.length === 0) &&
          !item.path
        ) {
          continue;
        }
        result.push(translatedItem);
      }
      const cleaned = [];
      for (let i = 0; i < result.length; i++) {
        const current = result[i];
        if (current.type === "label") {
          let hasFollowingItem = false;
          for (let j = i + 1; j < result.length; j++) {
            if (result[j].type === "label") break;
            hasFollowingItem = true;
            break;
          }
          if (!hasFollowingItem) continue;
        }
        cleaned.push(current);
      }
      return cleaned;
    };
    return filterTree(rawNavigations);
  }, [rawNavigations, user, t, hasAccess]);

  const hubNavigations = useMemo(() => {
    if (!Array.isArray(rawNavigations) || !user) return [];
    const filterHubTree = (items) => {
      const result = [];
      for (const item of items) {
        if (!item) continue;
        if (isHiddenInCenterHub(item)) continue;
        const filteredChildren = Array.isArray(item.children)
          ? filterHubTree(item.children)
          : undefined;
        const translatedItem = {
          ...item,
          name: item.name ? t(item.name) : undefined,
          label: item.label ? t(item.label) : undefined,
          children: filteredChildren,
        };
        if (item.type === "label") {
          if (!hasAccess(item)) continue;
          result.push(translatedItem);
          continue;
        }
        if (!hasAccess(item)) continue;
        if (
          Array.isArray(item.children) &&
          item.children.length > 0 &&
          (!filteredChildren || filteredChildren.length === 0) &&
          !item.path
        ) {
          continue;
        }
        result.push(translatedItem);
      }
      return result;
    };
    return filterHubTree(rawNavigations);
  }, [rawNavigations, user, t, hasAccess]);

  return {
    user,
    loading,
    userRoles,
    isAdminUser,
    hasAccess,
    sidebarNavigations,
    hubNavigations,
  };
};

export default useNavigationFilter;