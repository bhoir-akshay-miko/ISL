"use client";

import { Fragment, useEffect, useRef } from "react";
import { trackScrollProgress } from "@/lib/scrollProgress";

/**
 * A statement whose words light up (`data-lit`) one by one as it scrolls up the
 * window. Words between *asterisks* are set in dust.
 */
export default function Words({ children, className }: { children: string; className?: string }) {
  const words = children
    .split("*")
    .flatMap((part, i) =>
      part.split(" ").filter(Boolean).map((word) => ({ word, dust: i % 2 === 1 })),
    );

  const ref = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    const words = [...element.children];
    return trackScrollProgress(element, (progress) => {
      const lit = Math.round(progress * words.length);
      words.forEach((word, i) => word.toggleAttribute("data-lit", i < lit));
    });
  }, []);

  return (
    <p ref={ref} className={className}>
      {words.map(({ word, dust }, i) => (
        <Fragment key={i}>
          {i > 0 && " "}
          <span className={dust ? "dust" : undefined}>{word}</span>
        </Fragment>
      ))}
    </p>
  );
}
