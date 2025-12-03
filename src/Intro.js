import React from "react";

function Intro(){
    const name = "Ayesha Abdul Jabbar ";
    const age = 15;
    const intro = "I love art and crafts .. so I also like wed development!";
    const hobby = "I enjoy learn new things.";
    const goal = "My goal is to become a developer.";
    

    return (
      <div>
        <p>my name is {name} </p>
        <p> I am {age} year old</p>
        <p>{intro}</p>
        <p>{hobby}</p>
        <p>{goal}</p>
      </div>
    );
} 

export default Intro;