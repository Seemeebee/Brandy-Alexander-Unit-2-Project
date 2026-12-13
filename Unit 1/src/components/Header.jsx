import { Link } from "react-router-dom";

// Header for the Path to Peace website

function Header() {
  return (
    // Holds the title of the website
    <header>
      <h1>Path to Peace</h1>
        <nav aria-label="Main navigation">
            <Link to="/profile">Local profile</Link>
            <Link to="/assessment-history">Assessment History</Link>
        </nav>
    </header>
  );
}

export default Header;