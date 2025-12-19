import { NavLink } from "react-router";
import "./Navbar.css";

const Navbar = () => {
  return (
    <div className="navbar">
      <div className=" logo-container">
        <img src="/logo.svg" alt="Logo" className="logo" />
        <h1>Shipping Box</h1>
      </div>
      <div className="nav-links">
        <NavLink
          to="/add-box"
          className={({ isActive }) =>
            isActive ? "nav-link active-link" : "nav-link hover-link"
          }
        >
          Add Box
        </NavLink>
        <NavLink
          to="/box-list"
          className={({ isActive }) =>
            isActive ? "nav-link active-link" : "nav-link hover-link"
          }
        >
          Box List
        </NavLink>
      </div>
    </div>
  );
};

export default Navbar;
