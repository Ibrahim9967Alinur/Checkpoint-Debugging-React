import React, { useState, useEffect } from "react";
import ProfileCard from "./ProfileCard";

function App() {
  // BUG 1: Incorrect initial state (should be 0)
  // const [count, setCount] = useState(); should be useState(0);
  const [count, setCount] = useState(0);

  // BUG 2: Unnecessary re-render due to function defined in render
  const increment = () => {
    // setCount(count + 1); // Will cause NaN if count is undefined
    setCount(prev => prev + 1);
  };

  // BUG 3: State dependency missing
  useEffect(() => {
  //   console.log("Count updated:", count);
  // }, []); // Should include [count]
     console.log("Count updated:", count);
}, [count]);

  // BUG 4: Missing prop passed to ProfileCard
  return (
    <div style={{ padding: "20px" }}>
      <h1>Debugging Practice App</h1>
      <button onClick={increment}>Increment</button>
      <p>Count: {count}</p>
      {/* <ProfileCard /> Missing props here */}
      <ProfileCard name="Ibrahim Alinur" age={22} />
    </div>
  );
}

export default App;

