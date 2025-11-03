import React, { useState } from 'react';
import logo from './logo.svg';
import './App.css';


function App() {
  const [rating, setRating]=useState(0);
  console.log(rating);

  const [hover, setHover]=useState(0);
  
  let newRate=(value)=>{
     setRating(value);
  }
  let arr = new Array(5).fill(0);
  return (
   <div className="App">
 
   {
     arr.map((cValue, index)=>{
        return ( <span   className={index<rating || index < hover? "colored": "uncolored" }
           key={index} onClick={()=>newRate(index+1)} 
           onMouseEnter={()=>setHover(index+1)}
           onMouseLeave={()=>setHover(0)}
           
           > ★</span>
          

    )

    })}
   <h1>Your Rating {rating}</h1>
   </div>

  );
}

export default App;
