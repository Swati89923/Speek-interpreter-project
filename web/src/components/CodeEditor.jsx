import { useRef } from 'react';

export default function CodeEditor({ value, onChange, onRun, errorLine }) {
  const gutterRef = useRef(null);
  const lineCount = value.split('\n').length;

  const syncScroll = (event) => {
    if (gutterRef.current) gutterRef.current.scrollTop = event.target.scrollTop;
  };

  const handleKeyDown = (event) => {
    if ((event.ctrlKey || event.metaKey) && event.key === 'Enter') {
      event.preventDefault();
      onRun();
    }
  };

  return (
    <div className="editor">
      <div className="editor-gutter" ref={gutterRef} aria-hidden="true">
        {Array.from({ length: lineCount }, (_, i) => (
          <div key={i} className={i + 1 === errorLine ? 'gutter-line gutter-error' : 'gutter-line'}>
            {i + 1}
          </div>
        ))}
      </div>
      <textarea
        className="editor-input"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        onScroll={syncScroll}
        onKeyDown={handleKeyDown}
        spellCheck={false}
        autoCapitalize="off"
        autoCorrect="off"
        wrap="off"
        aria-label="Speek source code"
      />
    </div>
  );
}
