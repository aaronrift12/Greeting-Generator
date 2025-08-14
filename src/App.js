import React, { useState } from 'react';
import './App.css';

function App() {
  // Using const for hooks because these variables don’t get reassigned
  const [name, setName] = useState('');
  const [greeting, setGreeting] = useState('');

  // Using const for event handler functions since they won't be reassigned
  const handleChange = (e) => setName(e.target.value);

  const generateGreeting = () => {
    // Use let because message changes depending on condition
    let message;

    if (name.trim() === '') {
      message = 'Please enter a name.';
    } else {
      // Template literal to insert the name dynamically in the greeting
      message = `Hello, ${name.trim()}!`;
    }

    setGreeting(message);
  };

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <h1 style={styles.title}>Greeting Generator</h1>
        <input
          type="text"
          placeholder="Enter your name"
          value={name}
          onChange={handleChange}
          style={styles.input}
        />
        <button onClick={generateGreeting} style={styles.button}>
          Greet
        </button>
        {greeting && <p style={styles.greeting}>{greeting}</p>}
      </div>
    </div>
  );
}

// Styles omitted for brevity; keep the same styles object from before

const styles = {
  page: {
    height: '100vh',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    background:
      'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
  },
  card: {
    backgroundColor: '#fff',
    padding: '40px 60px',
    borderRadius: '12px',
    boxShadow:
      '0 10px 30px rgba(0, 0, 0, 0.1)',
    textAlign: 'center',
    width: '350px',
  },
  title: {
    marginBottom: '24px',
    fontWeight: '700',
    color: '#333',
    fontSize: '28px',
  },
  input: {
    width: '100%',
    padding: '12px 16px',
    fontSize: '16px',
    borderRadius: '8px',
    border: '1.5px solid #ccc',
    outline: 'none',
    transition: 'border-color 0.3s ease',
    marginBottom: '20px',
  },
  button: {
    width: '100%',
    padding: '12px 16px',
    fontSize: '16px',
    fontWeight: '600',
    backgroundColor: '#667eea',
    border: 'none',
    borderRadius: '8px',
    color: '#fff',
    cursor: 'pointer',
    transition: 'background-color 0.3s ease',
  },
  greeting: {
    marginTop: '28px',
    fontSize: '20px',
    fontWeight: '600',
    color: '#4a4a4a',
  },
};

export default App;
