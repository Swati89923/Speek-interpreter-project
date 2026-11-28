import { useState } from 'react';
import AstView from './AstView.jsx';
import OutputConsole from './OutputConsole.jsx';
import TokenTable from './TokenTable.jsx';
import VariablesPanel from './VariablesPanel.jsx';

const TABS = [
  { id: 'output', label: 'Output' },
  { id: 'tokens', label: 'Tokens' },
  { id: 'ast', label: 'Syntax tree' },
  { id: 'variables', label: 'Variables' },
];

export default function InspectorTabs({ result }) {
  const [active, setActive] = useState('output');

  return (
    <section className="panel inspector" aria-label="Results">
      <div className="tabs" role="tablist">
        {TABS.map((tab) => (
          <button
            key={tab.id}
            type="button"
            role="tab"
            id={`tab-${tab.id}`}
            aria-selected={active === tab.id}
            aria-controls={`panel-${tab.id}`}
            className={active === tab.id ? 'tab tab-active' : 'tab'}
            onClick={() => setActive(tab.id)}
          >
            {tab.label}
          </button>
        ))}
      </div>
      <div
        className="tab-body"
        role="tabpanel"
        id={`panel-${active}`}
        aria-labelledby={`tab-${active}`}
      >
        {active === 'output' && <OutputConsole result={result} />}
        {active === 'tokens' && <TokenTable tokens={result?.tokens ?? []} />}
        {active === 'ast' && <AstView ast={result?.ast ?? []} />}
        {active === 'variables' && <VariablesPanel variables={result?.variables ?? {}} />}
      </div>
    </section>
  );
}
