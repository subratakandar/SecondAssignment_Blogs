import { NavLink } from "react-router-dom";

const Navbar = () => {
  return (
    <nav className="bg-blue-600 text-white p-4">
      <div className="max-w-6xl mx-auto flex gap-6">
        <NavLink to="/">Home</NavLink>
      </div>
    </nav>
  );
};

export default Navbar;