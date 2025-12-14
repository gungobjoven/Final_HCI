import "./Navbar.css";
import {
  FaHome,
  FaUser,
  FaProjectDiagram,
  FaCode,
  FaEnvelope,
  FaFileAlt,
  FaClipboardList,
  FaMoon,
  FaSun,
} from "react-icons/fa";

function Navbar({ darkMode, setDarkMode }) {
  return (
    <nav className="navbar">
      <h2 className="logo">My Portfolio</h2>

      <ul className="nav-links">
        <li><a href="#hero"><FaHome /> Home</a></li>
        <li><a href="#about"><FaUser /> About</a></li>
        <li><a href="#projects"><FaProjectDiagram /> Projects</a></li>
        <li><a href="#skills"><FaCode /> Skills</a></li>
        <li><a href="#resume"><FaFileAlt /> Resume</a></li>
        <li><a href="#qualifications"><FaClipboardList /> Qualifications</a></li>
        <li><a href="#contact"><FaEnvelope /> Contact</a></li>
      </ul>

      {/* 🌙 DARK MODE BUTTON */}
      <button
        className="dark-toggle"
        onClick={() => setDarkMode(!darkMode)}
        aria-label="Toggle dark mode"
      >
        {darkMode ? <FaSun /> : <FaMoon />}
      </button>
    </nav>
  );
}

export default Navbar;
