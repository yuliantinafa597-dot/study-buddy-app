export type Translation = { source: string; target: string; note: string };

export type LookupResult = {
  text: string;
  confidence: 'exact' | 'partial' | 'none';
  missed: string[];
  note: string;
};

export function normalizePhrase(value: string): string {
  return value
    .toLowerCase()
    .trim()
    .replace(/[!?.,"'“”‘’:;]/g, '')
    .replace(/\s+/g, ' ');
}

export function translateSentence(input: string, dict: Translation[], reverse = false): LookupResult {
  const query = normalizePhrase(input);
  if (!query) return { text: '', confidence: 'none', missed: [], note: '' };

  const pairs = dict.map((item) => reverse
    ? { from: normalizePhrase(item.target), to: item.source, note: item.note }
    : { from: normalizePhrase(item.source), to: item.target, note: item.note });

  const exact = pairs.find((pair) => pair.from === query);
  if (exact) return { text: exact.to, confidence: 'exact', missed: [], note: exact.note };

  const words = query.split(' ');
  const output: string[] = [];
  const missed: string[] = [];
  for (const word of words) {
    const hit = pairs.find((pair) => pair.from === word);
    if (hit) output.push(hit.to);
    else {
      output.push(word);
      missed.push(word);
    }
  }

  if (missed.length === words.length) return { text: '', confidence: 'none', missed, note: '' };
  return { text: output.join(' '), confidence: 'partial', missed, note: '' };
}

type MathResult = { value: number; expr: string };

function tokenizeMath(expr: string): (number | string)[] | null {
  const tokens: (number | string)[] = [];
  let index = 0;
  while (index < expr.length) {
    const char = expr[index];
    if (char === ' ') {
      index += 1;
      continue;
    }
    if (/[0-9.]/.test(char)) {
      let raw = '';
      while (index < expr.length && /[0-9.]/.test(expr[index])) {
        raw += expr[index];
        index += 1;
      }
      if ((raw.match(/\./g) ?? []).length > 1) return null;
      const parsed = Number.parseFloat(raw);
      if (Number.isNaN(parsed)) return null;
      tokens.push(parsed);
      continue;
    }
    if ('+-*/^()'.includes(char)) {
      tokens.push(char);
      index += 1;
      continue;
    }
    return null;
  }
  return tokens;
}

export function evaluateMath(input: string): MathResult | null {
  const cleaned = input
    .replace(/×/g, '*')
    .replace(/÷/g, '/')
    .replace(/[xX](?=\s*[\d(])/g, '*')
    .replace(/(\d),(\d)/g, '$1.$2');

  const candidates = cleaned.match(/[-+*/^().\d\s]+/g);
  if (!candidates) return null;
  const expr = candidates.find((part) => /\d/.test(part) && /[+\-*/^]/.test(part));
  if (!expr || expr.length > 80) return null;

  const tokens = tokenizeMath(expr);
  if (!tokens) return null;

  let position = 0;
  const peek = () => tokens[position];

  const parsePrimary = (): number | null => {
    const token = peek();
    if (token === '(') {
      position += 1;
      const value = parseSum();
      if (peek() !== ')') return null;
      position += 1;
      return value;
    }
    if (token === '-' || token === '+') {
      position += 1;
      const value = parsePrimary();
      if (value === null) return null;
      return token === '-' ? -value : value;
    }
    if (typeof token === 'number') {
      position += 1;
      return token;
    }
    return null;
  };

  const parsePower = (): number | null => {
    const base = parsePrimary();
    if (base === null) return null;
    if (peek() === '^') {
      position += 1;
      const exponent = parsePower();
      if (exponent === null) return null;
      return base ** exponent;
    }
    return base;
  };

  const parseProduct = (): number | null => {
    let left = parsePower();
    if (left === null) return null;
    while (peek() === '*' || peek() === '/') {
      const operator = peek();
      position += 1;
      const right = parsePower();
      if (right === null) return null;
      left = operator === '*' ? left * right : left / right;
    }
    return left;
  };

  const parseSum = (): number | null => {
    let left = parseProduct();
    if (left === null) return null;
    while (peek() === '+' || peek() === '-') {
      const operator = peek();
      position += 1;
      const right = parseProduct();
      if (right === null) return null;
      left = operator === '+' ? left + right : left - right;
    }
    return left;
  };

  const result = parseSum();
  if (position !== tokens.length || result === null || !Number.isFinite(result)) return null;
  return { value: result, expr: expr.trim() };
}

export function prettyNumber(value: number): string {
  if (Number.isInteger(value)) return value.toLocaleString('id-ID');
  return String(Number(value.toFixed(4)));
}
