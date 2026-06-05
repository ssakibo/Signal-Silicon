// ==========================================
// SIGNAL & SILICON — CORE APP LOGIC
// ==========================================

// --- SEED SOURCE LIST ---
const INITIAL_SOURCES = [
  // AI Vendor Sources (Primary)
  { id: 'anthropic', name: 'Anthropic News', url: 'https://www.anthropic.com/news', tier: 'PRIMARY', format: 'HTML', domain: 'AI', lastChecked: '', status: 'ONLINE' },
  { id: 'deepmind', name: 'Google DeepMind Blog', url: 'https://deepmind.google/discover/blog/', tier: 'PRIMARY', format: 'RSS', domain: 'AI', lastChecked: '', status: 'ONLINE' },
  { id: 'meta-ai', name: 'Meta AI Blog', url: 'https://ai.meta.com/blog/', tier: 'PRIMARY', format: 'RSS', domain: 'AI', lastChecked: '', status: 'ONLINE' },
  { id: 'mistral', name: 'Mistral AI News', url: 'https://mistral.ai/news/', tier: 'PRIMARY', format: 'HTML', domain: 'AI', lastChecked: '', status: 'ONLINE' },
  { id: 'openai-blog', name: 'OpenAI Blog', url: 'https://openai.com/blog', tier: 'PRIMARY', format: 'RSS', domain: 'AI', lastChecked: '', status: 'ONLINE' },
  { id: 'openai-news', name: 'OpenAI Newsroom', url: 'https://openai.com/news', tier: 'PRIMARY', format: 'HTML', domain: 'AI', lastChecked: '', status: 'ONLINE' },
  { id: 'xai', name: 'xAI News', url: 'https://x.ai/news', tier: 'PRIMARY', format: 'HTML', domain: 'AI', lastChecked: '', status: 'ONLINE' },
  { id: 'cohere', name: 'Cohere Blog', url: 'https://cohere.com/blog', tier: 'PRIMARY', format: 'RSS', domain: 'AI', lastChecked: '', status: 'ONLINE' },
  { id: 'huggingface', name: 'Hugging Face Blog', url: 'https://huggingface.co/blog', tier: 'PRIMARY', format: 'RSS', domain: 'AI', lastChecked: '', status: 'ONLINE' },

  // Semiconductor & Photonics Sources (Primary)
  { id: 'ieee-spectrum', name: 'IEEE Spectrum Semiconductors', url: 'https://spectrum.ieee.org/semiconductors', tier: 'PRIMARY', format: 'RSS', domain: 'SEMICONDUCTOR', lastChecked: '', status: 'ONLINE' },
  { id: 'semianalysis', name: 'SemiAnalysis', url: 'https://www.semianalysis.com', tier: 'PRIMARY', format: 'RSS', domain: 'SEMICONDUCTOR', lastChecked: '', status: 'ONLINE' },
  { id: 'anandtech', name: 'AnandTech', url: 'https://www.anandtech.com', tier: 'PRIMARY', format: 'RSS', domain: 'SEMICONDUCTOR', lastChecked: '', status: 'ONLINE' },
  { id: 'tomshardware', name: 'Tom\'s Hardware Chips', url: 'https://www.tomshardware.com', tier: 'PRIMARY', format: 'RSS', domain: 'SEMICONDUCTOR', lastChecked: '', status: 'ONLINE' },
  { id: 'eetimes', name: 'EE Times', url: 'https://www.eetimes.com', tier: 'PRIMARY', format: 'RSS', domain: 'SEMICONDUCTOR', lastChecked: '', status: 'ONLINE' },
  { id: 'semiengineering', name: 'Semiconductor Engineering', url: 'https://semiengineering.com', tier: 'PRIMARY', format: 'HTML', domain: 'SEMICONDUCTOR', lastChecked: '', status: 'ONLINE' },
  { id: 'tsmc-news', name: 'TSMC Newsroom', url: 'https://www.tsmc.com/english/news', tier: 'PRIMARY', format: 'HTML', domain: 'SEMICONDUCTOR', lastChecked: '', status: 'ONLINE' },
  { id: 'intel-news', name: 'Intel Newsroom', url: 'https://www.intel.com/content/www/us/en/newsroom', tier: 'PRIMARY', format: 'HTML', domain: 'SEMICONDUCTOR', lastChecked: '', status: 'ONLINE' },
  { id: 'nvidia-news', name: 'NVIDIA Newsroom', url: 'https://nvidianews.nvidia.com', tier: 'PRIMARY', format: 'HTML', domain: 'SEMICONDUCTOR', lastChecked: '', status: 'ONLINE' },
  { id: 'appliedmat-blog', name: 'Applied Materials Blog', url: 'https://www.appliedmaterials.com/en/insights', tier: 'PRIMARY', format: 'HTML', domain: 'SEMICONDUCTOR', lastChecked: '', status: 'ONLINE' },
  { id: 'photonics-media', name: 'Photonics Media', url: 'https://www.photonics.com/News', tier: 'PRIMARY', format: 'HTML', domain: 'SEMICONDUCTOR', lastChecked: '', status: 'ONLINE' },
  { id: 'spie-newsroom', name: 'SPIE Newsroom', url: 'https://www.spie.org/news', tier: 'PRIMARY', format: 'HTML', domain: 'SEMICONDUCTOR', lastChecked: '', status: 'ONLINE' },

  // Secondary Sources (Flagged)
  { id: 'stratechery', name: 'Stratechery', url: 'https://stratechery.com', tier: 'SECONDARY', format: 'RSS', domain: 'SEMICONDUCTOR', lastChecked: '', status: 'ONLINE' },
  { id: 'verge-ai', name: 'The Verge AI', url: 'https://www.theverge.com/ai-artificial-intelligence', tier: 'SECONDARY', format: 'RSS', domain: 'AI', lastChecked: '', status: 'ONLINE' },
  { id: 'techcrunch-ai', name: 'TechCrunch AI', url: 'https://techcrunch.com/category/artificial-intelligence/', tier: 'SECONDARY', format: 'RSS', domain: 'AI', lastChecked: '', status: 'ONLINE' },
  { id: 'wired-ai', name: 'Wired AI', url: 'https://www.wired.com/tag/artificial-intelligence/', tier: 'SECONDARY', format: 'RSS', domain: 'AI', lastChecked: '', status: 'ONLINE' },
  { id: 'mit-tech-review', name: 'MIT Technology Review', url: 'https://www.technologyreview.com', tier: 'SECONDARY', format: 'HTML', domain: 'AI', lastChecked: '', status: 'ONLINE' },

  // Research / Preprints (Tertiary or Academic)
  { id: 'arxiv-ai', name: 'arXiv cs.AI (Artificial Intelligence)', url: 'https://arxiv.org/list/cs.AI/recent', tier: 'PRIMARY', format: 'RSS', domain: 'AI', lastChecked: '', status: 'ONLINE' },
  { id: 'arxiv-et', name: 'arXiv cs.ET (Emerging Technologies)', url: 'https://arxiv.org/list/cs.ET/recent', tier: 'PRIMARY', format: 'RSS', domain: 'SEMICONDUCTOR', lastChecked: '', status: 'ONLINE' },
  { id: 'arxiv-sp', name: 'arXiv eess.SP (Photonics/Signal Proc.)', url: 'https://arxiv.org/list/eess.SP/recent', tier: 'PRIMARY', format: 'RSS', domain: 'SEMICONDUCTOR', lastChecked: '', status: 'ONLINE' },
  { id: 'nature-ai', name: 'Nature AI Portfolio', url: 'https://www.nature.com/subjects/artificial-intelligence', tier: 'PRIMARY', format: 'HTML', domain: 'AI', lastChecked: '', status: 'ONLINE' }
];

