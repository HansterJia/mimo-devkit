/**
 * MiMo API 客户端封装
 */

const BASE_URL = 'https://api.mimo.xiaomi.com/v1';

export async function callMiMo(messages, options = {}) {
  const apiKey = process.env.MIMO_API_KEY;
  const model = options.model || process.env.MIMO_MODEL || 'mimo-v2.5-pro';

  const response = await fetch(`${BASE_URL}/chat/completions`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model,
      messages,
      temperature: options.temperature ?? 0.3,
      max_tokens: options.max_tokens ?? 4096,
      ...options.extra,
    }),
  });

  if (!response.ok) {
    const text = await response.text();
    throw new Error(`MiMo API 错误 (${response.status}): ${text}`);
  }

  const data = await response.json();
  return data.choices[0].message.content;
}

export async function callMiMoVision(imageBase64, prompt, options = {}) {
  const apiKey = process.env.MIMO_API_KEY;
  const model = options.model || 'mimo-v2.5-omni';

  const response = await fetch(`${BASE_URL}/chat/completions`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model,
      messages: [
        {
          role: 'user',
          content: [
            { type: 'text', text: prompt },
            {
              type: 'image_url',
              image_url: {
                url: `data:image/png;base64,${imageBase64}`,
              },
            },
          ],
        },
      ],
      temperature: options.temperature ?? 0.3,
      max_tokens: options.max_tokens ?? 4096,
    }),
  });

  if (!response.ok) {
    const text = await response.text();
    throw new Error(`MiMo Vision API 错误 (${response.status}): ${text}`);
  }

  const data = await response.json();
  return data.choices[0].message.content;
}
