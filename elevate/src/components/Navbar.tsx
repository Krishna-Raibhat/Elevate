import { Link } from "react-router-dom";
import { useTheme } from "../hooks/useTheme";

const Navbar = () => {
  const { toggleTheme } = useTheme();

  return (
    <nav className="bg-white dark:bg-gray-900 shadow py-4">
      <div className="container flex justify-between items-center">
        <h1 className="text-xl font-bold">Elevate</h1>

        <div className="flex gap-6">
          <Link to="/" className="hover:text-blue-600">Home</Link>
          <Link to="/about" className="hover:text-blue-600">About</Link>
          <Link to="/services" className="hover:text-blue-600">Services</Link>
          <Link to="/contact" className="hover:text-blue-600">Contact</Link>
        </div>

        <button
          onClick={toggleTheme}
          className="px-3 py-1 bg-gray-200 dark:bg-gray-700 rounded"
        >
          Theme
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
