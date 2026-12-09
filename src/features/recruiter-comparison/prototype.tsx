import { useLayoutEffect, useRef, useState, type FormEvent } from "react";
import { useSearchParams } from "react-router";
import { ArrowUpRight, Columns2, FileText } from "lucide-react";
import { BackLink } from "@/components/back-link";
import { ConfirmDialog } from "@/components/confirm-dialog";
import { RecordSheet } from "@/components/record-sheet";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { cases, companyName, orders, roleTitle } from "./cases";
import { ComparisonMaterials, initialView, layouts, sideBySide, type Layout } from "./materials";
import "./prototype.css";

export const comparisonPath = "/app/kandydaci/prototyp/porownanie-lead";
const layoutIcons = [FileText, Columns2];
const decisions = [
  { value: "invite", label: "Zaproś" },
  { value: "hold", label: "Wstrzymaj decyzję" },
  { value: "decline", label: "Nie zapraszaj" },
] as const;
const protocolRevision = 4;

type Choice = (typeof decisions)[number];
type Observation = {
  caseId: string;
  layout: Layout;
  decision: Choice["value"] | null;
  note: string;
  status: "completed" | "skipped" | "interrupted";
};
type SessionConfig = { participant: string; order: number };

function downloadObservations(config: SessionConfig, observations: Observation[]) {
  const payload = {
    experiment: "E-LEAD-03",
    protocolRevision,
    participant: config.participant,
    sequence: config.order + 1,
    treatment: sideBySide.id,
    plannedCases: cases.length,
    observations,
  };
  const url = URL.createObjectURL(
    new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" }),
  );
  const link = document.createElement("a");
  link.href = url;
  link.download = `E-LEAD-03-r${protocolRevision}-${config.participant}.json`;
  link.click();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export function RecruiterComparisonPrototype() {
  const [params, setParams] = useSearchParams();
  const [setup, setSetup] = useState(false);
  const [config, setConfig] = useState<SessionConfig | null>(null);
  const setupHeading = useRef<HTMLHeadingElement>(null);
  const setupTrigger = useRef<HTMLButtonElement>(null);
  const restorePreviewFocus = useRef(false);
  const previewLayout = layouts.find((layout) => layout.id === params.get("uklad")) ?? sideBySide;

  useLayoutEffect(() => {
    if (setup) setupHeading.current?.focus();
    else if (restorePreviewFocus.current) {
      setupTrigger.current?.focus();
      restorePreviewFocus.current = false;
    }
  }, [setup]);

  if (config) {
    return (
      <ComparisonSession
        config={config}
        onExit={() => {
          setConfig(null);
          setSetup(false);
        }}
      />
    );
  }

  function start(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    setConfig({
      participant: String(form.get("participant")),
      order: Number(form.get("order")),
    });
  }

  if (setup) {
    return (
      <article className="recruiting-record lead-comparison">
        <header className="recruiting-header lead-comparison-header">
          <h1 ref={setupHeading} tabIndex={-1}>
            Ustawienia sesji testowej
          </h1>
        </header>
        <RecordSheet
          label="Parametry sesji"
          sections={[]}
          reading={
            <form className="lead-form" onSubmit={start}>
              <p>
                Dwa zgłoszenia pokażą wiadomość i CV. Przy dwóch pozostałych rekruter zobaczy też
                dodatkowe odpowiedzi obok wymagań oferty.
              </p>
              <div className="lead-form-fields">
                <label className="field">
                  Kod uczestnika
                  <Input name="participant" defaultValue="P01" pattern="P[0-9]{2,3}" required />
                  <small>Wpisz kod, np. P01.</small>
                </label>
                <label className="field">
                  Kolejność zgłoszeń
                  <select className="native-select" name="order" defaultValue="0">
                    {orders.map((_, index) => (
                      <option value={index} key={index}>
                        {index + 1}
                      </option>
                    ))}
                  </select>
                </label>
              </div>
              <div className="record-actions">
                <Button type="submit">Rozpocznij sesję</Button>
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => {
                    restorePreviewFocus.current = true;
                    setSetup(false);
                  }}
                >
                  Anuluj
                </Button>
              </div>
            </form>
          }
        />
      </article>
    );
  }

  return (
    <article className="recruiting-record lead-comparison">
      <header className="recruiting-header lead-comparison-header">
        <BackLink to="/app/kandydaci">Kandydaci</BackLink>
        <h1>Porównanie zgłoszenia z ofertą</h1>
        <p>Sprawdź, jakie materiały rekruter zobaczy przed pierwszą decyzją w każdym widoku.</p>
      </header>
      <section className="lead-layout-preview" aria-labelledby="lead-layout-title">
        <h2 id="lead-layout-title">Warianty widoku</h2>
        <div className="lead-layout-options" role="group" aria-labelledby="lead-layout-title">
          {layouts.map(({ id, label, description }, index) => {
            const Icon = layoutIcons[index];
            return (
              <Button
                key={id}
                type="button"
                variant="outline"
                aria-pressed={id === previewLayout.id}
                aria-labelledby={`lead-layout-label-${id}`}
                aria-describedby={`lead-layout-${id}`}
                className="lead-layout-option"
                onClick={() => setParams({ uklad: id }, { replace: true })}
              >
                <Icon aria-hidden="true" />
                <span>
                  <strong id={`lead-layout-label-${id}`}>{label}</strong>
                  <span id={`lead-layout-${id}`}>{description}</span>
                </span>
              </Button>
            );
          })}
        </div>
      </section>
      <div className="lead-preview-heading">
        <div>
          <h2>{cases[0].name}</h2>
          <p>
            {roleTitle} · {companyName}
          </p>
        </div>
        <Button ref={setupTrigger} type="button" onClick={() => setSetup(true)}>
          Przygotuj sesję testową <ArrowUpRight aria-hidden="true" />
        </Button>
      </div>
      <ComparisonMaterials candidate={cases[0]} layout={previewLayout.id} />
    </article>
  );
}

