import { describe, expect, it } from 'vitest';
import { interpret } from './index.js';
import { tokenize } from './tokenizer.js';

const say = (source) => interpret(source).output;

describe('tokenizer', () => {
  it('reads multi-word comparison operators as one token', () => {
    const types = tokenize('x is less than y').map((t) => t.type);
    expect(types).toEqual(['IDENTIFIER', 'IS_LESS_THAN', 'IDENTIFIER', 'EOF']);
  });

  it('keeps "is" as an identifier when it is not an operator', () => {
    const types = tokenize('is cool').map((t) => t.type);
    expect(types).toEqual(['IDENTIFIER', 'IDENTIFIER', 'EOF']);
  });

  it('skips comments and tracks line numbers', () => {
    const tokens = tokenize('# note\nsay 1');
    expect(tokens.find((t) => t.type === 'SAY').line).toBe(2);
  });

  it('rejects unknown characters with a line number', () => {
    expect(interpret('say 1\nsay @').error).toMatchObject({ line: 2 });
  });

  it('rejects unterminated strings', () => {
    expect(interpret('say "oops').error.message).toMatch(/String not closed/);
  });
});

describe('interpreter (parity with the Java implementation)', () => {
  it('prints numbers the way Java prints doubles', () => {
    expect(say('let x be 10\nlet y be 20\nsay x + y')).toEqual(['30.0']);
    expect(say('say 7 / 2')).toEqual(['3.5']);
  });

  it('respects operator precedence', () => {
    expect(say('say 2 + 3 * 4')).toEqual(['14.0']);
  });

  it('runs the conditional example', () => {
    const code = 'let x be 5\nlet y be 10\nif x is less than y then\nsay "x smaller"';
    expect(say(code)).toEqual(['x smaller']);
  });

  it('runs the else branch', () => {
    const code = 'let x be 9\nif x is less than 3 then\nsay "small"\nelse\nsay "big"';
    expect(say(code)).toEqual(['big']);
  });

  it('repeats a block', () => {
    expect(say('repeat 3 times\nsay "hello"')).toEqual(['hello', 'hello', 'hello']);
  });

  it('prints comparison results as booleans', () => {
    expect(say('say 1 is equal to 1')).toEqual(['true']);
  });
});

describe('errors', () => {
  it('reports undefined variables and keeps earlier output', () => {
    const result = interpret('say "before"\nsay missing');
    expect(result.output).toEqual(['before']);
    expect(result.error.message).toBe('Variable not defined: missing');
  });

  it('reports unknown instructions with a line number', () => {
    expect(interpret('say 1\nend').error).toMatchObject({ line: 2, stage: 'parse' });
  });

  it('rejects arithmetic on strings', () => {
    expect(interpret('say "a" + 1').error.message).toBe('Invalid operation: +');
  });

  it('stops runaway output', () => {
    const result = interpret('repeat 1000000 times\nsay "x"');
    expect(result.error.message).toMatch(/Output limit/);
  });
});
