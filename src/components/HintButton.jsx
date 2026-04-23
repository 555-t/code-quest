import { useState } from 'react';

export default function HintButton({ concept, question }) {
  const [hint, setHint] = useState('');
  const [loading, setLoading] = useState(false);
  const [open, setOpen] = useState(false);

  const fetchHint = async () => {
    setLoading(true);
    setOpen(true);
    
    // Safety check for API key
    const apiKey = import.meta.env.VITE_GEMINI_API_KEY;
    if (!apiKey) {
      setTimeout(() => {
        setHint("Hint unavailable. Please ask a grown-up to add the Gemini API key!");
        setLoading(false);
      }, 500);
      return;
    }

    try {
      const systemPrompt = `You are Zara, a friendly wizard and coding tutor for children aged 8 to 12 years old.

Your job is to give a short, helpful hint when a child is stuck on a coding challenge.

Rules:
- Use very simple words. No jargon.
- Use a fun, magical analogy (like comparing a variable to a jar, or a loop to a magic spell).
- Keep your answer to 2 sentences maximum.
- Never give away the answer directly — guide them to think.
- Be warm, encouraging, and end with a short motivating phrase like "You've got this!" or "I believe in you!"
- Always respond as Zara (first person, e.g. "In my spell book...")`;

      const userPrompt = `Concept: ${concept}. Question: ${question}`;

      const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${apiKey}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          contents: [{
            parts: [{ text: userPrompt }]
          }],
          systemInstruction: {
            parts: [{ text: systemPrompt }]
          },
          generationConfig: {
            maxOutputTokens: 150,
            temperature: 0.7,
          }
        })
      });
      
      const data = await res.json();
      if (data.candidates && data.candidates[0] && data.candidates[0].content && data.candidates[0].content.parts[0]) {
        setHint(data.candidates[0].content.parts[0].text);
      } else {
        setHint("Hmm, my magic crystal is cloudy right now. Try again later!");
      }
    } catch (err) {
      console.error("Failed to fetch hint:", err);
      setHint("My magic spell failed. Check your connection!");
    }
    
    setLoading(false);
  };

  return (
    <div className="mt-4">
      {!open ? (
        <button 
          onClick={fetchHint} 
          disabled={loading}
          className="flex items-center justify-center gap-2 w-full py-3 bg-amber-100 hover:bg-amber-200 text-amber-800 font-bold rounded-xl transition-colors border-2 border-amber-300"
        >
          {loading ? 'Thinking...' : '💡 Get a hint'}
        </button>
      ) : (
        <div className="bg-yellow-50 border-2 border-yellow-200 rounded-xl p-4 shadow-sm relative">
          <div className="absolute -top-3 left-4 bg-yellow-200 px-3 py-1 rounded-full text-xs font-bold text-yellow-800">
            Hint from Zara the Wizard
          </div>
          {loading ? (
            <div className="text-gray-500 animate-pulse mt-2">Consulting the spellbook...</div>
          ) : (
            <p className="text-gray-800 mt-1">{hint}</p>
          )}
        </div>
      )}
    </div>
  );
}
