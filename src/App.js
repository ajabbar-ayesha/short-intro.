import React from "react";
import Intro from "./Intro";

function App() {
  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        height: "100vh",
        background: "#f0f19dff",
        color: "black",
        fontFamily:"-apple-system",
        fontSize:"40px",
      }
    }
    >
      <Intro />
    </div>
  );
}

export default App;
