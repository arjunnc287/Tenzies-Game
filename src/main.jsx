// // import App from "./App";
// // import ReactDOM from "react-dom/client";
// // import Header from "./Header.jsx";
// // import Footer from "./Footer.jsx";
// // import MainContent from "./Maincontent.jsx";
// // const root = ReactDOM.createRoot(document.getElementById("root"));
// // root.render(<Page />);
// // import "./App.css";

// // function Page() {
// //   return (
// //     <>
// //       <Header />
// //       <MainContent />
// //       <Footer />
// //     </>
// //   );
// // }

// import ReactDOM from "react-dom/client";
// import { Header } from "./HeaderTourist/Header";
// import locaicon from "./assets/location.png";
// import App from "./HeaderTourist/App.jsx";
// // import App1 from "./HeaderTourist/Content1";
// // import App2 from "./HeaderTourist/App.jsx";
// // import App3 from "./HeaderTourist/App.jsx";
// const root = ReactDOM.createRoot(document.getElementById("root"));
// root.render(
//   <div className="jounery">

//     <Header head="my travel journey" />
//     <App
//       img="https://plus.unsplash.com/premium_photo-1661878091370-4ccb8763756a?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8amFwYW4lMjBtb3VudGFpbnxlbnwwfHwwfHx8MA%3D%3D"
//       location="Mount Fuji"
//       icon={locaicon}
//       href="https://www.google.com/maps/about/behind-the-scenes/streetview/treks/mount-fuji/"
//       title="Mount Fuji"
//       date="12 Jan, 2021 - 24 Jan, 2021"
//       description="Mount Fuji is the tallest mountain in Japan, standing at 3,776 meters (12,380 feet). It is the most popular tourist site in Japan for both locals and foreigners."
//     />

//     <App
//       img="https://annaeverywhere.com/wp-content/uploads/2017/04/Circular-Quay_Charlotte-Karp.jpg"
//       icon={locaicon}
//       location="AUSTRLIA"
//       href="https://www.google.com/maps/about/behind-the-scenes/streetview/treks/mount-fuji/"
//       title="Sydney Opera House"
//       date="27 May, 2021 - 8 Jun, 2021"
//       description=" The Sydney Opera House is a multi-venue performing arts centre in
//             Sydney.Located on the banks of the Sydney Harbour,it is often
//             regraded as of the 20th century's most famous and distinctive
//             buildings."
//     />

//     <App
//       img="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ56-yITLvIFQeDerDPKKPcmdkNMduLYqjaiA&s"
//       icon={locaicon}
//       location="NORWAY"
//       href="https://www.google.com/maps/about/behind-the-scenes/streetview/treks/mount-fuji/"
//       title="Geirangerfjord"
//       date="01 Oct, 2021 - 18 Nov, 2021"
//       description="The Geiranger Fjord is a fjord in the sunnmere region of Mere og
//             Romsdal county, Norway.It is located entirely in the Strands
//             Municipally."
//     />
//   </div>
// );

// import ChefHeader from "./ChefClaude/App.jsx";
// // import Task from "./App.jsx";
// import StateTask from "./StateTask.jsx";
// import Sound from "./Sounds/App.jsx";
// import MemeApp from "./App";
import Tenzies from "./Tenzies/App";
import ReactDOM from "react-dom/client";
const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <div>
    {/* <ChefHeader /> */}
    {/* <Task /> */}
    {/* <StateTask /> */}
    {/* <Sound darkMode={false} /> */}
    {/* <MemeApp /> */}
    <Tenzies />
  </div>
);
