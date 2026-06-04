// App.js
import React, { useState } from "react";
import "./App.css";
const App = () => {
  const [height, setHeight] = useState("");
  const [weight, setWeight] = useState("");
  const [bmi, setBmi] = useState(null);
  const calculateBMI = () => {
    if (!height || !weight) {
      setBmi(null);
      return;
    }
    const heightInMeters = height * 0.3048;
    const result = weight / (heightInMeters * heightInMeters);

    setBmi(result.toFixed(3));
  };

  return (
    <div className="container">
      <div className="card">
        <h1 className="title">BMI Calculator</h1>

        <input
          type="number"
          placeholder="Enter height (feet)"
          value={height}
          onChange={(e) => setHeight(e.target.value)}
          className="input"
        />

        <input
          type="number"
          placeholder="Enter weight (kg)"
          value={weight}
          onChange={(e) => setWeight(e.target.value)}
          className="input"
        />

        <button className="btn" onClick={calculateBMI}>
          Calculate BMI
        </button>

        {bmi && (
          <div className="result-card">
            <h2>Your BMI</h2>
            <p className="bmi-value">{bmi}</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default App;