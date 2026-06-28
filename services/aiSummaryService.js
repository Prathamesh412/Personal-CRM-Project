const aiSummaryService = {
  summarize(text) {
    return text ? `${text.slice(0, 120)}...` : 'No summary available';
  }
};

module.exports = { aiSummaryService };
