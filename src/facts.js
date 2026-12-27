function getQuickConstitutionalFact(text) {
  const lower = text.toLowerCase();

  // Monthly dues
  if ((lower.includes('monthly') && lower.includes('contribution')) ||
      (lower.includes('monthly') && lower.includes('dues')) ||
      lower.includes('1500') || lower.includes('₦1500')) {
    return '📋 Per Article 8(A), every member pays a monthly contribution of ₦1,500. — Amòfin';
  }

  // Hosting right
  if (lower.includes('hosting right') || lower.includes('host') && lower.includes('money')) {
    return '🏠 Per Article 8(A), the Age Grade pays the host ₦30,000 (hosting right) two weeks before their hosting date. The host must provide a minimum of 1 carton of beer, 1 crate of malt, and 2 cartons of Cabin Biscuits. — Amòfin';
  }

  // Wedding/marriage benefit
  if (lower.includes('wedding') || lower.includes('marriage') || /\bwed\b/.test(lower) ||
      lower.includes('life right')) {
    return '💍 Per Article 9(1), an active member who plans to wed must notify the Age Grade at least 30 days before the wedding. The Age Grade honours the occasion with ₦50,000 cash. The member must also entertain those present. — Amòfin';
  }

  // Death of parent benefit
  if ((lower.includes('death') || lower.includes('burial') || lower.includes('bereave')) &&
      lower.includes('parent')) {
    return '🕊️ Per Article 9(4), the Age Grade pays a condolence visit; members must attend both wake-keep and burial. No-shows are fined ₦500 each. The bereaved member receives ₦50,000 cash on burial day. — Amòfin';
  }

  // Fighting fine
  if (lower.includes('fight') && (lower.includes('fine') || lower.includes('penalty'))) {
    return '⚠️ Per Article 10(2):\n• Two members fighting: ₦2,000 each (instigator pays extra)\n• Fighting with a dangerous weapon: ₦5,000\n• Group fighting: ₦5,000 per person\n• Fighting in public: ₦5,000\n— Amòfin';
  }

  // Stealing punishment
  if (lower.includes('steal') || lower.includes('theft') || lower.includes('embezzl')) {
    return '🚨 Per Article 10(4), a member found guilty of stealing must provide:\n• 1 goat\n• 4 tubers of yam\n• ₦5,000 cash\n• 25 litres of palm wine\n• 1 carton of beer\nAiding the thief attracts the same punishment. — Amòfin';
  }

  // Election tenure
  if ((lower.includes('tenure') || lower.includes('term')) &&
      (lower.includes('executive') || lower.includes('officer') || lower.includes('election'))) {
    return '🗳️ Per Article 6, executives serve 2 calendar years from oath of office. They may re-contest once, but no more than two terms in the same position. — Amòfin';
  }

  // Bank account / signatories
  if (lower.includes('signator') || lower.includes('bank account') || lower.includes('withdrawal')) {
    return '🏦 Per Article 12, the Age Grade has THREE signatories: the Chairman, Treasurer, and Financial Secretary. Any withdrawal requires TWO signatures, which must include the Chairman, and must be authorized by the Age Grade. — Amòfin';
  }

  // Membership year
  if (lower.includes('born') || lower.includes('birth year') || lower.includes('qualify') && lower.includes('member')) {
    return '📋 Per Article 4(A), membership is open to males and females born between 1991 and 1993 who are indigenes of Owalusin, Iwaro-Oka, Akoko. — Amòfin';
  }

  // Late joiner
  if (lower.includes('late') && (lower.includes('join') || lower.includes('register'))) {
    return '📋 Per Article 4(A), a late joiner (1991–1993 born) must provide: 25 litres of palm wine, a minimum ₦2,000 (Megbe ro), and one crate of malt. — Amòfin';
  }

  // Quorum
  if (lower.includes('quorum')) {
    return '📅 Per Article 8(B), the meeting commences when members who are home/present are deemed enough to start business. Decisions reached are legally binding. — Amòfin';
  }

  // Meeting time
  if (lower.includes('meeting time') || (lower.includes('meeting') && lower.includes('when'))) {
    return '📅 Per Article 8(A), general meetings hold every 2 weeks. Time: 4:00 PM – 5:30 PM. Venue rotates among members. — Amòfin';
  }

  // Absence/absenteeism
  if (lower.includes('absent') || lower.includes('absentee')) {
    return '⚠️ Per Article 8(A), absence from 3 consecutive meetings without a genuine reason attracts a fine of ₦500. For a burial or wake-keep, absence also attracts ₦500 per event. — Amòfin';
  }

  // Motto
  if (lower.includes('motto') || lower.includes('ajenjetan')) {
    return '🐯 Per Article 1, our motto is "Olaoluwa, Ajenjetan". The response to "Olaoluwa!" is "Ajenjetan!" — Amòfin';
  }

  // Amendment procedure
  if (lower.includes('amend') || lower.includes('amendment')) {
    return '📜 Per Article 15, the constitution may be amended by a simple majority of members present at a specially convened meeting. The process: written/oral petition → simple majority support → 5-man review committee constituted. — Amòfin';
  }

  return null; // Let AI handle it
}

module.exports = { getQuickConstitutionalFact };