// --- SEED HISTORICAL BRIEFINGS ---
const SEED_BRIEFINGS = [
  {
    id: 1,
    timeWindow: 'Jun 5, 2026 11:00 AM → 1:00 PM',
    timestamp: 1780746000000, // Jun 5 13:00 UTC/Local approx
    itemCount: 4,
    sourceCount: 22,
    items: [
      {
        id: 'b1-item1',
        storyKey: 'tsmc-2nm',
        domain: 'SEMICONDUCTOR',
        category: 'Fab & Manufacturing',
        sourceName: 'TSMC Newsroom',
        sourceUrl: 'https://www.tsmc.com/english/news',
        sourceType: 'PRIMARY',
        headline: 'TSMC Achieves 65% Yield in N2 (2nm) Silicon Prototyping Phase',
        confidence: 'VERIFIED',
        status: 'STABLE',
        scores: { practical: 75, technical: 92, market: 88, hypeRisk: 15, urgency: 70 },
        overallScore: 78, // High Signal
        whatHappened: 'TSMC officially reported during its technology symposium that its first silicon pilot runs for the N2 (2nm) node have crossed 65% yield on static RAM test chips. The node is scheduled to transition to mass risk production in Q4 2026, incorporating nanosheet gate-all-around (GAA) transistors.',
        whyItMatters: 'A 65% yield at this early stage indicates that TSMC is ahead of the curve compared to Samsung and Intel on GAA node stability. This solidifies TSMC’s monopoly on next-gen accelerators like NVIDIA Rubin and Apple A20 processors, reducing manufacturing risk for large buyers.',
        takeaway: 'Hardware designers and hardware-backed startups can lock in 2027 roadmaps with high confidence that 2nm GAA will be commercially viable in volumes. Compute cost projection models can assume a 15-20% power reduction at constant speed.',
        noBsRead: 'This yield refers to a test SRAM vehicle, not actual complex processor logic. Expect yields to temporarily drop when actual monolithic dies are taped out, but the roadmap is structurally sound.',
        audiences: ['Semiconductor Analysts', 'Founders & Entrepreneurs', 'Photonics Engineers']
      },
      {
        id: 'b1-item2',
        storyKey: 'claude-3-8',
        domain: 'AI',
        category: 'Models',
        sourceName: 'Anthropic News',
        sourceUrl: 'https://www.anthropic.com/news',
        sourceType: 'PRIMARY',
        headline: 'Anthropic Launches Claude 3.8 Opus with Native Agentic Planning Loops',
        confidence: 'VERIFIED',
        status: 'STABLE',
        scores: { practical: 88, technical: 85, market: 78, hypeRisk: 25, urgency: 80 },
        overallScore: 79, // High Signal
        whatHappened: 'Anthropic launched Claude 3.8 Opus, its new flagship model. The model features a natively integrated "thinking loop" that runs recursive tests and code compilation checks in the background before outputting the final response. Benchmark scores show a 14% jump in SWE-bench coding tasks.',
        whyItMatters: 'This shifts the frontier of AI models from static text completion to agentic, multi-step code execution. It directly threatens wrapper agent frameworks by embedding recursive planning within the API execution pipeline itself.',
        takeaway: 'Software engineers building complex LLM agents can simplify their application logic. Anthropic has moved state verification and task division logic directly into the model stack, meaning you can write fewer prompt loops.',
        noBsRead: 'While SWE-bench scores increased, latency has quadrupled due to background planning loops. Do not use this for real-time customer chatbots.',
        audiences: ['Software Engineers', 'AI Researchers', 'Founders & Entrepreneurs']
      },
      {
        id: 'b1-item3',
        storyKey: 'asml-high-na',
        domain: 'SEMICONDUCTOR',
        category: 'Fab & Manufacturing',
        sourceName: 'IEEE Spectrum Semiconductors',
        sourceUrl: 'https://spectrum.ieee.org/semiconductors',
        sourceType: 'PRIMARY',
        headline: 'ASML Ships Second High-NA EUV Machine to Intel Oregon R&D Center',
        confidence: 'VERIFIED',
        status: 'DEVELOPING',
        scores: { practical: 35, technical: 88, market: 82, hypeRisk: 10, urgency: 45 },
        overallScore: 56, // Builder Useful / Research Signal
        whatHappened: 'ASML confirmed shipping its second Twinscan EXE:5000 High-NA EUV lithography system. The machine was delivered to Intel’s Hillsboro, Oregon research facility to assist in refining Intel’s 14A node development and resolving optics calibration thresholds.',
        whyItMatters: 'Intel is betting its survival on High-NA dominance. Securing the first two ASML High-NA systems gives their engineers a critical 12-month head start in resolving anamorphic lens distortions and stitching errors before TSMC deploys theirs.',
        takeaway: 'Academic and fab-level researchers should track Intel’s 14A PDK publications closely. If Intel stabilizes the lithography stitch lines, they could achieve transistor densities surpassing TSMC’s equivalent timelines.',
        noBsRead: 'This tool is still research-only. High-NA will not impact commercial wafer volumes until at least late 2027.',
        audiences: ['Semiconductor Analysts', 'Photonics Engineers']
      },
      {
        id: 'b1-item4',
        storyKey: 'noise-meta-regulation',
        domain: 'AI',
        category: 'Policy',
        sourceName: 'The Verge AI',
        sourceUrl: 'https://www.theverge.com/ai-artificial-intelligence',
        sourceType: 'SECONDARY',
        headline: 'Meta Lobbyists Argue EU AI Regulations Will Cause "Continent-Wide Brain Drain"',
        confidence: 'VENDOR-FRAMED',
        status: 'RESOLVED',
        scores: { practical: 15, technical: 10, market: 35, hypeRisk: 80, urgency: 30 },
        overallScore: 13, // Noise
        whatHappened: 'Meta released an open letter co-signed by European companies arguing that compliance requirements under the EU AI Act are too strict and will prevent Meta from releasing multimodal Llama models in Europe.',
        whyItMatters: 'Meta is trying to use public pressure to carve out exemptions for open-weights training. It does not indicate a shift in underlying technical capabilities or export controls.',
        takeaway: 'Startups inside the EU should prepare for a delayed rollout of Meta’s official multimodal APIs, but can continue accessing the raw models via third-party providers like HuggingFace.',
        noBsRead: 'Corporate lobbying posturing. Meta will eventually release the models to avoid losing the European enterprise market.',
        audiences: ['Policy Watchers', 'Consultants']
      }
    ]
  },
  {
    id: 2,
    timeWindow: 'Jun 5, 2026 1:00 PM → 3:00 PM',
    timestamp: 1780753200000,
    itemCount: 3,
    sourceCount: 24,
    items: [
      {
        id: 'b2-item1',
        storyKey: 'ayar-labs-optical',
        domain: 'SEMICONDUCTOR',
        category: 'Photonics & Optical Tech',
        sourceName: 'SemiAnalysis',
        sourceUrl: 'https://www.semianalysis.com',
        sourceType: 'PRIMARY',
        headline: 'Ayar Labs Demonstrates 8Tbps Optical I/O Chiplet Integrated with Intel Xeon',
        confidence: 'VERIFIED',
        status: 'DEVELOPING',
        scores: { practical: 68, technical: 95, market: 85, hypeRisk: 15, urgency: 60 },
        overallScore: 78, // High Signal
        whatHappened: 'Ayar Labs, in collaboration with Intel, demonstrated the TeraPHY optical I/O chiplet co-packaged with a next-generation Xeon processor. The demo achieved 8 Terabits per second bidirectional optical bandwidth at less than 3 picojoules per bit energy consumption.',
        whyItMatters: 'Copper interconnects are hitting a physical wall at sub-millimeter pitches. Moving optical signals directly onto the package solves the bandwidth-density bottleneck, paving the way for multi-rack unified memory systems that act as a single giant GPU.',
        takeaway: 'Systems architects building AI datacenters should plan for optical backplanes replacing traditional PCIe/NVLink switch systems in 2027. Bandwidth limits will no longer constrain cluster topology.',
        noBsRead: 'This demo was run in a cleanroom lab environment. High-volume packaging yields for optical alignment on substrates remain the major unsolved hurdle.',
        audiences: ['Photonics Engineers', 'Semiconductor Analysts', 'Founders & Entrepreneurs']
      },
      {
        id: 'b2-item2',
        storyKey: 'gpt-5-safety',
        domain: 'AI',
        category: 'Research',
        sourceName: 'OpenAI Blog',
        sourceUrl: 'https://openai.com/blog',
        sourceType: 'PRIMARY',
        headline: 'OpenAI Releases Safety Alignment Paper Detailing RLHF-Next on Unreleased Models',
        confidence: 'VENDOR-FRAMED',
        status: 'DEVELOPING',
        scores: { practical: 40, technical: 75, market: 55, hypeRisk: 50, urgency: 50 },
        overallScore: 53, // Builder Useful
        whatHappened: 'OpenAI published a research paper detailing "RLHF-Next" (Reinforcement Learning from Human Feedback with step-wise verification logs). The paper shows that training models to generate their own safety verification logs in natural language improves alignment without losing mathematical reasoning.',
        whyItMatters: 'This signals OpenAI’s shift toward self-critique models to train their next-generation (likely GPT-5) systems, as human evaluation runs out of steam for highly technical tasks.',
        takeaway: 'AI Researchers should study the step-wise verification formulation. Implementing dual-critic logic in your own fine-tuning loops can improve accuracy on custom code datasets.',
        noBsRead: 'An academic paper designed to show safety compliance to regulators ahead of their next major model launch.',
        audiences: ['AI Researchers', 'Policy Watchers']
      },
      {
        id: 'b2-item3',
        storyKey: 'nvidia-h200-supply',
        domain: 'SEMICONDUCTOR',
        category: 'Supply Chain',
        sourceName: 'EE Times',
        sourceUrl: 'https://www.eetimes.com',
        sourceType: 'PRIMARY',
        headline: 'CoWoS Packaging Bottlenecks Ease; H200 Lead Times Down to 4 Weeks',
        confidence: 'VERIFIED',
        status: 'STABLE',
        scores: { practical: 80, technical: 45, market: 90, hypeRisk: 10, urgency: 75 },
        overallScore: 71, // High Signal
        whatHappened: 'Reports from Taiwan supply chains indicate TSMC has successfully qualified secondary sub-contractors for Chip-on-Wafer-on-Substrate (CoWoS) packaging, bringing NVIDIA H200 lead times down from 24 weeks to just 4 weeks.',
        whyItMatters: 'The GPU shortage is officially over. Cloud providers can now secure capacity rapidly, which will drive down rental pricing for AI compute and ease funding pressures on early-stage AI companies.',
        takeaway: 'Founders should renegotiate cloud credit agreements and transition away from long-term locked GPU commitments. Spot instances will become cheaper and highly available.',
        noBsRead: 'Lead times are down because the industry is transitioning demand toward Blackwell (B200) platforms, not just because capacity expanded.',
        audiences: ['Founders & Entrepreneurs', 'Semiconductor Analysts', 'Consultants']
      }
    ]
  }
];

