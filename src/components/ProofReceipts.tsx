import { useState } from 'react';
import { X } from 'lucide-react';
import { PROOF_STATS, RECEIPT_CARDS, type ReceiptCard } from '../data/portfolio';

export function ProofReceipts() {
  const [selected, setSelected] = useState<ReceiptCard | null>(null);

  return (
    <section
      id="ac-proof"
      className="ac-band ac-off"
      data-nav-tone="light"
      data-xray="proof"
    >
      <div className="ac-xr" aria-hidden="true">
        <span className="ac-xr__k">x-ray · proof + receipts</span>
        <span className="ac-xr__v">
          Oversized stats anchor scale while tilted pinned receipt cards let readers inspect concrete project milestones.
        </span>
      </div>

      <div className="ac-wrap">
        <div className="ac-eyebrow" style={{ marginBottom: 12 }}>
          09 / proof
        </div>
        <h2 className="ac-h2">
          the clean UI is easy.
          <br />
          <span className="ac-red-txt">here&apos;s the part that matters.</span>
        </h2>

        <div className="ac-stats">
          {PROOF_STATS.map((s) => (
            <div key={s.label} className="ac-stat">
              <div className="ac-stat__val">
                {s.value}
                <span>{s.accent}</span>
              </div>
              <div className="ac-stat__label">{s.label}</div>
              <div className="ac-stat__note">{s.note}</div>
            </div>
          ))}
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'baseline', justifyContent: 'space-between', gap: 12 }}>
          <h3 className="ac-h3">
            engineering receipts<span className="ac-red-txt">.</span>
          </h3>
          <span className="ac-eyebrow">tap a receipt to read full details</span>
        </div>

        <div className="ac-receipts">
          {RECEIPT_CARDS.map((card) => (
            <button
              key={card.id}
              type="button"
              className="ac-receipt"
              data-cursor="Read ↗"
              style={{ ['--r' as string]: card.rotation }}
              onClick={() => setSelected(card)}
            >
              <div>
                <div className="ac-eyebrow" style={{ color: 'var(--red-lit)', fontSize: 10 }}>
                  {card.tag}
                </div>
                <div
                  style={{
                    fontFamily: 'var(--display)',
                    fontWeight: 800,
                    fontSize: 22,
                    lineHeight: 1.02,
                    letterSpacing: '-0.03em',
                    marginTop: 12,
                  }}
                >
                  {card.title}
                </div>
              </div>

              <div>
                <p style={{ fontSize: 13.5, lineHeight: 1.45, color: 'rgba(244,243,240,0.78)', margin: '0 0 14px' }}>
                  {card.summary}
                </p>
                <div
                  style={{
                    borderTop: '1px solid rgba(244,243,240,0.2)',
                    paddingTop: 10,
                    display: 'flex',
                    justifyContent: 'space-between',
                    fontFamily: 'var(--mono)',
                    fontSize: 10,
                    color: 'var(--mute-d)',
                  }}
                >
                  <span>{card.issuer}</span>
                  <span>{card.year}</span>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {selected && (
        <div
          className="ac-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={selected.title}
          onClick={() => setSelected(null)}
        >
          <div className="ac-modal" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="ac-modal__close"
              aria-label="Close receipt modal"
              onClick={() => setSelected(null)}
            >
              <X size={18} />
            </button>

            <div className="ac-eyebrow" style={{ color: 'var(--red)', marginBottom: 8 }}>
              {selected.tag} · {selected.year}
            </div>
            <h3 className="ac-h3" style={{ marginBottom: 10 }}>
              {selected.title}
            </h3>
            <div className="ac-tag" style={{ marginBottom: 20 }}>
              {selected.highlight} · {selected.issuer}
            </div>
            <p style={{ fontSize: 16, lineHeight: 1.65, margin: 0 }}>{selected.details}</p>
          </div>
        </div>
      )}
    </section>
  );
}
