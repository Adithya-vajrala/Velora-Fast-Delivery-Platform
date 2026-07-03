import "../styles/Navbar.css";
import { FaMapMarkerAlt, FaShoppingCart, FaUser } from "react-icons/fa";
import logo from "../assets/img/velro_logo.png";

function Navbar() {
  return (
    <nav className="navbar">
      <div className="logo-section">
        <img
          src={logo}
          alt="Velora Logo"
          className="logo"
        />
      </div>

      <div className="divider"></div>

      <div className="location">
        <FaMapMarkerAlt className="location-icon" />
        <div>
          <p>Deliver to</p>
          <h4>Visakhapatnam ▼</h4>
        </div>
      </div>

      <div className="search-bar">
        <input
          type="text"
          placeholder="Search for groceries, fruits, snacks..."
        />
      </div>

      <div className="nav-actions">
        <button className="login-btn">
          <FaUser />
          Login
        </button>

        <button className="cart-btn">
          <FaShoppingCart />
          Cart
          <span className="cart-count">0</span>
        </button>
      </div>
    </nav>
  );
}

export default Navbar;