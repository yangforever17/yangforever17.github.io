---
published: false
permalink: /
title: ""
excerpt: ""
author_profile: true
redirect_from: 
  - /about/
  - /about.html
---

{% if site.google_scholar_stats_use_cdn %}
{% assign gsDataBaseUrl = "https://cdn.jsdelivr.net/gh/" | append: site.repository | append: "@" %}
{% else %}
{% assign gsDataBaseUrl = "https://raw.githubusercontent.com/" | append: site.repository | append: "/" %}
{% endif %}
{% assign url = gsDataBaseUrl | append: "google-scholar-stats/gs_data_shieldsio.json" %}

<span class='anchor' id='about-me'></span>

<section class="profile-hero">
  <img class="profile-hero__pet" src="/images/kkk.png" alt="" aria-hidden="true">
  <div class="profile-hero__eyebrow">Silicon · Systems · Agents · AI for Hardware</div>
  <h1 class="profile-hero__name">Yangbo Wei <span>韦杨波</span></h1>
  <p class="profile-hero__summary">I am a second-year Ph.D. student in the School of Electronic Information and Electrical Engineering, Shanghai Jiao Tong University (SJTU), and the School of Computer Science, Eastern Institute of Technology, supervised by <a href="https://scholar.google.com/citations?hl=zh-CN&user=n_N-PJkAAAAJ&view_op=list_works">Prof. Lei He (IEEE Fellow)</a>. Prior to my journey in SJTU, I obtained my B.Sc. degree from Southeast University (SEU) in 2024.</p>
  <p class="profile-hero__focus">I close the loop between AI systems and AI agents: better computing enables stronger intelligence, and stronger intelligence helps design better computing.</p>
</section>

<section class="research-grid" aria-label="Research interests">
  <div class="research-card">
    <span>01</span>
    <strong>AI Agents & Reasoning</strong>
    <p>Agentic reasoning, Multi-Agent Systems (MAS), Efficient LLMs, self-evolving agents, agentic RL, agent infrastructure.</p>
  </div>
  <div class="research-card">
    <span>02</span>
    <strong>AI Hardware Acceleration</strong>
    <p>Energy-efficient AI inference, ASIC & FPGA design for AI, memory- and kernel-level optimization, heterogeneous acceleration, reconfigurable computing.</p>
  </div>
  <div class="research-card">
    <span>03</span>
    <strong>LLM System Optimization</strong>
    <p>Efficient LLM serving, parallelism & memory optimization, KV-cache management, speculative decoding, runtime scheduling.</p>
  </div>
  <div class="research-card">
    <span>04</span>
    <strong>AI for EDA</strong>
    <p>LLM agents for EDA, EDA foundation models, multi-fidelity optimization, AI4Science, and design automation intelligence.</p>
  </div>
</section>