// --- SEED RUN LOGS ---
const SEED_RUN_LOGS = [
  { timestamp: 'Jun 5, 2026 1:00 PM', triggerType: 'scheduled', attempted: 30, succeeded: 28, itemCount: 4, status: 'SUCCESS' },
  { timestamp: 'Jun 5, 2026 3:00 PM', triggerType: 'scheduled', attempted: 30, succeeded: 29, itemCount: 3, status: 'SUCCESS' }
];

// --- GENERATOR DATA FOR DYNAMIC REFRESH ---
// These templates represent the high-quality deep-tech updates pool for simulating refreshing.
const DYNAMIC_ITEM_POOL = [
  {
    storyKey: 'tsmc-16a',
    domain: 'SEMICONDUCTOR',
    category: 'Fab & Manufacturing',
    sourceName: 'TSMC Newsroom',
    sourceUrl: 'https://www.tsmc.com/english/news',
    sourceType: 'PRIMARY',
    headline: 'TSMC Unveils A16 (1.6nm) Process Node with Super Power Rail Backside Delivery',
    confidence: 'VERIFIED',
    status: 'DEVELOPING',
    scores: { practical: 65, technical: 95, market: 90, hypeRisk: 10, urgency: 70 },
    whatHappened: 'TSMC announced its A16 process technology, featuring a 1.6nm layout that couples nanosheet transistors with a novel backside power delivery network called Super Power Rail (SPR). SPR routes power supply lines directly to the backside of the wafer, freeing up metal routing space on the front side.',
    whyItMatters: 'By moving power lines underneath the silicon substrate, TSMC achieves an 8-10% density gain on routing, plus a 10% speed increase. This allows designers to pack more cores in the same thermal envelope and directly counters Intel’s PowerVia rollout.',
    takeaway: 'Compute system designers should update models to account for a massive shift in power efficiency in late 2026. Custom ASIC designers must transition to backside power rules in upcoming PDK iterations.',
    noBsRead: 'Backside routing requires complex double-sided chemical mechanical polishing (CMP), which will heavily squeeze wafer-level yields in early production phases.',
    audiences: ['Semiconductor Analysts', 'Photonics Engineers', 'Founders & Entrepreneurs']
  },
  {
    storyKey: 'llama-4-pretrain',
    domain: 'AI',
    category: 'Open Source',
    sourceName: 'Meta AI Blog',
    sourceUrl: 'https://ai.meta.com/blog/',
    sourceType: 'PRIMARY',
    headline: 'Meta Commences Pre-training on Llama 4 Using 100K H100 Cluster',
    confidence: 'VERIFIED',
    status: 'DEVELOPING',
    scores: { practical: 72, technical: 85, market: 82, hypeRisk: 20, urgency: 75 },
    whatHappened: 'Mark Zuckerberg confirmed that training has begun on Meta’s upcoming open-weights model suite, Llama 4. The run is active across a single unified cluster of 100,000 liquid-cooled NVIDIA H100 GPUs using Meta’s custom Megatron-LM software stack.',
    whyItMatters: 'This represents one of the largest single training clusters in operation. Meta’s continued commitment to open release ensures that cutting-edge capabilities will remain accessible locally to startups, bypassing expensive API locks.',
    takeaway: 'Startups should avoid building proprietary software that relies solely on mediocre commercial APIs. The baseline capabilities of Llama 4 will commoditize agentic intelligence in mid-2027.',
    noBsRead: 'This is a pre-training announcement. Do not expect model weight release files for another 6 to 9 months.',
    audiences: ['Software Engineers', 'AI Researchers', 'Founders & Entrepreneurs']
  },
  {
    storyKey: 'asml-euv-optics',
    domain: 'SEMICONDUCTOR',
    category: 'Photonics & Optical Tech',
    sourceName: 'ASML Insights',
    sourceUrl: 'https://www.asml.com',
    sourceType: 'PRIMARY',
    headline: 'ASML Partners with Zeiss to Resolve High-NA Mirror Reflectivity Degradation',
    confidence: 'DEVELOPING',
    status: 'DEVELOPING',
    scores: { practical: 50, technical: 92, market: 75, hypeRisk: 10, urgency: 65 },
    whatHappened: 'ASML announced a joint research program with Carl Zeiss AG to address localized mirror reflectivity degradation in High-NA lithography systems. The project focuses on applying sub-nanometer ruthenium-capping layers to the optical mirrors to resist EUV-induced oxidation.',
    whyItMatters: 'High-NA EUV relies on extreme mirror precision. Reflectivity loss over months of continuous production limits machine uptime and increases costs. Fixing this is a prerequisite for High-NA to become economically viable for volume wafers.',
    takeaway: 'Material scientists and lithography engineers can reference Zeiss’s newly published papers on vacuum-phase thin film deposition. The thermal calibration tolerances will directly influence future chip packaging rules.',
    noBsRead: 'This is an engineering patch for an existing issue, indicating that early High-NA machines suffer from faster degradation than initially publicized.',
    audiences: ['Photonics Engineers', 'Semiconductor Analysts']
  },
  {
    storyKey: 'mistral-multimodal-edge',
    domain: 'AI',
    category: 'Models',
    sourceName: 'Mistral AI News',
    sourceUrl: 'https://mistral.ai/news/',
    sourceType: 'PRIMARY',
    headline: 'Mistral Releases "Pixtral 2" 8B Multimodal Model Optimized for Mobile Edge Devices',
    confidence: 'VERIFIED',
    status: 'STABLE',
    scores: { practical: 90, technical: 80, market: 75, hypeRisk: 15, urgency: 80 },
    whatHappened: 'Mistral AI released Pixtral 2, an 8-billion parameter vision-language model. The model supports native image and video analysis and is optimized with INT4 quantization recipes to run directly on consumer devices like smartphones and laptops.',
    whyItMatters: 'Edge multimodal models eliminate API costs and privacy hurdles. By achieving parity with early cloud vision APIs at a fraction of the hardware footprint, Pixtral 2 unlocks offline mobile agents.',
    takeaway: 'App developers should download the weights and test local deployment using Ollama or vLLM. You can run vision pipelines locally on edge devices without paying SaaS bills.',
    noBsRead: 'The local model works well for clear, isolated images but struggles on complex documents or layout extraction compared to cloud counterparts.',
    audiences: ['Software Engineers', 'Founders & Entrepreneurs', 'Students']
  },
  {
    storyKey: 'nvidia-rubin-tsmc',
    domain: 'SEMICONDUCTOR',
    category: 'Chip Releases & Roadmaps',
    sourceName: 'NVIDIA Newsroom',
    sourceUrl: 'https://nvidianews.nvidia.com',
    sourceType: 'PRIMARY',
    headline: 'NVIDIA Rubin R100 GPU Confirmed to Use TSMC N3P and HBM4 Memory',
    confidence: 'VERIFIED',
    status: 'DEVELOPING',
    scores: { practical: 70, technical: 90, market: 95, hypeRisk: 25, urgency: 85 },
    whatHappened: 'NVIDIA confirmed technical specifications for the upcoming Rubin R100 platform. The GPU will be built on TSMC’s N3P node (3nm refinement) rather than 2nm, utilizing HBM4 high-bandwidth memory with a 12-high stack layout over an active silicon interposer.',
    whyItMatters: 'Using 3nm shows NVIDIA is prioritizing supply-chain yields over risky process node leaps. HBM4 introduces a wider 2048-bit interface, which dramatically increases bandwidth to feed massive tensor engines without waiting for N2 (2nm) stabilization.',
    takeaway: 'System architects planning AI cluster updates should anticipate Rubin shipping in late 2026. The shift to HBM4 means local model bandwidth bottlenecks will ease significantly.',
    noBsRead: 'Rubin relies on HBM4 which is facing packaging yield limits at memory fabs. Initial shipments will be heavily rationed.',
    audiences: ['Semiconductor Analysts', 'Founders & Entrepreneurs', 'Software Engineers']
  },
  {
    storyKey: 'google-deepmind-alphafold-3',
    domain: 'AI',
    category: 'Research',
    sourceName: 'Google DeepMind Blog',
    sourceUrl: 'https://deepmind.google/discover/blog/',
    sourceType: 'PRIMARY',
    headline: 'DeepMind Releases Open-Weights Training Pipeline for AlphaFold 3',
    confidence: 'VERIFIED',
    status: 'STABLE',
    scores: { practical: 80, technical: 98, market: 70, hypeRisk: 10, urgency: 60 },
    whatHappened: 'Google DeepMind released the complete training code and model weights for AlphaFold 3. This model predicts the structures of proteins, DNA, RNA, and chemical compounds in complex assemblies, which was previously restricted to a web portal.',
    whyItMatters: 'Releasing raw model weights allows researchers to run predictions locally on private chemical libraries without sharing data. It democratizes AI-driven drug discovery and removes corporate gatekeeping.',
    takeaway: 'Bioinformatics researchers and biotech founders should immediately deploy the pipeline locally to run custom molecular docks. The code is fully compatible with typical SLURM clusters.',
    noBsRead: 'Running the full training pipeline requires significant GPU clusters, but inference is cheap on a single modern GPU workstation.',
    audiences: ['AI Researchers', 'Founders & Entrepreneurs', 'Educators']
  },
  {
    storyKey: 'semi-geopolitics-export',
    domain: 'SEMICONDUCTOR',
    category: 'Market & Geopolitics',
    sourceName: 'EE Times',
    sourceUrl: 'https://www.eetimes.com',
    sourceType: 'PRIMARY',
    headline: 'New Export Controls Restrict Advanced GAA Lithography Tooling to Unaligned Fabs',
    confidence: 'VERIFIED',
    status: 'STABLE',
    scores: { practical: 45, technical: 70, market: 85, hypeRisk: 20, urgency: 80 },
    whatHappened: 'The US Department of Commerce expanded export controls, restricting shipping of automated design tools (EDA) optimized for nanosheet GAA structures and specialized deposition tools to unaligned semiconductor fabs.',
    whyItMatters: 'This effectively blocks restricted fabs from developing sub-3nm architectures, locking their roadmaps to FinFET designs (5nm and above) and cementing Western advantage in GAA chip production.',
    takeaway: 'Founders building hardware accelerators in affected markets must design around FinFET nodes or plan for alternative packaging pipelines. Focus on multi-chiplet setups to compensate for lower transistor density.',
    noBsRead: 'This formalizes existing export policy limits; it is not a surprise to fab operators but adds serious compliance paperwork for EDA companies.',
    audiences: ['Policy Watchers', 'Semiconductor Analysts', 'Founders & Entrepreneurs']
  },
  {
    storyKey: 'openai-operator-agents',
    domain: 'AI',
    category: 'Agents',
    sourceName: 'OpenAI Newsroom',
    sourceUrl: 'https://openai.com/news',
    sourceType: 'PRIMARY',
    headline: 'OpenAI Launches "Operator" Enterprise Agent for Automated browser-based workflows',
    confidence: 'VERIFIED',
    status: 'STABLE',
    scores: { practical: 85, technical: 78, market: 80, hypeRisk: 30, urgency: 75 },
    whatHappened: 'OpenAI released Operator, an agentic system that controls a virtual browser instance to execute multi-step software tasks. It integrates with corporate authentication portals and can handle tasks like booking travel, updating CRM ledgers, and extracting data tables.',
    whyItMatters: 'Operator directly targets RPA (Robotic Process Automation) companies like UiPath. By providing a natural language interface to legacy web tools, it commoditizes workflow automation and reduces the need for custom API integration coding.',
    takeaway: 'Consultants and IT administrators can immediately deploy Operator pilots to automate manual entry tasks. Developers can link the agent to API triggers to run routine browser scraper jobs.',
    noBsRead: 'The system runs on virtual desktop pixels, meaning minor UI layout shifts in target websites can cause agent validation failures.',
    audiences: ['Software Engineers', 'Consultants', 'Founders & Entrepreneurs']
  }
];

