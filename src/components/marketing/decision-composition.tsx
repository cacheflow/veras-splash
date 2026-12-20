"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./hero-composition.module.css";

const checks = [
  "Load account history",
  "Check recipient block",
  "Find prior violations",
  "Evaluate policy",
];
const findings = [
  ["Account", "account_4829", 1],
  ["Recipient block", "Confirmed", 2],
  ["Prior violations", "1 confirmed violation", 3],
  ["Policy", "Repeated harassment · v3", 4],
] as const;
const delays = [650, 1450, 2250, 3050, 3850, 4650];

/** One shared sequence keeps the application, checks and findings in sync. */
export function DecisionComposition() {
  const [phase, setPhase] = useState(6);
  const [run, setRun] = useState(0);
  const [started, setStarted] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const stageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const compact = window.matchMedia("(max-width: 760px)");
    const sync = () => {
      setReducedMotion(preference.matches);
      if (preference.matches || compact.matches) {
        setPhase(6);
        setStarted(false);
      }
    };
    sync();
    preference.addEventListener("change", sync);
    compact.addEventListener("change", sync);
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        if (!preference.matches && !compact.matches) setStarted(true);
        observer.disconnect();
      },
      { threshold: 0.2 },
    );
    if (stageRef.current) observer.observe(stageRef.current);
    return () => {
      observer.disconnect();
      preference.removeEventListener("change", sync);
      compact.removeEventListener("change", sync);
    };
  }, []);

  useEffect(() => {
    if (!started || reducedMotion) return;
    setPhase(0);
    const timers = delays.map((delay, index) =>
      window.setTimeout(() => setPhase(index + 1), delay),
    );
    return () => timers.forEach(window.clearTimeout);
  }, [started, run, reducedMotion]);

  const resolved = phase === 6;
  return (
    <figure className={styles.figure}>
      <div ref={stageRef} className={styles.stage} data-phase={phase}>
        <div className={styles.stageInner}>
          <div className={styles.captionBar}>
            <span>ONE ACCOUNT. EVERY SIGNAL. YOUR POLICY.</span>
            <span>ILLUSTRATIVE SCENARIO</span>
          </div>
          <div className={styles.scene} aria-hidden="true">
            <svg
              className={styles.connectors}
              viewBox="0 0 1000 600"
              preserveAspectRatio="none"
              fill="none"
            >
              {[105, 175, 245, 315].map((y, index) => (
                <path
                  key={y}
                  data-lit={phase > index}
                  d={`M240 ${y} H265 Q275 ${y} 275 ${y + 10} V365 Q275 375 285 375 H300`}
                />
              ))}
              <path
                data-lit={phase >= 4}
                d="M680 375 H700 Q710 375 710 365 V105 Q710 95 720 95 H740"
              />
              <path
                data-lit={resolved}
                d="M740 455 H720 Q710 455 710 465 V490 Q710 500 700 500 H680"
              />
            </svg>
            <div className={styles.checks}>
              <span className={styles.eyebrow}>Account checks</span>
              <ol className={styles.checkList}>
                {checks.map((check, index) => (
                  <li
                    key={check}
                    data-state={
                      phase > index + 1
                        ? "done"
                        : phase === index + 1
                          ? "active"
                          : "waiting"
                    }
                  >
                    <span className={styles.checkStatus}>
                      {phase > index + 1
                        ? "✓"
                        : String(index + 1).padStart(2, "0")}
                    </span>
                    <span>{check}</span>
                  </li>
                ))}
              </ol>
              <div className={styles.checkSummary}>
                <span>
                  {phase >= 5
                    ? "EVALUATION COMPLETE"
                    : phase === 0
                      ? "AWAITING CONTACT ATTEMPT"
                      : "EVALUATING ACCOUNT"}
                </span>
                <div className={styles.progress}>
                  <span style={{ width: `${Math.min(phase / 5, 1) * 100}%` }} />
                </div>
                <small>
                  {phase >= 5
                    ? "4 checks · 1 matched policy"
                    : "Context before enforcement"}
                </small>
              </div>
            </div>

            <div className={styles.application}>
              <div className={styles.appChrome}>
                <span className={styles.appGlyph}>▥</span>
                <strong>Your platform</strong>
                <span>MESSAGES</span>
              </div>
              <div className={styles.inboxHeader}>
                <span className={styles.avatar}>J</span>
                <div>
                  <strong>Jordan</strong>
                  <span>Conversation with account_4829</span>
                </div>
                <span className={styles.menuGlyph}>···</span>
              </div>
              <div className={styles.thread}>
                <span className={styles.date}>TODAY · 09:14</span>
                <div className={styles.message}>
                  Please don’t contact me again.
                </div>
                <div className={styles.boundary}>
                  <span>Jordan blocked this account</span>
                </div>
                <div className={styles.attempt} data-visible={phase >= 1}>
                  <span>09:18 · CONTACT ATTEMPT</span>
                  <strong>Can we talk here?</strong>
                  <small>
                    {resolved ? "Not delivered" : "Awaiting policy decision"}
                  </small>
                </div>
              </div>
              <div className={styles.enforcement} data-visible={resolved}>
                <span className={styles.pauseIcon}>Ⅱ</span>
                <div>
                  <strong>Messaging paused</strong>
                  <span>7 days · lifts automatically</span>
                </div>
                <small>Applied</small>
              </div>
              <div className={styles.composer} data-disabled={resolved}>
                <span>
                  {resolved
                    ? "Messaging is unavailable"
                    : phase === 0
                      ? "Can we talk here?"
                      : "Checking account policy…"}
                </span>
                <svg viewBox="0 0 20 20" fill="none">
                  <path
                    d="m3 3 14 7-14 7 3-7-3-7Zm3 7h11"
                    stroke="currentColor"
                    strokeWidth="1.3"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
              <div className={styles.appFoot}>
                Your policy, enforced inside your app.
              </div>
            </div>

            <div className={styles.decision}>
              <div className={styles.decisionHeader}>
                <span className={styles.veras}>Veras</span>
                <span>POLICY DECISION</span>
              </div>
              <div className={styles.evaluation}>
                <span>
                  {phase >= 5 ? "POLICY MATCHED" : "ACCOUNT EVALUATION"}
                </span>
                <strong>
                  {phase >= 5 ? "Repeated harassment" : "Evaluating context…"}
                </strong>
                <div className={styles.progress}>
                  <span style={{ width: `${Math.min(phase / 5, 1) * 100}%` }} />
                </div>
              </div>
              <dl className={styles.findings}>
                {findings.map(([label, value, reveal]) => (
                  <div key={label}>
                    <dt>{label}</dt>
                    <dd data-ready={phase >= reveal}>
                      {phase >= reveal ? (
                        value
                      ) : (
                        <span className={styles.skeleton} />
                      )}
                    </dd>
                  </div>
                ))}
              </dl>
              <div className={styles.outcome} data-visible={phase >= 5}>
                <span>ENFORCEMENT</span>
                <strong>
                  Pause messaging <span>↙</span>
                </strong>
                <small>Duration: 7 days</small>
              </div>
              <div className={styles.receipt} data-visible={resolved}>
                ✓ Evidence and policy version recorded
              </div>
            </div>
          </div>
          <div className={styles.footer}>
            <span>Account context → policy evaluation → enforcement</span>
            <button
              type="button"
              disabled={!resolved || reducedMotion}
              onClick={() => {
                setStarted(true);
                setRun((value) => value + 1);
              }}
              aria-label="Replay the illustrative policy evaluation"
            >
              {reducedMotion
                ? "Reduced motion · final state"
                : resolved
                  ? "Replay scenario ↻"
                  : "Evaluating scenario…"}
            </button>
          </div>
        </div>
      </div>
      <figcaption>
        Illustrative scenario: a contact attempt after a block matches a
        repeated-harassment policy. Messaging is paused for seven days, with
        evidence and the policy version recorded.
      </figcaption>
    </figure>
  );
}
