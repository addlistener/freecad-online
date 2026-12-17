"use client";

import { useScopedI18n } from "~/locales";

const FAQ_KEYS = ["1", "2", "3", "4", "5", "6", "7", "8", "9"] as const;

const COMPARE_ROWS = [
  "Install",
  "FirstRun",
  "Version",
  "Multi",
  "Offline",
  "Plugins",
  "Gpu",
] as const;

export function LandingBody() {
  const short = useScopedI18n("shortAnswer");
  const how = useScopedI18n("how");
  const limits = useScopedI18n("limits");
  const compare = useScopedI18n("compare");
  const faq = useScopedI18n("faq");

  return (
    <div className="mx-auto w-[min(1120px,calc(100%-2*clamp(1.15rem,3.5vw,2rem)))]">
      <section className="pt-[clamp(3rem,6vw,4.5rem)]" id="short-answer">
        <p className="mb-2.5 font-[family-name:var(--font-mono)] text-[0.78rem] font-medium tracking-[0.04em] text-[var(--color-accent)] uppercase">
          {short("eyebrow")}
        </p>
        <h2 className="mb-4.5 font-[family-name:var(--font-display)] text-[clamp(1.85rem,4vw,2.75rem)] font-medium leading-[1.1] tracking-[-0.03em] text-[var(--color-fg)]">
          {short("title")}
        </h2>
        <ul className="mb-4 max-w-[42rem] list-disc pl-5 text-[1.05rem] text-[var(--color-muted)]">
          <li className="my-2">
            <strong className="font-semibold text-[var(--color-fg)]">
              {short("item1Strong")}
            </strong>{" "}
            {short("item1Rest")}
          </li>
          <li className="my-2">
            <strong className="font-semibold text-[var(--color-fg)]">
              {short("item2Strong")}
            </strong>{" "}
            {short("item2Rest")}
          </li>
          <li className="my-2">
            <strong className="font-semibold text-[var(--color-fg)]">
              {short("item3Strong")}
            </strong>{" "}
            {short("item3Rest")}
          </li>
        </ul>
      </section>

      <section
        className="mt-[clamp(3rem,6vw,4.5rem)] border-t border-[var(--color-line)] pt-[clamp(3rem,6vw,4.5rem)]"
        id="how"
      >
        <p className="mb-2.5 font-[family-name:var(--font-mono)] text-[0.78rem] font-medium tracking-[0.04em] text-[var(--color-accent)] uppercase">
          {how("eyebrow")}
        </p>
        <h2 className="mb-4.5 font-[family-name:var(--font-display)] text-[clamp(1.85rem,4vw,2.75rem)] font-medium leading-[1.1] tracking-[-0.03em]">
          {how("title")}
        </h2>
        <ol className="mb-4 max-w-[42rem] list-decimal pl-5 text-[1.05rem] text-[var(--color-muted)]">
          <li className="my-2">
            <strong className="font-semibold text-[var(--color-fg)]">
              {how("step1Strong")}
            </strong>{" "}
            {how("step1Rest")}
          </li>
          <li className="my-2">
            <strong className="font-semibold text-[var(--color-fg)]">
              {how("step2Strong")}
            </strong>{" "}
            {how("step2RestBefore")}{" "}
            <strong className="text-[var(--color-fg)]">{how("step2Size")}</strong>{" "}
            {how("step2RestAfter")}
          </li>
          <li className="my-2">
            <strong className="font-semibold text-[var(--color-fg)]">
              {how("step3Strong")}
            </strong>{" "}
            {how("step3RestBefore")}{" "}
            <strong className="text-[var(--color-fg)]">{how("step3Fcstd")}</strong>{" "}
            {how("step3RestMid")}{" "}
            <strong className="text-[var(--color-fg)]">{how("step3Step")}</strong>{" "}
            {how("step3RestAfter")}
          </li>
          <li className="my-2">
            <strong className="font-semibold text-[var(--color-fg)]">
              {how("step4Strong")}
            </strong>{" "}
            {how("step4RestBefore")}{" "}
            <strong className="text-[var(--color-fg)]">{how("step4Fcstd")}</strong>{" "}
            {how("step4RestAfter")}
          </li>
        </ol>
        <p className="mb-0 max-w-[42rem] text-[1.05rem] text-[var(--color-muted)]">
          {how("noteBefore")}{" "}
          <strong className="text-[var(--color-fg)]">{how("noteBrowser")}</strong>
          {how("noteAfter")}
        </p>
      </section>

      <section
        className="mt-[clamp(3rem,6vw,4.5rem)] border-t border-[var(--color-line)] pt-[clamp(3rem,6vw,4.5rem)]"
        id="limits"
      >
        <p className="mb-2.5 font-[family-name:var(--font-mono)] text-[0.78rem] font-medium tracking-[0.04em] text-[var(--color-accent)] uppercase">
          {limits("eyebrow")}
        </p>
        <h2 className="mb-4.5 font-[family-name:var(--font-display)] text-[clamp(1.85rem,4vw,2.75rem)] font-medium leading-[1.1] tracking-[-0.03em]">
          {limits("title")}
        </h2>
        <h3 className="mt-6 mb-2.5 font-[family-name:var(--font-display)] text-[1.15rem] font-semibold tracking-[-0.02em] text-[var(--color-accent)]">
          {limits("worksTitle")}
        </h3>
        <p className="mb-4 max-w-[42rem] text-[1.05rem] text-[var(--color-muted)]">
          {limits("worksBody")}
        </p>
        <h3 className="mt-6 mb-2.5 font-[family-name:var(--font-display)] text-[1.15rem] font-semibold tracking-[-0.02em] text-[var(--color-accent)]">
          {limits("hasLimitsTitle")}
        </h3>
        <ul className="mb-0 max-w-[42rem] list-disc pl-5 text-[1.05rem] text-[var(--color-muted)]">
          <li className="my-2">
            <strong className="font-semibold text-[var(--color-fg)]">
              {limits("limit1Strong")}
            </strong>{" "}
            {limits("limit1Rest")}
          </li>
          <li className="my-2">
            <strong className="font-semibold text-[var(--color-fg)]">
              {limits("limit2Strong")}
            </strong>{" "}
            {limits("limit2Rest")}
          </li>
          <li className="my-2">
            <strong className="font-semibold text-[var(--color-fg)]">
              {limits("limit3Strong")}
            </strong>{" "}
            {limits("limit3Rest")}
          </li>
          <li className="my-2">
            <strong className="font-semibold text-[var(--color-fg)]">
              {limits("limit4Strong")}
            </strong>{" "}
            {limits("limit4RestBefore")}{" "}
            <strong className="text-[var(--color-fg)]">
              {limits("limit4Version")}
            </strong>
            {limits("limit4RestAfter")}
          </li>
          <li className="my-2">
            <strong className="font-semibold text-[var(--color-fg)]">
              {limits("limit5Strong")}
            </strong>{" "}
            {limits("limit5Rest")}
          </li>
        </ul>
      </section>

      <section
        className="mt-[clamp(3rem,6vw,4.5rem)] border-t border-[var(--color-line)] pt-[clamp(3rem,6vw,4.5rem)]"
        id="compare"
      >
        <p className="mb-2.5 font-[family-name:var(--font-mono)] text-[0.78rem] font-medium tracking-[0.04em] text-[var(--color-accent)] uppercase">
          {compare("eyebrow")}
        </p>
        <h2 className="mb-4.5 font-[family-name:var(--font-display)] text-[clamp(1.85rem,4vw,2.75rem)] font-medium leading-[1.1] tracking-[-0.03em]">
          {compare("title")}
        </h2>
        <div className="my-3 w-full overflow-x-auto border border-[var(--color-line)] [-webkit-overflow-scrolling:touch]">
          <table className="w-full min-w-[32rem] border-collapse text-[0.95rem]">
            <thead>
              <tr>
                <th className="bg-[var(--color-panel)] px-4 py-3.5 text-left font-[family-name:var(--font-mono)] text-[0.72rem] font-medium tracking-[0.05em] text-[var(--color-muted)] uppercase" />
                <th className="bg-[var(--color-panel)] px-4 py-3.5 text-left font-[family-name:var(--font-mono)] text-[0.72rem] font-medium tracking-[0.05em] text-[var(--color-muted)] uppercase">
                  {compare("colBrowser")}
                </th>
                <th className="bg-[var(--color-panel)] px-4 py-3.5 text-left font-[family-name:var(--font-mono)] text-[0.72rem] font-medium tracking-[0.05em] text-[var(--color-muted)] uppercase">
                  {compare("colDesktop")}
                </th>
              </tr>
            </thead>
            <tbody>
              {COMPARE_ROWS.map((row, i) => (
                <tr
                  key={row}
                  className={i % 2 === 1 ? "bg-[#fafafa]" : undefined}
                >
                  <td className="border-b border-[var(--color-line)] px-4 py-3.5 whitespace-nowrap font-semibold text-[var(--color-fg)] last:border-b-0">
                    {compare(`row${row}`)}
                  </td>
                  <td className="border-b border-[var(--color-line)] px-4 py-3.5 text-[var(--color-muted)] align-top">
                    {compare(`row${row}Browser`)}
                  </td>
                  <td className="border-b border-[var(--color-line)] px-4 py-3.5 text-[var(--color-muted)] align-top">
                    {compare(`row${row}Desktop`)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-1 max-w-[42rem] border-l-[3px] border-[var(--color-accent)] bg-[var(--color-panel)] px-4 py-4 text-[0.98rem] text-[var(--color-muted)]">
          <strong className="text-[var(--color-fg)]">{compare("ruleStrong")}</strong>{" "}
          {compare("ruleBefore")}{" "}
          <a
            href="https://www.freecad.org/"
            rel="noopener"
            target="_blank"
          >
            {compare("ruleDesktopLink")}
          </a>
          {compare("ruleAfter")}{" "}
          <strong className="text-[var(--color-fg)]">{compare("ruleFcstd")}</strong>{" "}
          {compare("ruleEither")}
        </p>
      </section>

      <section
        className="mt-[clamp(3rem,6vw,4.5rem)] border-t border-[var(--color-line)] pt-[clamp(3rem,6vw,4.5rem)]"
        id="faq"
      >
        <p className="mb-2.5 font-[family-name:var(--font-mono)] text-[0.78rem] font-medium tracking-[0.04em] text-[var(--color-accent)] uppercase">
          {faq("eyebrow")}
        </p>
        <h2 className="mb-4.5 font-[family-name:var(--font-display)] text-[clamp(1.85rem,4vw,2.75rem)] font-medium leading-[1.1] tracking-[-0.03em]">
          {faq("title")}
        </h2>
        <div>
          {FAQ_KEYS.map((key) => (
            <details
              key={key}
              className="group border-t border-[var(--color-line)] py-4 last:border-b"
            >
              <summary className="cursor-pointer list-none font-[family-name:var(--font-display)] text-[1.05rem] font-semibold tracking-[-0.02em] text-[var(--color-fg)] [&::-webkit-details-marker]:hidden">
                {faq(`q${key}`)}
                <span className="float-right font-[family-name:var(--font-body)] font-medium text-[var(--color-accent)] group-open:hidden">
                  +
                </span>
                <span className="float-right hidden font-[family-name:var(--font-body)] font-medium text-[var(--color-accent)] group-open:inline">
                  –
                </span>
              </summary>
              <p className="mt-2.5 mb-0 max-w-[42rem] text-[1.05rem] text-[var(--color-muted)]">
                {faq(`a${key}`)}
              </p>
            </details>
          ))}
        </div>
      </section>
    </div>
  );
}
