// src/app/components/NavigationTrailBar.jsx
import React, { useMemo, useCallback } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { Box, Typography, ButtonBase } from "@mui/material";
import HomeIcon from "@mui/icons-material/Home";
import navigations from "app/navigations";

const normalizePath = (p) => {
  if (!p) return "";
  return String(p).replace(/\/+$/, "") || "/";
};

const renderIcon = (icon, size = 20) => {
  if (!icon) return null;
  if (React.isValidElement(icon)) {
    return (
      <Box
        sx={{
          width: size, height: size, fontSize: size,
          display: "flex", justifyContent: "center", alignItems: "center",
          lineHeight: 1, "& svg": { fontSize: size, width: size, height: size },
        }}
      >
        {icon}
      </Box>
    );
  }
  if (typeof icon === "string") {
    return <i className="material-icons" style={{ fontSize: size, lineHeight: 1 }}>{icon}</i>;
  }
  return null;
};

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

// ⭐ ساخت زنجیره کامل از درخت navigations
function buildTrail(items, targetPath, parents = []) {
  if (!Array.isArray(items)) return null;
  const target = normalizePath(targetPath);
  for (const item of items) {
    if (!item || item.type === "label") continue;
    const itemPath = item.path ? normalizePath(item.path) : null;
    if (itemPath && itemPath === target) {
      return [...parents, item];
    }
    if (Array.isArray(item.children) && item.children.length > 0) {
      const found = buildTrail(item.children, target, [...parents, item]);
      if (found && found.length > 0) return found;
    }
  }
  return null;
}

export default function NavigationTrailBar() {
  const navigate = useNavigate();
  const location = useLocation();
  const currentPath = normalizePath(location.pathname);

  const trail = useMemo(() => {
    if (isMainPath(currentPath)) return [];
    const found = buildTrail(navigations, currentPath);
    return Array.isArray(found) ? found : [];
  }, [currentPath]);

  const handleHomeClick = useCallback(() => {
    if (currentPath !== "/dashboard/default") navigate("/dashboard/default");
  }, [navigate, currentPath]);

  const handleTrailClick = useCallback(
    (item) => {
      if (!item) return;
      const targetPath = item.path || getFirstLeafPath(item);
      if (!targetPath) return;
      const clean = normalizePath(targetPath);
      if (currentPath !== clean) navigate(clean);
    },
    [navigate, currentPath]
  );

  if (isMainPath(currentPath)) return null;

  return (
    <Box
      dir="rtl"
      sx={{
        mb: 1.5,
        p: 1,
        borderRadius: 1,
        bgcolor: "rgba(255,255,255,0.06)",
        border: "1px solid rgba(255,255,255,0.1)",
      }}
    >
      <Box sx={{ display: "flex", flexWrap: "wrap", gap: 0.8, alignItems: "center" }}>
        {/* خانه */}
        <ButtonBase
          onClick={handleHomeClick}
          sx={{
            display: "flex", alignItems: "center", gap: 0.5,
            px: 1, py: 0.6, borderRadius: 1,
            border: "1px solid rgba(255,255,255,0.15)",
            color: "#fff",
            transition: "0.2s",
            "&:hover": { borderColor: "#90caf9", bgcolor: "rgba(255,255,255,0.08)" },
          }}
        >
          <HomeIcon sx={{ fontSize: 18, color: "#90caf9" }} />
          <Typography variant="caption" sx={{ fontWeight: 600, fontSize: "0.75rem" }}>
            خانه
          </Typography>
        </ButtonBase>

        {trail.map((trailItem, idx) => {
          const targetPath = trailItem.path || getFirstLeafPath(trailItem) || "";
          const isCurrent = idx === trail.length - 1 && currentPath === normalizePath(targetPath);
          const itemKey = targetPath || `GROUP:${trailItem.name || trailItem.label || idx}`;

          return (
            <React.Fragment key={`trail-${itemKey}-${idx}`}>
              <Typography variant="caption" sx={{ color: "rgba(255,255,255,0.4)", fontWeight: 700 }}>
                ›
              </Typography>
              <ButtonBase
                onClick={() => handleTrailClick(trailItem)}
                sx={{
                  display: "flex", alignItems: "center", gap: 0.5,
                  px: 1, py: 0.6, borderRadius: 1,
                  border: "1px solid",
                  borderColor: isCurrent ? "#90caf9" : "rgba(255,255,255,0.15)",
                  bgcolor: isCurrent ? "rgba(144,202,249,0.15)" : "transparent",
                  color: isCurrent ? "#90caf9" : "#fff",
                  transition: "0.2s",
                  "&:hover": { borderColor: "#90caf9", bgcolor: "rgba(255,255,255,0.08)" },
                }}
              >
                {trailItem.icon ? (
                  <Box sx={{ display: "flex", alignItems: "center", color: "inherit" }}>
                    {renderIcon(trailItem.icon, 18)}
                  </Box>
                ) : (
                  <Box sx={{ width: 14, height: 14, borderRadius: "50%", bgcolor: "inherit", opacity: 0.6 }} />
                )}
                <Typography variant="caption" sx={{ fontWeight: isCurrent ? 700 : 500, fontSize: "0.75rem", whiteSpace: "nowrap" }}>
                  {trailItem.name || trailItem.label || "بدون نام"}
                </Typography>
              </ButtonBase>
            </React.Fragment>
          );
        })}

        {trail.length === 0 && (
          <Typography variant="caption" sx={{ color: "rgba(255,255,255,0.4)", fontStyle: "italic" }}>
            (مسیر در منو تعریف نشده)
          </Typography>
        )}
      </Box>
    </Box>
  );
}