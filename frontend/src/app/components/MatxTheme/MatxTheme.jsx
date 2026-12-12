import { useMemo, useEffect } from "react";
import CssBaseline from "@mui/material/CssBaseline";
import ThemeProvider from "@mui/material/styles/ThemeProvider";
import { CacheProvider } from "@emotion/react";
import createCache from "@emotion/cache";
import rtlPlugin from "stylis-plugin-rtl";
import { prefixer } from "stylis";

import useSettings from "app/hooks/useSettings";
import { useTranslation } from "react-i18next";

// ✅ cache برای RTL (با rtlPlugin)
const cacheRtl = createCache({
  key: "muirtl",
  stylisPlugins: [prefixer, rtlPlugin],
});

// ✅ cache برای LTR
const cacheLtr = createCache({
  key: "muiltr",
});

// ✅ زبان‌های RTL — fa, fa-AF, prs, ps, ar
const RTL_LANGS = ["fa", "fa-af", "fa-ir", "prs", "ps", "ar"];
const isRTLLang = (lng) => {
  if (!lng) return true; // پیش‌فرض RTL
  const base = String(lng).toLowerCase();
  return RTL_LANGS.some((l) => base === l || base.startsWith(l + "-"));
};

export default function MatxTheme({ children }) {
  const { settings } = useSettings();
  const { i18n } = useTranslation();

  // ✅ direction بر اساس زبان — با هر تغییر زبان دوباره محاسبه می‌شود
  const isRTL = isRTLLang(i18n.language);
  const direction = isRTL ? "rtl" : "ltr";

  const theme = useMemo(() => {
    const baseTheme = settings.themes[settings.activeTheme];

    return {
      ...baseTheme,
      direction,

      // ✅ فقط رنگ متن — بدون دست‌زدن به background
      palette: {
        ...(baseTheme?.palette || {}),
        text: {
          ...(baseTheme?.palette?.text || {}),
          primary: "#111827",
          secondary: "#374151",
          disabled: "#6b7280",
        },
      },

      typography: {
        ...(baseTheme?.typography || {}),
        fontFamily: '"Vazirmatn", "IRANSans", "Roboto", "Tahoma", sans-serif',
        allVariants: {
          ...(baseTheme?.typography?.allVariants || {}),
          color: "#111827",
        },
        body1: {
          ...(baseTheme?.typography?.body1 || {}),
          color: "#111827",
          fontWeight: 500,
          lineHeight: 1.7,
        },
        body2: {
          ...(baseTheme?.typography?.body2 || {}),
          color: "#111827",
          fontWeight: 500,
          lineHeight: 1.7,
        },
        h1: { ...(baseTheme?.typography?.h1 || {}), color: "#111827" },
        h2: { ...(baseTheme?.typography?.h2 || {}), color: "#111827" },
        h3: { ...(baseTheme?.typography?.h3 || {}), color: "#111827" },
        h4: { ...(baseTheme?.typography?.h4 || {}), color: "#111827" },
        h5: { ...(baseTheme?.typography?.h5 || {}), color: "#111827" },
        h6: { ...(baseTheme?.typography?.h6 || {}), color: "#111827" },
        subtitle1: { ...(baseTheme?.typography?.subtitle1 || {}), color: "#111827" },
        subtitle2: { ...(baseTheme?.typography?.subtitle2 || {}), color: "#111827" },
        caption: {
          ...(baseTheme?.typography?.caption || {}),
          color: "#374151",
        },
        button: {
          ...(baseTheme?.typography?.button || {}),
          fontWeight: 600,
        },
      },

      components: {
        ...(baseTheme?.components || {}),
        MuiTableCell: {
          ...(baseTheme?.components?.MuiTableCell || {}),
          styleOverrides: {
            ...(baseTheme?.components?.MuiTableCell?.styleOverrides || {}),
            root: {
              ...(baseTheme?.components?.MuiTableCell?.styleOverrides?.root || {}),
              color: "#111827",
            },
            head: {
              ...(baseTheme?.components?.MuiTableCell?.styleOverrides?.head || {}),
              color: "#111827",
              fontWeight: 700,
            },
          },
        },
        MuiInputBase: {
          ...(baseTheme?.components?.MuiInputBase || {}),
          styleOverrides: {
            ...(baseTheme?.components?.MuiInputBase?.styleOverrides || {}),
            root: {
              ...(baseTheme?.components?.MuiInputBase?.styleOverrides?.root || {}),
              color: "#111827",
            },
            input: {
              ...(baseTheme?.components?.MuiInputBase?.styleOverrides?.input || {}),
              color: "#111827",
            },
          },
        },
        MuiInputLabel: {
          ...(baseTheme?.components?.MuiInputLabel || {}),
          styleOverrides: {
            ...(baseTheme?.components?.MuiInputLabel?.styleOverrides || {}),
            root: {
              ...(baseTheme?.components?.MuiInputLabel?.styleOverrides?.root || {}),
              color: "#374151",
            },
          },
        },
        MuiSelect: {
          ...(baseTheme?.components?.MuiSelect || {}),
          styleOverrides: {
            ...(baseTheme?.components?.MuiSelect?.styleOverrides || {}),
            select: {
              ...(baseTheme?.components?.MuiSelect?.styleOverrides?.select || {}),
              color: "#111827",
            },
          },
        },
        MuiMenuItem: {
          ...(baseTheme?.components?.MuiMenuItem || {}),
          styleOverrides: {
            ...(baseTheme?.components?.MuiMenuItem?.styleOverrides || {}),
            root: {
              ...(baseTheme?.components?.MuiMenuItem?.styleOverrides?.root || {}),
              color: "#111827",
            },
          },
        },
        MuiButton: {
          ...(baseTheme?.components?.MuiButton || {}),
          styleOverrides: {
            ...(baseTheme?.components?.MuiButton?.styleOverrides || {}),
            root: {
              ...(baseTheme?.components?.MuiButton?.styleOverrides?.root || {}),
              fontWeight: 600,
            },
          },
        },
      },
    };
  }, [settings, direction]);

  // ✅ dir روی html و body — هماهنگ با App.jsx و MainLayoutjur
  useEffect(() => {
    document.documentElement.setAttribute("dir", direction);
    document.body.setAttribute("dir", direction);
  }, [direction]);

  return (
    <CacheProvider value={direction === "rtl" ? cacheRtl : cacheLtr}>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        {children}
      </ThemeProvider>
    </CacheProvider>
  );
}