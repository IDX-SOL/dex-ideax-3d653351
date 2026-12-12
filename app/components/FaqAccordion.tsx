import { useCallback, useId, useState, type ReactNode } from "react";
import "@/styles/home-faq.css";

export type FaqItem = {
  question: string;
  answer: ReactNode;
};

type Props = {
  items: FaqItem[];
  className?: string;
};

export function FaqAccordion({ items, className }: Props) {
  const baseId = useId();
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggle = useCallback((index: number) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  }, []);

  return (
    <div
      className={["ex-home-faq__list", className].filter(Boolean).join(" ")}
      role="list"
    >
      {items.map((faq, index) => {
        const open = openIndex === index;
        const qId = `${baseId}-q-${index}`;
        const aId = `${baseId}-a-${index}`;
        return (
          <article
            key={faq.question}
            className={`ex-home-faq__card${open ? " is-open" : ""}`}
            role="listitem"
          >
            <h3 className="ex-home-faq__q">
              <button
                type="button"
                className="ex-home-faq__trigger"
                id={qId}
                aria-expanded={open}
                aria-controls={aId}
                onClick={() => toggle(index)}
              >
                <span className="ex-home-faq__q-text">{faq.question}</span>
                <span className="ex-home-faq__icon" aria-hidden="true">
                  <svg
                    className="ex-home-faq__svg"
                    viewBox="0 0 24 24"
                    width="20"
                    height="20"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <line
                      x1="12"
                      y1="5"
                      x2="12"
                      y2="19"
                      className="ex-home-faq__svg-v"
                    />
                    <line x1="5" y1="12" x2="19" y2="12" />
                  </svg>
                </span>
              </button>
            </h3>
            <div
              className="ex-home-faq__panel"
              id={aId}
              role="region"
              aria-labelledby={qId}
            >
              <div className="ex-home-faq__panel-inner">
                <p>{faq.answer}</p>
              </div>
            </div>
          </article>
        );
      })}
    </div>
  );
}
