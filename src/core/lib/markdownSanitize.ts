import { defaultSchema, type Options } from 'rehype-sanitize';

/**
 * CORE/LIB — shared allowlist schema for sanitizing rendered Markdown HTML.
 *
 * Extends `defaultSchema` only where required by existing blog posts and
 * course lessons:
 * - Preserves `rehype-slug` anchor IDs on headings (`h1`–`h6`) without a
 *   `user-content-` prefix so in-article table-of-contents links resolve.
 * - Removes `id` and `name` from the global `*` attribute allowlist so raw
 *   HTML on arbitrary elements cannot clobber `window`/`document` globals.
 * - Preserves `rehype-highlight` `language-*`, `hljs*`, and highlight.js v11
 *   sub-token classes (`class_`, `escape_`, `function_`, `inherited__`,
 *   `language_`) on `code` and `span`.
 * - Explicitly strips dangerous container tags and their contents (`script`,
 *   `style`, `iframe`, `object`, `embed`, `form`).
 * - Restricts URL protocols to `http`, `https`, and `mailto` (relative paths,
 *   query strings, and `#hash` fragments remain allowed by `hast-util-sanitize`).
 */

const HEADING_ID_PATTERN = /^[a-zA-Z0-9][a-zA-Z0-9_-]*$/;
const CODE_LANGUAGE_CLASS_PATTERN = /^language-[a-zA-Z0-9_+#-]+$/;
const HIGHLIGHT_CLASS_PATTERN = /^hljs(?:-[a-zA-Z0-9_-]+)*$/;

const baseAttributes = defaultSchema.attributes ?? {};
const globalAttributes = (baseAttributes['*'] ?? []).filter(
  (attr) => attr !== 'id' && attr !== 'name',
);

const headingIdAttr: NonNullable<Options['attributes']>[string] = [
  ['id', HEADING_ID_PATTERN],
];

export const markdownSanitizeSchema: Options = {
  ...defaultSchema,
  clobberPrefix: '',
  strip: ['script', 'style', 'iframe', 'object', 'embed', 'form'],
  protocols: {
    cite: ['http', 'https'],
    href: ['http', 'https', 'mailto'],
    longDesc: ['http', 'https'],
    src: ['http', 'https'],
  },
  attributes: {
    ...baseAttributes,
    '*': globalAttributes,
    h1: [...(baseAttributes.h1 ?? []), ...headingIdAttr],
    h2: [...(baseAttributes.h2 ?? []), ...headingIdAttr],
    h3: [...(baseAttributes.h3 ?? []), ...headingIdAttr],
    h4: [...(baseAttributes.h4 ?? []), ...headingIdAttr],
    h5: [...(baseAttributes.h5 ?? []), ...headingIdAttr],
    h6: [...(baseAttributes.h6 ?? []), ...headingIdAttr],
    code: [
      ['className', CODE_LANGUAGE_CLASS_PATTERN, HIGHLIGHT_CLASS_PATTERN],
    ],
    span: [
      [
        'className',
        HIGHLIGHT_CLASS_PATTERN,
        'class_',
        'escape_',
        'function_',
        'inherited__',
        'language_',
      ],
    ],
  },
};
