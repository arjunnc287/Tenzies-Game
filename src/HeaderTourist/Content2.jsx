import locaicon from "../assets/location.png";
import "./App.css";
function App() {
  return (
    <article className="jounery">
      <div className="main-image-container">
        <img
          className="main-image"
          src="https://annaeverywhere.com/wp-content/uploads/2017/04/Circular-Quay_Charlotte-Karp.jpg"
          alt="syndey img"
        ></img>
      </div>
      <div className="Main-icon">
        <img className="location" src={locaicon} alt="location"></img>
        <span className="dir">AUSTRLIA </span>
        <a href="https://www.google.com/maps/about/behind-the-scenes/streetview/treks/mount-fuji/">
          View on Google Map
        </a>

        <div className="content"></div>

        <h2>Sydney Opera House</h2>
        <div className="para">
          <p>
            <b>27 May, 2021 - 8 Jun, 2021</b>
          </p>
          <p>
            The Sydney Opera House is a multi-venue performing arts centre in
            Sydney.Located on the banks of the Sydney Harbour,it is often
            regraded as of the 20th century's most famous and distinctive
            buildings.
          </p>
        </div>
      </div>
    </article>
  );
}
export default App;
