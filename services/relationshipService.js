const relationshipService = {
  calculate(contact) {
    const importance = Number(contact.importance || 3);
    const favorite = contact.favorite ? 2 : 0;
    const recent = contact.lastContactDate ? 1 : 0;
    const followUp = contact.nextFollowUp ? 1 : 0;
    return Math.min(100, importance * 12 + favorite + recent + followUp);
  }
};
module.exports = { relationshipService };
