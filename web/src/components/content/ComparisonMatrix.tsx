type Props = {
  tools: string[];
  rows: { attribute: string; values: string[] }[];
};

export function ComparisonMatrix({ tools, rows }: Props) {
  return (
    <div className="comparison-matrix" role="region" aria-label="Comparison matrix">
      <table>
        <thead>
          <tr>
            <th scope="col">Attribute</th>
            {tools.map((tool) => (
              <th key={tool} scope="col">
                {tool}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.attribute}>
              <th scope="row">{row.attribute}</th>
              {row.values.map((value, idx) => (
                <td key={`${row.attribute}-${idx}`}>{value}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
