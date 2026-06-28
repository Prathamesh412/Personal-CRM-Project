module.exports = {
  formatDate(date) {
    return date ? new Date(date).toLocaleDateString() : '—';
  },
  truncate(text, length = 40) {
    return text && text.length > length ? `${text.substring(0, length)}...` : text;
  }
};
