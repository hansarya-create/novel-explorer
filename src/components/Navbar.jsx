import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <div className="navbar">
      <Link to="/">Home</Link>
      <Link to="/books">Books</Link>
      <Link to="/characters">Characters</Link>
    </div>
  );
}