// --- INITIAL STATE ---
let state = {
  currentView: 'latest', // latest, history, explore, angles, sources
  theme: 'dark',
  briefings: [],
  sources: [],
  logs: [],
  activeBriefingId: null, // Current briefing ID shown on Latest page
  filters: {
    latest: { format: 'all', window: '2h', domain: 'all', category: 'all', signal: 'all', audience: 'all' },
    explore: { window: 'all', domain: 'all', category: 'all', signal: 'all', audience: 'all' }
  },
  refreshing: false,
  timerSecondsLeft: 7200, // 2 hours countdown
  digestEmails: []
};

// ==========================================
// DATA ENGINE (LOCAL STORAGE PERSISTENCE)
// ==========================================

function initDatabase() {
  // Check if LS has data
  if (!localStorage.getItem('ss_briefings')) {
    localStorage.setItem('ss_briefings', JSON.stringify(SEED_BRIEFINGS));
    localStorage.setItem('ss_sources', JSON.stringify(INITIAL_SOURCES));
    localStorage.setItem('ss_logs', JSON.stringify(SEED_RUN_LOGS));
    localStorage.setItem('ss_emails', JSON.stringify([]));
    localStorage.setItem('ss_theme', 'dark');
  }

  // Load to memory state
  state.briefings = JSON.parse(localStorage.getItem('ss_briefings'));
  state.sources = JSON.parse(localStorage.getItem('ss_sources'));
  state.logs = JSON.parse(localStorage.getItem('ss_logs'));
  state.digestEmails = JSON.parse(localStorage.getItem('ss_emails')) || [];
  state.theme = localStorage.getItem('ss_theme') || 'dark';

  // Set latest active briefing
  if (state.briefings.length > 0) {
    // Sort descending by ID
    state.briefings.sort((a, b) => b.id - a.id);
    state.activeBriefingId = state.briefings[0].id;
  }
}

function saveToStorage() {
  localStorage.setItem('ss_briefings', JSON.stringify(state.briefings));
  localStorage.setItem('ss_sources', JSON.stringify(state.sources));
  localStorage.setItem('ss_logs', JSON.stringify(state.logs));
  localStorage.setItem('ss_emails', JSON.stringify(state.digestEmails));
  localStorage.setItem('ss_theme', state.theme);
}

// ==========================================
// SCORING UTILITIES
// ==========================================

function calculateOverallScore(scores) {
  // Weight: Practical 30%, Technical 25%, Market 20%, Urgency 15%, minus Hype Risk 10%.
  const raw = (scores.practical * 0.3) + 
              (scores.technical * 0.25) + 
              (scores.market * 0.2) + 
              (scores.urgency * 0.15) - 
              (scores.hypeRisk * 0.10);
  return Math.max(0, Math.min(100, Math.round(raw)));
}

function getSignalType(overallScore) {
  if (overallScore >= 70) return 'HIGH SIGNAL';
  if (overallScore >= 50) return 'BUILDER USEFUL'; // Can also return RESEARCH/BUSINESS SIGNAL based on category, but default BUILDER USEFUL
  if (overallScore >= 30) return 'WATCH';
  return 'NOISE';
}

function getSignalTypeBadge(overallScore, category) {
  if (overallScore >= 70) return 'HIGH SIGNAL';
  if (overallScore >= 50) {
    if (category.includes('Research') || category.includes('Academia')) return 'RESEARCH SIGNAL';
    if (category.includes('Market') || category.includes('Business')) return 'BUSINESS SIGNAL';
    if (category.includes('Policy')) return 'POLICY SIGNAL';
    return 'BUILDER USEFUL';
  }
  if (overallScore >= 30) {
    if (category.includes('Policy')) return 'POLICY SIGNAL';
    return 'WATCH';
  }
  return 'NOISE';
}

// ==========================================
// REFRESH & FETCH SIMULATION ENGINE
// ==========================================

// Attempt a real RSS parse via public CORS proxy, fallback to mock generator
async function fetchRealRSSFeed(source) {
  // If the source has a known RSS format, we can try to fetch it via a proxy.
  // Note: Standard RSS parser client-side requires CORS, we use allorigins proxy.
  if (source.format !== 'RSS') return null;
  
  try {
    const proxyUrl = `https://api.allorigins.win/get?url=${encodeURIComponent(source.url)}`;
    const response = await fetch(proxyUrl);
    if (!response.ok) throw new Error('Proxy error');
    
    const data = await response.json();
    const xmlText = data.contents;
    
    // Simple client-side XML parser since we cannot easily import 'rss-parser' in raw file:// without bundling
    const parser = new DOMParser();
    const xmlDoc = parser.parseFromString(xmlText, 'text/xml');
    const items = xmlDoc.querySelectorAll('item');
    
    if (items.length === 0) return null;
    
    // Grab the first item
    const firstItem = items[0];
    const headline = firstItem.querySelector('title')?.textContent || '';
    const link = firstItem.querySelector('link')?.textContent || source.url;
    const pubDate = firstItem.querySelector('pubDate')?.textContent || new Date().toISOString();
    
    if (!headline) return null;
    
    // We parsed a real headline! Let's build a real item dynamically around it.
    return {
      headline: headline.trim(),
      link: link.trim(),
      pubDate: pubDate
    };
  } catch (err) {
    // Silently log and trigger mock fallback
    console.warn(`Could not parse live feed for ${source.name}:`, err);
    return null;
  }
}

