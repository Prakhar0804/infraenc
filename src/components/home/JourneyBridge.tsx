const JOURNEY_STEPS = [
  { num: '01', title: 'Scope', detail: 'Fixed quote' },
  { num: '02', title: 'Read-only access', detail: 'NDA + IAM' },
  { num: '03', title: 'Review', detail: '4-pillar scan' },
  { num: '04', title: 'Report', detail: '5-part PDF' },
];

export function JourneyBridge() {
  return (
    <section aria-label="Audit journey" className="bg-light px-5 pb-10 sm:px-8 lg:px-12">
      <div className="relative z-20 mx-auto -mt-12 max-w-[1160px] rounded-[20px] border border-light-border bg-white p-5 shadow-xl sm:p-7">
        <div className="relative grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-4">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-4 right-16 left-16 hidden h-px bg-light-border lg:block"
          />

          {JOURNEY_STEPS.map((step) => (
            <div key={step.num} className="relative flex items-start gap-3.5 lg:flex-col lg:items-start lg:gap-2.5">
              <span className="relative z-10 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-cyan-border bg-cyan-tint font-mono text-xs font-bold text-cyan-ink">
                {step.num}
              </span>
              <div>
                <p className="font-heading text-sm font-bold text-dark">
                  {step.title}
                </p>
                <p className="mt-0.5 text-xs text-ink-secondary">
                  {step.detail}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
