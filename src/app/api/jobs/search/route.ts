import { NextResponse } from 'next/server';

export async function POST(req: Request) {
  try {
    const { query } = await req.json();
    const apiKey = process.env.OPENROUTER_API_KEY;

    if (!apiKey) {
      return NextResponse.json({ error: 'API key not configured' }, { status: 500 });
    }

    const prompt = `Generate a JSON array of 4 realistic, high-quality job opportunities matching the search query: "${query}".
For each job, provide:
- id: a unique string
- role: specific job title
- company: name of a real or realistic high-growth company
- location: city/state or "Remote"
- salary: a realistic salary range (e.g. $120k - $180k)
- matchScore: a number between 75 and 99
- tags: array of 3-4 relevant technical skills
- type: "Full-time", "Contract", or "Remote"

Return ONLY the valid JSON array.`;

    const response = await fetch('https://openrouter.ai/api/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
        'HTTP-Referer': 'https://ai-productivity-hub.local',
        'X-Title': 'AI Productivity Hub',
      },
      body: JSON.stringify({
        model: 'google/gemini-2.0-flash-lite-preview-02-05:free',
        messages: [
          { role: 'system', content: 'You are a professional career scout and recruitment architect.' },
          { role: 'user', content: prompt }
        ],
        response_format: { type: "json_object" }
      }),
    });

    const data = await response.json();
    const resultText = data.choices?.[0]?.message?.content || '[]';
    
    // Attempt to parse if the model didn't use the direct JSON mode correctly or returned it wrapped
    let jobs = [];
    try {
      const parsed = JSON.parse(resultText);
      jobs = Array.isArray(parsed) ? parsed : (parsed.jobs || []);
    } catch (e) {
      console.error('JSON Parsing Error:', e);
    }

    return NextResponse.json({ jobs });
  } catch (error) {
    console.error('Job Search AI Error:', error);
    return NextResponse.json({ error: 'Failed to scout for opportunities' }, { status: 500 });
  }
}
