import React from "react";
import Navigation from "../../partials/Navigations";
import { navList } from "./nav-functions";

const Layout = ({ children, menu, submenu = "" }) => {
  return (
    <>
      {/*HEADER*/}

      {/*NAVIGATION*/}
      <Navigation menu={menu} submenu={submenu} navigationList={navList} />

      {/*BODY*/}
      {children}

      {/*FOOTER*/}
    </>
  );
};
