const words = (s) => s.match(/[A-Za-z0-9]+/g) ?? [];

export const transforms = [
  { id: "upper", label: "UPPERCASE", fn: (s) => s.toUpperCase() },
  { id: "lower", label: "lowercase", fn: (s) => s.toLowerCase() },
  {
    id: "title",
    label: "Title Case",
    fn: (s) => s.toLowerCase().replace(/\b\p{L}/gu, (c) => c.toUpperCase()),
  },
  {
    id: "sentence",
    label: "Sentence case",
    fn: (s) =>
      s.toLowerCase().replace(/(^\s*|[.!?]\s+)(\p{L})/gu, (_, a, b) => a + b.toUpperCase()),
  },
  { id: "punct", label: "Remove punctuation", fn: (s) => s.replace(/[^\p{L}\p{N}\s]/gu, "") },
  { id: "spaces", label: "Remove all spaces", fn: (s) => s.replace(/\s+/g, "") },
  {
    id: "extra",
    label: "Trim extra spaces",
    fn: (s) => s.replace(/[ \t]+/g, " ").replace(/^ +| +$/gm, "").trim(),
  },
  { id: "breaks", label: "Remove line breaks", fn: (s) => s.replace(/\s*[\r\n]+\s*/g, " ").trim() },
  { id: "digits", label: "Remove digits", fn: (s) => s.replace(/\d/g, "") },
  { id: "reverse", label: "Reverse string", fn: (s) => [...s].reverse().join("") },
  {
    id: "reverseWords",
    label: "Reverse words",
    fn: (s) => s.split(/(\s+)/).reverse().join(""),
  },
  {
    id: "sort",
    label: "Sort lines A–Z",
    fn: (s) => s.split(/\r?\n/).sort((a, b) => a.localeCompare(b)).join("\n"),
  },
  {
    id: "dedupe",
    label: "Remove duplicate lines",
    fn: (s) => [...new Set(s.split(/\r?\n/))].join("\n"),
  },
  { id: "slug", label: "slug-case", fn: (s) => words(s).join("-").toLowerCase() },
  { id: "snake", label: "snake_case", fn: (s) => words(s).join("_").toLowerCase() },
  {
    id: "camel",
    label: "camelCase",
    fn: (s) =>
      words(s)
        .map((w, i) => (i ? w[0].toUpperCase() + w.slice(1).toLowerCase() : w.toLowerCase()))
        .join(""),
  },
  {
    id: "b64enc",
    label: "Base64 encode",
    fn: (s) => btoa(String.fromCharCode(...new TextEncoder().encode(s))),
  },
  {
    id: "b64dec",
    label: "Base64 decode",
    fn: (s) => {
      try {
        return new TextDecoder().decode(Uint8Array.from(atob(s.trim()), (c) => c.charCodeAt(0)));
      } catch {
        return "Error: input is not valid Base64.";
      }
    },
  },
  { id: "urlenc", label: "URL encode", fn: (s) => encodeURIComponent(s) },
  {
    id: "urldec",
    label: "URL decode",
    fn: (s) => {
      try {
        return decodeURIComponent(s);
      } catch {
        return "Error: input is not a valid encoded URL string.";
      }
    },
  },
];

export const stats = (s) => ({
  characters: [...s].length,
  words: s.trim() ? s.trim().split(/\s+/).length : 0,
  lines: s ? s.split(/\r?\n/).length : 0,
});
