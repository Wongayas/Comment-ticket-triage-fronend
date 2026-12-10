import "./Header.css";
import { Link } from "react-router-dom";

function Header() {
  return (
    <header>
      <div id="nav_bar">
        <Link to="/">
          <h2 id="logo">Comments</h2>
        </Link>

        <nav className="nav-elements">
          <ul>
            <Link to="/tickets">
              <li>Tickets</li>
            </Link>
            <Link to="/submission">
              <li>Submit</li>
            </Link>
          </ul>
        </nav>
      </div>
    </header>
  );
}

export default Header;
