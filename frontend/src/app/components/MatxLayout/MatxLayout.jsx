  // src/components/MatxLayout/MatxLayout.jsx
import { MatxSuspense } from "app/components";
import useSettings from "app/hooks/useSettings";
import NavigationTrailBar from "../../views/material-kit/NavigationTrailBar";
import { MatxLayouts } from "./index";

export default function MatxLayout(props) {
  const { settings } = useSettings();
  const Layout = MatxLayouts[settings.activeLayout];

  return (
    <MatxSuspense>
      <NavigationTrailBar />
      <Layout {...props} />
    </MatxSuspense>
  );
}