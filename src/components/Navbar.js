import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="navbar navbar-expand navbar-dark bg-dark">
      <div className="container">
        <Link href="/" className="navbar-brand">
          LibraNext
        </Link>
        <ul className="navbar-nav ms-auto">
          <li className="nav-item">
            <Link href="/livres" className="nav-link">
              Catalogue
            </Link>
          </li>
        </ul>
      </div>
    </nav>
  );
}