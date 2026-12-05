const RE =
  /("(?:[^"\\]|\\.)*")|(\/\/[^\n]*)|(&lt;\/?[A-Za-z][\w.]*)|\b(const|let|export|function|return|import|from|if|else|await|async|new|type|interface|default)\b|\b(\d+)\b/g;

export function highlight(line: string) {
  const esc = line.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  return esc.replace(RE, (m, str, comment, tag, kw, num) => {
    if (str) return `<span class="text-amber-200/90">${str}</span>`;
    if (comment) return `<span class="text-white/30">${comment}</span>`;
    if (tag) return `<span class="text-cyan-300/90">${tag}</span>`;
    if (kw) return `<span class="text-violet-300">${kw}</span>`;
    if (num) return `<span class="text-emerald-300/80">${num}</span>`;
    return m;
  });
}
