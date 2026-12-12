import type { Metadata } from "next";
import Link from "next/link";

import { getProjectBySlug } from "@/config/projects";
import { siteConfig } from "@/config/site";
import { OriginBlock } from "@/components/project/origin-block";
import { InstagramLink } from "@/components/shell/social-links";
import StockSaathiTimeTravel from "@/components/project/stocksaathi-time-travel";
import { JsonLd } from "@/components/seo/json-ld";
import { projectJsonLd } from "@/lib/json-ld";
import { buildMetadata } from "@/lib/seo";

const project = getProjectBySlug("stocksaathi")!;

export const metadata: Metadata = buildMetadata({
  title: "StockSaathi — Free stock market simulator for students | Ali Arbab",
  fullTitle: true,
  description:
    "I founded and built StockSaathi, a free stock market simulator for students in India: virtual money, real NSE and BSE prices and an AI coach.",
  path: "/projects/stocksaathi",
  ogImageAlt: "StockSaathi — free stock market simulator for students in India",
  ogType: "article",
  publishedTime: `${project.startedISO}T00:00:00.000Z`,
  keywords: ["StockSaathi", "AI", "Investing", "Fintech", "Behavioral finance"],
});

export default function StockSaathiPage() {
  return (
    <div className="relative mx-auto w-full max-w-[1400px] px-6 pt-16 pb-16 sm:pt-20">
      <JsonLd data={projectJsonLd("stocksaathi")} />
      <div className="brutalist-grid" aria-hidden />

      {/* MASTHEAD */}
      <header data-ss-rounded-card className="mb-16 grid grid-cols-12 gap-4 px-6 py-5 sm:px-8">
        <div className="col-span-6 flex flex-col gap-1 md:col-span-3">
          <p data-ss-section-number>Author</p>
          <p className="text-sm font-semibold text-[var(--color-fg)]">{siteConfig.author}</p>
          <p className="text-xs text-[var(--color-muted)]">
            Updated <time dateTime="2026-11-07">7 November 2026</time>
          </p>
        </div>
        <div className="col-span-6 flex flex-col gap-1 md:col-span-3">
          <p data-ss-section-number>Project</p>
          <p className="text-sm font-semibold text-[var(--color-fg)]">01 / {project.name}</p>
        </div>
        <div className="col-span-6 flex flex-col gap-1 md:col-span-3">
          <p data-ss-section-number>Status</p>
          <p className="inline-flex items-center text-sm font-semibold text-[var(--color-primary)]">
            <span data-ss-pulse-dot className="mr-2 inline-block align-middle"></span>
            {project.statusLabel}
          </p>
        </div>
        <div className="col-span-6 flex flex-col gap-1 md:col-span-3">
          <p data-ss-section-number>Navigate</p>
          <p className="text-sm font-semibold">
            <Link href="/projects" className="hover:text-[var(--color-primary)]">
              ← projects
            </Link>
          </p>
        </div>
      </header>

      {/* § 01 — HEADLINE + PITCH */}
      <section className="mb-20 grid grid-cols-12 gap-4">
        <div className="col-span-12 flex flex-col gap-1 md:col-span-2">
          <p data-ss-section-number>§ 01</p>
          <p data-ss-section-label>Pitch</p>
        </div>
        <div className="col-span-12 flex flex-col gap-8 md:col-span-10">
          <h1
            className="text-[clamp(3.5rem,8vw,7rem)] leading-[0.9] font-bold tracking-[-0.02em] text-[var(--color-primary)]"
            style={{ fontFamily: "var(--font-display)", fontFeatureSettings: '"ss01" 1' }}
          >
            {project.name}
          </h1>
          <p
            className="max-w-3xl text-2xl leading-snug font-semibold text-[var(--color-fg)]"
            style={{ fontFamily: "var(--font-display)" }}
          >
            StockSaathi is a free stock market simulator for students in India, founded and built by
            me, Ali Arbab. It gives every user ₹1,00,000 in virtual money on real NSE and BSE
            prices, with an AI coach that explains their mistakes.
          </p>
          <dl className="grid max-w-3xl grid-cols-2 gap-4 sm:grid-cols-3">
            <div className="flex flex-col gap-1">
              <dt data-ss-section-number>Signups</dt>
              <dd className="text-3xl font-semibold text-[var(--color-fg)] tabular-nums">
                10,000+
              </dd>
            </div>
            <div className="flex flex-col gap-1">
              <dt data-ss-section-number>Have placed a trade</dt>
              <dd className="text-3xl font-semibold text-[var(--color-fg)] tabular-nums">5,500+</dd>
            </div>
            <div className="flex flex-col gap-1">
              <dt data-ss-section-number>Paid marketing</dt>
              <dd className="text-3xl font-semibold text-[var(--color-fg)] tabular-nums">₹0</dd>
            </div>
          </dl>
          <p className="flex flex-wrap gap-x-6 gap-y-2 text-base font-semibold">
            <a
              href="https://stocksaathi.co.in/"
              className="text-[var(--color-primary)] underline underline-offset-4"
            >
              Open StockSaathi
            </a>
            <a
              href="https://stocksaathi.co.in/about"
              className="text-[var(--color-primary)] underline underline-offset-4"
            >
              About StockSaathi
            </a>
          </p>
          <p className="max-w-prose text-base leading-relaxed text-[var(--color-fg)]">
            {project.tagline}. Built while in Class XII.
          </p>
          <p className="max-w-prose text-base leading-relaxed text-[var(--color-fg)]">
            {project.description}
          </p>
          {/* Above-the-fold interactive product demo. The dual-line chart
              dramatises the marquee "intervention works" claim before the
              visitor scrolls — pick a crash, drag the panic-day slider,
              watch the cost of fear move in rupees. Single client boundary;
              everything else on the page stays server-rendered. */}
          <StockSaathiTimeTravel />
        </div>
      </section>

      {/* § 02 — ACCESS (deploy + source) */}
      <section className="mb-20 grid grid-cols-12 gap-4 pt-10">
        <div className="col-span-12 flex flex-col gap-1 md:col-span-2">
          <p data-ss-section-number>§ 02</p>
          <p data-ss-section-label>Access</p>
        </div>
        <div className="col-span-12 md:col-span-10">
          <ul className="grid grid-cols-1 gap-5 md:grid-cols-2">
            <li data-ss-rounded-card className="flex flex-col gap-3 px-6 py-6 sm:px-7">
              <div className="flex items-center gap-3">
                <span data-ss-icon-square aria-hidden>
                  ↗
                </span>
                <p data-ss-section-label>Production</p>
              </div>
              <Link
                href={project.liveUrl!}
                target="_blank"
                rel="noreferrer"
                className="inline-flex flex-wrap items-baseline gap-2 font-mono text-lg font-semibold [overflow-wrap:anywhere] text-[var(--color-fg)] hover:text-[var(--color-primary)]"
              >
                stocksaathi.co.in <span aria-hidden>↗</span>
              </Link>
              <div className="flex flex-wrap items-center gap-2 text-[12px] text-[var(--color-muted)]">
                <span className="inline-flex items-center gap-2">
                  <span data-ss-pulse-dot className="inline-block align-middle"></span>
                  Live since April 2026
                </span>
                <span aria-hidden className="text-[var(--color-border)]">
                  ·
                </span>
                <span>4,000+ stocks · 8,000+ active funds</span>
                <span data-ss-saffron-badge>India</span>
              </div>
            </li>
            <li data-ss-rounded-card className="flex flex-col gap-3 px-6 py-6 sm:px-7">
              <div className="flex items-center gap-3">
                <span data-ss-icon-square aria-hidden>
                  ⌥
                </span>
                <p data-ss-section-label>Source</p>
              </div>
              <Link
                href={project.repoUrl!}
                target="_blank"
                rel="noreferrer"
                className="inline-flex flex-wrap items-baseline gap-2 font-mono text-lg font-semibold [overflow-wrap:anywhere] text-[var(--color-fg)] hover:text-[var(--color-primary)]"
              >
                github.com/thealiarbab/StockSaathi <span aria-hidden>↗</span>
              </Link>
              <p className="text-[12px] text-[var(--color-muted)]">
                Vanilla ES modules · Python · Supabase · LLMs on Vertex AI
              </p>
            </li>
          </ul>
        </div>
      </section>

      {/* § 03 — TRACTION */}
      <section className="mb-20 grid grid-cols-12 gap-4 pt-10">
        <div className="col-span-12 flex flex-col gap-1 md:col-span-2">
          <p data-ss-section-number>§ 03</p>
          <p data-ss-section-label>Traction</p>
        </div>
        <div className="col-span-12 flex flex-col gap-6 md:col-span-10">
          <h2
            className="text-[clamp(1.75rem,3vw,2.75rem)] leading-tight font-bold tracking-tight"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Built in 36 hours. 10,000+ signups since, with no paid marketing.
          </h2>
          <p className="max-w-prose text-base leading-relaxed text-[var(--color-fg)]">
            StockSaathi started at the Masters&apos; Union AI Buildathon, a 36-hour national build,
            where it placed <strong className="font-medium">second in India</strong>. It went live
            at stocksaathi.co.in the same month and has grown since entirely by word of mouth, to
            more than 10,000 signups by 11 December 2026, with a student brand ambassador,{" "}
            <InstagramLink href="https://www.instagram.com/devaanshh.04/">Devansh</InstagramLink>,
            and no paid acquisition.
          </p>
        </div>
      </section>

      {/* § 04 — STACK */}
      <section className="mb-20 grid grid-cols-12 gap-4 pt-10">
        <div className="col-span-12 flex flex-col gap-1 md:col-span-2">
          <p data-ss-section-number>§ 04</p>
          <p data-ss-section-label>Stack</p>
        </div>
        <div className="col-span-12 md:col-span-10">
          <ul className="flex flex-wrap gap-2">
            {project.stack.map((tech) => (
              <li key={tech} data-ss-pill>
                {tech}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* § 05 — ORIGIN (problem · why me · learned + pull-quote) */}
      <section className="mb-20 grid grid-cols-12 gap-4 pt-10">
        <div className="col-span-12 flex flex-col gap-1 md:col-span-2">
          <p data-ss-section-number>§ 05</p>
          <p data-ss-section-label>Origin</p>
        </div>
        <div className="col-span-12 md:col-span-10">
          <div data-ss-rounded-card className="px-8 py-8 transition-colors">
            <OriginBlock slug="stocksaathi" />
          </div>
        </div>
      </section>

      {/* § 06 — ARCHITECTURE */}
      <section className="mb-20 grid grid-cols-12 gap-4 pt-10">
        <div className="col-span-12 flex flex-col gap-1 md:col-span-2">
          <p data-ss-section-number>§ 06</p>
          <p data-ss-section-label>Architecture</p>
        </div>
        <div className="col-span-12 flex flex-col gap-6 md:col-span-10">
          <h2
            className="text-[clamp(1.75rem,3vw,2.75rem)] leading-tight font-bold tracking-tight"
            style={{ fontFamily: "var(--font-display)" }}
          >
            One entrypoint, server-priced trades, all money in paise.
          </h2>
          <p className="max-w-prose text-base leading-relaxed text-[var(--color-fg)]">
            The front end is vanilla ES modules with no framework and no build step, cached by a
            service worker so it installs as an app. The Python API sits behind a{" "}
            <strong className="font-medium">single ASGI entrypoint</strong>: sixteen handlers
            dispatched from one function. That shape is a scar — Vercel&apos;s free tier allows
            twelve functions per deployment, the API had grown to twenty-one, and every deploy for
            four months quietly failed after a successful build while the site kept serving the last
            good one. Collapsing them into one entrypoint is what finally shipped those commits.
          </p>
          <p className="max-w-prose text-base leading-relaxed text-[var(--color-fg)]">
            A full hot-mirror failover is built and tested — a Cloudflare Worker in front, Pages for
            static files, a Fly.io copy of the API, and a CI check that fails if a new endpoint
            isn&apos;t mirrored. It is <strong className="font-medium">not switched on yet</strong>:
            turning it on moves the whole serving path, so production still answers straight from
            Vercel until that cutover is planned properly.
          </p>
          <p className="max-w-prose text-base leading-relaxed text-[var(--color-fg)]">
            Every mutating write goes through a{" "}
            <code className="font-mono text-sm">SECURITY DEFINER</code> PL/pgSQL function. The
            client can&apos;t write the money tables at all — the{" "}
            <code className="font-mono text-sm">apply_trade</code> RPC takes{" "}
            <code className="font-mono text-sm">auth.uid()</code> itself, takes a{" "}
            <code className="font-mono text-sm">FOR UPDATE</code> row lock, validates the trade,
            prices the trade from the server&apos;s own quote rather than the client&apos;s, applies
            cash + holdings + transactions transactionally, and returns a JSON envelope. Idempotency
            keys are <code className="font-mono text-sm">UNIQUE(user_id, key)</code> so a
            network-retried POST short-circuits and returns{" "}
            <code className="font-mono text-sm">{`{ok:true, idempotent:true}`}</code> instead of
            double-spending.
          </p>
          <pre data-ss-code className="overflow-x-auto p-4 font-mono text-[11px] leading-relaxed">
            {`-- apply_trade locks the row, then conditionally updates only if cash suffices.
PERFORM 1 FROM public.portfolios WHERE user_id = v_user_id FOR UPDATE;
UPDATE public.portfolios
   SET cash_paise = cash_paise - v_value
 WHERE user_id = v_user_id AND cash_paise >= v_value;
IF NOT FOUND THEN RAISE EXCEPTION 'insufficient_cash'; END IF;`}
          </pre>
          <p className="max-w-prose text-base leading-relaxed text-[var(--color-fg)]">
            Money is stored in <strong className="font-medium">integer paise</strong> (
            <code className="font-mono text-sm">bigint</code>) end-to-end so portfolio totals never
            drift via floating-point. <code className="font-mono text-sm">numeric(18,6)</code> is
            used only for fractional MF shares. Instrument fundamentals come through a 4-tier merge
            (Tickertape ships first because its dividend yield + P/E (TTM) are self-consistent and
            fresher than Yahoo&apos;s consumer-page-derived numbers; Yahoo v10 + v7 fill gaps; Yahoo
            v8/chart is anonymous last-resort), with a <code className="font-mono text-sm">+</code>
            -joined provenance string written to{" "}
            <code className="font-mono text-sm">fundamentals_cache.source</code> so data lineage
            survives the cache row.
          </p>
        </div>
      </section>

      {/* § 07 — AI COACH */}
      <section className="mb-20 grid grid-cols-12 gap-4 pt-10">
        <div className="col-span-12 flex flex-col gap-1 md:col-span-2">
          <p data-ss-section-number>§ 07</p>
          <p data-ss-section-label>AI coach</p>
        </div>
        <div className="col-span-12 flex flex-col gap-6 md:col-span-10">
          <h2
            className="text-[clamp(1.75rem,3vw,2.75rem)] leading-tight font-bold tracking-tight"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Deterministic where stakes are high, generative where they aren&apos;t.
          </h2>
          <p className="max-w-prose text-base leading-relaxed text-[var(--color-fg)]">
            The coach is built around two tracks that never trade jobs.{" "}
            <strong className="font-medium">Track 1</strong> runs nine deterministic bias detectors
            against every BUY/SELL — panic-sell, FOMO, concentration, sector concentration,
            disposition effect (Shefrin &amp; Statman 1985), anchoring, churning, pump-chase,
            overtrading. Each detector is a pure function returning{" "}
            <code className="font-mono text-sm">{`{bias, severity, evidence} | null`}</code> with
            explicit numeric thresholds tuned against real NSE volatility (panic-sell fires at ≥5%
            drop over 3 sessions OR ≥3% intraday, on a holding &lt;21 days at &gt;2% loss). The
            orchestrator picks a pre-written reflection template, attaches a historical analog
            (&ldquo;In the last 12 dips of ≥10% on the Nifty, prices recovered to their prior high
            in a median of 22 trading days&rdquo;), and a warning level. The LLM is{" "}
            <em>optional flavour</em>.
          </p>
          <p className="max-w-prose text-base leading-relaxed text-[var(--color-fg)]">
            <strong className="font-medium">Track 2</strong> is the conversational chat surface
            (&ldquo;Saathi&rdquo;) — a tool-use loop with eight function tools — portfolio, trade
            history, watchlist, pending orders, prices, search, news, crypto — executed in parallel
            via <code className="font-mono text-sm">Promise.all</code>, with tool responses capped
            at 4000 chars before re-feeding. The crypto tool bakes the warning into its own response
            (
            <em>
              note: &quot;India: crypto gains taxed at 30% + 1% TDS per trade since 2022&quot;
            </em>
            ) so the guardrail lands in the model&apos;s context regardless of whether the prompt
            remembers to ask for it.
          </p>
          <p className="max-w-prose text-base leading-relaxed text-[var(--color-fg)]">
            The models run on Vertex AI, proxied through{" "}
            <code className="font-mono text-sm">/api/chat</code>: one fast model leads every
            request, with fallbacks behind it for chat, reasoning and strict-JSON jobs. The biggest
            speed win wasn&apos;t architecture. A tool turn has two phases that want opposite things
            — deciding which tool to call, then writing the answer — and one reasoning setting was
            serving both. Dropping the thinking budget on the writing turn cut time to first word
            from about 6.6 seconds to about 1.4, measured on production. Each upstream attempt is
            bounded at 9 seconds, and a response header records every attempt so a degraded chain is
            visible instead of just slow.
          </p>
          <p className="max-w-prose text-base leading-relaxed text-[var(--color-fg)]">
            Three independent layers keep it inside SEBI&apos;s lines — pre-LLM checks, in-prompt
            rules, and a post-LLM scanner for forbidden phrases — because a prompt rule is a
            preference, not a guarantee.
          </p>
          <pre data-ss-code className="overflow-x-auto p-4 font-mono text-[11px] leading-relaxed">
            {`# SEBI-SAFE GUARDRAILS (ABSOLUTE)
- You can state a current price. That's public info.
- You CANNOT say: "should buy", "should sell", "recommend", "target price",
  "guaranteed", "sure shot", "will go up", "will crash".
- You CANNOT predict future prices, returns, or outcomes.
- If the user asks "should I buy/sell X?" → redirect to a reasoning framework
  (business health, valuation, drawdown tolerance, portfolio fit).
  Do not answer yes/no.`}
          </pre>
          <p className="max-w-prose text-base leading-relaxed text-[var(--color-fg)]">
            Conversations are stored per user in Postgres behind row-level security, so they follow
            the account across devices — and a shared family laptop never shows the last
            person&apos;s chats, a leak I found and closed in September. A user can also paste their
            own API key in Settings and route the coach through their own account.
          </p>
        </div>
      </section>

      {/* § 08 — TIME TRAVEL */}
      <section data-ss-watermark-host className="mb-20 grid grid-cols-12 gap-4 pt-10">
        <div data-ss-watermark aria-hidden>
          <span>PAPER TRADING · VIRTUAL MONEY</span>
        </div>
        <div className="col-span-12 flex flex-col gap-1 md:col-span-2">
          <p data-ss-section-number>§ 08</p>
          <p data-ss-section-label>Time travel</p>
        </div>
        <div className="col-span-12 flex flex-col gap-6 md:col-span-10">
          {/* The interactive Time Travel chart now lives above the fold
              (rendered inside § 01). § 07 keeps the prose explainer of
              the three-phase grounded narrative pipeline. */}
          <h2
            className="text-[clamp(1.75rem,3vw,2.75rem)] leading-tight font-bold tracking-tight"
            style={{ fontFamily: "var(--font-display)" }}
          >
            The LLM picks the story. Historical prices are the truth.
          </h2>
          <p className="max-w-prose text-base leading-relaxed text-[var(--color-fg)]">
            Pick (or invent) a market crisis; watch a ₹1,00,000 portfolio split into a held line and
            a panic-sold-on-day-3 line over real historical closes. Three hand-built replays (the
            COVID-19 crash, the 2008 crisis and demonetisation) use a real Nifty 50 close for every
            step, and ten featured replays are ready to run — Harshad Mehta in 1992, the dot-com
            crash, the 2008 crisis, Satyam, IL&amp;FS, DHFL, YES Bank, COVID, the Paytm listing and
            Adani-Hindenburg — with educator-tone narration. Anything else routes through the
            custom-crash generator, a{" "}
            <strong className="font-medium">three-phase grounded pipeline</strong>:
          </p>
          <ol className="ml-6 max-w-prose list-decimal space-y-3 text-base leading-relaxed text-[var(--color-fg)]">
            <li>
              <strong className="font-medium">Phase A — pick dates and ticker.</strong> A fast model
              with a colloquial-to-formal mapping table identifies any Indian market event from any
              phrasing: <em>&ldquo;the soap guy scam&rdquo;</em> → Nirav Modi / PNB,{" "}
              <em>&ldquo;demon&rdquo;</em> → demonetisation, <em>&ldquo;yes guy&rdquo;</em> → YES
              Bank moratorium, <em>&ldquo;the short seller thing&rdquo;</em> → Adani-Hindenburg.
            </li>
            <li>
              <strong className="font-medium">Phase B — fetch real historical data.</strong> No LLM.
              Yahoo via <code className="font-mono text-sm">/api/ai?op=history</code>. Primary
              symbol fires in parallel with up to three companion sector indices so Phase C can
              write relativity-aware narration.
            </li>
            <li>
              <strong className="font-medium">Phase C — narrate over real numbers.</strong> JSON
              output with title, key moments, recovery days. Every numeric field is then overwritten
              with the Yahoo-real value before persistence — the LLM&apos;s job is the story, the
              numbers are facts.
            </li>
          </ol>
          <pre data-ss-code className="overflow-x-auto p-4 font-mono text-[11px] leading-relaxed">
            {`// Overwrite any hallucinated numbers with the REAL ones. The LLM's
// numbers are a sanity cross-check; the real-data numbers are truth.
meta.startIndex = Math.round(startIdx * 100) / 100;
meta.troughIndex = Math.round(troughIdx * 100) / 100;
meta.endIndex = Math.round(endIdx * 100) / 100;
meta.troughDay = troughDayIdx;
meta.indexDrop = Math.round(realDropPct * 10) / 10;`}
          </pre>
          <p className="max-w-prose text-base leading-relaxed text-[var(--color-fg)]">
            Scenarios are <strong className="font-medium">shareable across users by URL</strong>.
            The cache key is SHA-256 of an aggressively normalised prompt — split letter/digit runs,
            lowercase, non-alnum to spaces, tokenise, dedupe, sort, hash. So{" "}
            <em>&quot;Adani Hindenburg 2023&quot;</em>, <em>&quot;hindenburg 2023 adani&quot;</em>,
            and <em>&quot;AdaniHindenburg2023&quot;</em> collapse to one cache row, one shareable
            URL, one LLM cost amortised across every user who follows the link.
          </p>
        </div>
      </section>

      {/* § 09 — UNIVERSE */}
      <section className="mb-20 grid grid-cols-12 gap-4 pt-10">
        <div className="col-span-12 flex flex-col gap-1 md:col-span-2">
          <p data-ss-section-number>§ 09</p>
          <p data-ss-section-label>Universe</p>
        </div>
        <div className="col-span-12 flex flex-col gap-6 md:col-span-10">
          {/* Live ticker mockup — six headline NSE/BSE symbols rendered
              as a single horizontal strip with mock prices in tabular-num
              mono, up/down deltas in primary/danger. Pure server JSX
              wrapped in a rounded card so it reads as an embedded
              product surface. The pulsing dot signals "live feed". */}
          <div data-ss-rounded-card className="flex flex-col gap-3 px-5 py-4 sm:px-6">
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-2 text-[10px] font-semibold tracking-[0.18em] text-[var(--color-muted)] uppercase">
                <span data-ss-pulse-dot className="inline-block align-middle"></span>
                Illustrative · NSE
              </span>
              <span className="font-mono text-[10px] tracking-tight text-[var(--color-muted)]">
                sample prices
              </span>
            </div>
            <div className="flex flex-nowrap items-center gap-x-6 gap-y-2 overflow-x-auto font-mono text-[12px] whitespace-nowrap tabular-nums">
              <span className="inline-flex items-baseline gap-2">
                <span className="font-semibold text-[var(--color-fg)]">RELIANCE</span>
                <span className="text-[var(--color-fg)]">1,247.30</span>
                <span
                  aria-hidden
                  className="inline-flex items-baseline gap-0.5"
                  style={{ color: "var(--color-primary)" }}
                >
                  <span>▲</span>
                  <span>+0.4%</span>
                </span>
              </span>
              <span aria-hidden className="text-[var(--color-border)]">
                |
              </span>
              <span className="inline-flex items-baseline gap-2">
                <span className="font-semibold text-[var(--color-fg)]">TCS</span>
                <span className="text-[var(--color-fg)]">4,089.50</span>
                <span
                  aria-hidden
                  className="inline-flex items-baseline gap-0.5"
                  style={{ color: "#eb5757" }}
                >
                  <span>▼</span>
                  <span>−0.2%</span>
                </span>
              </span>
              <span aria-hidden className="text-[var(--color-border)]">
                |
              </span>
              <span className="inline-flex items-baseline gap-2">
                <span className="font-semibold text-[var(--color-fg)]">INFY</span>
                <span className="text-[var(--color-fg)]">1,856.75</span>
                <span
                  aria-hidden
                  className="inline-flex items-baseline gap-0.5"
                  style={{ color: "var(--color-primary)" }}
                >
                  <span>▲</span>
                  <span>+1.1%</span>
                </span>
              </span>
              <span aria-hidden className="text-[var(--color-border)]">
                |
              </span>
              <span className="inline-flex items-baseline gap-2">
                <span className="font-semibold text-[var(--color-fg)]">HDFCBANK</span>
                <span className="text-[var(--color-fg)]">1,634.20</span>
                <span
                  aria-hidden
                  className="inline-flex items-baseline gap-0.5"
                  style={{ color: "var(--color-primary)" }}
                >
                  <span>▲</span>
                  <span>+0.6%</span>
                </span>
              </span>
              <span aria-hidden className="text-[var(--color-border)]">
                |
              </span>
              <span className="inline-flex items-baseline gap-2">
                <span className="font-semibold text-[var(--color-fg)]">SBIN</span>
                <span className="text-[var(--color-fg)]">821.45</span>
                <span
                  aria-hidden
                  className="inline-flex items-baseline gap-0.5"
                  style={{ color: "#eb5757" }}
                >
                  <span>▼</span>
                  <span>−0.3%</span>
                </span>
              </span>
              <span aria-hidden className="text-[var(--color-border)]">
                |
              </span>
              <span className="inline-flex items-baseline gap-2">
                <span className="font-semibold text-[var(--color-fg)]">WIPRO</span>
                <span className="text-[var(--color-fg)]">542.80</span>
                <span
                  aria-hidden
                  className="inline-flex items-baseline gap-0.5"
                  style={{ color: "var(--color-primary)" }}
                >
                  <span>▲</span>
                  <span>+2.4%</span>
                </span>
              </span>
            </div>
          </div>
          <h2
            className="text-[clamp(1.75rem,3vw,2.75rem)] leading-tight font-bold tracking-tight"
            style={{ fontFamily: "var(--font-display)" }}
          >
            4,000+ stocks, 300+ ETFs and 8,000+ active AMFI mutual funds, rebuilt every morning.{" "}
            <span data-ss-saffron-badge className="ml-2 align-middle">
              AMFI India
            </span>
          </h2>
          <p className="max-w-prose text-base leading-relaxed text-[var(--color-fg)]">
            The instrument universe is rebuilt daily by two pure-Node (zero deps) scripts running on
            GitHub Actions — NSE blocks requests from Vercel&apos;s servers, but a GitHub runner
            gets the same 2,568-row master list a home connection does. The equity build fetches the
            NSE master CSV, 17 NIFTY index constituent CSVs, and the NSE ETF API, warming a per-host
            cookie jar with browser-like <code className="font-mono text-sm">Sec-Fetch-*</code>{" "}
            headers because both NSE and NiftyIndices 403 anything else. A 27-value sector taxonomy
            is derived through a layered pipeline (NSE&apos;s industry tag → sectoral overlays →
            100-line keyword regex for the long-tail ~1,500 small-caps). NIFTY index membership is
            packed into a 5-bit field per instrument, driving cap-bucket and risk-tier
            classification.
          </p>
          <p className="max-w-prose text-base leading-relaxed text-[var(--color-fg)]">
            The MF build parses AMFI&apos;s proprietary semicolon-delimited{" "}
            <code className="font-mono text-sm">NAVAll.txt</code> (~17,000 raw rows, ~14,000 unique
            scheme codes), extracts AMC + category + plan + option from interleaved category
            headers, rolls 47 SEBI sub-categories into 7 buckets (Equity / Debt / Hybrid / Index /
            Solution / Commodity / FoF), and maps each fund to a benchmark. Output ships as
            content-addressed immutable JSON with a Brotli-q11 sidecar. A vercel.json rewrite swaps
            to <code className="font-mono text-sm">.br</code> when{" "}
            <code className="font-mono text-sm">Accept-Encoding</code> contains{" "}
            <code className="font-mono text-sm">br</code>.
          </p>
          <p className="max-w-prose text-base leading-relaxed text-[var(--color-fg)]">
            Quote caching is <strong className="font-medium">market-hours-aware</strong>:{" "}
            <code className="font-mono text-sm">is_market_open_ist()</code> drives both the Supabase
            TTL and the edge <code className="font-mono text-sm">Cache-Control</code> value — 5
            seconds while NSE is open, 300 seconds while closed. Scheduled jobs refresh instruments,
            fund NAVs, fundamentals and a tiered quote warm-up; each self-bails before the function
            time limit and resumes from where it stopped on the next run.
          </p>
        </div>
      </section>

      {/* § 10 — POLISH */}
      <section className="mb-20 grid grid-cols-12 gap-4 pt-10">
        <div className="col-span-12 flex flex-col gap-1 md:col-span-2">
          <p data-ss-section-number>§ 10</p>
          <p data-ss-section-label>Polish</p>
        </div>
        <div className="col-span-12 flex flex-col gap-6 md:col-span-10">
          <ul className="grid grid-cols-1 gap-5 md:grid-cols-2">
            {[
              [
                "800ms-debounced hottest-200 LRU cache",
                "The persisted-quote cache (ss.quotes.v3) writes only the 200 hottest symbols by last-access timestamp. A one-shot legacy migration deletes pre-split Reliance values from older keys so nobody paints with stale 2024-era numbers after a service-worker refresh.",
              ],
              [
                "Server-time anchor via performance.now()",
                "The market-status badge can't be spoofed by changing the system clock. The anchor is (performance.now() at sync midpoint, server's epoch ms); serverNow() adds the monotonic delta. Flipping your laptop to '9:30 AM on a Sunday' cannot fake 'Market Open'.",
              ],
              [
                "Intervention modal with 3-second read delay",
                "Before a panic-sell, the user sees historical recovery analog data. The 'Sell anyway' button counts down 3-2-1 before enabling. Escape and overlay-click are no-ops by design — Escape shakes the Hold button instead of closing.",
              ],
              [
                "Idempotency-key-based atomic apply_trade RPC",
                "transactions.idempotency_key is UNIQUE(user_id, key); a deterministic key generated once per click is held across retries. The PL/pgSQL function row-locks the portfolio, conditionally decrements cash, upserts holdings, and inserts the transaction in one transaction.",
              ],
              [
                "Chunked render with RAF yield",
                "The MF browser paints thousands of fund cards in 200-card chunks with requestAnimationFrame yields between batches; 'Tab not responding' never fires. Two cooperating IntersectionObservers (200% rootMargin to hydrate, 600% to dehydrate back to skeleton) keep the DOM bounded.",
              ],
              [
                "Orders fill without the app open",
                "Limit orders and AMOs used to execute only inside the user's browser tab — and for teenagers the market is open during the school day, so orders sat unfilled for up to 128 days. Matching now runs server-side on a schedule, priced from the server's own quotes; 74 stuck orders were filled at their original limit and 24 users got an apology notice.",
              ],
            ].map(([title, body]) => (
              <li
                key={title}
                data-ss-rounded-card
                className="flex flex-col gap-3 px-6 py-6 sm:px-7"
              >
                <div className="flex items-start gap-3">
                  <span data-ss-icon-square aria-hidden>
                    ◇
                  </span>
                  <p className="text-sm leading-snug font-semibold text-[var(--color-primary)]">
                    {title}
                  </p>
                </div>
                <p className="text-sm leading-relaxed text-[var(--color-fg)]">{body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* § 11 — HARDENING */}
      <section className="mb-20 grid grid-cols-12 gap-4 pt-10">
        <div className="col-span-12 flex flex-col gap-1 md:col-span-2">
          <p data-ss-section-number>§ 11</p>
          <p data-ss-section-label>Hardening</p>
        </div>
        <div className="col-span-12 flex flex-col gap-6 md:col-span-10">
          <h2
            className="text-[clamp(1.75rem,3vw,2.75rem)] leading-tight font-bold tracking-tight"
            style={{ fontFamily: "var(--font-display)" }}
          >
            September: the month I stopped trusting the client.
          </h2>
          <p className="max-w-prose text-base leading-relaxed text-[var(--color-fg)]">
            Reading the production database end to end turned up the kind of bugs a demo never
            shows. Orders only executed while the user&apos;s own browser tab was open — and for
            teenagers the market is open during the school day — so some sat for 128 days with cash
            reserved. Trade prices were taken from the client. And the money tables would accept a
            direct write from any logged-in user.
          </p>
          <ul className="grid grid-cols-1 gap-5 md:grid-cols-3">
            {[
              [
                "Server-side execution",
                "Limit orders and after-market orders are matched on a schedule by the server, priced from its own quotes. 74 stuck orders were filled at their original limit and 24 users got a personal apology notice.",
              ],
              [
                "Server-priced trades",
                "Every trade books the server's reference price; the client's number is advisory. Money tables accept no direct writes — only the trade functions can change a balance.",
              ],
              [
                "Red-teamed",
                "24 adversarial probes as a real logged-in user — minting cash, poisoning prices, writing another user's rows, calling admin functions. None got through, and CI tests now fail if any fix regresses.",
              ],
            ].map(([title, body]) => (
              <li
                key={title}
                data-ss-rounded-card
                className="flex flex-col gap-3 px-6 py-6 sm:px-7"
              >
                <p className="text-sm leading-snug font-semibold text-[var(--color-primary)]">
                  {title}
                </p>
                <p className="text-sm leading-relaxed text-[var(--color-fg)]">{body}</p>
              </li>
            ))}
          </ul>
          <p className="max-w-prose text-base leading-relaxed text-[var(--color-fg)]">
            The same week I rebuilt the coach from its logs. Most of its 46 defects were found by
            reading over a thousand real coach messages rather than by any test — including a
            trading record it had invented for one user and defended for four turns. The fix was
            two-sided: forbid invention in the prompt, and give the model real trade history, real
            orders and a real watchlist so it never has to guess.
          </p>
        </div>
      </section>

      {/* § 12 — ANDROID */}
      <section className="mb-20 grid grid-cols-12 gap-4 pt-10">
        <div className="col-span-12 flex flex-col gap-1 md:col-span-2">
          <p data-ss-section-number>§ 12</p>
          <p data-ss-section-label>Android</p>
        </div>
        <div className="col-span-12 flex flex-col gap-6 md:col-span-10">
          <h2
            className="text-[clamp(1.75rem,3vw,2.75rem)] leading-tight font-bold tracking-tight"
            style={{ fontFamily: "var(--font-display)" }}
          >
            A native Android client in Kotlin.
          </h2>
          <p className="max-w-prose text-base leading-relaxed text-[var(--color-fg)]">
            The web app stays the primary product, but a native client is on the way: a Jetpack
            Compose port with integer-paise money maths, all nine bias detectors ported to the same
            thresholds as the web, the panic-sell intervention, crash replay, limit orders, news,
            mutual funds and a dark mode — at version 0.5.0 with a signed release build. It talks to
            the same API as the website, so no provider key ever ships inside the app.
          </p>
        </div>
      </section>

      {/* § 13 — LIMITATIONS */}
      <section className="mb-20 grid grid-cols-12 gap-4 pt-10">
        <div className="col-span-12 flex flex-col gap-1 md:col-span-2">
          <p data-ss-section-number>§ 13</p>
          <p data-ss-section-label>Honest limits</p>
        </div>
        <div className="col-span-12 flex flex-col gap-3 md:col-span-10">
          <ul className="ml-6 max-w-prose list-disc space-y-3 text-base leading-relaxed text-[var(--color-fg)]">
            <li>
              <strong className="font-medium">No tips channel.</strong> StockSaathi is not connected
              to any trading-signal or tips channel that uses a similar name.
            </li>
            <li>
              <strong className="font-medium">
                Yahoo NSE data is officially 15-minute delayed.
              </strong>{" "}
              The app flags a quote as delayed via the{" "}
              <code className="font-mono text-sm">staleAgeMinutes</code> flag when Yahoo&apos;s own{" "}
              <code className="font-mono text-sm">ts</code> is older than 5 minutes during market
              hours. The product calls itself a simulator and says prices can be delayed.
            </li>
            <li>
              <strong className="font-medium">The coach never gives buy/sell advice.</strong> The
              decision is structural, not stylistic — the prompt forbids it, the output filter
              blocks 25 forbidden phrases, the deterministic detectors carry the regulatorily
              sensitive output.
            </li>
            <li>
              <strong className="font-medium">
                SELL-side limit orders don&apos;t reserve quantity.
              </strong>{" "}
              The schema comment is candid:{" "}
              <em>
                &ldquo;multi-order users can oversell. For the pitch scale this is
                acceptable.&rdquo;
              </em>
            </li>
            <li>
              <strong className="font-medium">NSE 2026 holiday list is hardcoded.</strong> NSE
              doesn&apos;t expose a public holiday API; the file flags itself for annual update.
            </li>
            <li>
              <strong className="font-medium">No real money.</strong> No real trades, no real advice
              — the legal posture that lets a teen-targeted app sidestep India&apos;s
              investor-suitability regulations.
            </li>
          </ul>
        </div>
      </section>

      {/* § 14 — NUMBERS */}
      <section className="grid grid-cols-12 gap-4 pt-10">
        <div className="col-span-12 flex flex-col gap-1 md:col-span-2">
          <p data-ss-section-number>§ 14</p>
          <p data-ss-section-label>Numbers</p>
        </div>
        <div className="col-span-12 md:col-span-10">
          <ul className="grid grid-cols-2 gap-3 md:grid-cols-4">
            {[
              ["4,000+", "NSE + BSE stocks"],
              ["8,000+", "active AMFI mutual funds"],
              ["9", "deterministic bias detectors"],
              ["8", "coach tools"],
              ["13", "crash replays (3 hand-built, 10 featured)"],
              ["3", "SEBI guardrail layers"],
              ["~1.4s", "coach first word (was ~6.6s)"],
              ["24", "red-team probes, 0 breaches"],
              ["5s / 300s", "market-open / closed TTL"],
              ["4-tier", "fundamentals fallback"],
              ["300+", "ETFs"],
              ["paise", "all money as bigint"],
            ].map(([num, label]) => (
              <li key={label} data-ss-stat-tile data-ss-rounded>
                <p
                  data-ss-stat-number
                  className="text-2xl font-bold text-[var(--color-primary)] tabular-nums"
                >
                  {num}
                </p>
                <p className="mt-2 text-[11px] font-medium text-[var(--color-muted)]">{label}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* § 15 — NEXT */}
      <section className="mb-20 grid grid-cols-12 gap-4 pt-10">
        <div className="col-span-12 flex flex-col gap-1 md:col-span-2">
          <p data-ss-section-number>§ 15</p>
          <p data-ss-section-label>Next</p>
        </div>
        <div className="col-span-12 flex flex-col gap-6 md:col-span-10">
          <h2
            className="text-[clamp(1.75rem,3vw,2.75rem)] leading-tight font-bold tracking-tight"
            style={{ fontFamily: "var(--font-display)" }}
          >
            What happens next.
          </h2>
          <ul className="ml-6 max-w-prose list-disc space-y-3 text-base leading-relaxed text-[var(--color-fg)]">
            <li>
              <strong className="font-medium">A school paper-trading competition</strong> run on
              StockSaathi, open to Classes IX–XII.
            </li>
            <li>
              <strong className="font-medium">The Android client</strong> to full parity with the
              web, then onto the Play Store.
            </li>
            <li>
              <strong className="font-medium">Going all in after Class XII boards</strong> — and,
              once I turn 18, building StockSaathi toward a real brokerage.
            </li>
          </ul>
        </div>
      </section>
    </div>
  );
}
