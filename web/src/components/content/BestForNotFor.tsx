type Props = {
  forItems: string[];
  notForItems: string[];
};

export function BestForNotFor({ forItems, notForItems }: Props) {
  return (
    <div className="best-for">
      <section aria-labelledby="best-for-heading">
        <h3 id="best-for-heading">Best for</h3>
        <ul>
          {forItems.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </section>
      <section aria-labelledby="not-for-heading">
        <h3 id="not-for-heading">Not for</h3>
        <ul>
          {notForItems.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </section>
    </div>
  );
}
