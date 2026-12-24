interface MiddleTruncateProps {
  text: string;
  /** Number of characters preserved at the end (e.g., version/extension) */
  tailLength?: number;
  className?: string;
  title?: string;
}

/**
 * Truncates long filenames, versioned assets, or URLs in the middle so the
 * prefix, version number, and file extension remain visible.
 */
export function MiddleTruncate({
  text,
  tailLength = 10,
  className = '',
  title,
}: MiddleTruncateProps) {
  const safeTail = Math.max(4, Math.min(tailLength, Math.floor(text.length / 2)));
  const head = text.length > safeTail + 4 ? text.slice(0, text.length - safeTail) : text;
  const tail = text.length > safeTail + 4 ? text.slice(-safeTail) : '';

  return (
    <span
      className={`inline-flex max-w-full min-w-0 items-baseline whitespace-nowrap ${className}`}
      title={title ?? text}
    >
      <span className="truncate min-w-0">{head}</span>
      {tail && <span className="shrink-0">{tail}</span>}
    </span>
  );
}
