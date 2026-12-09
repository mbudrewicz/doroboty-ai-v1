import { useState } from "react";
import { RecordSheet } from "@/components/record-sheet";
import { Button } from "@/components/ui/button";
import { CvAttachment } from "@/features/prototype/cv-attachment";
import { questions, requirements, type ComparisonCase } from "./cases";

export const sideBySide = {
  id: "kolumny",
  label: "Obok siebie",
  description: "Wiadomość, CV i dodatkowe odpowiedzi obok wymagań oferty.",
} as const;

export const initialView = {
  id: "poczatkowy",
  label: "Widok początkowy",
  description: "Wiadomość kandydata i CV, jak przed pierwszą oceną.",
} as const;

export const layouts = [initialView, sideBySide] as const;

export type Layout = (typeof layouts)[number]["id"];

function Requirements() {
  return (
    <ol className="lead-requirements">
      {requirements.map(({ title, description }) => (
        <li key={title}>
          <strong>{title}</strong>
          <p>{description}</p>
        </li>
      ))}
    </ol>
  );
}

function Answers({ candidate }: { candidate: ComparisonCase }) {
  return (
    <section className="lead-answers" aria-labelledby="lead-answers-title">
      <h3 id="lead-answers-title">Dodatkowe odpowiedzi kandydata</h3>
      <dl>
        {candidate.answers.map((answer, index) => (
          <div key={questions[index]}>
            <dt>{questions[index]}</dt>
            <dd>{answer}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

export function ComparisonMaterials({
  candidate,
  layout,
}: {
  candidate: ComparisonCase;
  layout: Layout;
}) {
  const [cvPreview, setCvPreview] = useState(false);
  return (
    <RecordSheet
      label="Materiały do oceny"
      sections={[]}
      reading={
        <div className="lead-materials">
          <section className="lead-base-materials" aria-labelledby="lead-base-materials-title">
            <h3 id="lead-base-materials-title">O kandydacie</h3>
            <div className="candidate-answer-bubble lead-message">
              <strong>Wiadomość kandydata</strong>
              <p>{candidate.message}</p>
            </div>
            <div className="candidate-review-cv">
              <h4>Załączone CV</h4>
              <CvAttachment
                candidateId={candidate.id}
                fallbackText={candidate.cv}
                layout="row"
                preview={cvPreview}
                textDownloadFilename={`CV-${candidate.id}.txt`}
                previewControl={
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    aria-expanded={cvPreview}
                    aria-controls={`cv-text-${candidate.id}`}
                    onClick={() => setCvPreview(!cvPreview)}
                  >
                    {cvPreview ? "Ukryj podgląd CV" : "Pokaż podgląd CV"}
                  </Button>
                }
              />
            </div>
          </section>
          {layout === sideBySide.id && (
            <div className="lead-materials-kolumny">
              <section className="lead-offer" aria-labelledby="lead-requirements-title">
                <h3 id="lead-requirements-title">Wymagania oferty</h3>
                <Requirements />
              </section>
              <Answers candidate={candidate} />
            </div>
          )}
        </div>
      }
    />
  );
}
