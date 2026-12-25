const POLLINATIONS_URL = 'https://pollinations.ai';

/**
 * Visible credit for the Pollinations community hive.
 * Requested by the Pollinations team during the Geppetto AI app review
 * (pollinations/pollinations#24196): a clear, user-visible mention that
 * generation here is powered by Pollinations. Sits beside the connect
 * button in the header so it is present on every workspace page.
 */
export function PolliHiveBadge({ iconOnly = false }: { iconOnly?: boolean }) {
  return (
    <a
      href={POLLINATIONS_URL}
      target="_blank"
      rel="noreferrer"
      className="inline-flex shrink-0 items-center gap-2 rounded-full border border-primary/25 bg-primary/10 px-2.5 py-1.5 text-[11px] font-medium tracking-wide text-primary transition-colors hover:border-primary/50 hover:bg-primary/15"
      title="Powered by the community hive at pollinations.ai"
      aria-label="Powered by the community hive at pollinations.ai"
    >
      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" aria-hidden="true" className="shrink-0">
        <ellipse cx="12" cy="14" rx="5" ry="6.2" fill="#d9822b" opacity="0.92" />
        <path
          d="M8.4 11.2c2.4 1 4.8 1 7.2 0M7.6 14.4c2.9 1.2 5.9 1.2 8.8 0M8.4 17.6c2.4 1 4.8 1 7.2 0"
          stroke="#1a1208"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
        <path
          d="M9.5 8.6C7.8 5.6 8.6 3 11 2.4c.9-.2 1.7.2 2 1M14.5 8.6c1.7-3 .9-5.6-1.5-6.2-.9-.2-1.7.2-2 1"
          stroke="#d9822b"
          strokeWidth="1.4"
          strokeLinecap="round"
        />
        <ellipse cx="8.6" cy="6.8" rx="3.1" ry="2" fill="#d9822b" opacity="0.38" transform="rotate(-24 8.6 6.8)" />
        <ellipse cx="15.4" cy="6.8" rx="3.1" ry="2" fill="#d9822b" opacity="0.38" transform="rotate(24 15.4 6.8)" />
      </svg>
      {iconOnly ? null : (
        <span className="hidden lg:inline whitespace-nowrap">
          powered by the community <b className="font-semibold">hive</b> at pollinations.ai
        </span>
      )}
    </a>
  );
}
