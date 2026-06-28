module.exports = (contact) => {
  let score = Number(contact.importance || 3) * 12;
  if (contact.favorite) score += 10;
  if (contact.lastContactDate) score += 8;
  if (contact.nextFollowUp) score += 7;
  return Math.min(100, score);
};
