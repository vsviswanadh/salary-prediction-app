import React, { useState } from 'react';
import './App.css';

function App() {
  const [form, setForm] = useState({});
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  // Fields for company, job, degree
  const fields = [
    { name: 'company', label: 'Company', type: 'text' },
    { name: 'job', label: 'Job Title', type: 'text' },
    { name: 'degree', label: 'Degree', type: 'text' }
  ];

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setResult(null);
    try {
      const res = await fetch('http://localhost:5000/predict', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form)
      });
      const data = await res.json();
      setResult(data.result);
    } catch (err) {
      setResult('Error: Could not get prediction');
    }
    setLoading(false);
  };

  return (
    <div className="container">
      <h1>Decision Tree Salary Predictor</h1>
      <form onSubmit={handleSubmit}>
        {fields.map(f => (
          <div key={f.name}>
            <label>{f.label}</label>
            <input name={f.name} type={f.type} onChange={handleChange} required />
          </div>
        ))}
        <button type="submit" disabled={loading}>{loading ? 'Predicting...' : 'Predict Salary'}</button>
      </form>
  {result && <div className="result">Salary More Than 100k: {result}</div>}
    </div>
  );
}

export default App;