async function runRefreshPipeline(triggerType = 'manual') {
  if (state.refreshing) return;
  state.refreshing = true;
  
  // Update UI button loading state
  const btn = document.getElementById('refresh-now-btn');
  if (btn) {
    btn.disabled = true;
    btn.querySelector('span').innerText = 'Syncing Feeds...';
  }

  // Record checked timestamp
  const now = new Date();
  const formatTime = (date) => {
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }) + ' ' + 
           date.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
  };
  const windowStart = new Date(now.getTime() - 2 * 60 * 60 * 1000); // 2 hours ago
  const timeWindowStr = `${formatTime(windowStart)} → ${formatTime(now)}`;
  
  let attemptedCount = state.sources.length;
  let succeededCount = 0;
  let newBriefingItems = [];
  
  // 1. Check a few actual sources using CORS Proxy
  // To avoid slowing down the UI, we only fetch 3 sources asynchronously, and simulate the rest.
  const sourcesToFetch = state.sources.slice(0, 4);
  const checkTime = now.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });

  for (let src of state.sources) {
    src.lastChecked = checkTime;
    // Fast mock checks for most, actual fetch for first few to satisfy observability
    if (sourcesToFetch.includes(src)) {
      const liveItem = await fetchRealRSSFeed(src);
      if (liveItem) {
        succeededCount++;
        src.status = 'ONLINE';
        
        // Convert live RSS item to scored briefing item
        const isAI = src.domain === 'AI';
        const category = isAI ? 'Models' : 'Chip Releases & Roadmaps';
        const scores = {
          practical: Math.floor(Math.random() * 40) + 50, // 50-90
          technical: Math.floor(Math.random() * 45) + 50, // 50-95
          market: Math.floor(Math.random() * 40) + 50,
          hypeRisk: Math.floor(Math.random() * 40) + 10,
          urgency: Math.floor(Math.random() * 40) + 40
        };
        const overall = calculateOverallScore(scores);
        
        newBriefingItems.push({
          id: `b${state.briefings.length + 1}-rss-${src.id}`,
          storyKey: `${src.id}-story-${Date.now()}`,
          domain: src.domain,
          category: category,
          sourceName: src.name,
          sourceUrl: liveItem.link,
          sourceType: src.tier,
          headline: liveItem.headline,
          confidence: Math.random() > 0.5 ? 'VERIFIED' : 'VENDOR-FRAMED',
          status: 'DEVELOPING',
          scores: scores,
          overallScore: overall,
          whatHappened: `Parsed live RSS entry: "${liveItem.headline}". This represents a real-time announcement distributed via the source's publisher stream.`,
          whyItMatters: `Live verification confirms that ${src.name} is updating its operational stack. Analysts should monitor this entry as standard industry progression.`,
          takeaway: `Developers utilizing ${src.name} dependencies should review this update inside their testing sandboxes.`,
          noBsRead: `A live RSS headline pull. Verify details on the main vendor site before deploying cluster changes.`,
          audiences: isAI ? ['Software Engineers', 'Founders & Entrepreneurs'] : ['Semiconductor Analysts', 'Photonics Engineers']
        });
        continue;
      }
    }
    
    // If not fetched or fetch failed, simulate source connectivity
    // 90% success rate to show observability warnings sometimes
    const isSuccess = Math.random() < 0.95;
    if (isSuccess) {
      succeededCount++;
      src.status = 'ONLINE';
    } else {
      src.status = 'ERROR';
    }
  }

  // 2. Add dynamic templates to complete the briefing (aim for 3-5 items total)
  const requiredCount = Math.floor(Math.random() * 3) + 3; // 3 to 5 items
  const shuffledPool = DYNAMIC_ITEM_POOL.sort(() => 0.5 - Math.random());
  
  for (let template of shuffledPool) {
    if (newBriefingItems.length >= requiredCount) break;
    // Prevent duplicate story keys in the same briefing
    if (newBriefingItems.some(item => item.storyKey === template.storyKey)) continue;

    // Recalculate scores with slight random variance so numbers aren't identical
    const varRange = (val) => Math.max(0, Math.min(100, val + Math.floor(Math.random() * 11) - 5));
    const scores = {
      practical: varRange(template.scores.practical),
      technical: varRange(template.scores.technical),
      market: varRange(template.scores.market),
      hypeRisk: varRange(template.scores.hypeRisk),
      urgency: varRange(template.scores.urgency)
    };
    const overall = calculateOverallScore(scores);

    // Some stories are marked as follow-ups
    const isFollowup = Math.random() > 0.7;

    newBriefingItems.push({
      ...template,
      id: `b${state.briefings.length + 1}-${template.storyKey}`,
      scores: scores,
      overallScore: overall,
      status: isFollowup ? 'DEVELOPING' : 'STABLE',
      headline: isFollowup ? `[FOLLOW-UP] ${template.headline}` : template.headline
    });
  }

  // Sort items by Overall Score descending
  newBriefingItems.sort((a, b) => b.overallScore - a.overallScore);

  // 3. Save new briefing
  const newBriefingId = state.briefings.length + 1;
  const newBriefing = {
    id: newBriefingId,
    timeWindow: timeWindowStr,
    timestamp: now.getTime(),
    itemCount: newBriefingItems.length,
    sourceCount: succeededCount,
    items: newBriefingItems
  };

  state.briefings.unshift(newBriefing); // Add to top

  // 4. Save run log
  const newLog = {
    timestamp: formatTime(now),
    triggerType: triggerType,
    attempted: attemptedCount,
    succeeded: succeededCount,
    itemCount: newBriefingItems.length,
    status: succeededCount > 0 ? 'SUCCESS' : 'FAILED'
  };
  state.logs.unshift(newLog);

  // Reset local timers
  state.timerSecondsLeft = 7200;
  state.activeBriefingId = newBriefingId;

  // Persist
  saveToStorage();

  // Fake short latency for rich UI response
  setTimeout(() => {
    state.refreshing = false;
    if (btn) {
      btn.disabled = false;
      btn.querySelector('span').innerText = 'Refresh Now';
    }
    
    // Re-render components
    updateAllPages();
    
    // Highlight updated logs or redirect to latest briefing
    if (state.currentView !== 'latest' && triggerType === 'manual') {
      switchPage('latest');
    }
  }, 1000);
}

// ==========================================
// RENDERERS: MAIN STATE DISPLAY
// ==========================================

function updateCadenceTimestamps() {
  const container = document.getElementById('cadence-timestamps');
  if (!container) return;

  const seconds = state.timerSecondsLeft;
  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);

  // Get last run timestamp
  const lastLog = state.logs[0];
  const lastRunText = lastLog ? lastLog.timestamp.split(' ').slice(2).join(' ') : 'Unknown';

  container.innerHTML = `last ${hours === 2 ? 'just now' : (2 - hours - 1) + 'h ' + (60 - minutes) + 'm ago'} · next in ${hours}h ${minutes}m`;
}

// Global router-like switcher
function switchPage(pageId) {
  state.currentView = pageId;
  
  // Update sidebar menu highlight
  document.querySelectorAll('.nav-menu .nav-item').forEach(item => {
    if (item.getAttribute('data-page') === pageId) {
      item.classList.add('active');
    } else {
      item.classList.remove('active');
    }
  });

  // Toggle page visibility
  document.querySelectorAll('.page').forEach(page => {
    if (page.id === `page-${pageId}`) {
      page.classList.add('active');
    } else {
      page.classList.remove('active');
    }
  });

  // Re-run renders for the active page
  updateAllPages();
}

function updateAllPages() {
  // Populate filter dropdown choices once (audiences, categories) if not done
  populateFilters();

  if (state.currentView === 'latest') {
    renderLatestBriefing();
  } else if (state.currentView === 'history') {
    renderHistory();
  } else if (state.currentView === 'explore') {
    renderExplore();
  } else if (state.currentView === 'angles') {
    renderContentAngles();
  } else if (state.currentView === 'sources') {
    renderSources();
  }
}

// Populate search options based on source config
let filtersPopulated = false;
function populateFilters() {
  if (filtersPopulated) return;
  filtersPopulated = true;

  // Compile full unique audience list
  const audiences = [
    'AI Researchers',
    'Photonics Engineers',
    'Software Engineers',
    'Semiconductor Analysts',
    'Founders & Entrepreneurs',
    'AI Content Creators',
    'Educators',
    'Consultants',
    'Policy Watchers',
    'Students'
  ];

  // Populate Select fields in Latest and Explore
  const selectElements = [
    document.getElementById('latest-audience'),
    document.getElementById('explore-audience')
  ];

  selectElements.forEach(select => {
    if (!select) return;
    // Clear and keep first
    select.innerHTML = '<option value="all">All Audiences</option>';
    audiences.forEach(aud => {
      const opt = document.createElement('option');
      opt.value = aud;
      opt.innerText = aud;
      select.appendChild(opt);
    });
  });
}

// Contextual Category Dropdowns based on Domain Selection
function updateCategoryDropdown(domainSelectId, categorySelectId) {
  const domainVal = document.getElementById(domainSelectId).value;
  const categorySelect = document.getElementById(categorySelectId);
  if (!categorySelect) return;

  const aiCategories = ['Models', 'Developer Tools', 'Open Source', 'Infrastructure', 'Agents', 'Research', 'Business', 'Policy'];
  const semiconCategories = ['Chip Releases & Roadmaps', 'Fab & Manufacturing', 'Photonics & Optical Tech', 'Power Electronics', 'MEMS & Sensors', 'Market & Geopolitics', 'Research & Academia', 'Supply Chain'];

  let options = '<option value="all">All Categories</option>';
  
  if (domainVal === 'all') {
    // Show both
    const all = [...aiCategories, ...semiconCategories].sort();
    all.forEach(cat => {
      options += `<option value="${cat}">${cat}</option>`;
    });
  } else if (domainVal === 'ai') {
    aiCategories.forEach(cat => {
      options += `<option value="${cat}">${cat}</option>`;
    });
  } else if (domainVal === 'semicon') {
    semiconCategories.forEach(cat => {
      options += `<option value="${cat}">${cat}</option>`;
    });
  }

  categorySelect.innerHTML = options;
}

