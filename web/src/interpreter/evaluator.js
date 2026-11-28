import { SpeekError } from './tokenTypes.js';

export const MAX_OUTPUT_LINES = 10000;

/** Formats a value the way Java's System.out.println prints it. */
export function formatValue(value) {
  if (typeof value === 'number') {
    if (Number.isInteger(value) && Math.abs(value) < 1e7) return value.toFixed(1);
    return String(value);
  }
  return String(value);
}

function evaluate(node, env) {
  switch (node.type) {
    case 'Number':
    case 'String':
      return node.value;
    case 'Variable':
      if (!env.has(node.name)) {
        throw new SpeekError(`Variable not defined: ${node.name}`);
      }
      return env.get(node.name);
    case 'Binary': {
      const l = evaluate(node.left, env);
      const r = evaluate(node.right, env);
      if (typeof l === 'number' && typeof r === 'number') {
        switch (node.op) {
          case '+': return l + r;
          case '-': return l - r;
          case '*': return l * r;
          case '/': return l / r;
          case 'is greater than': return l > r;
          case 'is less than': return l < r;
          case 'is equal to': return l === r;
        }
      }
      throw new SpeekError(`Invalid operation: ${node.op}`);
    }
    default:
      throw new SpeekError(`Unknown expression: ${node.type}`);
  }
}

function execute(node, env, output) {
  switch (node.type) {
    case 'Assign':
      env.set(node.name, evaluate(node.expr, env));
      break;
    case 'Print':
      if (output.length >= MAX_OUTPUT_LINES) {
        throw new SpeekError(`Output limit of ${MAX_OUTPUT_LINES} lines exceeded`);
      }
      output.push(formatValue(evaluate(node.expr, env)));
      break;
    case 'If': {
      const result = evaluate(node.condition, env);
      if (typeof result !== 'boolean') {
        throw new SpeekError('If condition must compare two values');
      }
      for (const inst of result ? node.thenBody : node.elseBody) {
        execute(inst, env, output);
      }
      break;
    }
    case 'Repeat':
      for (let i = 0; i < node.count; i++) {
        for (const inst of node.body) execute(inst, env, output);
      }
      break;
    default:
      throw new SpeekError(`Unknown instruction: ${node.type}`);
  }
}

/** Runs a parsed program and returns { output, variables }. */
export function run(program) {
  const env = new Map();
  const output = [];
  try {
    for (const inst of program) execute(inst, env, output);
  } catch (error) {
    error.output = output;
    throw error;
  }
  return { output, variables: Object.fromEntries(env) };
}
