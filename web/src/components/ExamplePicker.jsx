export default function ExamplePicker({ examples, onSelect }) {
  return (
    <label className="picker">
      <span className="picker-label">Examples</span>
      <select
        value=""
        onChange={(event) => {
          const example = examples.find((e) => e.id === event.target.value);
          if (example) onSelect(example);
        }}
      >
        <option value="" disabled>
          Load an example…
        </option>
        {examples.map((example) => (
          <option key={example.id} value={example.id}>
            {example.title}
          </option>
        ))}
      </select>
    </label>
  );
}
