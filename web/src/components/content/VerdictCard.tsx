type Props = {
  toolName: string;
  verdict: string;
  score: number;
};

export function VerdictCard({ toolName, verdict, score }: Props) {
  return (
    <section className="verdict" aria-labelledby="verdict-heading">
      <h2 id="verdict-heading" className="verdict__title">
        Verdict: {toolName}
      </h2>
      <p className="verdict__score">
        Score <span>{score.toFixed(1)}</span> / 10
      </p>
      <p className="verdict__body">{verdict}</p>
    </section>
  );
}