function ComparisonSession({ config, onExit }: { config: SessionConfig; onExit: () => void }) {
  const [observations, setObservations] = useState<Observation[]>([]);
  const [finished, setFinished] = useState(false);
  const [confirmEnd, setConfirmEnd] = useState(false);
  const [choice, setChoice] = useState<Choice | null>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  const reviewHeading = useRef<HTMLHeadingElement>(null);
  const noteInput = useRef<HTMLTextAreaElement>(null);
  const step = orders[config.order][observations.length];
  const layout = step?.treatment ? sideBySide.id : initialView.id;

  useLayoutEffect(() => {
    heading.current?.focus();
  }, [observations.length, finished]);

  useLayoutEffect(() => {
    if (choice) reviewHeading.current?.focus();
  }, [choice]);

  function validateNote() {
    const input = noteInput.current;
    if (!input) return false;
    input.setCustomValidity(input.value.trim() ? "" : "Wpisz notatkę do decyzji.");
    return input.reportValidity();
  }

  function record(status: Observation["status"]) {
    setObservations([
      ...observations,
      {
        caseId: step.candidate.id,
        layout,
        decision: choice?.value ?? null,
        note: noteInput.current?.value.trim() ?? "",
        status,
      },
    ]);
    setChoice(null);
    setConfirmEnd(false);
    if (status === "interrupted" || observations.length + 1 === cases.length) setFinished(true);
  }

  return (
    <article className="recruiting-record lead-comparison">
      <header className="recruiting-header lead-comparison-header">
        <p className="lead-case-position">
          {finished ? "Sesja testowa" : `Zgłoszenie ${observations.length + 1} z ${cases.length}`}
        </p>
        <h1 ref={heading} tabIndex={-1}>
          {finished ? "Koniec sesji" : step.candidate.name}
        </h1>
        {!finished && (
          <p>
            {roleTitle} · {companyName}
          </p>
        )}
      </header>
      {finished ? (
        <RecordSheet
          label="Obserwacje z sesji"
          sections={[]}
          reading={
            <div className="lead-form">
              <h3>Obserwacje z sesji</h3>
              <p>
                Pokazane zgłoszenia: {observations.length} z {cases.length}. Pobierz zapis przed
                powrotem do podglądu.
              </p>
              <div className="record-actions">
                <Button type="button" onClick={() => downloadObservations(config, observations)}>
                  Pobierz obserwacje
                </Button>
                <Button type="button" variant="outline" onClick={() => setConfirmEnd(true)}>
                  Wróć do wariantów
                </Button>
              </div>
            </div>
          }
        />
      ) : (
        <>
          <ComparisonMaterials key={step.candidate.id} candidate={step.candidate} layout={layout} />
          <RecordSheet
            label="Decyzja o zaproszeniu"
            sections={[]}
            reading={
              <>
                <h3 ref={reviewHeading} tabIndex={-1}>
                  {choice
                    ? `Zapisana decyzja: ${choice.label}`
                    : "Czy zapraszasz na pierwszą rozmowę?"}
                </h3>
                {choice ? (
                  <form
                    className="lead-form"
                    onSubmit={(event) => {
                      event.preventDefault();
                      if (validateNote()) record("completed");
                    }}
                  >
                    <label className="field">
                      Notatka do decyzji (wymagana)
                      <Textarea
                        ref={noteInput}
                        rows={3}
                        maxLength={1600}
                        required
                        onInput={(event) => event.currentTarget.setCustomValidity("")}
                        placeholder="Co wpłynęło na decyzję? Jakiej informacji Ci brakowało?"
                      />
                    </label>
                    <Button type="submit">
                      {observations.length + 1 === cases.length
                        ? "Zakończ sesję"
                        : "Następne zgłoszenie"}
                    </Button>
                  </form>
                ) : (
                  <div className="record-actions">
                    {decisions.map((decision) => (
                      <Button
                        key={decision.value}
                        type="button"
                        variant="outline"
                        onClick={() => setChoice(decision)}
                      >
                        {decision.label}
                      </Button>
                    ))}
                  </div>
                )}
              </>
            }
          />
          <div className="record-actions">
            {!choice && (
              <Button type="button" variant="ghost" onClick={() => record("skipped")}>
                Pomiń zgłoszenie
              </Button>
            )}
            <Button
              type="button"
              variant="ghost"
              onClick={() => {
                if (!choice || validateNote()) setConfirmEnd(true);
              }}
            >
              Zakończ wcześniej
            </Button>
          </div>
          <p className="record-caption">
            Zapis sesji pobierzesz po zakończeniu. Pozostań w tej karcie do końca.
          </p>
        </>
      )}
      <ConfirmDialog
        open={confirmEnd}
        onOpenChange={setConfirmEnd}
        title={finished ? "Wrócić do wariantów?" : "Zakończyć sesję wcześniej?"}
        description={
          finished
            ? "Pobierz obserwacje przed opuszczeniem tej sesji."
            : "Pobierzesz dotychczasowe obserwacje. Otwarte zgłoszenie zostanie oznaczone jako przerwane."
        }
        label={finished ? "Wróć do wariantów" : "Zakończ sesję"}
        onConfirm={finished ? onExit : () => record("interrupted")}
        pending={false}
      />
    </article>
  );
}
