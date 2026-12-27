// Upstash Redis keeps history and reminders between serverless calls.
// Without it the bot still answers, but has no lasting memory or reminders.
const { Redis } = require('@upstash/redis');

const url = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL;
const token = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN;
const redis = url && token ? new Redis({ url, token }) : null;

const MAX_HISTORY = 10;

async function getHistory(chatId) {
  if (!redis) return [];
  return redis.lrange(`history:${chatId}`, 0, -1);
}

async function addHistory(chatId, question, answer) {
  if (!redis) return;
  const key = `history:${chatId}`;
  await redis.rpush(key, { role: 'user', content: question }, { role: 'assistant', content: answer });
  await redis.ltrim(key, -MAX_HISTORY, -1);
  await redis.expire(key, 60 * 60 * 24 * 7);
}

async function addReminder(chatId, text, dueAt) {
  await redis.zadd('reminders', { score: dueAt, member: { id: `${chatId}:${Date.now()}`, chatId, text } });
}

async function takeDueReminders() {
  if (!redis) return [];
  const due = await redis.zrange('reminders', 0, Date.now(), { byScore: true });
  const claimed = [];
  for (const r of due) {
    if (await redis.zrem('reminders', r)) claimed.push(r); // stops double sends
  }
  return claimed;
}

// True only for the first caller in a given month
async function claimMonth(month) {
  if (!redis) return true;
  return Boolean(await redis.set(`newmonth:${month}`, 1, { nx: true, ex: 60 * 60 * 24 * 40 }));
}

async function releaseMonth(month) {
  if (redis) await redis.del(`newmonth:${month}`);
}

module.exports = {
  hasStore: Boolean(redis),
  getHistory, addHistory, addReminder, takeDueReminders, claimMonth, releaseMonth
};
