export const EXAMPLES = [
  {
    id: 'hello',
    title: 'Hello, Speek',
    code: `# Say something
say "Hello, World!"
`,
  },
  {
    id: 'variables',
    title: 'Variables and math',
    code: `let x be 10
let y be 20
say x + y
say x * y
say y / x
`,
  },
  {
    id: 'conditional',
    title: 'If / else',
    code: `let x be 5
let y be 10

if x is less than y then
say "x smaller"
else
say "x is not smaller"
`,
  },
  {
    id: 'loop',
    title: 'Repeat loop',
    code: `repeat 3 times
say "hello"
`,
  },
  {
    id: 'error',
    title: 'Try an error',
    code: `let x be 5
say y
`,
  },
];

export const DEFAULT_EXAMPLE = EXAMPLES[2];
