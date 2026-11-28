import { formatValue } from '../interpreter/index.js';

export default function VariablesPanel({ variables }) {
  const entries = Object.entries(variables);

  if (entries.length === 0) {
    return <p className="empty">No variables. Declare one with let x be 5.</p>;
  }

  return (
    <div className="table-wrap">
      <table className="table">
        <thead>
          <tr>
            <th scope="col">Name</th>
            <th scope="col">Value</th>
          </tr>
        </thead>
        <tbody>
          {entries.map(([name, value]) => (
            <tr key={name}>
              <td className="mono">{name}</td>
              <td className="mono">{formatValue(value)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