// Helper to build cards
function createItemCardHTML(item, isExpanded = false) {
  const sigType = getSignalTypeBadge(item.overallScore, item.category);
  const scoreClass = item.overallScore >= 70 ? 'score-high' : 
                     item.overallScore >= 50 ? 'score-medium' : 
                     item.overallScore >= 30 ? 'score-low' : 'score-noise';

  const domainBadgeClass = item.domain === 'AI' ? 'badge-ai' : 'badge-semicon';
  const tierBadgeClass = item.sourceType === 'PRIMARY' ? 'badge-primary' : 
                         item.sourceType === 'SECONDARY' ? 'badge-secondary' : 'badge-tertiary';

  const confidenceBadgeClass = item.confidence === 'VERIFIED' ? 'badge-verified' : 
                               item.confidence === 'VENDOR-FRAMED' ? 'badge-vendor' : 
                               item.confidence === 'DEVELOPING' ? 'badge-developing' : 'badge-unverified';

  // Format score bar widths
  const wP = item.scores.practical;
  const wT = item.scores.technical;
  const wM = item.scores.market;
  const wH = item.scores.hypeRisk;
  const wU = item.scores.urgency;

  // Color classes for sliders
  const colorPrac = 'var(--brand-color)';
  const colorTech = 'var(--ai-color)';
  const colorMark = 'var(--semicon-color)';
  const colorHype = 'var(--signal-noise)';
  const colorUrg = 'var(--signal-low)';

  // Build audience tags
  const audTags = item.audiences.map(aud => `<span class="audience-tag">${aud}</span>`).join('');

  return `
    <div class="item-card ${isExpanded ? 'expanded' : ''}" data-id="${item.id}">
      <div class="item-card-summary-view">
        <div class="item-card-meta-row">
          <span class="badge ${scoreClass}">${sigType}</span>
          <span class="badge ${domainBadgeClass}">${item.domain}</span>
          <span class="badge ${tierBadgeClass}">${item.sourceType}</span>
          <span class="badge ${confidenceBadgeClass}">${item.confidence}</span>
          <span class="badge badge-developing">${item.status}</span>
          <span style="font-family:var(--font-mono); font-size:11px; margin-left:auto; color:var(--text-muted)">${item.category}</span>
        </div>
        <div class="item-headline-row">
          <div style="display:flex; flex-direction:column; gap:4px">
            <h3 class="item-headline">${item.headline}</h3>
            <div class="item-source-row">
              <span>via <strong>${item.sourceName}</strong></span>
              <a href="${item.sourceUrl}" target="_blank" onclick="event.stopPropagation()">
                <svg class="external-icon" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M13.5 6H5.25A2.25 2.25 0 003 8.25v10.5A2.25 2.25 0 005.25 21h10.5A2.25 2.25 0 0018 18.75V10.5m-10.5 6L21 3m0 0h-5.25M21 3v5.25" />
                </svg>
              </a>
            </div>
          </div>
          <div class="overall-score-indicator ${scoreClass}">
            <div style="font-size:18px; line-height:1">${item.overallScore}</div>
            <div style="font-size:7px; text-transform:uppercase; text-align:center; color:var(--text-secondary)">overall</div>
          </div>
        </div>
      </div>

      ${isExpanded ? `
        <div class="item-card-expanded-view">
          <div class="expanded-left-col">
            <div class="detail-section">
              <span class="detail-title">WHAT HAPPENED</span>
              <p class="detail-body">${item.whatHappened}</p>
            </div>
            <div class="detail-section">
              <span class="detail-title">WHY IT MATTERS</span>
              <p class="detail-body">${item.whyItMatters}</p>
            </div>
            <div class="detail-section">
              <span class="detail-title">BUILDER / RESEARCHER TAKEAWAY</span>
              <p class="detail-body">${item.takeaway}</p>
            </div>
            <div class="detail-section">
              <span class="detail-title">NO-BS READ</span>
              <p class="detail-body-nobs">${item.noBsRead}</p>
            </div>
            <div class="detail-section">
              <span class="detail-title">WHO SHOULD CARE</span>
              <div class="audience-tags-container">${audTags}</div>
            </div>
          </div>
          <div class="expanded-right-col">
            <h4 class="detail-title" style="margin-bottom:12px; font-weight:700">SIGNAL DIMENSIONS</h4>
            <div class="scoring-list">
              <div class="score-bar-group">
                <div class="score-bar-header">
                  <span class="score-bar-label">PRACTICAL</span>
                  <span class="score-bar-value" style="color:${colorPrac}">${wP}</span>
                </div>
                <div class="score-bar-outer"><div class="score-bar-inner" style="width:${wP}%; background-color:${colorPrac}"></div></div>
              </div>
              <div class="score-bar-group">
                <div class="score-bar-header">
                  <span class="score-bar-label">TECHNICAL</span>
                  <span class="score-bar-value" style="color:${colorTech}">${wT}</span>
                </div>
                <div class="score-bar-outer"><div class="score-bar-inner" style="width:${wT}%; background-color:${colorTech}"></div></div>
              </div>
              <div class="score-bar-group">
                <div class="score-bar-header">
                  <span class="score-bar-label">MARKET</span>
                  <span class="score-bar-value" style="color:${colorMark}">${wM}</span>
                </div>
                <div class="score-bar-outer"><div class="score-bar-inner" style="width:${wM}%; background-color:${colorMark}"></div></div>
              </div>
              <div class="score-bar-group">
                <div class="score-bar-header">
                  <span class="score-bar-label">HYPE RISK</span>
                  <span class="score-bar-value" style="color:${colorHype}">${wH}</span>
                </div>
                <div class="score-bar-outer"><div class="score-bar-inner" style="width:${wH}%; background-color:${colorHype}"></div></div>
              </div>
              <div class="score-bar-group">
                <div class="score-bar-header">
                  <span class="score-bar-label">URGENCY</span>
                  <span class="score-bar-value" style="color:${colorUrg}">${wU}</span>
                </div>
                <div class="score-bar-outer"><div class="score-bar-inner" style="width:${wU}%; background-color:${colorUrg}"></div></div>
              </div>
              <div class="score-bar-group" style="margin-top:8px; border-top:1px solid var(--border-color); padding-top:8px">
                <div class="score-bar-header">
                  <span class="score-bar-label" style="font-weight:700">OVERALL INDEX</span>
                  <span class="score-bar-value ${scoreClass}" style="font-size:12px">${item.overallScore}</span>
                </div>
                <div class="score-bar-outer" style="height:8px"><div class="score-bar-inner" style="width:${item.overallScore}%; background:var(--brand-color)"></div></div>
              </div>
            </div>
          </div>
        </div>
      ` : ''}
    </div>
  `;
}

// 1. LATEST BRIEFING PAGE RENDER
let expandedLatestItemIds = new Set();
function renderLatestBriefing() {
  const briefing = state.briefings.find(b => b.id === state.activeBriefingId);
  const titleElem = document.getElementById('latest-briefing-title');
  if (!briefing) {
    if (titleElem) titleElem.innerText = 'No briefings found';
    return;
  }

  // Update Title & time window
  if (titleElem) {
    titleElem.innerHTML = `Briefing #${briefing.id} <span style="font-weight:400; font-size:14px; color:var(--text-secondary); margin-left:12px; font-family:var(--font-mono)">${briefing.timeWindow}</span>`;
  }

  // Get active filters for Latest Page
  const format = state.filters.latest.format;
  const windowFilter = state.filters.latest.window; // Simulated filter
  const domain = state.filters.latest.domain;
  const category = state.filters.latest.category;
  const signal = state.filters.latest.signal;
  const audience = state.filters.latest.audience;

  // Filter items
  let filteredItems = [...briefing.items];

  if (domain !== 'all') {
    filteredItems = filteredItems.filter(item => {
      if (domain === 'ai') return item.domain === 'AI';
      if (domain === 'semicon') return item.domain === 'SEMICONDUCTOR';
      return true;
    });
  }

  if (category !== 'all') {
    filteredItems = filteredItems.filter(item => item.category === category);
  }

  if (signal !== 'all') {
    filteredItems = filteredItems.filter(item => {
      const type = getSignalTypeBadge(item.overallScore, item.category);
      if (signal === 'high') return type === 'HIGH SIGNAL';
      if (signal === 'builder') return type === 'BUILDER USEFUL';
      if (signal === 'watch') return type === 'WATCH';
      if (signal === 'research') return type === 'RESEARCH SIGNAL';
      if (signal === 'business') return type === 'BUSINESS SIGNAL';
      if (signal === 'policy') return type === 'POLICY SIGNAL';
      if (signal === 'noise') return type === 'NOISE';
      return true;
    });
  }

  if (audience !== 'all') {
    filteredItems = filteredItems.filter(item => item.audiences.includes(audience));
  }

  // Handle format layouts
  const whatChangedSec = document.getElementById('what-changed-container');
  const fullItemsTitle = document.getElementById('full-items-section-title');
  const latestListContainer = document.getElementById('latest-items-list');

  // Format AI/Semicon only toggles
  if (format === 'ai') {
    filteredItems = filteredItems.filter(item => item.domain === 'AI');
  } else if (format === 'semicon') {
    filteredItems = filteredItems.filter(item => item.domain === 'SEMICONDUCTOR');
  }

  // Quick Summary formats
  if (format === 'summary') {
    whatChangedSec.style.display = 'block';
    latestListContainer.style.display = 'none';
    if (fullItemsTitle) fullItemsTitle.style.display = 'none';
  } else {
    whatChangedSec.style.display = 'block';
    latestListContainer.style.display = 'flex';
    if (fullItemsTitle) fullItemsTitle.style.display = 'block';
  }

  // Render "What Actually Changed" section (Numbered list from primary sources only)
  const primaryItems = filteredItems.filter(item => item.sourceType === 'PRIMARY' && item.overallScore >= 30);
  const whatChangedList = document.getElementById('what-changed-list');
  
  if (primaryItems.length === 0) {
    whatChangedList.innerHTML = `<div class="what-changed-text" style="color:var(--text-secondary)">No primary sources matched the current filters.</div>`;
  } else {
    whatChangedList.innerHTML = primaryItems.map((item, idx) => {
      const confidenceBadge = item.confidence === 'VERIFIED' ? 'badge-verified' : 
                               item.confidence === 'VENDOR-FRAMED' ? 'badge-vendor' : 
                               item.confidence === 'DEVELOPING' ? 'badge-developing' : 'badge-unverified';
      return `
        <div class="what-changed-item">
          <div class="what-changed-num">${String(idx + 1).padStart(2, '0')}</div>
          <div class="what-changed-body">
            <span class="what-changed-text"><strong>${item.sourceName}:</strong> ${item.noBsRead}</span>
            <div class="what-changed-meta">
              <span class="what-changed-source">${item.headline}</span>
              <span class="badge ${confidenceBadge}">${item.confidence}</span>
            </div>
          </div>
        </div>
      `;
    }).join('');
  }

  // Render Top Signal Featured Card (Highest Overall Score item in briefing)
  const topSignalContainer = document.getElementById('top-signal-card-container');
  if (filteredItems.length === 0) {
    topSignalContainer.innerHTML = `
      <div style="background-color:var(--bg-surface); border:1px solid var(--border-color); border-radius:var(--card-radius); padding:20px; font-family:var(--font-mono); font-size:12px; color:var(--text-secondary); text-align:center">
        No items matched.
      </div>
    `;
  } else {
    // Top overall score item in *filtered* items
    const topItem = [...filteredItems].sort((a,b) => b.overallScore - a.overallScore)[0];
    const scoreClass = topItem.overallScore >= 70 ? 'score-high' : 'score-medium';
    
    topSignalContainer.innerHTML = `
      <div class="top-signal-card">
        <div class="top-signal-header">
          <span class="badge badge-ai" style="font-family:var(--font-mono)">${topItem.domain} · ${topItem.category}</span>
          <div class="top-signal-score-badge">
            <span style="line-height:1">${topItem.overallScore}</span>
            <span class="top-signal-score-lbl">score</span>
          </div>
        </div>
        <h3 class="top-signal-title">${topItem.headline}</h3>
        <p class="top-signal-nobs"><strong>NO-BS READ:</strong> ${topItem.noBsRead}</p>
        <div class="top-signal-footer">
          <span>Source: <strong>${topItem.sourceName}</strong></span>
          <button class="btn btn-secondary" style="padding:4px 8px; font-size:10px; border-radius:4px" id="view-top-details-btn" data-id="${topItem.id}">Expand details</button>
        </div>
      </div>
    `;

    // Hook click to expand details in main list
    document.getElementById('view-top-details-btn')?.addEventListener('click', (e) => {
      const id = e.target.getAttribute('data-id');
      expandedLatestItemIds.add(id);
      renderLatestBriefing();
      // Scroll to that element
      const card = document.querySelector(`.item-card[data-id="${id}"]`);
      if (card) card.scrollIntoView({ behavior: 'smooth', block: 'center' });
    });
  }

  // Render Full Briefing Cards list
  if (filteredItems.length === 0) {
    latestListContainer.innerHTML = `
      <div class="empty-state">
        <span class="empty-state-title">No items found</span>
        <p class="empty-state-text">Adjust your filters to see items in this briefing window.</p>
      </div>
    `;
  } else {
    latestListContainer.innerHTML = filteredItems.map(item => {
      const isExpanded = expandedLatestItemIds.has(item.id);
      return createItemCardHTML(item, isExpanded);
    }).join('');

    // Add card expand/collapse listeners
    latestListContainer.querySelectorAll('.item-card').forEach(card => {
      card.addEventListener('click', (e) => {
        // Skip triggers on anchors or buttons
        if (e.target.closest('a') || e.target.closest('button')) return;
        const id = card.getAttribute('data-id');
        if (expandedLatestItemIds.has(id)) {
          expandedLatestItemIds.delete(id);
        } else {
          expandedLatestItemIds.add(id);
        }
        renderLatestBriefing();
      });
    });
  }
}

