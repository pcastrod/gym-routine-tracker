require('dotenv').config({ path: './server/.env' });
const express = require('express');
const cors = require('cors');
const OpenAI = require('openai');

const app = express();
const port = 3001;

app.use(cors({
  origin: 'http://localhost:5173'
}));
app.use(express.json({ limit: '50mb' }));

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

app.post('/api/suggest-exercise', async (req, res) => {
  const { prompt } = req.body;

  if (!prompt) {
    return res.status(400).json({ error: 'Prompt is required' });
  }

  try {
    const response = await openai.chat.completions.create({
      model: 'gpt-3.5-turbo',
      messages: [{ role: 'user', content: `Suggest three creative and effective exercise names based on the following idea: "${prompt}". Return the suggestions as a comma-separated list.` }],
      max_tokens: 50,
    });

    const suggestions = response.choices[0].message.content.trim();
    res.json({ suggestions });
  } catch (error) {
    console.error('Error calling OpenAI API:', error);
    res.status(500).json({ error: 'Failed to get suggestions from OpenAI' });
  }
});

app.post('/api/exercise-instructions', async (req, res) => {
  const { exercise } = req.body;

  if (!exercise) {
    return res.status(400).json({ error: 'Exercise data is required' });
  }

  const { ejercicio, serie1, serie2, serie3, nota1, nota2 } = exercise;

  const prompt = `
    Provide step-by-step instructions in Spanish on how to perform the exercise \"${ejercicio}\".
    The user has provided the following details for their routine:
    - Set 1: ${serie1} reps
    - Set 2: ${serie2} reps
    - Set 3: ${serie3} reps
    - Notes: ${nota1} ${nota2}

    The instructions should be clear, concise, and easy to follow for a beginner, for educational purposes.
    The output must be in Spanish.
  `;

  try {
    const response = await openai.chat.completions.create({
      model: 'gpt-4o',
      messages: [
        {
          role: 'user',
          content: prompt,
        },
      ],
      max_tokens: 300,
    });

    const instructions = response.choices[0].message.content;
    if (instructions) {
      res.json({ instructions: instructions.trim() });
    } else {
      console.error('OpenAI API returned null content. Full response:', JSON.stringify(response, null, 2));
      res.status(500).json({ error: 'Failed to get instructions from OpenAI: AI returned empty content.' });
    }
  } catch (error) {
    console.error('Error calling OpenAI API:', error);
    res.status(500).json({ error: 'Failed to get instructions from OpenAI' });
  }
});

app.listen(port, () => {
  console.log(`Server listening at http://localhost:${port}`);
});
