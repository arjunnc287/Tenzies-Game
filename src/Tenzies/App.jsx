import { useEffect, useState } from "react";
import ReactConfetti from "react-confetti";
import Die from "./Die";
import "./index.css";
export default function App() {
  function genetateAllNewDisc() {
    const newDisc = [];
    for (let i = 0; i < 10; i++) {
      const randomNum = Math.floor(Math.random() * 6) + 1;
      newDisc.push({ value: randomNum, isHeld: false, id: i });
    }
    return newDisc;
  }

  const [dice, setDice] = useState(genetateAllNewDisc());
  const discElement = dice.map((num, index) => {
    return (
      <Die
        key={num.id}
        value={num.value}
        isHeld={num.isHeld}
        hold={() => hold(num.id)}
      />
    );
  });

  function randomDisc() {
    if (gameWon) {
      setDice(genetateAllNewDisc());
      setGameWon(false);
    } else {
      setDice((oldDice) =>
        oldDice.map((die) =>
          die.isHeld ? die : { ...die, value: Math.ceil(Math.random() * 6) }
        )
      );
    }
  }

  function hold(id) {
    setDice((oldDice) =>
      oldDice.map((die) => {
        return die.id === id ? { ...die, isHeld: !die.isHeld } : die;
      })
    );
  }
  const [gameWon, setGameWon] = useState(false);
  useEffect(() => {
    const allheld = dice.every((die) => die.isHeld);
    const firstvalue = dice[0].value;
    const allfilled = dice.every((die) => die.value === firstvalue);
    if (allheld && allfilled) {
      setGameWon(true);
    }
  }, [dice]);

  return (
    <main>
      <h1 className="title">Tenzies</h1>
      <p className="instructions">
        Roll until all dice are the same. Click each die to freeze it at its
        current value between rolls.
      </p>
      <div className="dice-container">{discElement}</div>
      <button className="RollButton" onClick={randomDisc}>
        {gameWon ? "New Game" : "Roll"}
        {gameWon && <ReactConfetti />}
      </button>
    </main>
  );
}
