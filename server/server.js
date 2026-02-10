require('dotenv').config();
const express = require('express');
const cors = require('cors');
const { GoogleGenerativeAI } = require('@google/generative-ai');

const app = express();
app.use(express.json());
app.use(cors());


const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

app.post('/api/generate', async (req, res) => {
  try {
    const { skills } = req.body;

    if (!skills) {
      return res.status(400).json({ error: "Skills are required" });
    }
    const model = genAI.getGenerativeModel({
      model: 'gemini-3-flash-preview',
    });

    const prompt = `
I have a team with these skills: ${skills}.
Suggest 1 creative hackathon project idea.

Return ONLY valid JSON in this exact format:
{
  "title": "Project Name",
  "description": "Short description",
  "features": ["Feature 1", "Feature 2"],
  "techStack": "Tech stack"
}
`;

    const result = await model.generateContent(prompt);
    const response = await result.response;
    let text = response.text();

    text = text.replace(/```json|```/g, '').trim();

    const jsonStart = text.indexOf('{');
    const jsonEnd = text.lastIndexOf('}');

    if (jsonStart === -1 || jsonEnd === -1) {
      throw new Error("Invalid JSON from Gemini");
    }

    const cleanJSON = text.substring(jsonStart, jsonEnd + 1);

    res.json(JSON.parse(cleanJSON));

  } catch (error) {
    console.error("Backend Error:", error.message);
    res.status(500).json({ error: "Failed to generate idea" });
  }
});

const port = process.env.PORT || 5000;
app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});
