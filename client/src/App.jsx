import { useState } from 'react';
import './App.css'; 

function App() {
  const [skills, setSkills] = useState("");
  const [idea, setIdea] = useState(null);
  const [loading, setLoading] = useState(false);

  const generateIdea = async () => {
    if (!skills) return alert("Please enter some skills!");
    
    setLoading(true);
    setIdea(null);

    try {
      const response = await fetch('http://localhost:5000/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ skills }),
      });

      const data = await response.json();

     
      setIdea({
        title: data.title || "No title",
        description: data.description || "No description",
        techStack: data.techStack || "Not specified",
        features: Array.isArray(data.features) ? data.features : []
      });

    } catch (error) {
      console.error(error);
      alert("Failed to generate idea. Is the backend running?");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ padding: "50px", fontFamily: "Arial", maxWidth: "600px", margin: "0 auto" }}>
      <h1>🤖 AI Project Generator</h1>
      <p>Enter your team's skills (e.g., React, Python, Java):</p>
      
      <div style={{ display: "flex", gap: "10px", marginBottom: "20px" }}>
        <input 
          type="text" 
          value={skills} 
          onChange={(e) => setSkills(e.target.value)} 
          placeholder="React, Node.js, MongoDB..."
          style={{ flex: 1, padding: "10px", fontSize: "16px" }}
        />
        <button 
          onClick={generateIdea} 
          disabled={loading}
          style={{ padding: "10px 20px", cursor: "pointer", background: "#007bff", color: "white", border: "none" }}
        >
          {loading ? "Thinking..." : "Generate"}
        </button>
      </div>

      {idea && (
        <div style={{ border: "1px solid #ddd", padding: "20px", borderRadius: "8px", background: "black" }}>
          <h2 style={{ color: "#2c3e50" }}>{idea.title}</h2>
          <p><strong>Description:</strong> {idea.description}</p>
          <p><strong>Tech Stack:</strong> {idea.techStack}</p>

          <strong>Key Features:</strong>
          {idea.features.length > 0 ? (
            <ul>
              {idea.features.map((feature, index) => (
                <li key={index}>{feature}</li>
              ))}
            </ul>
          ) : (
            <p>No features provided.</p>
          )}
        </div>
      )}
    </div>
  );
}

export default App;
