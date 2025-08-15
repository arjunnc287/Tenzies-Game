import locaicon from "../assets/location.png";
import "./App.css";

function App(props) {
  return (
    <article className="jounery">
      <div className="main-image-container">
        <img className="main-image" src={props.img} alt={props.title}></img>
      </div>
      <div className="Main-icon">
        <img className="location" src={props.icon} alt="location"></img>
        <span className="dir">{props.location} </span>
        <a href={props.href}>View on Google Map</a>

        <div className="content"></div>

        <h2>{props.title}</h2>
        <div className="para">
          <p>
            <b>{props.date}</b>
          </p>
          <p>{props.description}</p>
        </div>
      </div>
    </article>
  );
}
export default App;
