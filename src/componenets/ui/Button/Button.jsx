import React from "react";
import "./Button.css";
function Button({ text, myFunction, bgColor = "black" }) {
  console.log(bgColor);
  return (
    <button
      style={{ backgroundColor: bgColor }}
      className={text.toLowerCase()}
      onClick={myFunction}
    >
      {text}
    </button>
  );
}

export default Button;
