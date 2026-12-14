import { useEffect, useState, useRef } from "react";
import { createPortal } from "react-dom";
import { useTranslation } from "react-i18next";
import "./MainLayoutjur.css";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

// ✅ اصلاح مسیر عکس‌ها
const backgrounds = [
  import.meta.env.BASE_URL + "backgrounds/bg1.jpg",
  import.meta.env.BASE_URL + "backgrounds/bg2.jpg",
  import.meta.env.BASE_URL + "backgrounds/bg3.jpg",
];

// ✅ زبان‌های RTL — هم fa و هم fa-AF و prs و ps و ar
const RTL_LANGS = ["fa", "fa-af", "fa-ir", "prs", "ps", "ar"];
const isRTLLang = (lng) => {
  if (!lng) return true; // پیش‌فرض RTL
  const base = String(lng).toLowerCase();
  return RTL_LANGS.some((l) => base === l || base.startsWith(l + "-"));
};

export default function MainLayoutjur({ children, title }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const intervalRef = useRef(null);

  // ✅ direction از i18n — نه از document.dir
  const { i18n } = useTranslation();
  const isRTL = isRTLLang(i18n.language);
  const dir = isRTL ? "rtl" : "ltr";

  useEffect(() => {
    // پیش‌بارگذاری تصاویر
    backgrounds.forEach((src) => {
      const img = new Image();
      img.src = src;
    });
  }, []);

  useEffect(() => {
    intervalRef.current = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % backgrounds.length);
    }, 10000);

    return () => clearInterval(intervalRef.current);
  }, []);

  // ✅ dir روی html و body هم ست شود (هماهنگ با App.jsx)
  useEffect(() => {
    document.documentElement.setAttribute("dir", dir);
    document.body.setAttribute("dir", dir);
  }, [dir]);

  return (
    <>
      <div
        className="main-layout"
        dir={dir}
        style={{
          backgroundImage: `url(${backgrounds[currentIndex]})`,
          direction: dir,
        }}
      >
        <div className="background-overlay" dir={dir}>
          {title && <h1 className="layout-title">{title}</h1>}
          {/* ✅ منبع واحد حقیقت برای direction و وسط‌چین کردن همه متن‌ها */}
          <div
            className="layout-content centered-content"
            dir={dir}
            style={{ direction: dir, textAlign: "center" }}
          >
            {children}
          </div>
        </div>
      </div>

      {typeof document !== "undefined" &&
        createPortal(
          <ToastContainer
            position={isRTL ? "top-left" : "top-right"}
            autoClose={3000}
            rtl={isRTL}
            theme="colored"
            limit={5}
            style={{
              zIndex: 9999999999,
              position: "fixed",
              top: "20px",
              right: isRTL ? "auto" : "20px",
              left: isRTL ? "20px" : "auto",
            }}
          />,
          document.body
        )}
    </>
  );
}