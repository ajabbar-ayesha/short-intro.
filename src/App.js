import React from "react";
import "./App.css";
function App() {
  const handleClick = ()=> {
    alert ("HELLO FROM REACT ..");
  };


  return(
    <div className="container" >
      <button className="btn" onClick={handleClick}>
        Click Me
      </button>
    </div>
  );
}

export default App;
