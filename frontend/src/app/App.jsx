import { CssBaseline } from "@mui/material";
import AnimatedBackground from "../components/AnimatedBackground";
import routes from "./routes";
import { MatxTheme } from "./components";
import SettingsProvider from "./contexts/SettingsContext";
import { AuthProvider, useAuth } from "./contexts/AuthContext";
import { NavigationProvider } from "./contexts/NavigationContext";
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import NavigationHub from "../modules/NavigationHub";

import {
  HashRouter,
  useRoutes,
  Navigate,
} from "react-router-dom";

import "react-toastify/dist/ReactToastify.css";
import "./i18n";

// ✅ زبان‌های RTL
const RTL_LANGS = ["fa", "fa-af", "fa-ir", "prs", "ps", "ar"];
const isRTLLang = (lng) => {
  if (!lng) return true;
  const base = String(lng).toLowerCase();
  return RTL_LANGS.some((l) => base === l || base.startsWith(l + "-"));
};

const DebugAuth = () => {
  const { user, loading } = useAuth();
  if (loading) return null;
  if (!user) return null;
  return (
    <div
      style={{
        position: "fixed", bottom: 0, right: 0, background: "#333", color: "white",
        padding: "8px 12px", fontSize: 11, zIndex: 9999,
        borderRadius: "8px 0 0 0", fontFamily: "monospace",
        opacity: 0.8, pointerEvents: "none",
      }}
    >
      <div>👤 {user.name}</div>
      <div>🎭 Roles: {user.role_names?.join(", ") || "none"}</div>
      <div>🔑 Permissions: {user.all_permissions?.length || 0}</div>
      <div>👑 Is Admin: {user.isAdmin ? "✅ Yes" : "❌ No"}</div>
    </div>
  );
};

function ProtectedRoute({ children, allowedRoles }) {
  const { user, loading } = useAuth();
  if (loading) return null;
  if (!user) return <Navigate to="/session/signin" replace />;
  if (allowedRoles && !user.roles?.some((r) => allowedRoles.includes(r.name))) {
    return <Navigate to="/dashboard/default" replace />;
  }
  return children;
}

function AppRouter() {
  const element = useRoutes([
    ...routes,
    { path: "/navigation-hub", element: <NavigationHub /> },
  ]);
  return element;
}

export default function App() {
  const { i18n } = useTranslation();

  // ✅ lang از localStorage یا "fa"
  const [lang, setLang] = useState(() => localStorage.getItem("i18nextLng") || "fa");

  useEffect(() => {
    const handleLangChange = (lng) => setLang(lng);
    i18n.on("languageChanged", handleLangChange);
    return () => i18n.off("languageChanged", handleLangChange);
  }, [i18n]);

  const isRTL = isRTLLang(lang);

  useEffect(() => {
    const savedLanguage = localStorage.getItem("i18nextLng") || "fa";
    if (!localStorage.getItem("i18nextLng")) {
      localStorage.setItem("i18nextLng", "fa");
    }
    if (i18n.language !== savedLanguage) {
      i18n.changeLanguage(savedLanguage);
    }
  }, [i18n]);

  useEffect(() => {
    document.documentElement.setAttribute("dir", isRTL ? "rtl" : "ltr");
    document.documentElement.setAttribute("lang", lang);
    document.body.setAttribute("dir", isRTL ? "rtl" : "ltr");
  }, [isRTL, lang]);

  return (
    <HashRouter>
      <SettingsProvider>
        <AuthProvider>
          <NavigationProvider>
            <MatxTheme>
              <CssBaseline />
              <div
                dir={isRTL ? "rtl" : "ltr"}
                style={{ direction: isRTL ? "rtl" : "ltr" }}
              >
                <AnimatedBackground>
                  <AppRouter />
                  <DebugAuth />
                </AnimatedBackground>
              </div>
            </MatxTheme>
          </NavigationProvider>
        </AuthProvider>
      </SettingsProvider>
    </HashRouter>
  );
}