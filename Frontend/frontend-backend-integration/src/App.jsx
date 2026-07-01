import React, { useState } from 'react';
import './index.css';

function App() {
  // Input fields state
  const [formData, setFormData] = useState({ name: '', role: '', funFact: '' });
  // Async status states
  const [isLoading, setIsLoading] = useState(false);
  const [responseData, setResponseData] = useState(null);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const backendUrl = import.meta.env.VITE_API_URL || 'http://127.0.0.1:8000';

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const response = await fetch(`${backendUrl}/bio`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: formData.name,
          role: formData.role,
          fun_fact: formData.funFact,
        }),
      });

      if (!response.ok) throw new Error('API server error');
      
      const data = await response.json();
      setResponseData(data); // Stores data and changes view state
    } catch (error) {
      alert('Failed to connect to the FastAPI backend.');
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleGoBack = () => {
    setFormData({ name: '', role: '', funFact: '' });
    setResponseData(null); // Resets view state back to form
  };

  return (
    <div className="container" style={{ maxWidth: '500px', margin: '50px auto', padding: '20px' }}>
      <h1>Frontend/Backend Integration</h1>
      
      {/* STATE 1: SHOW FORM BY DEFAULT */}
      {!responseData ? (
        <form onSubmit={handleSubmit}>
          <label>Enter your name:</label>
          <input type="text" name="name" value={formData.name} onChange={handleChange} required />

          <label>Enter your role:</label>
          <input type="text" name="role" value={formData.role} onChange={handleChange} required />

          <label>Enter a fun fact about yourself:</label>
          <input type="text" name="funFact" value={formData.funFact} onChange={handleChange} required />

          <button type="submit" disabled={isLoading}>
            {isLoading ? 'Loading...' : 'Click to get a style rendered on the page'}
          </button>
        </form>
      ) : (
        /* STATE 2: SHOW CARD AFTER RESPONSE ARRIVES */
        <div 
          className="bio-card" 
          style={{ 
            border: `4px solid ${responseData.card_color}`, 
            padding: '20px', 
            borderRadius: '8px',
            marginTop: '20px'
          }}
        >
          <h2>{responseData.greeting}</h2>
          <p><strong>Name:</strong> {responseData.name}</p>
          <p><strong>Role:</strong> {responseData.role}</p>
          <p><strong>Fun Fact:</strong> {responseData.fun_fact}</p>
          
          <button onClick={handleGoBack} style={{ marginTop: '15px' }}>
            Go Back
          </button>
        </div>
      )}
    </div>
  );
}

export default App;