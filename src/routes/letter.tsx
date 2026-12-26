import { createFileRoute } from "@tanstack/react-router";
import { LetterPlate } from "@/components/illustrations/LetterPlate";
import { letter } from "@/lib/letter";

export const Route = createFileRoute("/letter")({
  head: () => ({
    meta: [
      { title: "Letter · Wade's Inc." },
      {
        name: "description",
        content:
          "A letter from Byron Wade on why Wade's Inc. exists, and how the trade work and the applied research fit together.",
      },
    ],
  }),
  component: LetterPage,
});

function LetterPage() {
  return (
    <article className="letter-wrap letter">
      <div className="letter-sheet">
        <div className="letter-plate">
          <LetterPlate />
        </div>
        <h1>{letter.title}</h1>
        <p className="letter-date">{letter.dateLabel}</p>
        {letter.paragraphs.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
        <h2>{letter.close}</h2>
        <ul className="aims">
          {letter.aims.map((aim) => (
            <li key={aim}>{aim}</li>
          ))}
        </ul>
        <p className="signature">
          <strong>{letter.signature}</strong>
          {letter.role}
        </p>
      </div>
    </article>
  );
}
