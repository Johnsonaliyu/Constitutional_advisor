const { Bot } = require('grammy');
const { callAI } = require('./ai');
const store = require('./store');
const { introduction, welcome, newMonth } = require('./messages');
const { getQuickConstitutionalFact } = require('./facts');

const bot = new Bot(process.env.TELEGRAM_BOT_TOKEN);
const GROUP_ID = process.env.GROUP_ID;
const ADMIN_IDS = (process.env.ADMIN_IDS || '').split(',').map(s => s.trim()).filter(Boolean);

const nameOf = ctx => ctx.from?.first_name || 'Member';
const replyTo = (ctx, text) =>
  ctx.reply(text.slice(0, 4000), { reply_parameters: { message_id: ctx.msg.message_id } });

// Admin = listed in ADMIN_IDS, or an admin of the official group
async function isAdmin(ctx) {
  if (ADMIN_IDS.includes(String(ctx.from?.id))) return true;
  if (!GROUP_ID) return false;
  if (String(ctx.msg.sender_chat?.id) === GROUP_ID) return true; // anonymous admin
  try {
    const member = await ctx.api.getChatMember(GROUP_ID, ctx.from.id);
    return ['creator', 'administrator'].includes(member.status);
  } catch {
    return false;
  }
}

async function answer(ctx, question) {
  const name = nameOf(ctx);
  if (!question || /^(hi|hello|hey|introduce yourself|who are you\??)$/i.test(question)) {
    return replyTo(ctx, introduction(name));
  }
  const fact = getQuickConstitutionalFact(question);
  if (fact) return replyTo(ctx, fact);

  await ctx.replyWithChatAction('typing');
  const history = await store.getHistory(ctx.chat.id).catch(() => []);
  const asked = `${name} asks: "${question.slice(0, 1500)}"`;
  const response = await callAI([...history, { role: 'user', content: asked }]);
  if (!response) return replyTo(ctx, 'My connection failed. Please ask again shortly 🙏 — Amòfin');

  await replyTo(ctx, response);
  await store.addHistory(ctx.chat.id, asked, response).catch(e => console.error(e.message));
}

bot.command(['start', 'help'], ctx => replyTo(ctx, introduction(nameOf(ctx))));
bot.command('id', ctx => replyTo(ctx, `Chat ID: ${ctx.chat.id}\nYour user ID: ${ctx.from?.id}`));
bot.command('ask', ctx => answer(ctx, ctx.match.trim()));

bot.command('announce', async ctx => {
  if (!(await isAdmin(ctx))) return replyTo(ctx, 'Only admins can post announcements.');
  const details = ctx.match.trim();
  if (!GROUP_ID || !details) return replyTo(ctx, 'Set GROUP_ID, then use: /announce Meeting Saturday 4PM, Upare');
  await ctx.api.sendMessage(GROUP_ID,
    `📢 MEETING ANNOUNCEMENT\n\n${details}\n\nPer Article 8(A), please plan to attend. 🙏🏾\n\n— Amòfin`);
  return replyTo(ctx, '✅ Announcement posted.');
});

// /remind 30m Pay your dues   (m = minutes, h = hours, d = days)
bot.command('remind', async ctx => {
  if (!(await isAdmin(ctx))) return replyTo(ctx, 'Only admins can set reminders.');
  if (!store.hasStore) return replyTo(ctx, 'Reminders need the Redis database to be connected.');
  const m = ctx.match.trim().match(/^(\d{1,3})\s*([mhd])\s+([\s\S]+)$/i);
  if (!m) return replyTo(ctx, 'Use: /remind 30m Pay your dues (m, h or d)');
  const unit = { m: 60e3, h: 3600e3, d: 86400e3 }[m[2].toLowerCase()];
  await store.addReminder(GROUP_ID || ctx.chat.id, m[3], Date.now() + Number(m[1]) * unit);
  return replyTo(ctx, `✅ Reminder set for ${m[1]}${m[2].toLowerCase()} from now.`);
});

bot.command('testmonth', async ctx => {
  if (!(await isAdmin(ctx))) return;
  if (!GROUP_ID) return replyTo(ctx, 'Set GROUP_ID first.');
  await ctx.api.sendMessage(GROUP_ID, newMonth());
});

bot.on('message:new_chat_members', async ctx => {
  for (const user of ctx.msg.new_chat_members) {
    if (!user.is_bot) await ctx.reply(welcome(user.first_name));
  }
});

bot.on(['message:text', 'message:caption'], async ctx => {
  const text = ctx.msg.text || ctx.msg.caption;
  if (text.startsWith('/') || ctx.from?.is_bot && !ctx.msg.sender_chat) return;

  const tag = new RegExp(`@(${ctx.me.username}|am[oò]fin)\\b`, 'gi');
  const addressed =
    ctx.chat.type === 'private' ||
    ctx.msg.reply_to_message?.from?.id === ctx.me.id ||
    tag.test(text) ||
    /^am[oò]fin[\s,:]/i.test(text);
  if (!addressed) return;

  await answer(ctx, text.replace(tag, '').replace(/^am[oò]fin[\s,:]+/i, '').trim());
});

bot.catch(err => console.error('Bot error:', err.error?.message || err.message));

module.exports = { bot };
