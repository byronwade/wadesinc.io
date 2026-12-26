"use client";

import { useState } from "react";

const producerSteps = [
  {
    title: "AI Plan",
    body: "The assistant returns a typed plan of editor actions. The model does not dispatch the change itself.",
  },
  {
    title: "Current-State Guard",
    body: "The editor checks that the project, Program output, and intended layer are still current.",
  },
  {
    title: "Deterministic Editor Apply",
    body: "Only the editor dispatches a current plan, in order. Applied changes land as one undoable step.",
  },
  {
    title: "Program Output",
    body: "Live Program output stays separate from the movie timeline. A person still decides.",
  },
] as const;

const mediaSteps = [
  {
    title: "Source held",
    body: "The receiver already holds the source. A first transfer still needs that source.",
  },
  {
    title: "Recipe arrives",
    body: "A 98-byte instruction describes the global +17 brightness edit. Readers validate sizes, limits, and the full file digest.",
  },
  {
    title: "Decoder applies",
    body: "A prepared MP4 can carry the edit through the decoder's weighted prediction. The source picture stays in place.",
  },
  {
    title: "Exact result",
    body: "The working master remains untouched. This is not a claim that a first transfer avoided the source bytes.",
  },
] as const;

const subfieldSteps = [
  {
    title: "1. Primary Settling",
    body: "Compartment 1 stays quiet. This is a design description, not a measured process.",
  },
  {
    title: "2. Aeration & Lift-Out Media",
    body: "Air and lift-out media work in compartment 2. The combined unit is shown as sectional modules, still in progress.",
  },
  {
    title: "3. Gravity UV Chamber",
    body: "Gravity UV sits before the pump. No verified disinfection result is published.",
  },
  {
    title: "4. Dosing & Reporting",
    body: "The wall station shows what is due. The property service record is a feature in development, not available today.",
  },
] as const;

export function ProducerStepper() {
  return (
    <Stepper
      label="Typed-plan verification gate"
      steps={producerSteps}
      note="System description only. No benchmark results, user studies, or outside evaluations have been published."
    />
  );
}

export function MediaRecipeStepper() {
  return (
    <Stepper
      label="98-byte recipe path"
      steps={mediaSteps}
      note="Experimental. The receiver already held the source. This is not a network-savings claim."
    />
  );
}

export function SubfieldStepper() {
  return (
    <Stepper
      label="Four-stage concept"
      steps={subfieldSteps}
      note="Untested development preview. Not a released treatment train."
    />
  );
}

function Stepper({
  label,
  steps,
  note,
}: {
  label: string;
  steps: readonly { title: string; body: string }[];
  note: string;
}) {
  const [index, setIndex] = useState(0);
  const step = steps[index];

  return (
    <div className="stepper">
      <p className="recipe-kicker">{label}</p>
      <ol className="stepper-track">
        {steps.map((item, itemIndex) => (
          <li key={item.title}>
            <button
              type="button"
              className={
                itemIndex === index ? "filter-chip is-current" : "filter-chip"
              }
              aria-pressed={itemIndex === index}
              onClick={() => setIndex(itemIndex)}
            >
              {item.title}
            </button>
          </li>
        ))}
      </ol>
      <div className="stepper-panel">
        <p className="stepper-title">{step.title}</p>
        <p>{step.body}</p>
      </div>
      <div className="stepper-nav">
        <button
          type="button"
          className="quiet"
          disabled={index === 0}
          onClick={() => setIndex((value) => Math.max(0, value - 1))}
        >
          Previous
        </button>
        <button
          type="button"
          className="quiet"
          disabled={index === steps.length - 1}
          onClick={() =>
            setIndex((value) => Math.min(steps.length - 1, value + 1))
          }
        >
          Next
        </button>
      </div>
      <p className="recipe-note">{note}</p>
    </div>
  );
}
