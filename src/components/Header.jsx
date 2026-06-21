import { FaCircleUser, FaUser } from "react-icons/fa6";
import { FiMenu, FiSearch, FiShoppingCart } from "react-icons/fi";

export default function Header() {
  return (
    <div className="header">
      <FiMenu size={25} />

      <div className="header-search">
        <FiSearch className="header-search-icon" />

        <input placeholder="Search products..." />
      </div>

      <div className="icons">
        <FiShoppingCart />
        <FaCircleUser />
        <FaUser />
      </div>
    </div>
  );
}
