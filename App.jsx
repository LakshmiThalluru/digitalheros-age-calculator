import { useState } from "react";
import "./App.css";

function App() {
  const [dob, setDob] = useState("");
  const [age, setAge] = useState(null);

  const calculateAge = () => {
    if (!dob) return;

    const birthDate = new Date(dob);
    const today = new Date();

    let years = today.getFullYear() - birthDate.getFullYear();
    let months = today.getMonth() - birthDate.getMonth();
    let days = today.getDate() - birthDate.getDate();

    if (days < 0) {
      months--;
      const lastMonth = new Date(
        today.getFullYear(),
        today.getMonth(),
        0,
      ).getDate();
      days += lastMonth;
    }

    if (months < 0) {
      years--;
      months += 12;
    }

    setAge({ years, months, days });
  };

  return (
    <div className="app">
      <div className="card">
        <h1>🎂 Age Calculator</h1>

        <input
          type="date"
          value={dob}
          onChange={(e) => setDob(e.target.value)}
        />

        <button onClick={calculateAge}>Calculate Age</button>

        {age && (
          <div className="result">
            <h2>Your Age</h2>
            <p>{age.years} Years</p>
            <p>{age.months} Months</p>
            <p>{age.days} Days</p>
          </div>
        )}

        <hr />

        <p>
          <strong>Name:</strong> Lakshmi Thalluru
        </p>

        <p>
          <strong>Email:</strong> lakshmithalluru0@gmail.com
        </p>

        <a href="https://digitalheroesco.com" target="_blank" rel="noreferrer">
          <button className="hero-btn">Built for Digital Heroes</button>
        </a>
      </div>
    </div>
  );
}

export default App;
