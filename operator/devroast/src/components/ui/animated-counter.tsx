"use client";

import NumberFlow, { type Format } from "@number-flow/react";
import { useEffect, useState } from "react";

export function AnimatedCounter({
  value,
  format,
}: {
  value: number;
  format?: Format;
}) {
  // Start at 0, then animate to the real value on mount
  const [displayedValue, setDisplayedValue] = useState(0);

  useEffect(() => {
    // Small delay ensures the component has painted 0 before transitioning
    const timeout = setTimeout(() => {
      setDisplayedValue(value);
    }, 50);
    return () => clearTimeout(timeout);
  }, [value]);

  return <NumberFlow value={displayedValue} format={format} />;
}
