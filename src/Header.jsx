import "./App.css";
import logo from "./assets/react.svg";
function Header() {
  return (
    <>
      <header>
        <img src={logo} width="50px" alt="React logo"></img>
        <nav>
          <ul className="nav-list">
            <li className="nav-list1">Priceing</li>
            <li className="nav-list1">About</li>
            <li className="nav-list1">Contact</li>
          </ul>
        </nav>
      </header>
    </>
  );
}
export default Header;
