function describe(node) {
  switch (node.type) {
    case 'Number':
      return `Number ${node.value}`;
    case 'String':
      return `String "${node.value}"`;
    case 'Variable':
      return `Variable ${node.name}`;
    case 'Binary':
      return `Binary (${node.op})`;
    case 'Assign':
      return `Assign ${node.name}`;
    case 'Repeat':
      return `Repeat ${node.count} times`;
    default:
      return node.type;
  }
}

function children(node) {
  switch (node.type) {
    case 'Binary':
      return [{ label: 'left', nodes: [node.left] }, { label: 'right', nodes: [node.right] }];
    case 'Assign':
    case 'Print':
      return [{ label: 'value', nodes: [node.expr] }];
    case 'If':
      return [
        { label: 'condition', nodes: [node.condition] },
        { label: 'then', nodes: node.thenBody },
        ...(node.elseBody.length ? [{ label: 'else', nodes: node.elseBody }] : []),
      ];
    case 'Repeat':
      return [{ label: 'body', nodes: node.body }];
    default:
      return [];
  }
}

function AstNode({ node }) {
  const groups = children(node);
  return (
    <li>
      <span className="ast-node">{describe(node)}</span>
      {groups.length > 0 && (
        <ul>
          {groups.map((group) => (
            <li key={group.label}>
              <span className="ast-label">{group.label}</span>
              <ul>
                {group.nodes.map((child, index) => (
                  <AstNode key={index} node={child} />
                ))}
              </ul>
            </li>
          ))}
        </ul>
      )}
    </li>
  );
}

export default function AstView({ ast }) {
  if (ast.length === 0) {
    return <p className="empty">No syntax tree yet. Run a valid program to see it.</p>;
  }
  return (
    <ul className="ast">
      <li>
        <span className="ast-node">Program</span>
        <ul>
          {ast.map((node, index) => (
            <AstNode key={index} node={node} />
          ))}
        </ul>
      </li>
    </ul>
  );
}
