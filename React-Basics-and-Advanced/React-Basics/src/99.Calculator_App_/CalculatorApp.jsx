// return (
//     <div className="App">
//       <header className="App-header">
//         <img src={logo} className="App-logo" alt="logo" />
//         <p>
//           Edit <code>src/App.js</code> and save to reload.
//         </p>
//         <a
//           className="App-link"
//           href="https://reactjs.org"
//           target="_blank"
//           rel="noopener noreferrer"
//         >
//           Learn React
//         </a>
//       </header>
//     </div>
//   );

import React, { useRef, useState } from "react";
import "./CalculatorApp.css";

function CalculatorApp() {
  const inputRef = useRef(null);
  const resultRef = useRef(null);
  const [result, setResult] = useState(0);

  function plus(e) {
    // preventDefault -> JavaScript method that stops the browser's default behavior for an event.
    // For example, when you submit an HTML form, the browser normally:
    //  - Reloads the page.
    //  - Sends the form data through the default form submission process.
    // prevents the default form submission behavior, so the page doesn't reload.
    e.preventDefault();
    const inputVal = inputRef.current.value;
    const newResult = result + Number(inputVal);
    setResult(newResult);
  }

  /*
NOTE:

1. Use the same approach as the plus() function to implement:
   - minus()
   - times()
   - divide()

2. The following functions work differently:
   - resetInput(): clear the input field using inputRef
   - resetResult(): reset the result state to 0
*/

  function minus(e) {
    // TODO: // Add the code for the minus function
    e.preventDefault();
    const inputVal = inputRef.current.value;
    const newResult = result - Number(inputVal);
    setResult(newResult);
  }

  function times(e) {
    // TODO: Add the code for the multiply function
    e.preventDefault();
    // const inputVal = inputRef.current.value;
    // const newResult = result * Number(inputVal);
    // setResult(newResult);

    setResult((result) => {
      result * Number(inputRef.current.value);
    });
  }

  function divide(e) {
    // TODO: Add the code to divide the result and handle division by zero

    // ❌ divide function should use setResult to divide result by input value and handle division by zero
    //  - divide must declare: const inputVal = Number(inputRef.current.value): expected false to be true

    e.preventDefault();
    const inputVal = inputRef.current.value;

    if (inputVal === 0) {
      alert("Cannot divide by zero!");
      return;
    }

    const newResult = result / Number(inputVal);
    setResult(newResult);
  }

  function resetInput(e) {
    // TODO: Add the code for the resetInput function
    e.preventDefault();
    // Clear input
    inputRef.current.value = "";
  }

  function resetResult(e) {
    // TODO: Add the code for the resetResult function
    setResult(0);
  }

  return (
    <div className="App">
      <div>
        <h1>Simplest Working Calculator</h1>
      </div>

      <form>
        <p ref={resultRef}>{result}</p>

        <input pattern="[0-9]*" ref={inputRef} type="number" placeholder="Type a number" />

        <button onClick={plus}>add</button>
        {/* Add the subtract button */}
        {/* Add the multiply button */}
        {/* Add the divide button */}
        {/* Add the resetInput button */}
        {/* Add the resetResult button */}
        <button onClick={minus}>subtract</button>
        <button onClick={times}>multiply</button>
        <button onClick={divide}>divide</button>
        <button onClick={resetInput}>resetInput</button>
        <button onClick={resetResult}>resetResult</button>
      </form>
    </div>
  );
}

export default CalculatorApp;
