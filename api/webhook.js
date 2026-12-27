const { webhookCallback } = require('grammy');
const { bot } = require('../src/bot');

const handle = webhookCallback(bot, 'next-js', {
  secretToken: process.env.WEBHOOK_SECRET,
  timeoutMilliseconds: 55000,
  onTimeout: 'return'
});

module.exports = async (req, res) => {
  if (req.method !== 'POST') return res.status(200).send('Amòfin is online ⚖️');
  if (!process.env.WEBHOOK_SECRET) return res.status(500).send('WEBHOOK_SECRET is not set');
  return handle(req, res);
};
