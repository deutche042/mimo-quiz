const OPENROUTER_BASE = 'https://openrouter.ai/api/v1';

export async function callOpenRouter(model, messages, options = {}) {
  const apiKey = localStorage.getItem('openrouter_api_key') || process.env.REACT_APP_OPENROUTER_API_KEY;
  
  if (!apiKey) {
    throw new Error('API key not configured. Please enter your OpenRouter API key in settings.');
  }

  const response = await fetch(`${OPENROUTER_BASE}/chat/completions`, {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${apiKey}`,
      'HTTP-Referer': process.env.REACT_APP_SITE_NAME || 'MedQ AI',
      'X-Title': 'MedQ AI',
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      model,
      messages,
      temperature: 0.7,
      max_tokens: 4096,
      ...options
    })
  });

  if (!response.ok) {
    const error = await response.json();
    throw new Error(`OpenRouter Error: ${error.error?.message || 'Unknown error'}`);
  }

  return response.json();
}