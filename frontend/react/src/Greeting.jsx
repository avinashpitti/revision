import { useState } from "react";

function Greeting() {
  // ① state for the input value
  const [name, setName] = useState("");

  // ② state for the message to display (empty until Greet is clicked)
  const [message, setMessage] = useState("");

  // ③ called on every keystroke
  function handleChange(event) {
    setName(event.target.value);
  }

  // ④ called when the button is clicked
  function handleGreet() {
    if (name.trim() === "") {
      setMessage("Please enter your name.");
    } else {
      setMessage(`Hello, ${name.trim()}!`);
    }
  }

  return (
    <div>
      {/* input field — controlled component */}
      <input
        type="text"
        value={name}
        onChange={handleChange}
        placeholder="Enter your name"
      />

      {/* button */}
      <button onClick={handleGreet}>Greet</button>

      {/* result */}
      {message && <p>{message}</p>}
    </div>
  );
}

export default Greeting;