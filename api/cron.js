// Sends due reminders, and the new month message on the 1st (from 7 AM WAT)
const { bot } = require('../src/bot');
const store = require('../src/store');
const { newMonth } = require('../src/messages');

module.exports = async (req, res) => {
  const secret = process.env.CRON_SECRET;
  if (!secret || req.headers.authorization !== `Bearer ${secret}`) {
    return res.status(401).send('Unauthorized');
  }

  const reminders = await store.takeDueReminders();
  for (const r of reminders) {
    try {
      await bot.api.sendMessage(r.chatId, `🔔 REMINDER\n\n${r.text}\n\n— Amòfin`);
    } catch (err) {
      console.error('Reminder failed:', err.message);
    }
  }

  const wat = new Date(Date.now() + 3600e3); // UTC+1
  const month = wat.toISOString().slice(0, 7);
  if (process.env.GROUP_ID && wat.getUTCDate() === 1 && wat.getUTCHours() >= 7) {
    if (await store.claimMonth(month)) {
      try {
        await bot.api.sendMessage(process.env.GROUP_ID, newMonth());
      } catch (err) {
        await store.releaseMonth(month);
        throw err;
      }
    }
  }

  return res.status(200).json({ ok: true, reminders: reminders.length });
};
