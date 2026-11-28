import { run } from './evaluator.js';
import { parse } from './parser.js';
import { tokenize } from './tokenizer.js';

export { formatValue } from './evaluator.js';
export { SpeekError, TokenType } from './tokenTypes.js';

/**
 * Runs the full pipeline and reports how far it got, so the UI can show
 * tokens and the AST even when a later stage fails.
 */
export function interpret(source) {
  const result = {
    tokens: [],
    ast: [],
    output: [],
    variables: {},
    error: null,
    stage: 'tokenize',
  };

  try {
    result.tokens = tokenize(source);
    result.stage = 'parse';
    result.ast = parse(result.tokens);
    result.stage = 'execute';
    const { output, variables } = run(result.ast);
    result.output = output;
    result.variables = variables;
    result.stage = 'done';
  } catch (error) {
    result.output = error.output ?? [];
    result.error = { message: error.message, line: error.line ?? null, stage: result.stage };
  }
  return result;
}
