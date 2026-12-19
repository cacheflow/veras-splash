import Image from "next/image";
import clsx from "clsx";

export const GET_STARTED_HREF =
  "mailto:lex@onveras.com?subject=Book%20a%20Veras%20demo";
export const API_DOCS_HREF =
  "mailto:hello@onveras.com?subject=Veras%20API%20documentation";

export function Logo() {
  return (
    <a
      href="#top"
      aria-label="Veras home"
      className="flex items-center gap-2 text-sm font-semibold text-white"
    >
      <Image
        src="/images/veras-logo.png"
        alt=""
        width={97}
        height={24}
        className="h-6 w-auto rounded"
      />
      Veras
    </a>
  );
}

export function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <p className="mb-4 flex items-center gap-2 font-mono text-[10px] font-semibold uppercase tracking-[0.22em] text-indigo-400">
      <span className="h-px w-5 bg-current opacity-40" aria-hidden="true" />
      {children}
    </p>
  );
}

export function SectionHeading({
  id,
  eyebrow,
  title,
  body,
}: {
  id?: string;
  eyebrow?: string;
  title: React.ReactNode;
  body?: string;
}) {
  return (
    <div className="max-w-2xl">
      {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
      <h2
        id={id}
        className="veras-section-title text-balance font-semibold tracking-[-0.04em] text-white"
      >
        {title}
      </h2>
      {body && (
        <p className="mt-5 mb-0 text-base leading-7 text-neutral-400 sm:text-lg">
          {body}
        </p>
      )}
    </div>
  );
}

const tones = {
  ok: "border-emerald-200 bg-emerald-50 text-emerald-800",
  limit: "border-sky-200 bg-sky-50 text-sky-800",
  violation: "border-amber-200 bg-amber-50 text-amber-800",
} as const;

export function StatusPill({
  tone,
  children,
}: {
  tone: keyof typeof tones;
  children: React.ReactNode;
}) {
  return (
    <span
      className={clsx(
        "inline-flex h-6 shrink-0 items-center justify-center whitespace-nowrap rounded-full border px-3 text-[11px] font-semibold leading-none",
        tones[tone],
      )}
    >
      {children}
    </span>
  );
}

export type PolicyExample = {
  when: string;
  conditions: string[];
  then: string;
};

/** Renders a policy in the same when / if / then shape the product preview uses. */
export function PolicyBlock({ policy }: { policy: PolicyExample }) {
  return (
    <dl className="veras-code m-0 grid grid-cols-[3rem_minmax(0,1fr)] gap-y-2 rounded-lg border border-white/[0.07] bg-[#060709] p-4 text-xs leading-5">
      <dt className="text-neutral-500">when</dt>
      <dd className="m-0 break-words text-neutral-300">{policy.when}</dd>
      <dt className="text-neutral-500">if</dt>
      <dd className="m-0 break-words text-neutral-300">
        {policy.conditions.map((condition, index) => (
          <span key={condition} className="block">
            {index > 0 && <span className="text-neutral-500">and </span>}
            {condition}
          </span>
        ))}
      </dd>
      <dt className="text-neutral-500">then</dt>
      <dd className="m-0 break-words font-semibold text-indigo-400">
        {policy.then}
      </dd>
    </dl>
  );
}
