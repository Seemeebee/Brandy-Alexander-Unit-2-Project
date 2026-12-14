import { Link, NavLink, useMatch } from "react-router-dom";
import "./site-flow.css";

export default function Header() {
  const onResultsPage = useMatch("/results");

  return (
    <header>
      <h1><Link className="site-title" to="/home">Path to Peace</Link></h1>
      <nav aria-label="Main navigation" className="site-nav">
        <NavLink to="/assessment" className={onResultsPage ? "nav-section-active" : undefined}>
          Assessment
        </NavLink>
        <NavLink to="/journal">Mood Journal</NavLink>
        <NavLink to="/assessment-history">History</NavLink>
        <NavLink to="/profile">Profile</NavLink>
      </nav>
    </header>
  );
}
