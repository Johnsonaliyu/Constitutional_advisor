function introduction(name) {
  return (
    `Hi ${name}!\n\n` +
    `I am Amòfin — a Yoruba word for "Someone who is versed in law." ` +
    `I am the Olaoluwa Age Group Constitutional Advisor, created by the IT Unit.\n\n` +
    `Ask me anything about:\n` +
    `• Membership and registration 📋\n` +
    `• Fines and sanctions 💰\n` +
    `• Rights and benefits 🏆\n` +
    `• Executive roles and elections 🗳️\n` +
    `• Meetings and quorum 📅\n\n` +
    `In the group, mention me, reply to me, or use /ask.\n\n` +
    `— Amòfin | IT Unit, Olaoluwa Age Group`
  );
}

function welcome(name) {
  return (
    `Hi ${name}! 🎉 Welcome to the Olaoluwa family. I'm Amòfin, your constitutional guide. ` +
    `Mention me anytime you have a question about our constitution.\n\n— Amòfin | IT Unit, Olaoluwa Age Group`
  );
}

function newMonth() {
  const month = new Date().toLocaleString('en-NG', { month: 'long', timeZone: 'Africa/Lagos' });
  return (
    `🎉 Happy New Month, Olaoluwa Family! 🎉\n\n` +
    `Welcome to ${month}! May it bring every member good health, prosperity and unity.\n\n` +
    `Ẹ káàbọ̀ sí oṣù tuntun! 💪🏾\n\n— Amòfin`
  );
}

module.exports = { introduction, welcome, newMonth };
