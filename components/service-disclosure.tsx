"use client";

import { useState } from "react";
import { Icon } from "./icon";

export function ServiceDisclosure({ title, detail }: { title: string; detail: string }) {
  const [expanded, setExpanded] = useState<boolean>();
  return (
    <details className="service-details" onToggle={(event) => setExpanded(event.currentTarget.open)}>
      <summary aria-label={`Learn more about ${title}`} aria-expanded={expanded}>
        Learn More <Icon name="arrow" />
      </summary>
      <p>{detail}</p>
    </details>
  );
}
