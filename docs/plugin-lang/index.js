// Lunr matches token prefixes. A space-delimited index misses 密碼鎖 inside
// 文件密碼鎖與虛擬群組, so give each part of a Chinese label a starting point.
function addSearchTerms(page) {
  if (page.search === false || !/\p{Script=Han}/u.test(page.title)) return page;

  const labels = [page.title];
  for (const match of page.content.matchAll(/<(h[1-6]|strong|th)\b[^>]*>([\s\S]*?)<\/\1>/gi)) {
    labels.push(match[2].replace(/<[^>]+>/g, ""));
  }

  const keywords = new Set(page.search?.keywords || []);
  for (const label of labels) {
    for (const [text] of label.matchAll(/\p{Script=Han}{2,}/gu)) {
      const chars = Array.from(text);
      // Limit index growth for long headings. A single character is too broad.
      for (let i = 0; i < chars.length - 1; i++) {
        keywords.add(chars.slice(i, i + 12).join(""));
      }
    }
  }
  page.search = { ...page.search, keywords: [...keywords] };
  return page;
}

module.exports = {
  website: {
    assets: "./assets",
    js: ["lang.js"],
  },
  hooks: { page: addSearchTerms },
};
