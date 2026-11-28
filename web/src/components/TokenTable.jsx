export default function TokenTable({ tokens }) {
  const visible = tokens.filter((token) => token.type !== 'NEWLINE');

  if (visible.length === 0) {
    return <p className="empty">No tokens yet. Run a program to see them.</p>;
  }

  return (
    <div className="table-wrap">
      <table className="table">
        <thead>
          <tr>
            <th scope="col">Line</th>
            <th scope="col">Type</th>
            <th scope="col">Value</th>
          </tr>
        </thead>
        <tbody>
          {visible.map((token, index) => (
            <tr key={index}>
              <td>{token.line}</td>
              <td>
                <span className="chip">{token.type}</span>
              </td>
              <td className="mono">{String(token.value)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
