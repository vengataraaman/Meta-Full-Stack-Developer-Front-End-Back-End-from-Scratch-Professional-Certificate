import React, { useState } from "react";
import LoginLogoutApp from "./LoginLogoutApp";

function Conditional_Rendering() {
  const [summer, setSummer] = useState(true);

  return (
    <>
      <div>Conditional_Rendering</div>
      {summer ? <h2>Its Summer</h2> : <h2>Its Winter</h2>}

      {summer && <h2>Its Summer</h2>}
      <div>
        <button
          onClick={() => {
            setSummer(!summer);
          }}
        >
          Toggle Season
        </button>

        <LoginLogoutApp />
      </div>
    </>
  );
}

export default Conditional_Rendering;
