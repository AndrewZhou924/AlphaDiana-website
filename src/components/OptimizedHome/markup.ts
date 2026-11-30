// Authored HTML and SVG stay readable; Docusaurus renders this trusted static content.
const markup = `<div class="read-progress" id="read-progress" aria-hidden="true"></div>
  <div class="suite-bar">
    <div class="suite-bar-inner">
      <div class="suite-brand">TMLR Group · Alpha research suite</div>
      <div class="suite-links">
        <a class="suite-link " href="https://alphaapollo.org/" target="_blank" rel="noopener"><span class="dot dot-apollo"></span>AlphaApollo · Execute</a>
        <a class="suite-link is-active" href="https://alphadiana.org/" target="_blank" rel="noopener"><span class="dot dot-diana"></span>AlphaDiana · Measure</a>
        <a class="suite-link " href="https://alphahebe.org/" target="_blank" rel="noopener"><span class="dot dot-hebe"></span>AlphaHebe · Optimize</a>
      </div>
    </div>
  </div>

  <header class="site-header">
    <div class="container header-inner">
      <a class="brand-home" href="#top"><svg class="nav-logo" viewBox="198 168 905 890" aria-hidden="true" focusable="false"><image href="/img/brand/blue-arrow-logo.svg" width="1254" height="1254" /></svg><span>AlphaDiana</span></a>
      <nav class="site-nav" aria-label="AlphaDiana sections">
        <a href="#positioning">Positioning</a>
        <a href="#scope">Scope</a>
        <a href="#architecture">Architecture</a>
        <a href="#quickstart">Quick start</a>
        <a href="#citation">Citation</a>
      </nav>
      <a class="btn-outline-sm" href="https://arxiv.org/abs/2610.20675" target="_blank" rel="noopener">Paper</a>
    </div>
  </header>

  <section class="hero" id="top">
    <div class="container hero-inner">
      <div class="hero-eyebrow">Open measurement system · TMLR Group</div>
      <div class="hero-lockup"><svg class="hero-logo" viewBox="198 168 905 890" aria-hidden="true" focusable="false"><image href="/img/brand/blue-arrow-logo.svg" width="1254" height="1254" /></svg><span class="hero-wordmark">AlphaDiana</span></div>
      <h1 class="hero-title">A measurement system for agents in verifiable reasoning tasks.</h1>
      <p class="hero-abstract">
        Compare scores, resource use, and execution traces across models and harnesses on verifiable tasks. <strong>AlphaDiana</strong> runs agents on benchmarks, scores answers under explicit contracts, and saves full execution evidence for offline analysis and rescoring. Experiments and analyses of agent behavior, components, and efficiency appear in the <a href="https://arxiv.org/abs/2610.20675" target="_blank" rel="noopener">paper</a>.
      </p>
      <div class="hero-actions">
        <a class="btn-primary" href="https://arxiv.org/abs/2610.20675" target="_blank" rel="noopener">Paper</a>
        <a class="btn-secondary" href="https://github.com/tmlr-group/AlphaDiana" target="_blank" rel="noopener">GitHub</a>
        <a class="btn-secondary" href="https://github.com/tmlr-group/AlphaDiana/blob/9eaeaf639e9a77db56d2ca398fabeaa47046cdba/docs/README.md" target="_blank" rel="noopener">Documentation</a>
        <a class="btn-secondary" href="#citation">BibTeX</a>
      </div>
      <div class="triad-bar" aria-label="Alpha research suite"><a class="triad-item" href="https://alphaapollo.org/" target="_blank" rel="noopener"><div class="triad-top"><svg class="triad-logo" viewBox="50 148 1155 930" aria-hidden="true" focusable="false"><image href="/img/brand/red-a-logo.svg" width="1254" height="1254" /></svg><div><span class="triad-step">01 · Execute</span><strong class="triad-name">AlphaApollo</strong></div></div><span class="triad-desc">Deep agentic reasoning across domains</span></a><a class="triad-item is-active" href="https://alphadiana.org/" target="_blank" rel="noopener"><div class="triad-top"><svg class="triad-logo" viewBox="198 168 905 890" aria-hidden="true" focusable="false"><image href="/img/brand/blue-arrow-logo.svg" width="1254" height="1254" /></svg><div><span class="triad-step">02 · Measure</span><strong class="triad-name">AlphaDiana</strong></div></div><span class="triad-desc">Verifiable benchmarking & trace analysis</span></a><a class="triad-item" href="https://alphahebe.org/" target="_blank" rel="noopener"><div class="triad-top"><svg class="triad-logo" viewBox="260 175 745 890" aria-hidden="true" focusable="false"><image href="/img/brand/green-h-logo.svg" width="1254" height="1254" /></svg><div><span class="triad-step">03 · Optimize</span><strong class="triad-name">AlphaHebe</strong></div></div><span class="triad-desc">Harness & model optimization from feedback</span></a></div>
    </div>
  </section>

  <section class="section" id="positioning">
    <div class="container">
      <div class="sec-head">
        <span class="sec-index">01 · Positioning and empirical findings</span>
        <h2>Why AlphaDiana?</h2>
        <p class="sec-lead">A <strong>harness</strong> controls how a model uses prompts, tools, skills, and persistent state. Click any panel in the interactive figures below to compare measurement paradigms.</p>
      </div>

      <figure class="acad-figure original-figure" id="positioning-figure">
        <div class="fig-frame">
          <button type="button" class="fig-zoom-btn" aria-label="Enlarge AlphaDiana positioning figure" data-zoom-caption="Figure 1. A model, its harness, and its execution settings jointly shape agent behavior across macro (trajectory) and micro (component) evaluations.">
            <img src="/img/release/alphadiana-motivation.png" alt="AlphaDiana positioning: models, harnesses, and macro and micro evaluation" width="3164" height="784" loading="lazy" decoding="async" />
            <span class="zoom-badge">Enlarge figure ⤢</span>
          </button>
        </div>
        <figcaption><strong>Figure 1 · Positioning.</strong> A model, its harness, and its execution settings jointly shape agent behavior across macro (trajectory) and micro (component) evaluations.</figcaption>
      </figure>

      <div class="idiag-card">
        <div class="idiag-toolbar">
          <span class="idiag-label">Interactive guide · How AlphaDiana measures agents</span>
          <div class="idiag-hint"><span>Click a paradigm to inspect</span><button type="button" class="idiag-reset">Show all</button></div>
        </div>
        <div class="idiag-canvas">
          <div class="grid-3">
            <button type="button" class="dnode"
              data-kicker="(a) Model and agent"
              data-title="How models and harnesses shape behavior"
              data-desc="The same foundation model exhibits markedly different reasoning behavior when wrapped in different harnesses (prompts, tools, skills, persistent memory, and sandbox settings)."
              data-meta="Axes: Model · Harness · Execution settings"
              data-href="https://github.com/tmlr-group/AlphaDiana/blob/9eaeaf639e9a77db56d2ca398fabeaa47046cdba/docs/concepts/evaluation-axes.md" data-href-label="Evaluation axes →">
              <span class="dnode-tag">(a) Context</span>
              <span class="dnode-title">Model and agent</span>
              <span class="dnode-sub">Foundation model + harness (prompts, tools, skills, state) jointly shape behavior.</span>
            </button>
            <button type="button" class="dnode"
              data-kicker="(b) Existing measurement"
              data-title="Isolated model or agent scores"
              data-desc="Conventional benchmarks report isolated final scores without standardized harness controls, canonical trajectory evidence, or offline rescoring contracts."
              data-meta="Gap: Hard to separate model gain from harness / budget confounders"
              data-href="https://arxiv.org/abs/2610.20675" data-href-label="Read paper →">
              <span class="dnode-tag">(b) Limitation</span>
              <span class="dnode-title">Existing measurement</span>
              <span class="dnode-sub">Scores detached from controlled components, budgets, and reproducible traces.</span>
            </button>
            <button type="button" class="dnode" data-default="true"
              data-kicker="(c) AlphaDiana measurement"
              data-title="Macro and micro evidence"
              data-desc="Links verifiable benchmark scores directly to canonical JSONL execution traces, enabling both macro (trajectory-level) comparisons and micro (component ablation: tools, skills, memory) measurements."
              data-meta="Macro: Scores, behavior, entropy, tokens, time · Micro: Tool, skill and memory interventions"
              data-href="https://github.com/tmlr-group/AlphaDiana/blob/9eaeaf639e9a77db56d2ca398fabeaa47046cdba/docs/analysis/saved-run-analysis.md" data-href-label="Saved-run analysis →">
              <span class="dnode-tag">(c) AlphaDiana</span>
              <span class="dnode-title">AlphaDiana measurement</span>
              <span class="dnode-sub">Model × harness × benchmark, with controlled component comparisons.</span>
            </button>
          </div>
        </div>
        <div class="idiag-inspector">
          <div class="insp-body"><div class="insp-kicker"></div><h3 class="insp-title"></h3><p class="insp-desc"></p><div class="insp-meta"></div></div>
          <a class="insp-link" href="https://github.com/tmlr-group/AlphaDiana/blob/9eaeaf639e9a77db56d2ca398fabeaa47046cdba/docs/concepts/evaluation-axes.md" target="_blank" rel="noopener">Evaluation axes →</a>
        </div>
      </div>

      <figure class="acad-figure original-figure" id="measurement-figure" style="margin-top: 28px;">
        <div class="fig-frame">
          <button type="button" class="fig-zoom-btn" aria-label="Enlarge execution and measurement overview" data-zoom-caption="Figure 2. Execution produces canonical traces and artifacts. Paper examples show benchmark scores, failure-label incidence, output-token usage, and tool-removal effects.">
            <img src="/img/release/alphadiana-overview.png" alt="AlphaDiana execution and measurement overview, including benchmark scores, failure modes, output tokens, and tool ablations" width="3169" height="1607" loading="lazy" decoding="async" />
            <span class="zoom-badge">Enlarge figure ⤢</span>
          </button>
        </div>
        <figcaption><strong>Figure 2 · Execution and measurement.</strong> Execution produces canonical traces and artifacts. Paper examples show benchmark scores, failure-label incidence, output-token usage, and tool-removal effects.</figcaption>
      </figure>

      <div class="idiag-card">
        <div class="idiag-toolbar">
          <span class="idiag-label">Interactive guide · Execution and measurement overview</span>
          <div class="idiag-hint"><span>Click any execution or analysis block</span><button type="button" class="idiag-reset">Show all</button></div>
        </div>
        <div class="idiag-canvas">
          <div class="dgroup">
            <div class="dgroup-title"><span>(a) Execution</span><span>Canonical traces &amp; artifacts</span></div>
            <div class="grid-4">
              <button type="button" class="dnode"
                data-kicker="Execution · Step 1"
                data-title="Experiment configuration"
                data-desc="Declarative YAML / Python configs bind task suites, model–harness pairs, sampling budgets, concurrency, and isolation rules."
                data-meta="CLI: alphadiana validate <config.yaml>"
                data-href="https://github.com/tmlr-group/AlphaDiana/blob/9eaeaf639e9a77db56d2ca398fabeaa47046cdba/docs/configuration/README.md" data-href-label="Configuration →">
                <span class="dnode-tag">Config</span><span class="dnode-title">Experiment configuration</span><span class="dnode-sub">Tasks, model, harness, budgets</span>
              </button>
              <button type="button" class="dnode"
                data-kicker="Execution · Step 2"
                data-title="Runner"
                data-desc="Checks config validity, loads benchmark/harness adapters, dispatches task instances, and coordinates resume and concurrency."
                data-meta="CLI: alphadiana compute <config.yaml>"
                data-href="https://github.com/tmlr-group/AlphaDiana/blob/9eaeaf639e9a77db56d2ca398fabeaa47046cdba/docs/architecture/README.md" data-href-label="Architecture →">
                <span class="dnode-tag">Dispatch</span><span class="dnode-title">Runner</span><span class="dnode-sub">Validate · Load adapters · Schedule</span>
              </button>
              <button type="button" class="dnode"
                data-kicker="Execution · Step 3"
                data-title="Isolated sandboxes"
                data-desc="Provides local or containerized execution for harness tools and state, with models accessed through configured endpoints."
                data-meta="Execution isolation and tool capture"
                data-href="https://github.com/tmlr-group/AlphaDiana/blob/9eaeaf639e9a77db56d2ca398fabeaa47046cdba/docs/architecture/sandboxes.md" data-href-label="Sandboxes →">
                <span class="dnode-tag">Isolation</span><span class="dnode-title">Isolated sandboxes</span><span class="dnode-sub">Podman · Docker · ROCK · Harbor</span>
              </button>
              <button type="button" class="dnode"
                data-kicker="Execution · Step 4"
                data-title="Saved artifacts"
                data-desc="Persists canonical JSONL trajectories, run records and supported verifier snapshots, score_status validity flags, logs, and token/time records for offline reopening."
                data-meta="Enables offline rescore() without re-running solvers"
                data-href="https://github.com/tmlr-group/AlphaDiana/blob/9eaeaf639e9a77db56d2ca398fabeaa47046cdba/docs/architecture/scoring-and-results.md" data-href-label="Scoring &amp; results →">
                <span class="dnode-tag">Evidence</span><span class="dnode-title">Saved artifacts</span><span class="dnode-sub">Trajectories · Verifier snapshots · Run records</span>
              </button>
            </div>
          </div>
          <div class="dgroup" style="margin-top: 12px;">
            <div class="dgroup-title"><span>(b) Measurement</span><span>Offline analysis &amp; export</span></div>
            <div class="grid-4">
              <button type="button" class="dnode" data-default="true"
                data-kicker="Measurement · Macro"
                data-title="Benchmark scores"
                data-desc="Computes Accuracy, Pass@k, Avg@k, and continuous metrics via exact, numeric, symbolic, LLM-judge, or official verifier scorers with explicit score_status tracking."
                data-meta="Always checks planned vs. valid sample counts"
                data-href="https://github.com/tmlr-group/AlphaDiana/blob/9eaeaf639e9a77db56d2ca398fabeaa47046cdba/docs/architecture/scoring-and-results.md" data-href-label="Scoring →">
                <span class="dnode-tag">Macro</span><span class="dnode-title">Benchmark scores</span><span class="dnode-sub">Accuracy · Pass@k · Avg@k · score_status</span>
              </button>
              <button type="button" class="dnode"
                data-kicker="Measurement · Diagnostics"
                data-title="Failure modes"
                data-desc="Traces wrong answers through tool interactions, post-tool entropy, and optional LLM action/failure annotations (--judge / judge=True)."
                data-meta="Finding: Low entropy can still accompany errors"
                data-href="https://github.com/tmlr-group/AlphaDiana/blob/9eaeaf639e9a77db56d2ca398fabeaa47046cdba/docs/analysis/saved-run-analysis.md#built-in-measurements" data-href-label="Measurements →">
                <span class="dnode-tag">Diagnostics</span><span class="dnode-title">Failure modes</span><span class="dnode-sub">Post-tool entropy · Action/failure labels</span>
              </button>
              <button type="button" class="dnode"
                data-kicker="Measurement · Efficiency"
                data-title="Output statistics"
                data-desc="Measures output tokens and elapsed time from saved rollouts. The paper compares output tokens per attempt and per correct answer; it does not include input tokens in that efficiency metric."
                data-meta="Output tokens · Elapsed time · Output tokens per correct answer"
                data-href="https://arxiv.org/abs/2610.20675" data-href-label="Paper analysis →">
                <span class="dnode-tag">Efficiency</span><span class="dnode-title">Output statistics</span><span class="dnode-sub">Output tokens · Time · Output tokens per correct answer</span>
              </button>
              <button type="button" class="dnode"
                data-kicker="Measurement · Micro"
                data-title="Component comparisons"
                data-desc="Compares saved runs from matched tool, skill and memory interventions. Each intervention requires executing its corresponding configuration before offline comparison."
                data-meta="Finding: Component gains depend on model–harness config"
                data-href="https://github.com/tmlr-group/AlphaDiana/blob/9eaeaf639e9a77db56d2ca398fabeaa47046cdba/docs/concepts/evaluation-axes.md" data-href-label="Evaluation axes →">
                <span class="dnode-tag">Micro</span><span class="dnode-title">Component comparisons</span><span class="dnode-sub">Tool-removal · Skill &amp; memory effects</span>
              </button>
            </div>
          </div>
        </div>
        <div class="idiag-inspector">
          <div class="insp-body"><div class="insp-kicker"></div><h3 class="insp-title"></h3><p class="insp-desc"></p><div class="insp-meta"></div></div>
          <a class="insp-link" href="https://github.com/tmlr-group/AlphaDiana/blob/9eaeaf639e9a77db56d2ca398fabeaa47046cdba/docs/analysis/saved-run-analysis.md" target="_blank" rel="noopener">Measurements →</a>
        </div>
      </div>

      <div class="protocol-box">
        <div class="protocol-title">Selected findings from the paper (<a href="https://arxiv.org/abs/2610.20675" target="_blank" rel="noopener">arXiv:2610.20675</a>)</div>
        <ul class="protocol-list">
          <li><strong>Configuration-dependent component gains:</strong> In the evaluated configurations, gains from tools, skills, and memory vary with the model–harness pairing.</li>
          <li><strong>Low entropy still accompanies errors:</strong> Post-tool token entropy can remain low even on incorrect trajectories, motivating execution-grounded failure diagnostics.</li>
          <li><strong>Shorter rollouts ≠ fewer output tokens per correct answer:</strong> Generating fewer output tokens per attempt does not automatically reduce output tokens per correct answer once accuracy is accounted for.</li>
        </ul>
        <p class="sub-note">The paper’s memory findings concern the evaluated harnesses and protocols (<a href="https://arxiv.org/pdf/2610.20675v1#page=10" target="_blank" rel="noopener">Figures 13–14</a>). The capability table below describes the release’s configurable evaluation axes.</p>
      </div>
    </div>
  </section>

  <section class="section section-tinted" id="scope">
    <div class="container">
      <div class="sec-head">
        <span class="sec-index">02 · Scope at a glance</span>
        <h2>Evaluation scope and capabilities</h2>
        <p class="sec-lead">Follow setup, execution, measurement, and extension in the table below; links lead to full catalogs and runtime guides.</p>
      </div>
      <div class="table-wrap">
        <table class="acad-table">
          <thead><tr><th style="width:14%">Layer</th><th style="width:17%">Dimension</th><th>Coverage</th></tr></thead>
          <tbody>
            <tr><td rowspan="3"><strong>Configure</strong></td><td><a href="https://github.com/tmlr-group/AlphaDiana/blob/9eaeaf639e9a77db56d2ca398fabeaa47046cdba/docs/harnesses/README.md" target="_blank" rel="noopener">Harnesses</a></td><td>DirectLLM, OpenCode, OpenClaw, ZeroClaw, Pi, DeepSeek, SWE-Agent, Terminus2, AlphaApollo, Bio &amp; Robotics</td></tr>
            <tr><td><a href="https://github.com/tmlr-group/AlphaDiana/blob/9eaeaf639e9a77db56d2ca398fabeaa47046cdba/docs/concepts/evaluation-axes.md" target="_blank" rel="noopener">Components</a></td><td><strong>Tools</strong> (full / filtered) · <strong>Skills</strong> (math / general) · <strong>Memory</strong> (intra / cross-sample / cross-task)</td></tr>
            <tr><td><a href="https://github.com/tmlr-group/AlphaDiana/blob/9eaeaf639e9a77db56d2ca398fabeaa47046cdba/docs/architecture/sandboxes.md" target="_blank" rel="noopener">Environments</a></td><td>Local, rootless Podman, Docker, ROCK, Harbor · any OpenAI-compatible model endpoint</td></tr>
            <tr><td rowspan="2"><strong>Run</strong></td><td><a href="https://github.com/tmlr-group/AlphaDiana/blob/9eaeaf639e9a77db56d2ca398fabeaa47046cdba/docs/benchmarks/README.md" target="_blank" rel="noopener">Benchmarks</a></td><td>Math &amp; QA (AIME, GPQA, HLE, IMO, MMMU-Pro) · SWE &amp; Systems (SWE-bench, TB2, Harbor, KVStore) · Algorithms &amp; Kernels (ALE-Bench, Frontier-CS, FlashInfer, SkyDiscover, Math Opt) · <a href="https://github.com/tmlr-group/AlphaDiana/blob/9eaeaf639e9a77db56d2ca398fabeaa47046cdba/extensions/bio/README.md" target="_blank" rel="noopener">Bio</a> &amp; <a href="https://github.com/tmlr-group/AlphaDiana/blob/9eaeaf639e9a77db56d2ca398fabeaa47046cdba/extensions/robotics/README.md" target="_blank" rel="noopener">Robotics</a></td></tr>
            <tr><td><a href="https://github.com/tmlr-group/AlphaDiana/blob/9eaeaf639e9a77db56d2ca398fabeaa47046cdba/docs/configuration/README.md" target="_blank" rel="noopener">Execution</a></td><td>CLI / YAML, Python API, <a href="https://github.com/tmlr-group/AlphaDiana/blob/9eaeaf639e9a77db56d2ca398fabeaa47046cdba/docs/workspaces/dashboard.md" target="_blank" rel="noopener">Dashboard</a> · sampling, budgets, concurrency, resume</td></tr>
            <tr><td rowspan="2"><strong>Measure</strong></td><td><a href="https://github.com/tmlr-group/AlphaDiana/blob/9eaeaf639e9a77db56d2ca398fabeaa47046cdba/docs/architecture/scoring-and-results.md" target="_blank" rel="noopener">Scoring</a></td><td>Exact, numeric, symbolic, LLM judge, official verifiers, continuous metrics (<code>score_status</code> validity)</td></tr>
            <tr><td><a href="https://github.com/tmlr-group/AlphaDiana/blob/9eaeaf639e9a77db56d2ca398fabeaa47046cdba/docs/analysis/saved-run-analysis.md#built-in-measurements" target="_blank" rel="noopener">Analysis</a></td><td>Accuracy, Pass@k, Avg@k, tokens, time, post-tool entropy, LLM action/failure labels, offline <code>rescore()</code></td></tr>
            <tr><td><strong>Extend</strong></td><td><a href="https://github.com/tmlr-group/AlphaDiana/blob/9eaeaf639e9a77db56d2ca398fabeaa47046cdba/docs/architecture/registries.md" target="_blank" rel="noopener">Plugins</a></td><td>Benchmarks, harnesses, sandboxes, scorers, observational and reference-free metrics, companion wheels</td></tr>
          </tbody>
        </table>
      </div>
      <details class="acad-details">
        <summary>Runtime notes &amp; discovery</summary>
        <ul>
          <li>Run <code>alphadiana list-benchmarks</code> to list all suites active in your current installation (including installed Bio/Robotics companions).</li>
          <li>Always check <code>score_status</code> and planned vs. valid sample counts when comparing runs; match scorers, isolation, and budgets.</li>
          <li>Post-tool entropy requires captured probabilities with tool-feedback attribution; action/failure annotations require an explicitly enabled analysis model (<code>--judge</code> / <code>judge=True</code>).</li>
        </ul>
      </details>
    </div>
  </section>

  <section class="section" id="architecture">
    <div class="container">
      <div class="sec-head">
        <span class="sec-index">03 · Interactive system architecture</span>
        <h2>Four-stage measurement architecture</h2>
        <p class="sec-lead">Click any architectural subsystem below to inspect how sessions, harnesses, sandboxes, and offline artifacts connect.</p>
      </div>

      <figure class="acad-figure original-figure" id="architecture-figure">
        <div class="fig-frame">
          <button type="button" class="fig-zoom-btn" aria-label="Enlarge AlphaDiana system architecture" data-zoom-caption="Figure 3. The runner manages sessions and harnesses; saved evidence connects execution, scoring, and offline analysis.">
            <img src="/img/release/alphadiana-system.png" alt="AlphaDiana system architecture: configuration, runner, session management, and artifact analysis" width="3015" height="984" loading="lazy" decoding="async" />
            <span class="zoom-badge">Enlarge figure ⤢</span>
          </button>
        </div>
        <figcaption><strong>Figure 3 · System architecture.</strong> The runner manages sessions and harnesses; saved evidence connects execution, scoring, and offline analysis.</figcaption>
      </figure>

      <div class="idiag-card">
        <div class="idiag-toolbar">
          <span class="idiag-label">Interactive guide · AlphaDiana system architecture</span>
          <div class="idiag-hint"><span>Click a subsystem to highlight</span><button type="button" class="idiag-reset">Show all</button></div>
        </div>
        <div class="idiag-canvas">
          <div class="stack-v">
            <button type="button" class="dnode"
              data-kicker="Layer 1 · Configuration"
              data-title="1. Configuration (Dataset · Model · Harness · Environment · Scorer · Analyzer)"
              data-desc="Explicitly registers and validates all experiment axes before execution begins, ensuring reproducible budgets, scorer contracts, and isolation settings."
              data-meta="Module: alphadiana/workflows/ &amp; setup/components.py"
              data-href="https://github.com/tmlr-group/AlphaDiana/blob/9eaeaf639e9a77db56d2ca398fabeaa47046cdba/docs/architecture/README.md" data-href-label="Architecture guide →">
              <span class="dnode-tag">1 · Configuration</span>
              <span class="dnode-title">Dataset · Model · Harness · Environment · Scorer · Analyzer</span>
              <span class="dnode-sub">Explicit registration and pre-flight validation of all experiment parameters.</span>
            </button>
            <div class="grid-3">
              <button type="button" class="dnode"
                data-kicker="Layer 3 · Session management"
                data-title="Session management and inference engine"
                data-desc="Allocates isolated or shared sessions under the configured reuse policy, manages containers, and routes inference calls to local (vLLM/SGLang) or remote OpenAI-compatible APIs."
                data-meta="Shared sessions · Isolated sandboxes · Native token capture"
                data-href="https://github.com/tmlr-group/AlphaDiana/blob/9eaeaf639e9a77db56d2ca398fabeaa47046cdba/docs/harnesses/native-capture-api.md" data-href-label="Native capture API →">
                <span class="dnode-tag">3 · Sessions</span>
                <span class="dnode-title">Session management and inference</span>
                <span class="dnode-sub">Session lifecycle · Container pool · Local/Remote API proxy</span>
              </button>
              <button type="button" class="dnode" data-default="true"
                data-kicker="Layer 2 · Runner"
                data-title="Runner and agent runtimes"
                data-desc="Dispatches tasks to native harness runtimes (DirectLLM, OpenCode, Pi, AlphaApollo, etc.) and invokes configured scorers. Harness runtimes retain their own model–tool control loops."
                data-meta="Supports AlphaApollo via the apollo adapter"
                data-href="https://github.com/tmlr-group/AlphaDiana/blob/9eaeaf639e9a77db56d2ca398fabeaa47046cdba/docs/harnesses/apollo.md" data-href-label="Apollo adapter →">
                <span class="dnode-tag">2 · Runner</span>
                <span class="dnode-title">Runner and harness adapters</span>
                <span class="dnode-sub">Query dispatch · Agent runtimes · Verifier scoring</span>
              </button>
              <button type="button" class="dnode"
                data-kicker="Layer 4 · Artifact analysis"
                data-title="Canonical JSONL store and offline analyzer"
                data-desc="Persists normalized artifacts (answers, score_status, trajectories, usage) and supplies verified verdicts (valid_scored) and diagnostics to AlphaHebe or offline exports."
                data-meta="Public interfaces → AlphaHebe and review workspace"
                data-href="https://github.com/tmlr-group/AlphaDiana/blob/9eaeaf639e9a77db56d2ca398fabeaa47046cdba/docs/public-interfaces.md" data-href-label="Public interfaces →">
                <span class="dnode-tag">4 · Artifacts</span>
                <span class="dnode-title">Artifacts and offline analysis</span>
                <span class="dnode-sub">Normalized JSONL · Offline rescore() · Figure/table export</span>
              </button>
            </div>
          </div>
        </div>
        <div class="idiag-inspector">
          <div class="insp-body"><div class="insp-kicker"></div><h3 class="insp-title"></h3><p class="insp-desc"></p><div class="insp-meta"></div></div>
          <a class="insp-link" href="https://github.com/tmlr-group/AlphaDiana/blob/9eaeaf639e9a77db56d2ca398fabeaa47046cdba/docs/architecture/README.md" target="_blank" rel="noopener">Architecture →</a>
        </div>
      </div>
    </div>
  </section>

  <section class="section section-tinted" id="quickstart">
    <div class="container">
      <div class="sec-head">
        <span class="sec-index">04 · Quick start and Python API</span>
        <h2>Install, run, and analyze</h2>
        <p class="sec-lead">Click any component in the Functional API diagram below to highlight its corresponding lines in the Python example.</p>
      </div>

      <figure class="acad-figure original-figure" id="interface-figure">
        <div class="fig-frame">
          <button type="button" class="fig-zoom-btn" aria-label="Enlarge AlphaDiana Python interface" data-zoom-caption="Figure 4. Component composition and analysis workflow. The interactive guide below highlights the corresponding lines in the Python example.">
            <img src="/img/release/alphadiana-interface.png" alt="AlphaDiana functional Python interface: agent, dataset, scorer, runner, and analyzer" width="3060" height="1560" loading="lazy" decoding="async" />
            <span class="zoom-badge">Enlarge figure ⤢</span>
          </button>
        </div>
        <figcaption><strong>Figure 4 · Python interface.</strong> Component composition and analysis workflow. Use the interactive guide below to highlight the corresponding lines in the Python example.</figcaption>
      </figure>

      <div class="idiag-card" data-sync-code="diana-api-code" style="margin-bottom: 18px;">
        <div class="idiag-toolbar">
          <span class="idiag-label">Interactive guide · Python interface and code example</span>
          <div class="idiag-hint"><span>Click an API object to highlight code lines</span><button type="button" class="idiag-reset">Clear highlight</button></div>
        </div>
        <div class="idiag-canvas">
          <div class="grid-4">
            <button type="button" class="dnode" data-default="true" data-hl-lines="3"
              data-kicker="API · Subject"
              data-title="ad.agent()"
              data-desc="Instantiates a versioned harness + model subject (e.g., direct_llm, opencode, pi, or apollo)."
              data-meta="Line 3 in Python API below"
              data-href="https://github.com/tmlr-group/AlphaDiana/blob/9eaeaf639e9a77db56d2ca398fabeaa47046cdba/docs/getting-started/python-api.md" data-href-label="Python API guide →">
              <span class="dnode-tag">Subject</span><span class="dnode-title">ad.agent()</span><span class="dnode-sub">Model + harness pair</span>
            </button>
            <button type="button" class="dnode" data-hl-lines="4,5"
              data-kicker="API · Task and contract"
              data-title="ad.dataset() &amp; ad.scorer.create()"
              data-desc="Loads benchmark tasks (e.g., MathArena/aime_2026) and binds an explicit scoring contract (numeric, symbolic, verifier)."
              data-meta="Lines 4–5 in Python API below"
              data-href="https://github.com/tmlr-group/AlphaDiana/blob/9eaeaf639e9a77db56d2ca398fabeaa47046cdba/docs/benchmarks/README.md" data-href-label="Benchmarks →">
              <span class="dnode-tag">Contract</span><span class="dnode-title">dataset &amp; scorer</span><span class="dnode-sub">Tasks + verifier contract</span>
            </button>
            <button type="button" class="dnode" data-hl-lines="7,8,9"
              data-kicker="API · Execution"
              data-title="ad.runner().compute()"
              data-desc="Executes the benchmark under recorded budgets and returns canonical Artifacts containing trajectories and score_status."
              data-meta="Lines 7–9 in Python API below"
              data-href="https://github.com/tmlr-group/AlphaDiana/blob/9eaeaf639e9a77db56d2ca398fabeaa47046cdba/docs/getting-started/python-api.md" data-href-label="Runner API →">
              <span class="dnode-tag">Run</span><span class="dnode-title">runner().compute()</span><span class="dnode-sub">Execute &amp; save JSONL</span>
            </button>
            <button type="button" class="dnode" data-hl-lines="10"
              data-kicker="API · Analysis"
              data-title="ad.analyzer().export()"
              data-desc="Exports scores, resource measurements and available entropy; judge=True adds action/failure annotations."
              data-meta="Line 10 in Python API below"
              data-href="https://github.com/tmlr-group/AlphaDiana/blob/9eaeaf639e9a77db56d2ca398fabeaa47046cdba/docs/analysis/saved-run-analysis.md" data-href-label="Analysis guide →">
              <span class="dnode-tag">Analyze</span><span class="dnode-title">analyzer().export()</span><span class="dnode-sub">Metrics &amp; figure export</span>
            </button>
          </div>
        </div>
        <div class="idiag-inspector">
          <div class="insp-body"><div class="insp-kicker"></div><h3 class="insp-title"></h3><p class="insp-desc"></p><div class="insp-meta"></div></div>
          <a class="insp-link" href="https://github.com/tmlr-group/AlphaDiana/blob/9eaeaf639e9a77db56d2ca398fabeaa47046cdba/docs/getting-started/python-api.md" target="_blank" rel="noopener">Python API →</a>
        </div>
      </div>

      <div class="code-shell">
        <div class="code-header">
          <div class="code-tabs" role="tablist">
            <button type="button" class="code-tab is-active" data-tab="python">Python API</button>
            <button type="button" class="code-tab" data-tab="install">1. Install</button>
            <button type="button" class="code-tab" data-tab="endpoint">2. Endpoint</button>
            <button type="button" class="code-tab" data-tab="cli">3. CLI</button>
            <button type="button" class="code-tab" data-tab="rescore">Reopen and rescore</button>
          </div>
          <button type="button" class="copy-btn">Copy</button>
        </div>
        <pre class="code-pane is-active" data-pane="python"><code id="diana-api-code"><span class="code-line" data-line="1">import alphadiana as ad</span>
<span class="code-line" data-line="2"></span>
<span class="code-line" data-line="3">agent = ad.agent("direct_llm", version="1.0")</span>
<span class="code-line" data-line="4">data = ad.dataset("MathArena/aime_2026", benchmark="aime", max_tasks=3)</span>
<span class="code-line" data-line="5">scorer = ad.scorer.create("numeric")</span>
<span class="code-line" data-line="6"></span>
<span class="code-line" data-line="7">artifacts = ad.runner(run_id="aime_demo").compute(</span>
<span class="code-line" data-line="8">    agent=agent, data=data, scorer=scorer,</span>
<span class="code-line" data-line="9">)</span>
<span class="code-line" data-line="10">ad.analyzer(artifacts).export("figures/aime_demo")</span></code></pre>
        <pre class="code-pane" data-pane="install"><code>conda create -n alphadiana python=3.12 -y
conda activate alphadiana
python -m pip install --upgrade pip

# Install AlphaCore and its evaluation CLI from GitHub first
python -m pip install \\
  &quot;alphacore @ git+https://github.com/tmlr-group/AlphaCore.git&quot; \\
  &quot;alphacore-cli[evaluation] @ git+https://github.com/tmlr-group/AlphaCore.git#subdirectory=alphacore/interfaces/cli&quot;

# Install AlphaDiana (CLI, analysis/figure exports, benchmarks, and agents)
git clone https://github.com/tmlr-group/AlphaDiana.git
cd AlphaDiana
python -m pip install -e &quot;.[cli,analysis,benchmarks,agents]&quot;
python -m pip check</code></pre>
        <pre class="code-pane" data-pane="endpoint"><code>export OPENAI_BASE_URL=&quot;https://your-provider.example/v1&quot;
export OPENAI_API_KEY=&quot;your-api-key&quot;
export OPENAI_MODEL_NAME=&quot;Qwen/Qwen3.5-27B&quot;</code></pre>
        <pre class="code-pane" data-pane="cli"><code>alphadiana validate configs/examples/aime2026_opencode.yaml
alphadiana compute configs/examples/aime2026_opencode.yaml
alphadiana analyzer results/aime_opencode_cli.jsonl --output-dir figures/aime_opencode_cli</code></pre>
        <pre class="code-pane" data-pane="rescore"><code>import alphadiana as ad
from alphadiana.results.artifacts import Artifacts

# Reopen and rescore without re-running the agent
saved = Artifacts(&quot;results/aime_demo.jsonl&quot;)
rescored = saved.rescore(ad.scorer.create(&quot;numeric&quot;, tolerance=1e-6))

# Optional LLM action &amp; failure annotations
ad.analyzer(saved, judge=True).export(&quot;figures/aime_demo_annotated&quot;)</code></pre>
      </div>
      <p class="sub-note">The OpenCode CLI recipe requires Podman and its controller image. Follow the <a href="https://github.com/tmlr-group/AlphaDiana/blob/9eaeaf639e9a77db56d2ca398fabeaa47046cdba/docs/getting-started/python-api.md#run-opencode-on-three-aime-tasks" target="_blank" rel="noopener">OpenCode Podman setup</a> before running it.</p>
      <p class="sub-note">For an offline check without API credentials, run the <a href="https://github.com/tmlr-group/AlphaDiana/blob/9eaeaf639e9a77db56d2ca398fabeaa47046cdba/docs/getting-started/offline-quick-start.md" target="_blank" rel="noopener">Offline quickstart</a> (<code>python -I examples/evaluate_local.py</code>).</p>

      <details class="acad-details">
        <summary>Repository layout</summary>
        <pre class="inline-pre"><code>alphadiana/
  api.py, command_api.py   # Python factories and CLI provider operations
  workflows/               # Config, explicit registration (setup/components.py), runner, campaigns
  services/                # Evaluation job orchestration, recovery, and research workspaces
  harness/, integrations/  # Harnesses, Podman/ROCK sandboxes, proxies, capture, AlphaApollo adapters
  benchmarks/              # Built-in task contracts and official verifier adapters
  data_preprocess/         # Prepared dataset builders and schemas
  scorer/, results/        # Scoring, canonical JSONL store, score_status, review workspace
  measurement/, analysis/  # Observational metrics, reference-free measurement, offline analysis &amp; exports
  audit/                   # Optional executed regression probing (e.g. SkySynth KV Auditor)
extensions/                # Optional Bio (alphadiana-bio) and Robotics (alphadiana-robotics) companions</code></pre>
      </details>
    </div>
  </section>

  <section class="section" id="citation">
    <div class="container">
      <div class="sec-head">
        <span class="sec-index">05 · Documentation and citation</span>
        <h2>Resources and references</h2>
      </div>
      <div class="two-col-grid">
        <div class="info-card">
          <h3>Task-oriented guides</h3>
          <ul class="clean-links">
            <li><strong>Run an experiment:</strong> <a href="https://github.com/tmlr-group/AlphaDiana/blob/9eaeaf639e9a77db56d2ca398fabeaa47046cdba/docs/getting-started/installation.md" target="_blank" rel="noopener">Installation</a>, <a href="https://github.com/tmlr-group/AlphaDiana/blob/9eaeaf639e9a77db56d2ca398fabeaa47046cdba/docs/getting-started/quick-start.md" target="_blank" rel="noopener">Quick start</a>, <a href="https://github.com/tmlr-group/AlphaDiana/blob/9eaeaf639e9a77db56d2ca398fabeaa47046cdba/docs/configuration/README.md" target="_blank" rel="noopener">Configuration</a>, <a href="https://github.com/tmlr-group/AlphaDiana/blob/9eaeaf639e9a77db56d2ca398fabeaa47046cdba/configs/README.md" target="_blank" rel="noopener">Presets</a></li>
            <li><strong>Choose a benchmark and harness:</strong> <a href="https://github.com/tmlr-group/AlphaDiana/blob/9eaeaf639e9a77db56d2ca398fabeaa47046cdba/docs/benchmarks/README.md" target="_blank" rel="noopener">Benchmarks</a>, <a href="https://github.com/tmlr-group/AlphaDiana/blob/9eaeaf639e9a77db56d2ca398fabeaa47046cdba/docs/harnesses/README.md" target="_blank" rel="noopener">Harnesses</a>, <a href="https://github.com/tmlr-group/AlphaDiana/blob/9eaeaf639e9a77db56d2ca398fabeaa47046cdba/docs/concepts/evaluation-axes.md" target="_blank" rel="noopener">Evaluation axes</a></li>
            <li><strong>Analyze runs:</strong> <a href="https://github.com/tmlr-group/AlphaDiana/blob/9eaeaf639e9a77db56d2ca398fabeaa47046cdba/docs/getting-started/python-api.md" target="_blank" rel="noopener">Python API</a>, <a href="https://github.com/tmlr-group/AlphaDiana/blob/9eaeaf639e9a77db56d2ca398fabeaa47046cdba/docs/workspaces/dashboard.md" target="_blank" rel="noopener">Dashboard</a>, <a href="https://github.com/tmlr-group/AlphaDiana/blob/9eaeaf639e9a77db56d2ca398fabeaa47046cdba/docs/workspaces/native-review-workspace.md" target="_blank" rel="noopener">Review workspace</a></li>
            <li><strong>Extend the system:</strong> <a href="https://github.com/tmlr-group/AlphaDiana/blob/9eaeaf639e9a77db56d2ca398fabeaa47046cdba/docs/architecture/registries.md" target="_blank" rel="noopener">Registries</a>, <a href="https://github.com/tmlr-group/AlphaDiana/blob/9eaeaf639e9a77db56d2ca398fabeaa47046cdba/docs/contribution/README.md" target="_blank" rel="noopener">Contribution guide</a>, <a href="https://github.com/tmlr-group/AlphaDiana/blob/9eaeaf639e9a77db56d2ca398fabeaa47046cdba/docs/development/validation.md" target="_blank" rel="noopener">Validation</a></li>
          </ul>
        </div>
        <div class="info-card">
          <h3>Acknowledgments and license</h3>
          <p>We thank contributors, collaborators, and open-source communities behind <a href="https://github.com/openclaw/openclaw" target="_blank" rel="noopener">OpenClaw</a>, <a href="https://github.com/alibaba/ROCK" target="_blank" rel="noopener">ROCK</a>, and other tools.</p>
          <p style="margin-top:12px;">Related project: <a href="https://alphaapollo.org/" target="_blank" rel="noopener">AlphaApollo</a> (<a href="https://arxiv.org/abs/2510.06261" target="_blank" rel="noopener">arXiv</a>, <a href="https://github.com/tmlr-group/AlphaApollo" target="_blank" rel="noopener">GitHub</a>). · <a href="https://github.com/tmlr-group/AlphaDiana/blob/9eaeaf639e9a77db56d2ca398fabeaa47046cdba/LICENSE" target="_blank" rel="noopener">License</a> · <a href="https://github.com/tmlr-group/AlphaDiana/blob/9eaeaf639e9a77db56d2ca398fabeaa47046cdba/NOTICE.txt" target="_blank" rel="noopener">Notices</a></p>
        </div>
      </div>
      <div class="citation-card">
        <div class="citation-head">
          <div><span class="cit-badge">arXiv:2610.20675 · 2026</span><h3>AlphaDiana: A Measurement System for Agents in Verifiable Reasoning Tasks</h3></div>
          <button type="button" class="copy-btn-light" data-copy-text="@article{zhou2026alphadiana,
  title   = {{AlphaDiana}: A Measurement System for Agents in Verifiable Reasoning Tasks},
  author  = {Zhanke Zhou and Zongze Li and Weikai Huang and Xuan Li and Chentao Cao and Xiao Feng and Xiangyu Lu and Jinbo Hu and Yi Xie and Nico Pelleriti and Shiyang Liu and Menghan Lu and Max Zimmer and Brando Miranda and Jiangchao Yao and Bo Liu and Sanmi Koyejo and Sebastian Pokutta and Bo Han},
  journal = {arXiv preprint arXiv:2610.20675},
  year    = {2026}
}">Copy BibTeX</button>
        </div>
        <pre class="bibtex-pre"><code>@article{zhou2026alphadiana,
  title   = {{AlphaDiana}: A Measurement System for Agents in Verifiable Reasoning Tasks},
  author  = {Zhanke Zhou and Zongze Li and Weikai Huang and Xuan Li and Chentao Cao and Xiao Feng and Xiangyu Lu and Jinbo Hu and Yi Xie and Nico Pelleriti and Shiyang Liu and Menghan Lu and Max Zimmer and Brando Miranda and Jiangchao Yao and Bo Liu and Sanmi Koyejo and Sebastian Pokutta and Bo Han},
  journal = {arXiv preprint arXiv:2610.20675},
  year    = {2026}
}</code></pre>
      </div>
    </div>
  </section>

  <footer class="site-footer">
    <div class="container footer-inner">
      <div class="footer-suite"><span class="footer-label">Alpha research suite:</span><a href="https://alphaapollo.org/" target="_blank" rel="noopener">AlphaApollo</a><strong>AlphaDiana</strong><a href="https://alphahebe.org/" target="_blank" rel="noopener">AlphaHebe</a></div>
      <div class="footer-links"><a href="https://github.com/tmlr-group/AlphaDiana" target="_blank" rel="noopener">GitHub</a><a href="https://github.com/tmlr-group/AlphaDiana/blob/9eaeaf639e9a77db56d2ca398fabeaa47046cdba/docs/README.md" target="_blank" rel="noopener">Documentation</a><a href="https://arxiv.org/abs/2610.20675" target="_blank" rel="noopener">Paper</a><a href="#top">Back to top ↑</a></div>
    </div>
  </footer>

  <div class="toast-host" id="toast-host" aria-live="polite"></div>
  <dialog class="zoom-dialog" id="fig-dialog" aria-label="Expanded research figure">
    <div class="dialog-top"><button type="button" class="dialog-close" id="fig-dialog-close">Close ×</button></div>
    <div class="dialog-media" id="fig-dialog-media" tabindex="0" role="region" aria-label="Scrollable research figure">
      <img class="dialog-img" id="fig-dialog-img" alt="" />
    </div>
    <p class="dialog-cap" id="fig-dialog-cap"></p>
  </dialog>`;
export default markup;
