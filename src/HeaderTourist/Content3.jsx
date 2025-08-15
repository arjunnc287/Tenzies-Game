import locaicon from "../assets/location.png";
import "./App.css";
function App() {
  return (
    <article className="jounery">
      <div className="main-image-container">
        <img
          className="main-image"
          src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ56-yITLvIFQeDerDPKKPcmdkNMduLYqjaiA&s"
          alt="norway img"
        ></img>
      </div>
      <div className="Main-icon">
        <img className="location" src={locaicon} alt="location"></img>
        <span className="dir">NORWAY </span>
        <a href="https://www.google.com/maps/about/behind-the-scenes/streetview/treks/mount-fuji/">
          View on Google Map
        </a>

        <div className="content"></div>

        <h2>Geirangerfjord</h2>
        <div className="para">
          <p>
            <b>01 Oct, 2021 - 18 Nov, 2021</b>
          </p>
          <p>
            The Geiranger Fjord is a fjord in the sunnmere region of Mere og
            Romsdal county, Norway.It is located entirely in the Strands
            Municipally.
          </p>
        </div>
      </div>
    </article>
  );
}
export default App;
