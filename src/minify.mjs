// Conservative JavaScript shrinker used by the build: removes comments, line indentation and blank lines
// outside strings, template text and regular expressions. Newlines are kept, so automatic semicolon
// insertion behaves exactly as in the source.
const KW = new Set(['return', 'typeof', 'case', 'do', 'else', 'in', 'of', 'new', 'delete', 'void', 'throw', 'yield', 'await', 'instanceof']);
export function minifyJS(src) {
  let out = '', i = 0, lineStart = true, prevSig = '', lastWord = '';
  const n = src.length, stack = []; // stack of brace depths for template ${ } nesting
  let depth = 0;
  const regexOk = () => !prevSig || /[(,=:[!&|?{};+\-*%<>~^]/.test(prevSig) || (/[\w$]/.test(prevSig) && KW.has(lastWord));
  while (i < n) {
    const c = src[i], d = src[i + 1];
    if (lineStart && (c === ' ' || c === '\t')) { i++; continue; }
    if (c === '\n' || c === '\r') { if (!lineStart) { out += '\n'; lineStart = true; } i++; continue; }
    lineStart = false;
    if (c === '/' && d === '/') { while (i < n && src[i] !== '\n') i++; if (out.endsWith(' ')) out = out.replace(/ +$/, ''); continue; }
    if (c === '/' && d === '*') { const keep = src[i + 2] === '!'; const e = src.indexOf('*/', i + 2); const body = src.slice(i, e + 2); if (keep) out += body; else if (!out.endsWith(' ') && !out.endsWith('\n')) out += ' '; i = e + 2; continue; }
    if (c === '"' || c === "'") { let j = i + 1; while (j < n && src[j] !== c) { if (src[j] === '\\') j++; j++; } out += src.slice(i, j + 1); i = j + 1; prevSig = c; lastWord = ''; continue; }
    if (c === '`') { i = tpl(i); prevSig = '`'; lastWord = ''; continue; }
    if (c === '/' && regexOk()) { let j = i + 1, cls = false; while (j < n) { const ch = src[j]; if (ch === '\\') { j += 2; continue; } if (ch === '[') cls = true; else if (ch === ']') cls = false; else if (ch === '/' && !cls) break; else if (ch === '\n') throw new Error('regex scan hit newline at ' + i); j++; } j++; while (/[a-z]/.test(src[j])) j++; out += src.slice(i, j); i = j; prevSig = '/'; lastWord = ''; continue; }
    if (c === '{') depth++;
    if (c === '}') { if (stack.length && stack[stack.length - 1] === depth) { stack.pop(); depth--; out += '}'; i = tplRest(i + 1); prevSig = '`'; continue; } depth--; }
    if (/[\w$]/.test(c)) { let j = i; while (j < n && /[\w$]/.test(src[j])) j++; lastWord = src.slice(i, j); out += lastWord; i = j; prevSig = lastWord[lastWord.length - 1]; continue; }
    if (c === ' ' || c === '\t') { const p = out[out.length - 1] || '', q = src[i + 1] || ''; const safe = (x) => x && /[^\w$\s+\-\/.'"\`]/.test(x); if (p === ' ' || safe(p) || safe(q) || q === ' ' || q === '\t' || q === '\n' || q === '\r') { i++; continue; } }
    out += c; i++; if (c !== ' ' && c !== '\t') prevSig = c;
  }
  return out;
  function tpl(at) { out += '`'; return tplRest(at + 1); }
  function tplRest(j) { // copy raw template text until ` or ${
    let k = j;
    while (k < n) { const ch = src[k]; if (ch === '\\') { k += 2; continue; } if (ch === '`') { out += src.slice(j, k + 1); return k + 1; } if (ch === '$' && src[k + 1] === '{') { out += src.slice(j, k + 2); depth++; stack.push(depth); return k + 2; } k++; }
    throw new Error('unterminated template');
  }
}
