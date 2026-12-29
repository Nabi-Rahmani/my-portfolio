/**
 * CORE/LIB — Safe JSON-LD serialization for inline `<script type="application/ld+json">`.
 *
 * Escapes `<` as `\u003c` so embedded strings cannot break out of the `<script>`
 * tag (e.g. `</script>` or `<!--`), and escapes Unicode line/paragraph separators
 * (`U+2028`, `U+2029`) that can break JavaScript parsers.
 */

const JSON_LD_ESCAPE_MAP: Record<string, string> = {
  '<': '\\u003c',
  '\u2028': '\\u2028',
  '\u2029': '\\u2029',
};

const JSON_LD_UNSAFE_CHARS = /[<\u2028\u2029]/g;

export function serializeJsonLd(data: unknown, space?: number): string {
  const json = JSON.stringify(data, null, space);
  if (json === undefined) {
    return 'null';
  }
  return json.replace(JSON_LD_UNSAFE_CHARS, (char) => JSON_LD_ESCAPE_MAP[char] ?? char);
}
