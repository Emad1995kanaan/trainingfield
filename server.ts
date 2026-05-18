import express from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI } from '@google/genai';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Gemini API setup (Lazy initialization)
let ai: any = null;

function getGeminiClient() {
  if (!ai) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      throw new Error('GEMINI_API_KEY environment variable is required');
    }
    ai = new GoogleGenAI({
      apiKey: apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        }
      }
    });
  }
  return ai;
}

// API routes
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', hasApiKey: !!process.env.GEMINI_API_KEY });
});

app.post('/api/recommend-company', async (req, res) => {
  try {
    const { student, companies } = req.body;
    
    if (!student || !companies || companies.length === 0) {
      return res.status(400).json({ error: 'Missing student or companies data' });
    }

    const gemini = getGeminiClient();

    const prompt = `
      You are an academic advisor helping a university student find the best field training company.
      
      Student Info:
      - Name: ${student.name}
      - Major ID: ${student.majorId}
      - Career Goals/Notes: ${student.notes || 'Not provided'}
      
      Available Companies:
      ${companies.map((c: any) => `- ${c.name} (Category: ${c.category}, Suitable Majors: ${c.suitableMajors?.join(', ') || 'Various'})`).join('\n')}
      
      Task:
      Based on the student's major and the companies' categories/majors, recommend the top company.
      Provide a brief reason in Arabic.
      
      Return JSON format:
      {
        "recommendedCompanyId": "the_id_of_the_company",
        "reason": "explanation_in_arabic"
      }
    `;

    const response = await gemini.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
    });

    const text = response.text || '';
    
    // Extract JSON from potential markdown code blocks
    const jsonMatch = text.match(/\{[\s\S]*\}/);
    if (!jsonMatch) throw new Error('Failed to parse Gemini response');
    
    const recommendation = JSON.parse(jsonMatch[0]);
    res.json(recommendation);
  } catch (error) {
    console.error('Gemini Recommendation Error:', error);
    res.status(500).json({ error: error instanceof Error ? error.message : 'Failed to generate recommendation' });
  }
});

// Vite middleware for development
async function setupVite() {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

setupVite();
