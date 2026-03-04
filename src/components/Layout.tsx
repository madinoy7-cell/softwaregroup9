import { Outlet } from "react-router-dom";
import NavBar from "./NavBar";

export default function Layout() {
  return (
    <div style={{ maxWidth: 900, margin: "0 auto", padding: 20 }}>
      <Outlet />

      <div style={{ height: 70 }}></div>

      <NavBar />
    </div>
  );
}