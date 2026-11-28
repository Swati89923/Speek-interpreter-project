export default function OutputConsole({ result }) {
  if (!result) {
    return <p className="empty">Press Run to execute your program.</p>;
  }

  const { output, error } = result;

  return (
    <div className="console" role="log" aria-live="polite">
      {output.map((line, index) => (
        <div key={index} className="console-line">
          <span className="console-prompt" aria-hidden="true">&gt;</span>
          {line}
        </div>
      ))}
      {error && (
        <div className="console-error" role="alert">
          <strong>
            {error.stage === 'execute' ? 'Runtime error' : 'Syntax error'}
            {error.line ? ` (line ${error.line})` : ''}
          </strong>
          <span>{error.message}</span>
        </div>
      )}
      {!error && output.length === 0 && (
        <p className="empty">The program ran but printed nothing. Use say to print.</p>
      )}
    </div>
  );
}
