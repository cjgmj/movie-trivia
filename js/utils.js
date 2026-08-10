const NAMED_ENTITIES = {
  "&Agrave;": "À",
  "&Aacute;": "Á",
  "&Acirc;": "Â",
  "&Atilde;": "Ã",
  "&Auml;": "Ä",
  "&Aring;": "Å",
  "&AElig;": "Æ",
  "&Ccedil;": "Ç",
  "&Egrave;": "È",
  "&Eacute;": "É",
  "&Ecirc;": "Ê",
  "&Euml;": "Ë",
  "&Igrave;": "Ì",
  "&Iacute;": "Í",
  "&Icirc;": "Î",
  "&Iuml;": "Ï",
  "&ETH;": "Ð",
  "&Ntilde;": "Ñ",
  "&Ograve;": "Ò",
  "&Oacute;": "Ó",
  "&Ocirc;": "Ô",
  "&Otilde;": "Õ",
  "&Ouml;": "Ö",
  "&Oslash;": "Ø",
  "&Ugrave;": "Ù",
  "&Uacute;": "Ú",
  "&Ucirc;": "Û",
  "&Uuml;": "Ü",
  "&Yacute;": "Ý",
  "&THORN;": "Þ",
  "&szlig;": "ß",
  "&agrave;": "à",
  "&aacute;": "á",
  "&acirc;": "â",
  "&atilde;": "ã",
  "&auml;": "ä",
  "&aring;": "å",
  "&aelig;": "æ",
  "&ccedil;": "ç",
  "&egrave;": "è",
  "&eacute;": "é",
  "&ecirc;": "ê",
  "&euml;": "ë",
  "&igrave;": "ì",
  "&iacute;": "í",
  "&icirc;": "î",
  "&iuml;": "ï",
  "&eth;": "ð",
  "&ntilde;": "ñ",
  "&ograve;": "ò",
  "&oacute;": "ó",
  "&ocirc;": "ô",
  "&otilde;": "õ",
  "&ouml;": "ö",
  "&oslash;": "ø",
  "&ugrave;": "ù",
  "&uacute;": "ú",
  "&ucirc;": "û",
  "&uuml;": "ü",
  "&yacute;": "ý",
  "&thorn;": "þ",
  "&yuml;": "ÿ",
  "&amp;": "&",
  "&apos;": "'",
  "&gt;": ">",
  "&lt;": "<",
  "&quot;": '"',
  "&#039;": "'",
};

export function decodeHtmlEntities(value) {
  if (value == null) return "";
  return String(value).replace(/&(?:#\d+|#x[\da-fA-F]+|[\w]+);/g, (entity) => {
    if (NAMED_ENTITIES[entity]) return NAMED_ENTITIES[entity];
    if (entity.startsWith("&#")) {
      const num = entity.startsWith("&#x")
        ? parseInt(entity.slice(3, -1), 16)
        : parseInt(entity.slice(2, -1), 10);
      return String.fromCodePoint(num);
    }
    return entity;
  });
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
