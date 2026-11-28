// Mirrors speek.TokenType from the Java implementation.
export const TokenType = Object.freeze({
  LET: 'LET',
  BE: 'BE',
  SAY: 'SAY',
  IF: 'IF',
  IS_GREATER_THAN: 'IS_GREATER_THAN',
  IS_LESS_THAN: 'IS_LESS_THAN',
  IS_EQUAL_TO: 'IS_EQUAL_TO',
  THEN: 'THEN',
  REPEAT: 'REPEAT',
  TIMES: 'TIMES',
  ELSE: 'ELSE',
  NUMBER: 'NUMBER',
  STRING: 'STRING',
  IDENTIFIER: 'IDENTIFIER',
  PLUS: 'PLUS',
  MINUS: 'MINUS',
  STAR: 'STAR',
  SLASH: 'SLASH',
  NEWLINE: 'NEWLINE',
  EOF: 'EOF',
});

export const KEYWORDS = Object.freeze({
  let: TokenType.LET,
  be: TokenType.BE,
  say: TokenType.SAY,
  if: TokenType.IF,
  then: TokenType.THEN,
  repeat: TokenType.REPEAT,
  times: TokenType.TIMES,
  else: TokenType.ELSE,
});

export const MULTI_WORD_OPERATORS = Object.freeze({
  'is less than': TokenType.IS_LESS_THAN,
  'is greater than': TokenType.IS_GREATER_THAN,
  'is equal to': TokenType.IS_EQUAL_TO,
});

export class SpeekError extends Error {
  constructor(message, line = null) {
    super(message);
    this.name = 'SpeekError';
    this.line = line;
  }
}
