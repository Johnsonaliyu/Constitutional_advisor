const { AMOFIN_SYSTEM_PROMPT } = require('./prompt');

const PROVIDERS = [
  {
    name: 'Groq',
    url: 'https://api.groq.com/openai/v1/chat/completions',
    key: () => process.env.GROQ_API_KEY,
    body: () => ({
      model: process.env.GROQ_MODEL || 'openai/gpt-oss-120b',
      // gpt-oss spends part of this budget on hidden reasoning
      max_completion_tokens: 1500,
      reasoning_effort: 'low',
      include_reasoning: false
    })
  },
  {
    name: 'Nvidia',
    url: 'https://integrate.api.nvidia.com/v1/chat/completions',
    key: () => process.env.NVIDIA_API_KEY,
    body: () => ({
      model: process.env.NVIDIA_MODEL || 'nvidia/nemotron-3-super-120b-a12b',
      max_tokens: 800,
      chat_template_kwargs: { enable_thinking: false }
    })
  }
];

async function callAI(messages) {
  for (const p of PROVIDERS) {
    if (!p.key()) continue;
    try {
      const res = await fetch(p.url, {
        method: 'POST',
        headers: { Authorization: `Bearer ${p.key()}`, 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...p.body(),
          temperature: 0.5,
          messages: [{ role: 'system', content: AMOFIN_SYSTEM_PROMPT }, ...messages]
        }),
        signal: AbortSignal.timeout(22000)
      });
      if (!res.ok) throw new Error(`${res.status} ${(await res.text()).slice(0, 200)}`);
      const data = await res.json();
      const text = data.choices?.[0]?.message?.content?.replace(/\*\*?/g, '').trim();
      if (text) return text;
      throw new Error('empty reply');
    } catch (err) {
      console.error(`${p.name} failed:`, err.message);
    }
  }
  return null;
}

module.exports = { callAI };
