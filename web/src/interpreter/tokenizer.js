import {
  KEYWORDS,
  MULTI_WORD_OPERATORS,
  SpeekError,
  TokenType,
} from './tokenTypes.js';

const isDigit = (c) => /\d/.test(c);
const isLetter = (c) => /\p{L}/u.test(c);
const isWordChar = (c) => isLetter(c) || isDigit(c) || c === '_';

const SYMBOLS = {
  '+': TokenType.PLUS,
  '-': TokenType.MINUS,
  '*': TokenType.STAR,
  '/': TokenType.SLASH,
};

const token = (type, value, line) => ({ type, value, line });

/**
 * Converts Speek source code into a flat list of tokens.
 * Behaviour follows speek.Tokenizer.
 */
export function tokenize(input) {
  const source = input.replace(/\r\n?/g, '\n');
  const tokens = [];
  let pos = 0;
  let line = 1;

  const lettersEnd = (index) => {
    let end = index;
    while (end < source.length && isLetter(source[end])) end++;
    return end;
  };

  const skipSpaces = (index) => {
    while (index < source.length && source[index] === ' ') index++;
    return index;
  };

  const readSingleWord = () => {
    const start = pos;
    while (pos < source.length && isWordChar(source[pos])) pos++;
    return source.slice(start, pos);
  };

  // "is less than" / "is greater than" / "is equal to" are single operators.
  const tryMultiWordOperator = (startLine) => {
    const first = skipSpaces(pos);
    const firstEnd = lettersEnd(first);
    const second = skipSpaces(firstEnd);
    const secondEnd = lettersEnd(second);

    const combined = `is ${source.slice(first, firstEnd)} ${source.slice(second, secondEnd)}`;
    const type = MULTI_WORD_OPERATORS[combined];
    if (!type) return null;

    pos = secondEnd;
    return token(type, combined, startLine);
  };

  const readString = () => {
    const startLine = line;
    pos++; // opening quote
    const start = pos;
    while (pos < source.length && source[pos] !== '"') {
      if (source[pos] === '\n') {
        throw new SpeekError(`Line ${startLine}: String not closed`, startLine);
      }
      pos++;
    }
    if (pos >= source.length) {
      // The Java version silently accepts this; the playground reports it.
      throw new SpeekError(`Line ${startLine}: String not closed`, startLine);
    }
    const value = source.slice(start, pos);
    pos++; // closing quote
    return token(TokenType.STRING, value, startLine);
  };

  const readNumber = () => {
    const start = pos;
    while (pos < source.length && (isDigit(source[pos]) || source[pos] === '.')) pos++;
    const text = source.slice(start, pos);
    const value = Number(text);
    if (Number.isNaN(value)) {
      throw new SpeekError(`Line ${line}: Invalid number '${text}'`, line);
    }
    return token(TokenType.NUMBER, value, line);
  };

  const readWord = () => {
    const startLine = line;
    const word = readSingleWord();

    if (word === 'is') {
      const operator = tryMultiWordOperator(startLine);
      if (operator) return operator;
    }

    return token(KEYWORDS[word] ?? TokenType.IDENTIFIER, word, startLine);
  };

  while (pos < source.length) {
    const c = source[pos];

    if (c === ' ' || c === '\t') {
      pos++;
    } else if (c === '\n') {
      tokens.push(token(TokenType.NEWLINE, '\\n', line));
      line++;
      pos++;
    } else if (c === '#') {
      while (pos < source.length && source[pos] !== '\n') pos++;
    } else if (c === '"') {
      tokens.push(readString());
    } else if (isDigit(c)) {
      tokens.push(readNumber());
    } else if (SYMBOLS[c]) {
      tokens.push(token(SYMBOLS[c], c, line));
      pos++;
    } else if (isLetter(c) || c === '_') {
      tokens.push(readWord());
    } else {
      throw new SpeekError(`Line ${line}: Unexpected character '${c}'`, line);
    }
  }

  tokens.push(token(TokenType.EOF, '', line));
  return tokens;
}