<section class="research-narrative" aria-labelledby="research-narrative-title">
  <header class="research-narrative__header">
    <p class="research-narrative__kicker">Research Narrative · 2024–Present</p>
    <h2 id="research-narrative-title">From AI Chips to Self-Improving Agents</h2>
    <p class="research-narrative__lede">My research follows one connecting question: how can better computing systems enable more capable agents, and how can those agents, in turn, design better computing systems? I work across the full stack—from accelerator architecture and LLM serving to self-improving agents and AI-driven hardware design.</p>
  </header>

  <figure class="research-loop">
    <a class="research-loop__image" href="{{ '/images/research-flywheel.png' | relative_url }}" aria-label="Open the full-size AI-hardware flywheel diagram">
      <img src="{{ '/images/research-flywheel.png' | relative_url }}" alt="The AI-hardware flywheel: silicon accelerates computing systems, systems power intelligent agents, and agents automate the design of better hardware." width="1942" height="809" loading="lazy" decoding="async">
    </a>
    <figcaption>Faster silicon powers scalable systems and self-improving agents; those agents then automate the design of better hardware.</figcaption>
  </figure>

  <div class="research-narrative__stages">
    <article>
      <div class="research-narrative__meta"><span>01</span><span>2024–</span></div>
      <h3>Silicon</h3>
      <p>I began with LLM acceleration on FPGA, ASIC, and heterogeneous architectures: expert-parallel MoE (ICCAD ’25), diffusion LLMs (ASPDAC ’26), HBM-aware multi-die systems (FPT ’25), and FPGA–GPU speculative decoding (ASPLOS ’26).</p>
    </article>
    <article>
      <div class="research-narrative__meta"><span>02</span><span>2026–</span></div>
      <h3>Systems</h3>
      <p>I now optimize inference across heterogeneous environments, from mixed-vendor GPU serving with Biren and on-device, multi-vehicle inference with Geely to semantic-structured KV-cache management for long-context reasoning (ICCAD ’26).</p>
    </article>
    <article>
      <div class="research-narrative__meta"><span>03</span><span>2025–</span></div>
      <h3>Agents</h3>
      <p>I build self-improving agent systems that evolve their own workflows, skills, tools, and reasoning strategies, including EvoMAS (ICML ’26), SkillSmith, and Mixture-of-Trees (AAAI ’26).</p>
    </article>
    <article>
      <div class="research-narrative__meta"><span>04</span><span>Closing the loop</span></div>
      <h3>AI for Hardware</h3>
      <p>I apply these agentic capabilities back to hardware design through schematic synthesis (PCBgen, DAC ’26; PCBclaw, ICCAD ’26), Verilog generation (ASPDAC ’26), 3D-IC thermal simulation (DAC ’26), and the SmorFlux autonomous EDA agent framework.</p>
    </article>
  </div>

  <p class="research-narrative__goal"><strong>Long-term goal.</strong> Build a self-reinforcing foundation where advances in systems and agents compound: better infrastructure produces stronger intelligence, and stronger intelligence creates better infrastructure.</p>
</section>

# 🔥 News
<div class="news-timeline" markdown="1">
- *2026.04*: &nbsp;🎉🎉 Two papers were accepted by **ICML 2026**.
- *2025.11*: &nbsp;🚀🚀 Two papers were accepted by **ASPLOS 2026 (10.6%)** and **AAAI 2026 (17.6%)**.
- *2024.05*: &nbsp;🏆🏆 Our paper received the **Best Paper Award** at ISEDA 2024!
</div>


# 📝 Publications 

<div class="publication-legend">
<span class="pub-badge pub-badge--a">CCF-A</span> Top Tier
<span class="pub-badge pub-badge--b">CCF-B</span> Second Tier
<span class="pub-badge pub-badge--c">CCF-C</span> Third Tier
<span class="pub-badge pub-badge--best">Award</span> Award
</div>

<div class="publication-summary">
  <div class="publication-summary__metric"><strong>17</strong><span>first / co-first papers</span></div>
  <div class="publication-summary__metric"><strong>7</strong><span>CCF-A papers</span></div>
  <div class="publication-summary__metric"><strong>7</strong><span>CCF-B papers</span></div>
  <p>My work appears in top-tier AI, systems, and EDA venues including <strong>ICML</strong>, <strong>ASPLOS</strong>, <strong>DAC</strong>, <strong>AAAI</strong>, <strong>ACL</strong>, and <strong>ICCAD</strong>, spanning agentic reasoning, LLM acceleration, computer architecture, and AI for chip design.</p>
</div>

