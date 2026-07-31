type Props = {
  pros: string[];
  cons: string[];
};

export function ProsCons({ pros, cons }: Props) {
  return (
    <div className="pros-cons">
      <section aria-labelledby="pros-heading">
        <h3 id="pros-heading">Pros</h3>
        <ul>
          {pros.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </section>
      <section aria-labelledby="cons-heading">
        <h3 id="cons-heading">Cons</h3>
        <ul>
          {cons.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </section>
    </div>
  );
}
