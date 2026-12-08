// src/app/contexts/NavigationContext.jsx
import React, { createContext, useContext, useState, useCallback } from "react";

const NavigationContext = createContext({
  breadcrumb: [],
  setBreadcrumb: () => {},
  pushGroup: () => {},
  resetBreadcrumb: () => {},
});

export const NavigationProvider = ({ children }) => {
  const [breadcrumb, setBreadcrumb] = useState([]);

  const pushGroup = useCallback((group) => {
    if (!group) return;
    setBreadcrumb((prev) => {
      const existsIndex = prev.findIndex(
        (g) =>
          (g.name && group.name && g.name === group.name) ||
          (g.path && group.path && g.path === group.path)
      );
      if (existsIndex !== -1) {
        return prev.slice(0, existsIndex + 1);
      }
      return [...prev, group];
    });
  }, []);

  const resetBreadcrumb = useCallback(() => {
    setBreadcrumb([]);
  }, []);

  return (
    <NavigationContext.Provider
      value={{
        breadcrumb,
        setBreadcrumb,
        pushGroup,
        resetBreadcrumb,
      }}
    >
      {children}
    </NavigationContext.Provider>
  );
};

export const useNavigation = () => useContext(NavigationContext);

export default NavigationContext;