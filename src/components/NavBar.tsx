import { NavLink } from "react-router-dom";

export default function NavBar() {
  const linkStyle = ({ isActive }: { isActive: boolean }) => ({
    padding: "10px 14px",
    borderRadius: "10px",
    textDecoration: "none",
    border: "1px solid #ddd",
    fontWeight: 600,
    color: "black",
    opacity: isActive ? 1 : 0.6,
  });

  return (
    <div
      style={{
        position: "fixed",
        bottom: 0,
        left: 0,
        right: 0,
        background: "white",
        borderTop: "1px solid #eee",
      }}
    >
      <div
        style={{
          maxWidth: 900,
          margin: "0 auto",
          padding: 10,
          display: "flex",
          justifyContent: "space-between",
        }}
      >
        <NavLink to="/" style={linkStyle}>
          Dashboard
        </NavLink>

        <NavLink to="/trends" style={linkStyle}>
          Trends
        </NavLink>

        <NavLink to="/alerts" style={linkStyle}>
          Alerts
        </NavLink>

        <NavLink to="/history" style={linkStyle}>
          History
        </NavLink>

        <NavLink to="/profile" style={linkStyle}>
          Profile
        </NavLink>
      </div>
    </div>
  );
}