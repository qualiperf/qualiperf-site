export function requireHttpsUrl(value: string, context = 'External link'): string {
  const invalid = () =>
    new Error(
      `${context} must be an absolute HTTPS URL without credentials, whitespace or control characters.`,
    );
  if (
    typeof value !== 'string' ||
    !/^https:\/\//i.test(value) ||
    /[\s\u0000-\u001f\u007f\\]/u.test(value)
  )
    throw invalid();
  let url: URL;
  try {
    url = new URL(value);
  } catch {
    throw invalid();
  }
  if (url.protocol !== 'https:' || !url.hostname || url.username || url.password) throw invalid();
  return url.href;
}

export function splitParagraphs(text: string, targetLength = 420): string[] {
  const paragraphs: string[] = [];
  let paragraph = '';
  for (const { segment } of new Intl.Segmenter('en', { granularity: 'sentence' }).segment(text)) {
    paragraph += segment;
    if (paragraph.length >= targetLength) {
      paragraphs.push(paragraph.trim());
      paragraph = '';
    }
  }
  if (paragraph.trim()) paragraphs.push(paragraph.trim());
  return paragraphs;
}
