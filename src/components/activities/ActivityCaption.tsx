"use client";

import { useState } from "react";

interface ActivityCaptionProps {
  readonly id: string;
  readonly caption: string;
}

export function ActivityCaption({
  id,
  caption,
}: ActivityCaptionProps): React.ReactElement {
  const [isExpanded, setIsExpanded] = useState(false);
  const isLong = caption.length > 240;
  const captionId = `activity-caption-${id}`;

  return (
    <div className="mt-4">
      <p
        id={captionId}
        className={`leading-relaxed text-text ${isLong && !isExpanded ? "line-clamp-4" : ""}`}
      >
        {caption}
      </p>
      {isLong ? (
        <button
          type="button"
          className="mt-2 min-h-11 font-mono text-small text-accent underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
          aria-expanded={isExpanded}
          aria-controls={captionId}
          onClick={() => setIsExpanded((expanded) => !expanded)}
        >
          See {isExpanded ? "less" : "more"}
        </button>
      ) : null}
    </div>
  );
}
