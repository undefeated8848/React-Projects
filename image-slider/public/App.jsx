import React, { useRef } from "react";
import "./App.css";

const App = () => {
  const scroll = useRef();

  return (
    <div className="app">
      <div className="image-container">
        <img src="/assets/card1.jpg" alt="" />
        <img src="./src/assets/card2.jpg" alt="" />
        <img src="./src/assets/card3.jpg" alt="" />
        <img src="./src/assets/card4.jpg" alt="" />
        <img src="./src/assets/card5.jpg" alt="" />
        <img src="./src/assets/card6.jpg" alt="" />
        <img src="./src/assets/card7.jpg" alt="" />
      </div>
    </div>
  );
};

export default App;
