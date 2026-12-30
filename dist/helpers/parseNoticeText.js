function parseNoticeText(data) {
  try {
    const parseData = JSON.parse(data.title);
    return { content: parseData };
  } catch (err) {
    return { title: data.title };
  }
}
export {
  parseNoticeText
};
//# sourceMappingURL=parseNoticeText.js.map
