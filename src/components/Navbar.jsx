import { Link } from "react-router-dom";

function Navbar() {
  const navStyle = {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "15px 40px",
    background: "linear-gradient(90deg, #23292e, #00f2fe)",
    color: "white",
    borderRadius: "10px",
    marginBottom: "30px"
  };

  const linksStyle = {
    display: "flex",
    gap: "20px",
    fontWeight: "bold"
  };

  const linkStyle = {
    textDecoration: "none",
    color: "white",
    fontSize: "16px"
  };

  return (
    <nav style={navStyle}>
      <h2>MyPortfolio</h2>

      <div style={linksStyle}>
        <Link to="/" style={linkStyle}>Home</Link>
        <Link to="/about" style={linkStyle}>About</Link>
        <Link to="/projects" style={linkStyle}>Projects</Link>
        <Link to="/contact" style={linkStyle}>Contact</Link>
      </div>
    </nav>
  );
}

export default Navbar;