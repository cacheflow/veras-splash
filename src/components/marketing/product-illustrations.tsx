import type { ReactNode } from "react";
import styles from "./visual-system.module.css";

function Frame({
  children,
  label,
  className = "",
}: {
  children: ReactNode;
  label: string;
  className?: string;
}) {
  return (
    <div
      className={`${styles.vignette} ${className}`}
      role="img"
      aria-label={label}
    >
      <div aria-hidden="true" className={styles.vignetteInterior}>
        {children}
      </div>
    </div>
  );
}

export function UseCaseIllustration({ index }: { index: number }) {
  switch (index) {
    case 0:
      return (
        <Frame
          label="A new signup shares a device with a restricted account and is sent for review."
          className={styles.evasion}
        >
          <div className={styles.identitySlip}>
            <span className={styles.miniLabel}>EXISTING ACCOUNT</span>
            <strong>account_0218</strong>
            <span className={styles.mutedBadge}>Restricted</span>
          </div>
          <div className={styles.deviceMatch}>
            <svg viewBox="0 0 32 32" fill="none">
              <rect x="7" y="3" width="18" height="26" rx="3" />
              <path d="M12 24h8M13 7h6" />
            </svg>
            <div>
              <span>DEVICE REFERENCE</span>
              <strong>Same device</strong>
            </div>
            <span className={styles.matchEquals}>=</span>
          </div>
          <div className={styles.signupSlip}>
            <span className={styles.miniLabel}>NEW SIGNUP</span>
            <strong>account_4829</strong>
            <span className={styles.amberBadge}>Review required ↗</span>
          </div>
        </Frame>
      );
    case 1:
      return (
        <Frame
          label="A message attempted after a recipient block is stopped at the contact boundary."
          className={styles.contact}
        >
          <div className={styles.conversationHeader}>
            <span className={styles.smallAvatar}>A</span>
            <span>Account → recipient</span>
          </div>
          <div className={styles.messageGhost}>
            <span />
            <span />
          </div>
          <div className={styles.blockBoundary}>
            <span>Recipient blocked account</span>
          </div>
          <div className={styles.stoppedMessage}>
            <span>New contact attempt</span>
            <strong>
              Not delivered <span>↵</span>
            </strong>
          </div>
        </Frame>
      );
    case 2:
      return (
        <Frame
          label="An outside payment link in a message is highlighted as evidence for a policy review."
          className={styles.steering}
        >
          <div className={styles.messagePaper}>
            <span className={styles.miniLabel}>MESSAGE EVIDENCE</span>
            <div className={styles.textLines}>
              <span />
              <span />
            </div>
            <div className={styles.highlightedLink}>
              ↗ pay.example / outside
            </div>
            <div className={styles.textLines}>
              <span />
            </div>
          </div>
          <div className={styles.evidenceAnnotation}>
            <span>01</span>
            <div>
              <strong>Off-platform payment link</strong>
              <small>Attached to account history</small>
            </div>
          </div>
        </Frame>
      );
    case 3:
      return (
        <Frame
          label="A cumulative account history records a warning, a strike, and a seven-day messaging pause."
          className={styles.repeat}
        >
          <div className={styles.escalationRow}>
            <span>01</span>
            <div>
              <small>FIRST VIOLATION</small>
              <strong>Warning issued</strong>
            </div>
            <b>✓</b>
          </div>
          <div className={styles.escalationRow}>
            <span>02</span>
            <div>
              <small>REPEATED BEHAVIOR</small>
              <strong>Strike recorded</strong>
            </div>
            <b>✓</b>
          </div>
          <div className={styles.escalationRow}>
            <span>03</span>
            <div>
              <small>POLICY THRESHOLD MET</small>
              <strong>Messaging paused</strong>
            </div>
            <b>7d</b>
          </div>
        </Frame>
      );
    default:
      return (
        <Frame
          label="An appeal record keeps the original evidence, policy version, and reviewer together."
          className={styles.audit}
        >
          <div className={styles.auditBack} />
          <div className={styles.auditPaper}>
            <div className={styles.auditTitle}>
              <span>DECISION RECORD</span>
              <strong>#04829</strong>
            </div>
            <dl>
              <div>
                <dt>Evidence</dt>
                <dd>3 events attached</dd>
              </div>
              <div>
                <dt>Policy</dt>
                <dd>Harassment · v3</dd>
              </div>
              <div>
                <dt>Reviewer</dt>
                <dd>Trust & safety</dd>
              </div>
            </dl>
            <div className={styles.auditSeal}>✓ Preserved for appeal</div>
          </div>
        </Frame>
      );
  }
}

