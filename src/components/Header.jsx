import { useSelector } from "react-redux";
import { NavLink } from "react-router-dom";

const Header = () => {
  // ✅ count UNIQUE products only
  const cartCount = useSelector(
    (state) => state.cart.items.length
  );

  return (
    <header className="header">
      <h2 className="logo">MyShop</h2>

      <nav className="nav">
        <NavLink to="/" className="nav-link">
          Home
        </NavLink>

        <NavLink to="/product" className="nav-link">
          Products
        </NavLink>
      </nav>

      <NavLink to="/cart" className="cart">
        🛒 <span className="cart-count">{cartCount}</span>
      </NavLink>
    </header>
  );
};

export default Header;