<div class="publication-list">
  <section class="pub-group">
    <h2>Agentic AI & Reasoning</h2>
    <article class="pub-item">
      <div class="pub-item__venue">arXiv 2026</div>
      <h3><a href="https://scholar.google.com/citations?view_op=view_citation&hl=zh-CN&user=_OnEpYMAAAAJ&citation_for_view=_OnEpYMAAAAJ:roLk4NBRz8UC">SkillSmith: Co-Evolving Skills and Tools for Self-Improving Agent Systems</a></h3>
      <p><strong>Yangbo Wei</strong>, et al.</p>
      <div class="pub-item__tags"><span>Agent Systems</span><span>Skill Learning</span><span>Tool-Using Agents</span><span>Self-Improvement</span></div>
    </article>
    <article class="pub-item">
      <div class="pub-item__venue">ICML 2026</div>
      <h3>Topological Active Inference for Task Disambiguation</h3>
      <p><strong>Yangbo Wei</strong>, et al.</p>
      <div class="pub-item__tags"><span class="pub-badge pub-badge--a">CCF-A</span><span>ML Top-3</span><span>Active Inference</span><span>Task Disambiguation</span><span>Agentic RL</span></div>
    </article>
    <article class="pub-item">
      <div class="pub-item__venue">ICML 2026</div>
      <h3>EvoMAS: Heuristics in the Loop--Evolving Smarter Agentic Workflows</h3>
      <p><strong>Yangbo Wei</strong>, et al.</p>
      <div class="pub-item__tags"><span class="pub-badge pub-badge--a">CCF-A</span><span>ML Top-3</span><span>Multi-Agent Systems</span><span>Workflow Evolution</span><span>Self-Evolving Agents</span></div>
    </article>
    <article class="pub-item">
      <div class="pub-item__venue">ACL 2025</div>
      <h3>MECoT: Markov Emotional Chain-of-Thought for Personality-Consistent Role-Playing</h3>
      <p><strong>Yangbo Wei</strong>, et al.</p>
      <div class="pub-item__tags"><span class="pub-badge pub-badge--a">CCF-A</span><span>NLP Flagship</span><span>Role-Playing Agents</span><span>Emotional CoT</span><span>Personality Consistency</span></div>
    </article>
  </section>

  <section class="pub-group">
    <h2>LLM Systems & Architecture</h2>
    <article class="pub-item">
      <div class="pub-item__venue">ICCAD 2026</div>
      <h3>Cluster-of-Thought: Semantic-Structured KV-Cache Management for Long-Context Reasoning Models</h3>
      <p><strong>Yangbo Wei</strong>, et al.</p>
      <div class="pub-item__tags"><span class="pub-badge pub-badge--b">CCF-B</span><span>EDA Big-4</span><span>KV Cache</span><span>Long-Context Reasoning</span><span>Structured Semantics</span></div>
    </article>
    <article class="pub-item">
      <div class="pub-item__venue">AAAI 2026</div>
      <h3>Mixture-of-Trees: Learning to Select and Weigh Reasoning Paths for Efficient LLM Inference</h3>
      <p><strong>Yangbo Wei</strong>, et al.</p>
      <div class="pub-item__tags"><span class="pub-badge pub-badge--a">CCF-A</span><span>AI Flagship</span><span>Reasoning Paths</span><span>Efficient Inference</span><span>Path Selection</span></div>
    </article>
    <article class="pub-item">
      <div class="pub-item__venue">ASPLOS 2026</div>
      <h3>DFVG: A Heterogeneous Architecture for Speculative Decoding with Draft-on-FPGA and Verify-on-GPU</h3>
      <p><strong>Yangbo Wei</strong> (Co-first), et al.</p>
      <div class="pub-item__tags"><span class="pub-badge pub-badge--a">CCF-A</span><span>Systems Top-tier</span><span>Speculative Decoding</span><span>FPGA-GPU</span><span>Heterogeneous Architecture</span></div>
    </article>
    <article class="pub-item">
      <div class="pub-item__venue">ISCAS 2026</div>
      <h3><a href="https://scholar.google.com/citations?view_op=view_citation&hl=zh-CN&user=_OnEpYMAAAAJ&citation_for_view=_OnEpYMAAAAJ:UebtZRa9Y70C">Harnessing Spatiotemporal Redundancy for Fast Diffusion Models on FPGA</a></h3>
      <p>Authors, ..., <strong>Yangbo Wei</strong> (4th Author).</p>
      <div class="pub-item__tags"><span class="pub-badge pub-badge--b">CCF-B</span><span>Circuits Flagship</span><span>Diffusion Models</span><span>Spatiotemporal Redundancy</span><span>FPGA Acceleration</span></div>
    </article>
    <article class="pub-item">
      <div class="pub-item__venue">ASPDAC 2026</div>
      <h3>dLLM-OPU: An FPGA Overlay Processor for Accelerated Diffusion Large Language Models</h3>
      <p><strong>Yangbo Wei</strong>, et al.</p>
      <div class="pub-item__tags"><span class="pub-badge pub-badge--c">CCF-C</span><span>Asia-Pacific EDA</span><span>Diffusion LLM</span><span>Overlay Processor</span><span>FPGA</span></div>
    </article>
    <article class="pub-item">
      <div class="pub-item__venue">ICCAD 2025</div>
      <h3>MoE-OPU: An FPGA Overlay Processor Leveraging Expert Parallelism for MoE-Based LLM</h3>
      <p><strong>Yangbo Wei</strong> (Co-first), et al.</p>
      <div class="pub-item__tags"><span class="pub-badge pub-badge--b">CCF-B</span><span>EDA Big-4</span><span>MoE</span><span>Expert Parallelism</span><span>FPGA Overlay</span></div>
    </article>
    <article class="pub-item">
      <div class="pub-item__venue">FPT 2025</div>
      <h3>FlightOPU: An FPGA Overlay Processor for LLM with HBM-Aware Multi-Die Architecture</h3>
      <p>Authors, ..., <strong>Yangbo Wei</strong> (3rd Author).</p>
      <div class="pub-item__tags"><span class="pub-badge pub-badge--c">CCF-C</span><span>Reconfigurable Computing</span><span>HBM</span><span>Multi-Die</span><span>LLM Acceleration</span></div>
    </article>
  </section>

  <section class="pub-group">
    <h2>AI for EDA</h2>
    <article class="pub-item">
      <div class="pub-item__venue">ICCAD 2026</div>
      <h3>PCBclaw: Hierarchical Multi-Agent Schematic Synthesis and Verification for MCU System Boards</h3>
      <p><strong>Yangbo Wei</strong> (Co-first), et al.</p>
      <div class="pub-item__tags"><span class="pub-badge pub-badge--b">CCF-B</span><span>EDA Big-4</span><span>Multi-Agent EDA</span><span>Schematic Synthesis</span><span>MCU Boards</span></div>
    </article>
    <article class="pub-item">
      <div class="pub-item__venue">DAC 2026</div>
      <h3>PCBgen: Self-Evolving LLM Agent for Verifiable Specification-to-Schematic PCB Design</h3>
      <p><strong>Yangbo Wei</strong> (Co-first), et al.</p>
      <div class="pub-item__tags"><span class="pub-badge pub-badge--a">CCF-A</span><span>EDA Big-4</span><span>PCB Design</span><span>Self-Evolving Agent</span><span>Verification</span></div>
    </article>
    <article class="pub-item">
      <div class="pub-item__venue">DAC 2026</div>
      <h3>From Fluid Dynamics to Chip Design: Foundation Neural Operators Address Data Bottleneck in 3D-ICs Thermal Simulation</h3>
      <p><strong>Yangbo Wei</strong> (Co-first), et al.</p>
      <div class="pub-item__tags"><span class="pub-badge pub-badge--a">CCF-A</span><span>EDA Big-4</span><span>3D-IC Thermal</span><span>Neural Operators</span><span>Foundation Models</span></div>
    </article>
    <article class="pub-item">
      <div class="pub-item__venue">ASPDAC 2026</div>
      <h3>Vflow: Discovering Optimal Agentic Workflows for Verilog Generation</h3>
      <p><strong>Yangbo Wei</strong>, et al.</p>
      <div class="pub-item__tags"><span class="pub-badge pub-badge--c">CCF-C</span><span>Asia-Pacific EDA</span><span>Verilog Generation</span><span>Workflow Search</span><span>Agentic EDA</span></div>
    </article>
    <article class="pub-item">
      <div class="pub-item__venue">TODAES</div>
      <h3>ModelGen: Automating Semiconductor Parameter Extraction with Large Language Model Agents</h3>
      <p><strong>Yangbo Wei</strong>, et al.</p>
      <div class="pub-item__tags"><span class="pub-badge pub-badge--b">CCF-B</span><span>ACM Journal</span><span>Parameter Extraction</span><span>LLM Agents</span><span>Semiconductor Modeling</span></div>
    </article>
    <article class="pub-item">
      <div class="pub-item__venue">ISEDA 2024</div>
      <h3>Knowledge Transfer for GaN HEMTs Parameter Extraction Based on Hybrid Model</h3>
      <p><strong>Yangbo Wei</strong>, et al.</p>
      <div class="pub-item__tags"><span class="pub-badge pub-badge--best">Best Paper</span><span>EDA Symposium</span><span>GaN HEMTs</span><span>Parameter Extraction</span><span>Knowledge Transfer</span></div>
    </article>
  </section>

  <section class="pub-group">
    <h2>AI for Science & Healthcare</h2>
    <article class="pub-item">
      <div class="pub-item__venue">AAAI Oral 2026</div>
      <h3>MedAtlas: Evaluating LLMs for Multi-Round, Multi-Task Medical Reasoning Across Diverse Imaging Modalities and Clinical Text</h3>
      <p>Authors, ..., <strong>Yangbo Wei</strong> (3rd Author).</p>
      <div class="pub-item__tags"><span class="pub-badge pub-badge--a">CCF-A</span><span>AI Flagship Oral</span><span>Medical Reasoning</span><span>Multimodal Evaluation</span><span>Clinical Text</span></div>
    </article>
    <article class="pub-item">
      <div class="pub-item__venue">ICASSP 2026</div>
      <h3>MambaDATG: Domain-Adaptive Tri-Plane-Gated Pre-Training for 3D Abdominal Segmentation</h3>
      <p><strong>Yangbo Wei</strong> (Co-first), et al.</p>
      <div class="pub-item__tags"><span class="pub-badge pub-badge--b">CCF-B</span><span>Signal Processing Flagship</span><span>3D Segmentation</span><span>Domain Adaptation</span><span>Tri-Plane Gating</span></div>
    </article>
    <article class="pub-item">
      <div class="pub-item__venue">BIBM 2025</div>
      <h3>H3DE-Net: Efficient and Accurate 3D Landmark Detection in Medical Imaging</h3>
      <p><strong>Yangbo Wei</strong> (Co-first), et al.</p>
      <div class="pub-item__tags"><span class="pub-badge pub-badge--b">CCF-B</span><span>Bioinformatics Venue</span><span>Landmark Detection</span><span>Medical Imaging</span><span>Efficient 3D</span></div>
    </article>
  </section>