const industryPaths = [
  <g key="creator">
    <path d="M14 16h30v30H14z" />
    <path d="M20 10h30v30M20 24h18M20 30h12" />
    <path d="m26 37 7-4v8z" fill="currentColor" stroke="none" />
  </g>,
  <g key="social">
    <path d="M9 14h28v22H24l-9 8v-8H9z" />
    <path d="M37 22h12v22h-6v6l-8-6H27v-8M17 23h12M17 28h8" />
  </g>,
  <g key="live">
    <path d="M10 16h36v28H10zM17 49h22M28 44v5" />
    <path d="m24 23 10 7-10 7z" fill="currentColor" stroke="none" />
    <path d="M16 10h24" />
  </g>,
  <g key="market">
    <path d="M10 25h36v24H10zM8 25l5-15h30l5 15M18 10l-2 15M28 10v15M38 10l2 15M21 49V35h14v14" />
    <path d="M8 25q4 8 8 0 6 8 12 0 6 8 12 0 4 8 8 0" />
  </g>,
  <g key="gaming">
    <path d="m28 8 19 11v22L28 52 9 41V19zM9 19l19 11 19-11M28 30v22" />
    <path d="M17 32v10M13 35l8 5M35 35l5-3M35 42l5-3" />
  </g>,
  <g key="ai">
    <path d="m28 8 10 10-10 10-10-10zM8 28l10-10 10 10-10 10zM28 28l10-10 10 10-10 10zM18 38l10-10 10 10-10 10z" />
    <path d="M28 18v20M18 28h20" />
  </g>,
];

export function IndustryGlyph({ index }: { index: number }) {
  return (
    <svg
      className={styles.industryGlyph}
      viewBox="0 0 56 60"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {industryPaths[index]}
    </svg>
  );
}

export function ArchitectureIllustration({ index }: { index: number }) {
  const labels = [
    "Records from multiple tools align into one account history.",
    "Versioned policy sheets retain a record of the rule used.",
    "A temporary restriction has a defined start and expiry.",
    "Account evidence, policy and review form one portable record.",
  ];
  return (
    <svg
      className={styles.architecture}
      viewBox="0 0 280 148"
      role="img"
      aria-label={labels[index]}
      fill="none"
      strokeWidth="1.4"
      strokeLinejoin="round"
    >
      {index === 0 && (
        <>
          <g stroke="var(--visual-line)">
            <path d="M26 32h58v28H26zM26 72h58v28H26zM26 112h58v20H26z" />
            <path d="M84 46h27M84 86h27M84 122h27" />
          </g>
          <path d="M112 20h137v116H112z" fill="var(--visual-surface)" stroke="var(--visual-stroke)" />
          <path
            d="M129 20v116M129 47h101M129 77h101M129 107h101"
            stroke="var(--visual-line)"
          />
          <g fill="var(--visual-accent)" stroke="none">
            <rect x="122" y="39" width="14" height="14" />
            <rect x="122" y="69" width="14" height="14" />
            <rect x="122" y="99" width="14" height="14" />
          </g>
          <g stroke="var(--visual-stroke-strong)">
            <path d="M147 42h65M147 50h43M147 72h65M147 80h43M147 102h65M147 110h43" />
          </g>
        </>
      )}
      {index === 1 && (
        <>
          <path
            d="m58 35 111-20 40 97-111 20z"
            fill="var(--visual-surface)"
            stroke="var(--visual-line)"
          />
          <path
            d="m78 27 112-8 21 107-112 8z"
            fill="var(--visual-surface)"
            stroke="var(--visual-line)"
          />
          <path d="M106 18h111v118H106z" fill="var(--visual-tint)" stroke="var(--visual-stroke-strong)" />
          <path
            d="M122 48h80M122 62h52M122 92h80M122 105h52"
            stroke="var(--visual-stroke)"
          />
          <path d="M106 18h111v18H106z" fill="var(--visual-accent)" stroke="var(--visual-accent)" />
          <text
            x="122"
            y="30"
            fill="#fff"
            stroke="none"
            fontSize="9"
            fontFamily="monospace"
          >
            POLICY / v3
          </text>
        </>
      )}
      {index === 2 && (
        <>
          <path d="M25 110h230M45 32v88M233 32v88" stroke="var(--visual-line)" />
          <path d="M45 54h188v39H45z" fill="var(--visual-tint)" stroke="var(--visual-stroke-strong)" />
          <path d="M45 54h123v39H45z" fill="var(--visual-accent)" stroke="var(--visual-accent)" />
          <path d="M168 42v61" stroke="#b88332" />
          <path d="M63 66v15M70 66v15" stroke="#fff" strokeWidth="3" />
          <path d="m214 72 5 5 9-12" stroke="var(--visual-accent)" />
          <text
            x="45"
            y="136"
            fill="var(--visual-muted)"
            stroke="none"
            fontSize="9"
            fontFamily="monospace"
          >
            APPLIED
          </text>
          <text
            x="197"
            y="136"
            fill="var(--visual-muted)"
            stroke="none"
            fontSize="9"
            fontFamily="monospace"
          >
            EXPIRES
          </text>
        </>
      )}
      {index === 3 && (
        <>
          <path d="m43 54 95-37 99 37-99 39z" fill="var(--visual-surface)" stroke="var(--visual-line)" />
          <path d="m43 74 95-37 99 37-99 39z" fill="var(--visual-tint)" stroke="var(--visual-stroke)" />
          <path d="m43 94 95-37 99 37-99 39z" fill="var(--visual-accent-light)" stroke="var(--visual-stroke-strong)" />
          <path
            d="m104 83 34-13 34 13-34 14z"
            fill="var(--visual-accent)"
            stroke="var(--visual-accent)"
          />
          <path d="m128 83 7 4 13-7" stroke="white" />
          <path d="M43 54v40M237 54v40M138 93v40" stroke="var(--visual-stroke-strong)" />
        </>
      )}
    </svg>
  );
}
