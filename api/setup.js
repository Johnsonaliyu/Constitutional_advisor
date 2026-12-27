// Visit once after deploying: /api/setup?key=YOUR_WEBHOOK_SECRET
const { bot } = require('../src/bot');

module.exports = async (req, res) => {
  const secret = process.env.WEBHOOK_SECRET;
  if (!secret || req.query.key !== secret) return res.status(401).send('Wrong key');

  const url = `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL || req.headers.host}/api/webhook`;
  await bot.api.setWebhook(url, { secret_token: secret, allowed_updates: ['message'] });
  await bot.api.setMyCommands([
    { command: 'ask', description: 'Ask about the constitution' },
    { command: 'help', description: 'About Amòfin' },
    { command: 'announce', description: 'Post a meeting notice (admin)' },
    { command: 'remind', description: 'Set a reminder (admin)' },
    { command: 'id', description: 'Show chat and user ID' }
  ]);
  return res.status(200).send(`Webhook set to ${url}`);
};
