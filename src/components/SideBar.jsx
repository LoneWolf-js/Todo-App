import AppNav from "./AppNav";
import Logo from "./Logo";
import styles from "./sideBar.module.css";
import Footer from "./Footer";
import { Outlet } from "react-router-dom";
function SideBar() {
  return (
    <div className={styles.sidebar}>
      <Logo />
      <AppNav />
      <Outlet />
      <Footer />
    </div>
  );
}

export default SideBar;