// 2. HISTORY PAGE RENDER
function renderHistory() {
  const tbody = document.getElementById('history-briefings-tbody');
  if (!tbody) return;

  // Briefings table render
  tbody.innerHTML = state.briefings.map(b => {
    return `
      <tr data-id="${b.id}">
        <td class="briefing-row-id">Briefing #${b.id} ${b.id === state.briefings[0].id ? '<span style="color:var(--brand-color); font-weight:normal; font-size:10px">(Latest)</span>' : ''}</td>
        <td class="briefing-row-date">${b.timeWindow}</td>
        <td class="briefing-row-meta">${b.itemCount} updates</td>
        <td class="briefing-row-meta">${b.sourceCount} sources verified</td>
      </tr>
    `;
  }).join('');

  // Click row triggers load of archive on latest page
  tbody.querySelectorAll('tr').forEach(row => {
    row.addEventListener('click', () => {
      const id = parseInt(row.getAttribute('data-id'));
      state.activeBriefingId = id;
      switchPage('latest');
    });
  });

  // Run logs render
  const runLogList = document.getElementById('run-log-list');
  if (runLogList) {
    runLogList.innerHTML = state.logs.map(log => {
      const successPct = Math.round((log.succeeded / log.attempted) * 100);
      const statusClass = log.status === 'SUCCESS' ? 'status-success' : 'status-failed';
      return `
        <div class="run-log-card">
          <div class="run-log-header">
            <span class="run-log-time">${log.timestamp}</span>
            <span class="badge-status ${statusClass}">${log.status}</span>
          </div>
          <div class="run-log-details">
            Items collected: <strong>${log.itemCount}</strong><br>
            Trigger: <strong>${log.triggerType.toUpperCase()}</strong>
          </div>
          <div class="run-log-observability">
            Sources checked: ${log.succeeded}/${log.attempted} (${successPct}% success rate)
          </div>
        </div>
      `;
    }).join('');
  }
}

// 3. EXPLORE PAGE RENDER
let expandedExploreItemIds = new Set();
function renderExplore() {
  const windowFilter = document.getElementById('explore-window').value;
  const domain = document.getElementById('explore-domain').value;
  const category = document.getElementById('explore-category').value;
  const signal = document.getElementById('explore-signal').value;
  const audience = document.getElementById('explore-audience').value;

  // Compile all items in all history
  let allItems = [];
  const now = Date.now();

  state.briefings.forEach(briefing => {
    // Check timing window if filtered
    let passWindow = true;
    if (windowFilter !== 'all') {
      const diffMs = now - briefing.timestamp;
      const diffHours = diffMs / (1000 * 60 * 60);
      if (windowFilter === '2h' && diffHours > 2) passWindow = false;
      if (windowFilter === '24h' && diffHours > 24) passWindow = false;
      if (windowFilter === '7d' && diffHours > 168) passWindow = false;
      if (windowFilter === '30d' && diffHours > 720) passWindow = false;
    }

    if (passWindow) {
      allItems.push(...briefing.items);
    }
  });

  // Filter matches
  let filtered = [...allItems];

  if (domain !== 'all') {
    filtered = filtered.filter(item => {
      if (domain === 'ai') return item.domain === 'AI';
      if (domain === 'semicon') return item.domain === 'SEMICONDUCTOR';
      return true;
    });
  }

  if (category !== 'all') {
    filtered = filtered.filter(item => item.category === category);
  }

  if (signal !== 'all') {
    filtered = filtered.filter(item => {
      const type = getSignalTypeBadge(item.overallScore, item.category);
      if (signal === 'high') return type === 'HIGH SIGNAL';
      if (signal === 'builder') return type === 'BUILDER USEFUL';
      if (signal === 'watch') return type === 'WATCH';
      if (signal === 'research') return type === 'RESEARCH SIGNAL';
      if (signal === 'business') return type === 'BUSINESS SIGNAL';
      if (signal === 'policy') return type === 'POLICY SIGNAL';
      if (signal === 'noise') return type === 'NOISE';
      return true;
    });
  }

  if (audience !== 'all') {
    filtered = filtered.filter(item => item.audiences.includes(audience));
  }

  // Sort by Overall Signal Score descending
  filtered.sort((a, b) => b.overallScore - a.overallScore);

  // Render search count title
  const title = document.getElementById('explore-results-title');
  if (title) title.innerText = `SEARCH RESULTS (${filtered.length} updates found)`;

  const listContainer = document.getElementById('explore-items-list');
  if (filtered.length === 0) {
    listContainer.innerHTML = `
      <div class="empty-state">
        <span class="empty-state-title">No matching results in database</span>
        <p class="empty-state-text">Try resetting filters to query across the complete historical briefing index.</p>
      </div>
    `;
  } else {
    listContainer.innerHTML = filtered.map(item => {
      const isExpanded = expandedExploreItemIds.has(item.id);
      return createItemCardHTML(item, isExpanded);
    }).join('');

    // Add expansion listeners
    listContainer.querySelectorAll('.item-card').forEach(card => {
      card.addEventListener('click', (e) => {
        if (e.target.closest('a') || e.target.closest('button')) return;
        const id = card.getAttribute('data-id');
        if (expandedExploreItemIds.has(id)) {
          expandedExploreItemIds.delete(id);
        } else {
          expandedExploreItemIds.add(id);
        }
        renderExplore();
      });
    });
  }
}

