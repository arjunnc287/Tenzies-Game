import locaicon from "../assets/location.png";
import "./App.css";
function App() {
  return (
    <article className="jounery">
      <div className="main-image-container">
        <img
          className="main-image"
          src="https://plus.unsplash.com/premium_photo-1661878091370-4ccb8763756a?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8amFwYW4lMjBtb3VudGFpbnxlbnwwfHwwfHx8MA%3D%3D"
          alt="mount img"
        ></img>
      </div>
      <div className="Main-icon">
        <img className="location" src={locaicon} alt="location"></img>
        <span className="dir">Japan </span>
        <a href="https://www.google.com/maps/about/behind-the-scenes/streetview/treks/mount-fuji/">
          View on Google Map
        </a>

        <div className="content"></div>

        <h2>Mount Fuji</h2>
        <div className="para">
          <p>
            <b>12 Jan, 2021 - 24 Jan, 2021</b>
          </p>
          <p>
            Mount Fuji is the tallest mountaini in Japan,standing at 3,776
            meters (12,380 feet).Mount Fuji is the single most popular tourist
            site in Japan, for both Japanese and foreign tourists.
          </p>
        </div>
      </div>
    </article>
  );
}
export default App;
