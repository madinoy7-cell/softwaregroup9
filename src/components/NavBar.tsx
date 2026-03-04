import { NavLink } from "react-router-dom";

function Item(props: { to: string; label: string }) {
  return (
    <NavLink
      to={props.to}
      className={({ isActive }) =>
        `px-4 py-2 rounded-xl text-sm font-semibold transition ${
          isActive
            ? "bg-blue-500 text-white"
            : "text-slate-600 hover:bg-slate-200"
        }`
      }
    >
      {props.label}
    </NavLink>
  );
}

export default function NavBar() {
  return (
    <div className="fixed bottom-0 left-0 right-0 border-t bg-white p-4 flex justify-center gap-4 shadow-sm">
      <Item to="/" label="Dashboard" />
      <Item to="/trends" label="Trends" />
      <Item to="/alerts" label="Alerts" />
      <Item to="/history" label="History" />
      <Item to="/profile" label="Profile" />
    </div>
  );
}