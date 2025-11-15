
import React from "react";
import "./App.css";
import Image from "./Image";

import BT from "./images/BT.jpg";
import DP from "./images/DP.jpg";
import JL from "./images/JL.jpg";
import TT from "./images/TT.jpg";

function App() {
  const characters = [
    { name: "Ben Tennyson", src: BT },
    { name: "Danny Phantom", src: DP },
    { name: "Jake Long", src: JL },
    { name: "Timmy Tuner", src: TT }
  ];

  return (
    <div className="App">
      <h1>Ken Munar's Favorite Cartoons</h1>

      <div className="image-grid">
        {characters.map((char) => (
          <Image
            key={char.name}
            src={char.src}
            alt={char.name}
            size="170px"
            label={char.name}
          />
        ))}
      </div>
    </div>
  );
}

export default App;
