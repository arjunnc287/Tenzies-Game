import React from "react";
import { useState } from "react";
export default function App() {
  const [count, setCount] = useState(0);
  const [isGoingOut, setisGoingOut] = useState("Yes");
  const add = () => {
    setCount(function (prevcount) {
      return prevcount + 1;
    });
  };
  const sub = () => {
    setCount((count) => count - 1);
  };
  // const isGoingOut = true;

  // let answer; // 👈 Use ternary here
  // const isGoingOutTernary = isGoingOut ? (answer = "Yes") : (answer = "No");
  const HandleClick = () => {
    setisGoingOut("No");
  };

  // Another Task
  const [myFavoriteThings, setMyFavoriteThings] = React.useState([]);

  const allFavoriteThings = [
    "💦🌹",
    "😺",
    "💡🫖",
    "🔥🧤",
    "🟤🎁",
    "🐴",
    "🍎🥧",
    "🚪🔔",
    "🛷🔔",
    "🥩🍝",
  ];
  const thingsElements = myFavoriteThings.map((thing) => (
    <p key={thing}>{thing}</p>
  ));

  const addFavoriteThing = () => {
    setMyFavoriteThings((prevFavThings) => [
      ...prevFavThings,
      allFavoriteThings[prevFavThings.length],
    ]);
  };

  // Form Task
  function handleForm(e) {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    console.log(Object.fromEntries(formData.entries()));
    // console.log(email);
    // console.log(employment);
    // console.log(password);
    // console.log(marriageStatus);
    // console.log(favColor);
  }
  return (
    <main className="container">
      <h1>How many times will Bob say "state" in this section?</h1>
      <div className="counter">
        <button className="minus" aria-label="Decrease count" onClick={sub}>
          –
        </button>
        <h2 className="count">{count} </h2>
        <button className="plus" aria-label="Increase count" onClick={add}>
          +
        </button>
        <h1 className="title">Do I feel like going out tonight?</h1>
        <button className="value" onClick={HandleClick}>
          {isGoingOut}
        </button>
      </div>
      <button onClick={addFavoriteThing}>Add item</button>
      <section aria-live="polite">{thingsElements}</section>
      <br /> <br />
      <br /> <br />
      <form onSubmit={handleForm}>
        <label htmlFor="email">Email:</label>
        <br />
        <input type="email" name="email" placeholder="arjun@gmail.com"></input>
        <br /> <br />
        <label htmlFor="password">Password:</label>
        <br />
        <input type="password" name="password" />
        <br />
        <br />
        <label htmlFor="textarea" />
        Textarea:
        <br />
        <textarea defaultValue={"This is default Description:"} />
        <br />
        <br />
        <fieldset>
          <legend>Mariage Status</legend>
          <label>
            <input
              type="checkbox"
              name="marriage status"
              value="Single"
              defaultChecked="Single"
            />
            Single
          </label>{" "}
          <br />
          <label>
            <input
              type="checkbox"
              name="marriage status"
              value=" Pure single"
            />
            Pure single
          </label>{" "}
          <br />
          <label>
            <input type="checkbox" name="marriage status" value="Married" />
            Married
          </label>{" "}
          <br />
        </fieldset>
        <br />
        <fieldset style={{ padding: "10px" }}>
          <legend>Employment Status</legend>
          <label>
            <input
              type="radio"
              name="employment"
              value="unemployed"
              style={{ padding: "10px" }}
            />
            unemployed
          </label>{" "}
          <br />
          <label>
            <input
              type="radio"
              name="employment"
              value="fulltime"
              style={{ padding: "10px" }}
            />
            fulltime
          </label>{" "}
          <br />
          <label style={{ paddingBottom: "20px" }}>
            <input type="radio" name="employment" value="parttime" />
            parttime
          </label>{" "}
          <br />
        </fieldset>
        <br />
        <label htmlFor="favColor">
          What is your favorite color?
        </label> <br /> <br />
        <select id="favColor" name="favColor" defaultValue="" required>
          <option value="" disabled>
            -- Choose a color --
          </option>
          <option value="red">Red</option>
          <option value="orange">Orange</option>
          <option value="yellow">Yellow</option>
          <option value="green">Green</option>
          <option value="blue">Blue</option>
          <option value="indigo">Indigo</option>
          <option value="violet">Violet</option>
        </select>
        <br /> <br />
        <button type="submit">SUBMIT</button>
      </form>
    </main>
  );
}
