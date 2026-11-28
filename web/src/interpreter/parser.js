import { SpeekError, TokenType } from './tokenTypes.js';

const COMPARISONS = [
  TokenType.IS_GREATER_THAN,
  TokenType.IS_LESS_THAN,
  TokenType.IS_EQUAL_TO,
];

/**
 * Builds an AST (plain objects) from tokens. Follows speek.Parser, including
 * its block rules: an `if` / `repeat` body runs until `else` or end of file.
 */
export function parse(tokens) {
  let pos = 0;

  const peek = () => tokens[Math.min(pos, tokens.length - 1)];
  const isAtEnd = () => pos >= tokens.length || peek().type === TokenType.EOF;
  const advance = () => tokens[pos++];

  const skipNewlines = () => {
    while (!isAtEnd() && peek().type === TokenType.NEWLINE) pos++;
  };

  const expect = (type, message) => {
    const t = peek();
    if (t.type !== type) {
      throw new SpeekError(`${message} but found ${t.type} at line ${t.line}`, t.line);
    }
    return advance();
  };

  const match = (...types) => {
    if (!isAtEnd() && types.includes(peek().type)) {
      advance();
      return true;
    }
    return false;
  };

  const binaryLevel = (next, ...operators) => () => {
    let left = next();
    while (match(...operators)) {
      const op = tokens[pos - 1].value;
      left = { type: 'Binary', op, left, right: next() };
    }
    return left;
  };

  const parsePrimary = () => {
    const t = peek();
    switch (t.type) {
      case TokenType.NUMBER:
        advance();
        return { type: 'Number', value: t.value };
      case TokenType.STRING:
        advance();
        return { type: 'String', value: t.value };
      case TokenType.IDENTIFIER:
        advance();
        return { type: 'Variable', name: t.value };
      default:
        throw new SpeekError(
          `Line ${t.line} : Expected number / string / variable`,
          t.line,
        );
    }
  };

  const parseTerm = binaryLevel(parsePrimary, TokenType.STAR, TokenType.SLASH);
  const parseExpression = binaryLevel(parseTerm, TokenType.PLUS, TokenType.MINUS);
  const parseComparison = binaryLevel(parseExpression, ...COMPARISONS);

  const parseBlock = (stopAtElse) => {
    const body = [];
    skipNewlines();
    while (!isAtEnd() && !(stopAtElse && peek().type === TokenType.ELSE)) {
      body.push(parseInstruction());
      skipNewlines();
    }
    return body;
  };

  const parseAssign = () => {
    advance();
    const name = expect(TokenType.IDENTIFIER, 'Expected variable name');
    expect(TokenType.BE, "Expected 'be'");
    return { type: 'Assign', name: name.value, expr: parseComparison() };
  };

  const parsePrint = () => {
    advance();
    return { type: 'Print', expr: parseComparison() };
  };

  const parseIf = () => {
    advance();
    const condition = parseComparison();
    expect(TokenType.THEN, "Expected 'then'");

    const thenBody = parseBlock(true);
    let elseBody = [];
    if (!isAtEnd() && peek().type === TokenType.ELSE) {
      advance();
      elseBody = parseBlock(false);
    }
    return { type: 'If', condition, thenBody, elseBody };
  };

  const parseRepeat = () => {
    advance();
    const num = expect(TokenType.NUMBER, 'Expected number after repeat');
    expect(TokenType.TIMES, "Expected 'times'");
    return { type: 'Repeat', count: Math.trunc(num.value), body: parseBlock(false) };
  };

  function parseInstruction() {
    const t = peek();
    switch (t.type) {
      case TokenType.LET:
        return parseAssign();
      case TokenType.SAY:
        return parsePrint();
      case TokenType.IF:
        return parseIf();
      case TokenType.REPEAT:
        return parseRepeat();
      default:
        throw new SpeekError(`Unknown instruction at line ${t.line}`, t.line);
    }
  }

  const program = [];
  while (!isAtEnd()) {
    skipNewlines();
    if (isAtEnd()) break;
    program.push(parseInstruction());
  }
  return program;
}