</div>


# 🎖 Honors and Awards
**Academic Awards**
- *2026* **National Scholarship for Doctoral Students (Top 1%)**
- *2026* **Travel Grant Award**, ICML 2026 (International Conference on Machine Learning)
- *2026* **Silver Reviewer Award**, ICML 2026 (International Conference on Machine Learning)
- *2024.05* **Best Paper Award**, ISEDA 2024 (International Symposium on Electronic Design Automation)

**Competitions**
- *2023* First Prize (Meritorious Winner), Mathematical Contest in Modeling (MCM/ICM)
- *2023* Second Prize, China Undergraduate Mathematical Contest in Modeling (National Level)
- *2022* First Prize, Southeast University Electronic Design Competition

# 💼 Experience
**Academic Service**
- *2027* Reviewer, ICLR 2027 (International Conference on Learning Representations)
- *2027* Reviewer, AAAI 2027 (AAAI Conference on Artificial Intelligence)
- *2026* Reviewer, ICML 2026 (International Conference on Machine Learning)
- *2026* Reviewer, NeurIPS 2026 (Conference on Neural Information Processing Systems)

# 📖 Education
- *2024.09 - Present*, Ph.D. Student in Integrated Circuit Engineering, Shanghai Jiao Tong University (SJTU). 
- *2020.09 - 2024.06*, B.Sc. Southeast University (SEU). 



# 🏖️ Life & Misc

**“Don’t Panic. In a universe this big, a bug is nothing.”**
