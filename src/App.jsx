import { useState } from "react";
import TrafficLight from "./TrafficLight";

function App() {

  const [light, setLight] = useState("red");

  function nextLight() {

    if (light === "red") {
      setLight("orange");
    }
    else if (light === "orange") {
      setLight("green");
    }
    else {
      setLight("red");
    }

  }

  return (
    <>
      <TrafficLight color="red" on={light === "red"} />
      <TrafficLight color="orange" on={light === "orange"} />
      <TrafficLight color="green" on={light === "green"} />

      <button onClick={nextLight}>Advance</button>
    </>
  );

}

export default App;