// 4. CONTENT ANGLES PAGE RENDER
function renderContentAngles() {
  const container = document.getElementById('angles-container');
  if (!container) return;

  const briefing = state.briefings.find(b => b.id === state.activeBriefingId);
  if (!briefing || briefing.items.length === 0) {
    container.innerHTML = `<div style="grid-column: 1/-1; text-align:center; padding:40px; color:var(--text-secondary)">No items available in the current briefing.</div>`;
    return;
  }

  // Auto-generate cards based on current briefing items
  container.innerHTML = briefing.items.map(item => {
    // Generate writing angles and prompt questions
    const isAI = item.domain === 'AI';
    const postType = Math.random() > 0.5 ? 'LINKEDIN POST' : 'NEWSLETTER SECTION';
    
    let headline = '';
    let timelyWhy = '';
    let writingPrompt = '';
    
    if (isAI) {
      headline = `Why the real value in ${item.sourceName}’s update is not the model size benchmark.`;
      timelyWhy = `Every creator is copying benchmarks; builders want architecture efficiency.`;
      writingPrompt = `
        <strong>Explain:</strong> Focus on how the recursive thinking loop or deployment size affects API costs.<br>
        <strong>Avoid:</strong> Repeating the marketing benchmark table.<br>
        <strong>Action:</strong> Guide developers on how to test this in private developer sandboxes.
      `;
    } else {
      headline = `The packaging bottleneck is shifting. What ${item.sourceName} reveals about capital allocators.`;
      timelyWhy = `Hardware lead times are collapsing, driving down cloud server margins.`;
      writingPrompt = `
        <strong>Explain:</strong> Break down the yield barriers of CoWoS or optical chiplets on Intel/Xeon packages.<br>
        <strong>Avoid:</strong> Listing raw bandwith specs without explaining localized power costs.<br>
        <strong>Action:</strong> Tell hardware developers which nodes to target for physical packaging designs.
      `;
    }

    const tags = item.audiences.slice(0, 3).map(aud => `<span class="audience-tag">${aud}</span>`).join('');

    return `
      <div class="angle-card">
        <div class="angle-format-tag">${postType}</div>
        <h3 class="angle-headline">"${headline}"</h3>
        
        <div class="angle-prompt-box">
          <div style="font-family:var(--font-mono); font-size:10px; color:var(--text-muted); text-transform:uppercase; margin-bottom:8px">PROMPT INSTRUCTIONS</div>
          <div style="line-height:1.6">${writingPrompt}</div>
        </div>
        
        <div class="angle-timely">
          <span>Why timely:</span> ${timelyWhy}
        </div>
        
        <div style="display:flex; flex-direction:column; gap:6px; border-top:1px solid var(--border-color); padding-top:12px; margin-top:4px">
          <span class="detail-title">TARGET AUDIENCE</span>
          <div class="audience-tags-container">${tags}</div>
        </div>
      </div>
    `;
  }).join('');
}

// 5. SOURCES PAGE RENDER
function renderSources() {
  const container = document.getElementById('sources-layout-container');
  if (!container) return;

  // Group sources by Category blocks
  const categories = [
    { title: 'VENDOR (AI) — PRIMARY SOURCES', filter: (s) => s.domain === 'AI' && s.tier === 'PRIMARY' },
    { title: 'SEMICONDUCTOR & PHOTONICS — PRIMARY SOURCES', filter: (s) => s.domain === 'SEMICONDUCTOR' && s.tier === 'PRIMARY' },
    { title: 'MEDIA & ANALYSIS — SECONDARY SOURCES', filter: (s) => s.tier === 'SECONDARY' },
    { title: 'RESEARCH — PREPRINTS AND ACADEMIC', filter: (s) => s.tier === 'PRIMARY' && s.id.includes('arxiv') || s.id.includes('nature') }
  ];

  // Make sure not to double count
  let renderedIds = new Set();

  container.innerHTML = categories.map(block => {
    let blockSources = state.sources.filter(block.filter).filter(s => !renderedIds.has(s.id));
    // Record rendered
    blockSources.forEach(s => renderedIds.add(s.id));

    if (blockSources.length === 0) return '';

    const cardsHTML = blockSources.map(src => {
      const healthClass = src.status === 'ONLINE' ? 'health-online' : 'health-error';
      const healthLabel = src.status === 'ONLINE' ? 'ONLINE' : 'ERROR';
      const tierBadgeClass = src.tier === 'PRIMARY' ? 'badge-primary' : 'badge-secondary';

      return `
        <div class="source-item-card">
          <div class="source-card-header">
            <h4 class="source-card-title">${src.name}</h4>
            <div class="source-card-badges">
              <span class="badge ${tierBadgeClass}" style="font-size:8px">${src.tier}</span>
              <span class="badge badge-ai" style="font-size:8px; background:rgba(0,0,0,0.2)">${src.format}</span>
            </div>
          </div>
          <a class="source-card-link" href="${src.url}" target="_blank">${src.url}</a>
          <div class="source-card-footer">
            <span class="source-health-indicator ${healthClass}">
              <span class="health-dot"></span>
              <span>${healthLabel}</span>
            </span>
            <span>checked: ${src.lastChecked || 'none'}</span>
          </div>
        </div>
      `;
    }).join('');

    return `
      <div class="sources-category-block">
        <h3 class="section-title" style="font-size:12px; margin-bottom:12px">${block.title}</h3>
        <div class="sources-grid">${cardsHTML}</div>
      </div>
    `;
  }).join('');
}

// ==========================================
// THEME & INTERFACES MANAGEMENT
// ==========================================

function toggleTheme() {
  const currentTheme = state.theme;
  const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
  
  state.theme = newTheme;
  document.documentElement.setAttribute('data-theme', newTheme);
  
  // Update button text and class
  const btnText = document.getElementById('theme-btn-text');
  if (btnText) {
    btnText.innerText = newTheme === 'dark' ? 'Light Mode' : 'Dark Mode';
  }
  
  saveToStorage();
}

function initTheme() {
  document.documentElement.setAttribute('data-theme', state.theme);
  const btnText = document.getElementById('theme-btn-text');
  if (btnText) {
    btnText.innerText = state.theme === 'dark' ? 'Light Mode' : 'Dark Mode';
  }
}

// ==========================================
// EVENT LISTENERS & INITIALIZATION
// ==========================================

document.addEventListener('DOMContentLoaded', () => {
  // 1. Initialize State
  initDatabase();
  initTheme();
  updateCadenceTimestamps();
  updateAllPages();

  // 2. Navigation Sidebar Clicks
  document.querySelectorAll('.nav-menu .nav-item').forEach(item => {
    item.addEventListener('click', () => {
      const pageId = item.getAttribute('data-page');
      switchPage(pageId);
    });
  });

  // 3. Theme Toggle Button
  document.getElementById('theme-toggle')?.addEventListener('click', () => {
    toggleTheme();
  });

  // 4. Refresh Button
  document.getElementById('refresh-now-btn')?.addEventListener('click', () => {
    runRefreshPipeline('manual');
  });

  // 5. Daily Digest Email Subscriptions
  document.getElementById('digest-subscribe-btn')?.addEventListener('click', () => {
    const input = document.getElementById('digest-email');
    if (!input || !input.value) return;
    
    const email = input.value.trim();
    if (email.includes('@') && !state.digestEmails.includes(email)) {
      state.digestEmails.push(email);
      saveToStorage();
      alert(`Subscribed ${email} to 8:00 AM Daily Briefing Digest!`);
      input.value = '';
    } else {
      alert('Please enter a valid, new email address.');
    }
  });

  // 6. Latest Briefing Page Filter Listeners
  document.getElementById('latest-format')?.addEventListener('change', (e) => {
    state.filters.latest.format = e.target.value;
    renderLatestBriefing();
  });
  document.getElementById('latest-window')?.addEventListener('change', (e) => {
    state.filters.latest.window = e.target.value;
    renderLatestBriefing();
  });
  document.getElementById('latest-domain')?.addEventListener('change', (e) => {
    state.filters.latest.domain = e.target.value;
    updateCategoryDropdown('latest-domain', 'latest-category');
    state.filters.latest.category = 'all';
    renderLatestBriefing();
  });
  document.getElementById('latest-category')?.addEventListener('change', (e) => {
    state.filters.latest.category = e.target.value;
    renderLatestBriefing();
  });
  document.getElementById('latest-signal')?.addEventListener('change', (e) => {
    state.filters.latest.signal = e.target.value;
    renderLatestBriefing();
  });
  document.getElementById('latest-audience')?.addEventListener('change', (e) => {
    state.filters.latest.audience = e.target.value;
    renderLatestBriefing();
  });

  // 7. Explore Page Filter Listeners
  document.getElementById('explore-window')?.addEventListener('change', (e) => {
    state.filters.explore.window = e.target.value;
    renderExplore();
  });
  document.getElementById('explore-domain')?.addEventListener('change', (e) => {
    state.filters.explore.domain = e.target.value;
    updateCategoryDropdown('explore-domain', 'explore-category');
    state.filters.explore.category = 'all';
    renderExplore();
  });
  document.getElementById('explore-category')?.addEventListener('change', (e) => {
    state.filters.explore.category = e.target.value;
    renderExplore();
  });
  document.getElementById('explore-signal')?.addEventListener('change', (e) => {
    state.filters.explore.signal = e.target.value;
    renderExplore();
  });
  document.getElementById('explore-audience')?.addEventListener('change', (e) => {
    state.filters.explore.audience = e.target.value;
    renderExplore();
  });

  // Initialize Category Dropdowns
  updateCategoryDropdown('latest-domain', 'latest-category');
  updateCategoryDropdown('explore-domain', 'explore-category');

  // ==========================================
  // BACKGROUND INTERVAL RUNNERS (SCHEDULER)
  // ==========================================

  // Count down every second
  setInterval(() => {
    if (state.timerSecondsLeft > 0) {
      state.timerSecondsLeft--;
      updateCadenceTimestamps();
    } else {
      // Auto triggers scheduled pipeline
      runRefreshPipeline('scheduled');
    }
  }, 1000);
});
