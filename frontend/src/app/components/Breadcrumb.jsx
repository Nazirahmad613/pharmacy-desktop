// src/components/Breadcrumb.jsx
import { Fragment } from "react";
import { NavLink } from "react-router-dom";
import Home from "@mui/icons-material/Home";
import styled from "@mui/material/styles/styled";
import Breadcrumbs from "@mui/material/Breadcrumbs";
import NavigateNext from "@mui/icons-material/NavigateNext";
import { useTranslation } from "react-i18next";
import { getNavLabel } from "app/navigations";

const BreadcrumbRoot = styled("div")({
  display: "flex",
  flexWrap: "wrap",
  alignItems: "center"
});

const BreadcrumbName = styled("h4")(({ theme }) => ({
  margin: 0,
  fontSize: "16px",
  paddingBottom: "1px",
  verticalAlign: "middle",
  textTransform: "capitalize",
  [theme.breakpoints.down("xs")]: { display: "none" }
}));

const SubName = styled("span")(({ theme }) => ({
  textTransform: "capitalize",
  color: theme.palette.text.secondary
}));

const Separator = styled("h4")(({ theme }) => ({
  margin: 0,
  marginLeft: 8,
  paddingBottom: "3px",
  color: theme.palette.text.hint,
  [theme.breakpoints.down("xs")]: { display: "none" }
}));

const StyledIcon = styled(Home)({
  marginLeft: 8,
  marginBottom: "4px",
  verticalAlign: "middle"
});

export default function Breadcrumb({ routeSegments }) {
  const { t } = useTranslation();

  // ⭐ فیلتر: فقط گره‌های دارای متن فارسی
  const items = (routeSegments || [])
    .map((route) => ({ route, label: getNavLabel(route, t) }))
    .filter(({ label }) => Boolean(label));

  const lastName = items.length > 0 ? items[items.length - 1].label : null;

  return (
    <BreadcrumbRoot>
      {lastName ? (
        <Fragment>
          <BreadcrumbName>{lastName}</BreadcrumbName>
          <Separator>|</Separator>
        </Fragment>
      ) : null}

      <Breadcrumbs
        separator={<NavigateNext sx={{ color: "text.hint" }} />}
        sx={{ display: "flex", alignItems: "center", position: "relative" }}>
        <NavLink to="/">
          <StyledIcon color="primary" />
        </NavLink>

        {items.map(({ route, label }, index) => {
          const isLast = index === items.length - 1;
          return isLast ? (
            <SubName key={index}>{label}</SubName>
          ) : (
            <NavLink key={index} to={route.path || "#"}>
              <SubName>{label}</SubName>
            </NavLink>
          );
        })}
      </Breadcrumbs>
    </BreadcrumbRoot>
  );
}