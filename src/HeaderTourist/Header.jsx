import logoicon from "../assets/image.png";
import "../App.css";
export function Header(props) {
  return (
    <>
      <div className="container">
        <img src={logoicon} width="50px" alt="globe img"></img>
        <h1>{props.head}</h1>
      </div>
    </>
  );
}
