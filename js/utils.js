const HTML_ENTITIES = {
  "&amp;": "&",
  "&apos;": "'",
  "&gt;": ">",
  "&lt;": "<",
  "&quot;": '"',
  "&#039;": "'",
};

export function decodeHtmlEntities(value) {
  return String(value ?? "").replace(
    /&(?:amp|apos|gt|lt|quot|#039);/g,
    (entity) => HTML_ENTITIES[entity],
  );
}

export function shuffle(items, random = Math.random) {
  const result = [...items];
  for (let index = result.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(random() * (index + 1));
    [result[index], result[swapIndex]] = [result[swapIndex], result[index]];
  }
  return result;
}

export function unique(items) {
  return [...new Set(items)];
}
