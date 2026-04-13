import React from "react";
import { StoreContext } from "../store/store/StoreContext";
import { Link } from "react-router-dom";

const Navigation = ({ navigationList = [], menu = "", submenu = "" }) => {
  const { store, dispatch } = React.useContext(StoreContext);
  const isMobileOrTablet = window.matchMedia("max-width-1027px").matches;
  const scrollRef = React.useRef(null);

  const link = "/developer";
  const handleShowNavigation = () => {};
  const handleScroll = () => {};

  return (
    <>
      <div className="print:hidden">
        <nav
          className={`${
            store.isShow ? "translate-x-0" : "-translate-x-56"
          }  duration-200 ease-in fixed z-40 overflow-y-auto w-[14rem] print:hidden py-3 uppercase pt-[76px]`}
          ref={scrollRef}
          onScroll={(e) => handleScroll(e)}
        >
          <div className="text-sm text-white flex flex-col justify-between h-full">
            <ul>
              {navigationList.map((item, key) => {
                return <li></li>;
              })}
            </ul>
          </div>
        </nav>
        <span
          className={`${
            store.isShow ? "" : "-translate-x-full"
          } fixed z-30 w-screen h-screen bg-dark/50 ${
            isMobileOrTablet ? "" : "lg:hidden"
          }`}
          onClick={handleShowNavigation}
          onTouchMove={handleShowNavigation}
        ></span>
      </div>
      apps-fileview.texmex_20260329.08_p2 navigation.txt Displaying
      navigation.txt.
    </>
  );
};

export default Navigation;
