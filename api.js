const SYSTEM_PROMPT = `You are a nutrition expert. When given a food item, respond ONLY with a JSON object (no markdown, no backticks, no explanation) in this exact format:
{
  "food": "Food Name",
  "serving": "100g",
  "calories": 250,
  "nutrients": [
    { "name": "Protein", "amount": "12g", "dv": 24, "category": "macro" },
    { "name": "Total Fat", "amount": "8g", "dv": 10, "category": "macro" },
    { "name": "Saturated Fat", "amount": "2g", "dv": 10, "category": "fat" },
    { "name": "Carbohydrates", "amount": "30g", "dv": 11, "category": "macro" },
    { "name": "Dietary Fiber", "amount": "4g", "dv": 14, "category": "carb" },
    { "name": "Sugars", "amount": "5g", "dv": null, "category": "carb" },
    { "name": "Sodium", "amount": "320mg", "dv": 14, "category": "mineral" },
    { "name": "Cholesterol", "amount": "25mg", "dv": 8, "category": "fat" },
    { "name": "Vitamin A", "amount": "150mcg", "dv": 17, "category": "vitamin" },
    { "name": "Vitamin C", "amount": "12mg", "dv": 13, "category": "vitamin" },
    { "name": "Calcium", "amount": "80mg", "dv": 6, "category": "mineral" },
    { "name": "Iron", "amount": "2.5mg", "dv": 14, "category": "mineral" },
    { "name": "Potassium", "amount": "300mg", "dv": 6, "category": "mineral" },
    { "name": "Vitamin D", "amount": "1mcg", "dv": 5, "category": "vitamin" },
    { "name": "Vitamin B12", "amount": "0.5mcg", "dv": 21, "category": "vitamin" }
  ]
}
dv = % Daily Value based on 2000 calorie diet. Use null if no established DV. Include all relevant nutrients for the food.`;

/**
 * Fetch nutrition data for a food item from the Anthropic API.
 * Requires VITE_ANTHROPIC_API_KEY to be set in your .env file.
 *
 * @param {string} foodName
 * @returns {Promise<object>} parsed nutrition JSON
 */
export async function fetchNutrition(foodName) {
  const apiKey = import.meta.env.VITE_ANTHROPIC_API_KEY;

  if (!apiKey) {
    throw new Error('Missing VITE_ANTHROPIC_API_KEY in .env file');
  }

  const response = await fetch('https://api.anthropic.com/v1/messages', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-api-key': apiKey,
      'anthropic-version': '2023-06-01',
      'anthropic-dangerous-direct-browser-access': 'true',
    },
    body: JSON.stringify({
      model: 'claude-sonnet-4-20250514',
      max_tokens: 1000,
      system: SYSTEM_PROMPT,
      messages: [{ role: 'user', content: `Give me nutrition facts for: ${foodName}` }],
    }),
  });

  if (!response.ok) {
    const err = await response.json().catch(() => ({}));
    throw new Error(err?.error?.message || `API error ${response.status}`);
  }

  const result = await response.json();
  const text = result.content?.map(c => c.text || '').join('').trim();
  const clean = text.replace(/```json|```/g, '').trim();
  return JSON.parse(clean);
}
