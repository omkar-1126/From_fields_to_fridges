import { useState } from "react";
import React from "react";
import { Link } from "react-router-dom";


const Calculate = () => {
  const [input,setInput] = useState("");
  const [result,setResult] = useState(0);
  const inputHandler = e => {
    setInput(e.target.value)
  }
  return(
    <div>
        <Link to="/home" className="btn btn-primary">Home</Link>
      <center>
        <input type="text" value={input} onChange={inputHandler} id="input"/>
        <br/>
        <button onClick={() =>setResult(eval(input))} id="button" className="btn btn-primary">Result</button>
        <br/>
          <h4 className="btn btn-light" id="button">Result is:{result}</h4><br/>
        <button onClick={() => setInput(input+'1')} id="cbutton" className="btn btn-dark">1</button>
        <button onClick={() => setInput(input+'2')} id="cbutton" className="btn btn-dark">2</button>
        <button onClick={() => setInput(input+'3')} id="cbutton" className="btn btn-dark">3</button>
        <button onClick={() => setInput(input+'4')} id="cbutton" className="btn btn-dark">4</button>
        <button onClick={() => setInput(input+'5')} id="cbutton" className="btn btn-dark">5</button>
        <br/>
        <button onClick={() => setInput(input+'6')} id="cbutton" className="btn btn-dark">6</button>
        <button onClick={() => setInput(input+'7')} id="cbutton" className="btn btn-dark">7</button>
        <button onClick={() => setInput(input+'8')} id="cbutton" className="btn btn-dark">8</button>
        <button onClick={() => setInput(input+'9')} id="cbutton" className="btn btn-dark">9</button>
        <button onClick={() => setInput(input+'0')} id="cbutton" className="btn btn-dark">0</button>
        <br/>
        <button onClick={() => setInput(input+'+')} id="cbutton" className="btn btn-warning">+</button>
        <button onClick={() => setInput(input+'-')} id="cbutton" className="btn btn-warning">-</button>
        <button onClick={() => setInput(input+'*')} id="cbutton" className="btn btn-warning">X</button>
        <button onClick={() => setInput(input+'/')} id="cbutton" className="btn btn-warning">/</button>
        <button onClick={() => setInput('')} id="cbutton" className="btn btn-danger">clr</button>
      </center>
    </div>
  )
}
export default Calculate;


