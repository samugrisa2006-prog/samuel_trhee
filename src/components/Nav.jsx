import { NavLink } from "react-router-dom";

export default function Nav() {
  const linkClass = ({ isActive }) =>
    `px-4 py-2 rounded transition text-sm ${
      isActive
        ? "bg-blue-500 text-white"
        : "text-gray-300 hover:bg-gray-700"
    }`;

  return (
    <nav className="bg-red-500 p-3 flex flex-wrap gap-2 justify-center">
   
      <NavLink to="/" className={linkClass}>Inicio</NavLink>
      <NavLink to="/useState" className={linkClass}>useState</NavLink>
      <NavLink to="/useEffect" className={linkClass}>useEffect</NavLink>
      <NavLink to="/useContext" className={linkClass}>useContext</NavLink>
      <NavLink to="/useRef" className={linkClass}>useRef</NavLink>
      <NavLink to="/useReducer" className={linkClass}>useReducer</NavLink>
      <NavLink to="/useCallback" className={linkClass}>useCallback</NavLink>
      <NavLink to="/useMemo" className={linkClass}>useMemo</NavLink>
    </nav>
  );
}