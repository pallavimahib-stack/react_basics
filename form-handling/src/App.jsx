import { useState } from 'react'
import './index.css'

function App() {
  const [formData, setFormData] = useState({
    name: '',
    email: ''
  });
  const [submittedData, setSubmittedData] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.name && formData.email) {
      setSubmittedData(formData);
      setFormData({ name: '', email: '' });
    }
  };

  return (
    <div className="container">
      <div className="form-card">
        <h1>Welcome</h1>
        <p className="subtitle">Enter your details to get started</p>
        
        <form onSubmit={handleSubmit}>
          <div className="input-group">
            <label htmlFor="name">Full Name</label>
            <input
              type="text"
              id="name"
              name="name"
              placeholder="John Doe"
              value={formData.name}
              onChange={handleChange}
              required
            />
          </div>
          
          <div className="input-group">
            <label htmlFor="email">Email Address</label>
            <input
              type="email"
              id="email"
              name="email"
              placeholder="john@example.com"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>
          
          <button type="submit" className="submit-btn">
            Submit
          </button>
        </form>

        {submittedData && (
          <div className="result-card">
            <h2>Success!</h2>
            <div className="result-item">
              <span>Name:</span> <strong>{submittedData.name}</strong>
            </div>
            <div className="result-item">
              <span>Email:</span> <strong>{submittedData.email}</strong>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default App
