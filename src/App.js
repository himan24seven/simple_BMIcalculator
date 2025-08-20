import "./App.css";
import React,{useState} from "react";

function App() {

  const [weight,setWeight] = useState(0);
  const [height,setHeight] = useState(0);
  const [bmi,setBmi] = useState('');
  const [message,setMessage] = useState('');

  let calBmi = (e) => {
    if(weight === 0 || height === 0) {
      alert("Please enter valid weight and height");
      e.preventDefault();
    } else {
      e.preventDefault();
      let bmiValue = (weight / (height * height)) * 703;
       
      if(bmiValue < 18.5) {
        setBmi(bmiValue.toFixed(2));
        setMessage("You are underweight");
      }
      else if(bmiValue >= 18.5 && bmiValue < 24.9) {
        setBmi(bmiValue.toFixed(2));
        setMessage("You have a normal weight");
      }
      else if(bmiValue >= 25 && bmiValue < 29.9) {
        setBmi(bmiValue.toFixed(2));
        setMessage("You are overweight");
      }
      else {
        setBmi(bmiValue.toFixed(2));
        setMessage("You are obese");
      }
    }  
  } 

  let reload = (e) => {
    window.location.reload();
    e.preventDefault();
  }

  return (
    <div className="App">
      <div className="container">
        <h1>BMI Calculator</h1>
        <form onSubmit={calBmi}>
          <div>
            <label>Weight (ibs)</label>
            <input
              type="text"
              placeholder="Enter your Wight in KG"
              value={weight}
              onChange={(e) => setWeight(e.target.value)}
            />
          </div>

          <div>
            <label>Height (ibs)</label>
            <input type="text" placeholder="Enter your Height" value={height}
            onChange={(e) => setHeight(e.target.value)}
            />
          </div>

          <div>
            <button className="btn" type="submit">
              Submit
            </button>
            <button className="btn2" onClick={reload} type="submit">
              Reload
            </button>
          </div>

          <div className="msg">
            <h2>Your BMI is:{bmi}</h2>
            <p>{message}</p>
          </div>
        </form>
      </div>
    </div>
  );
}

export default App;
