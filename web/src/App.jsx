import { useState } from 'react';
import CodeEditor from './components/CodeEditor.jsx';
import ExamplePicker from './components/ExamplePicker.jsx';
import Footer from './components/Footer.jsx';
import Header from './components/Header.jsx';
import InspectorTabs from './components/InspectorTabs.jsx';
import { DEFAULT_EXAMPLE, EXAMPLES } from './data/examples.js';
import { useTheme } from './hooks/useTheme.js';
import { interpret } from './interpreter/index.js';

export default function App() {
  const [theme, toggleTheme] = useTheme();
  const [source, setSource] = useState(DEFAULT_EXAMPLE.code);
  const [result, setResult] = useState(() => interpret(DEFAULT_EXAMPLE.code));

  const run = () => setResult(interpret(source));

  const loadExample = (example) => {
    setSource(example.code);
    setResult(interpret(example.code));
  };

  return (
    <div className="app">
      <Header theme={theme} onToggleTheme={toggleTheme} />
      <main className="workspace">
        <section className="panel" aria-label="Editor">
          <div className="panel-bar">
            <ExamplePicker examples={EXAMPLES} onSelect={loadExample} />
            <button type="button" className="btn btn-primary" onClick={run}>
              Run
            </button>
          </div>
          <CodeEditor
            value={source}
            onChange={setSource}
            onRun={run}
            errorLine={result?.error?.line ?? null}
          />
        </section>
        <InspectorTabs result={result} />
      </main>
      <Footer />
    </div>
  );
}
