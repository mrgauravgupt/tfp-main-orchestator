/** Split migration SQL outside strings, identifiers, nested comments and dollar bodies. */
export function splitSqlStatements(source, { maskValues = false } = {}) {
  const statements = [];
  let text = '', index = 0;
  const flush = () => { if (text.trim()) statements.push(text.trim()); text = ''; };
  while (index < source.length) {
    if (source.startsWith('--', index)) {
      const end = source.indexOf('\n', index + 2);
      index = end < 0 ? source.length : end + 1; text += '\n'; continue;
    }
    if (source.startsWith('/*', index)) {
      let depth = 1; index += 2;
      while (depth && index < source.length) {
        if (source.startsWith('/*', index)) { depth++; index += 2; }
        else if (source.startsWith('*/', index)) { depth--; index += 2; }
        else index++;
      }
      if (depth) throw new Error('Unterminated SQL comment');
      text += ' '; continue;
    }
    const quote = source[index];
    if (quote === "'" || quote === '"') {
      const start = text.length;
      const escaped = quote === "'" && /(?:^|[^A-Za-z0-9_])[eE]$/.test(text);
      let closed = false; text += source[index++];
      while (index < source.length) {
        const char = source[index++]; text += char;
        if (escaped && char === '\\') { if (index < source.length) text += source[index++]; }
        else if (char === quote) {
          if (source[index] === quote) text += source[index++];
          else { closed = true; break; }
        }
      }
      if (!closed) throw new Error('Unterminated SQL quoted value');
      if (maskValues && quote === "'") text = text.slice(0, start) + ' '.repeat(text.length - start);
      continue;
    }
    const dollar = source.slice(index).match(/^\$(?:[A-Za-z_][A-Za-z0-9_]*)?\$/)?.[0];
    if (dollar) {
      const end = source.indexOf(dollar, index + dollar.length);
      if (end < 0) throw new Error('Unterminated SQL dollar body');
      const body = source.slice(index, end + dollar.length);
      text += maskValues ? ' '.repeat(body.length) : body; index = end + dollar.length; continue;
    }
    if (source[index] === ';') { flush(); index++; }
    else text += source[index++];
  }
  flush(); return statements;
}
