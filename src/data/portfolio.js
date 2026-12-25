export const PROFILE = {
  name: 'Nilanjan Chatterjee',
  role: 'Principal Data Architect',
  location: 'Austin, Texas',
  email: 'nilanjan.9325@gmail.com',
  linkedin: 'https://www.linkedin.com/in/nil68657/',
  github: 'https://github.com/nil68657',
  leetcode: 'https://leetcode.com/u/hailgilfoyle/',
  scholar: 'https://scholar.google.com/citations?user=3mhECPUAAAAJ&hl=en',
}

export const METRICS = [
  { value: '13+', label: 'years building data platforms' },
  { value: '2 PB', label: 'telemetry processed per quarter' },
  { value: '$5M+', label: 'in revenue added and costs cut' },
  { value: '85%', label: 'fewer Sev-2 incidents, year over year' },
]

export const IMPACT_STORIES = [
  {
    id: 'amd',
    index: '01',
    company: 'AMD',
    eyebrow: 'Enterprise lakehouse · Data + AI',
    title: 'One lakehouse for AMD’s silicon data.',
    description:
      'I own the target architecture that brings silicon validation, manufacturing, telemetry, automation, and SaaS data into one governed lakehouse, with Data Mesh and Data Fabric on top. The same data feeds the GPU clusters where models are trained, tuned, and served.',
    outcomes: [
      { value: '2 PB', label: 'telemetry / quarter' },
      { value: '<1 ms', label: 'p9999 serving latency' },
      { value: '60%', label: 'less manual triage' },
    ],
    stack: ['Databricks', 'Snowflake', 'Kafka', 'Aerospike', 'Trino', 'LangGraph', 'ROCm', 'vLLM'],
  },
  {
    id: 'transunion',
    index: '02',
    company: 'TransUnion',
    eyebrow: 'Feature platform · Real-time MLOps',
    title: 'A feature store that cut fraud inference from 35 ms to 7 ms.',
    description:
      'I designed online and offline feature serving, identity pipelines, and privacy-preserving clean rooms for the fraud, credit, cyber, and churn product lines.',
    outcomes: [
      { value: '35→7 ms', label: 'inference latency' },
      { value: '32%', label: 'lift in fraud identification' },
      { value: '$1.2M', label: 'annual serving savings' },
    ],
    stack: ['Feast', 'Tecton', 'Aerospike', 'BigQuery', 'Kubernetes', 'MLflow'],
  },
  {
    id: 'amazon',
    index: '03',
    company: 'Amazon',
    eyebrow: 'Data strategy · Platform reliability',
    title: 'Data platforms for Amazon’s fintech, education, retail, and FMCG clients.',
    description:
      'I designed lakehouse, data lake, mesh, and mart architectures for these clients, and set the data-quality checks and SLAs their teams ran on.',
    outcomes: [
      { value: '90%', label: 'fewer blocker-driven misses' },
      { value: '70%', label: 'lower query latency' },
      { value: '200 bps', label: 'operational improvement' },
    ],
    stack: ['AWS', 'Iceberg', 'Redshift', 'Kinesis', 'Airflow', 'dbt'],
  },
]

export const EXPERIENCES = [
  {
    id: 'amd',
    company: 'Advanced Micro Devices (AMD)',
    title: 'Principal Staff Data Architect',
    location: 'Austin, TX',
    period: 'Jul 2024 — Present',
    highlights: [
      'Own AMD’s enterprise target architecture, a single lakehouse with federated Data Mesh and Data Fabric layers over silicon validation, manufacturing, automation, telemetry, and SaaS sources.',
      'Architected Kafka, OneHouse, Aerospike, Trino, Dremio, Spark, and Elasticsearch serving infrastructure that holds sub-millisecond p9999 latency over 2 PB of data a quarter.',
      'Built agentic DataOps on Claude, OpenAI, LangChain, and LangGraph that cut manual data-quality, monitoring, and anomaly triage work by 60%.',
      'Design the AI layer on multi-node ROCm and HPC clusters, covering distributed training, parameter-efficient fine-tuning, and vLLM inference serving.',
      'Lead 12+ engineers and AI/ML scientists across Power Management, Performance Logging, Manufacturing, and Test Automation programs.',
    ],
  },
  {
    id: 'transunion',
    company: 'TransUnion',
    title: 'Principal Data Architect',
    location: 'Austin, TX',
    period: 'Apr 2023 — Jul 2024',
    highlights: [
      'Set data architecture and go-to-market strategy for the fraud, device, credit, cyber, and churn product lines, and led 18 engineers and data scientists.',
      'Designed an Aerospike-backed online/offline feature store that cut inference latency from 35 ms to 7 ms and saved $1.2M annually.',
      'Added GenAI and RAG to customer data products, which raised fraud-identification accuracy 32% year over year.',
      'Designed a multi-cloud MLOps serving layer with GPU inference endpoints that brought in $1M+ a year in new product revenue.',
    ],
  },
  {
    id: 'amazon',
    company: 'Amazon',
    title: 'Senior Data Architect',
    location: 'Arlington, VA',
    period: 'Jul 2020 — Apr 2023',
    highlights: [
      'Wrote the data strategy for fintech, education, retail, and FMCG clients, using lakehouse, data lake, mesh, and mart designs.',
      'Reduced data-blocker delivery misses by 90% and query latency by 70% through Iceberg, Project Nessie, and optimized lake caching.',
      'Set up data-quality checks, SLAs, and an incident process that halved Sev-2 incidents each year.',
      'Led six business intelligence engineers, data scientists, and data engineers across multiple customer engagements.',
    ],
  },
  {
    id: 'hughes',
    company: 'Hughes Network Systems',
    title: 'Data Mining Scientist · Tech Lead',
    location: 'Germantown, MD',
    period: 'Jan 2018 — Jun 2020',
    highlights: [
      'Led five data engineers and analysts building edge-served ML models for two major US telecom providers.',
      'Reduced national audio call drops by 72% and delivered $650K+ in quarterly revenue growth.',
      'Built ML-driven CDN caching and frame-rate models that cut frame drops by 48% and monthly churn by 26%.',
    ],
  },
  {
    id: 'ibm',
    company: 'IBM Corporation',
    title: 'Data Science Intern',
    location: 'Durham, NC',
    period: 'Jun 2017 — Dec 2017',
    highlights: [
      'Built BlueMix usage-pattern feature pipelines and machine-learning models spanning PCA, SVD, clustering, classification, and Bayesian methods.',
      'Designed model deployment and optimization strategy with CPLEX, Gurobi, LAPack, and Spark MLlib.',
    ],
  },
  {
    id: 'cognizant',
    company: 'Cognizant Technology Solutions',
    title: 'Senior Data Engineer',
    location: 'Bangalore, India',
    period: 'Jul 2013 — Aug 2016',
    highlights: [
      'Led three data engineers delivering enterprise ETL and BI pipelines that generated $500K in annual revenue growth.',
      'Built a 50-node Spark streaming cluster that processed more than 10 TB a day with Kafka, Flume, Impala, and HBase.',
      'Delivered AWS and Azure integrations and CI/CD automation across large data-warehouse and Hadoop migrations.',
    ],
  },
]

export const CAPABILITIES = [
  {
    number: '01',
    title: 'Architecture',
    description: 'Target architectures, and the guardrails that keep production systems on them.',
    items: ['Data Lakehouse', 'Data Mesh', 'Data Fabric', 'Data Products', 'Data Contracts', 'Event-driven systems'],
  },
  {
    number: '02',
    title: 'Data platforms',
    description: 'Batch, streaming, and real-time serving, each with a stated latency and cost budget.',
    items: ['Databricks', 'Snowflake', 'Kafka', 'Spark', 'Flink', 'Iceberg', 'Airflow', 'Dagster'],
  },
  {
    number: '03',
    title: 'AI, training + inference',
    description:
      'Distributed GPU training, parameter-efficient fine-tuning, retrieval, evaluation, and serving within a latency budget.',
    items: [
      'Claude',
      'OpenAI',
      'LangChain',
      'LangGraph',
      'PEFT / LoRA',
      'RLHF',
      'vLLM',
      'TGI',
      'BentoML',
      'MLflow',
      'Feast',
    ],
  },
  {
    number: '04',
    title: 'Cloud, GPU + scale',
    description:
      'Infrastructure on AWS, GCP, Azure, and AMD’s multi-node GPU clusters.',
    items: [
      'AWS',
      'GCP',
      'Azure',
      'Kubernetes',
      'Multi-node GPU',
      'ROCm',
      'Terraform',
      'Aerospike',
      'Trino',
      'Dremio',
    ],
  },
  {
    number: '05',
    title: 'Governance',
    description: 'Catalogs, lineage, data-quality monitoring, and the compliance controls auditors ask for.',
    items: ['Unity Catalog', 'Collibra', 'Alation', 'Monte Carlo', 'OpenLineage', 'SOC 2', 'NIST 800-53'],
  },
  {
    number: '06',
    title: 'Technical leadership',
    description: 'Architecture boards, product strategy, and teams of up to 18 engineers and scientists.',
    items: ['Architecture boards', '0→1 platforms', '1→100 scale-out', 'Executive advisory', 'Team leadership'],
  },
]

export const PROJECTS = [
  {
    index: '01',
    title: 'NilDB',
    description:
      'A Redis-protocol database in Go with MongoDB-style documents, geo queries, and snapshot analytics. Storage is pluggable: RocksDB, or Rust LSM-tree, B+-tree, and Postgres-style heap engines behind one interface, with a web console. Work in progress.',
    tags: ['Go', 'Rust', 'RocksDB', 'Redis protocol', 'Storage engines'],
    href: 'https://github.com/nil68657/nildb',
  },
  {
    index: '02',
    title: 'Make Money Last',
    description:
      'A relocation runway simulator that compares two cities and shows how long savings last under different cost-of-living assumptions.',
    tags: ['TypeScript', 'Next.js', 'Data Visualization', 'Personal Finance'],
    href: 'https://github.com/nil68657/make-money-last',
  },
  {
    index: '03',
    title: 'Deadline Compass',
    description:
      'A searchable tracker of academic calls for papers, summits, and industry conference deadlines, with bounded discovery scans and a dependency-free static site.',
    tags: ['Python', 'JavaScript', 'GitHub Pages', 'Data pipelines'],
    href: 'https://nil68657.github.io/deadline-compass/',
  },
  {
    index: '04',
    title: 'YouTube Clickbait Detection',
    description:
      'A desktop application that summarizes YouTube captions with local Ollama models and compares the content with its title to identify clickbait.',
    tags: ['Python', 'Tkinter', 'Ollama', 'yt-dlp'],
    href: 'https://github.com/nil68657/Youtube_Clickbait_Detection',
  },
  {
    index: '05',
    title: 'Duplicate Question Detection',
    description:
      'A character-level RNN and SVM ensemble using Word2Vec and bag-of-words representations, tuned across TensorFlow and PyTorch.',
    tags: ['NLP', 'PyTorch', 'TensorFlow', 'scikit-learn'],
    href: 'https://github.com/nil68657/Quora-Duplicate-Question-Pairs-ML',
  },
  {
    index: '06',
    title: 'Indian Language Voice Translator',
    description:
      'Voice and audio translation for major Indian languages with modern FastAPI web and native Tkinter desktop interfaces.',
    tags: ['Python', 'FastAPI', 'Speech Recognition', 'gTTS'],
    href: 'https://github.com/nil68657/indian-language-translator',
  },
  {
    index: '07',
    title: 'X Opinionate',
    description:
      'A Streamlit workspace for trend analysis, brand sentiment, and stance detection using Claude-assisted opinion-mining workflows.',
    tags: ['Python', 'Streamlit', 'Claude', 'Plotly'],
    href: 'https://github.com/nil68657/x-opinionate',
  },
]

// Upstream pull requests, verified against GitHub on 2026-12-16.
// state: 'merged' landed as-is; 'credited' landed inside a maintainer's combined PR
// with author credit kept (link in `via`); 'open' is awaiting review. `note`/`noteHref` add one line
// of context under a PR. Closed PRs are not listed.
export const OSS_CONTRIBUTIONS = [
  {
    repo: 'duckdb/duckdb',
    description:
      'Crash and correctness fixes in the DuckDB engine: aggregate state import and export, DECIMAL results from approx_quantile, integer casts, and prepared statements that reference a sequence.',
    prs: [
      { number: 26428, title: 'Fix enum_range_boundary crash on an untyped NULL', state: 'merged' },
      { number: 26511, title: 'Validate counts when importing an approx_top_k state', state: 'merged' },
      { number: 26512, title: 'Type-check the ORDER BY field of to_aggregate_state', state: 'merged' },
      { number: 26513, title: 'Keep the DECIMAL type in approx_quantile results', state: 'credited', via: 27147 },
      { number: 26602, title: 'Reject a sign followed only by whitespace in integer casts', state: 'credited', via: 27147 },
      { number: 26606, title: 'Rebind a prepared currval() when its sequence changes', state: 'credited', via: 27059 },
    ],
  },
  {
    repo: 'duckdb/pg_duckdb',
    description: 'Query translation fixes in the Postgres extension that runs analytical queries on DuckDB.',
    prs: [
      { number: 1086, title: 'Translate the POSIX regex operators to regexp_matches()', state: 'open' },
      { number: 1087, title: 'Convert the minimum hugeint to numeric without overflowing', state: 'open' },
      { number: 1088, title: 'Label float4 constants in pushed-down filters', state: 'open' },
    ],
  },
  {
    repo: 'dask/dask',
    description: 'Array, utility, and documentation fixes in the parallel computing library.',
    prs: [
      { number: 12628, title: 'Honour compute=False in to_hdf5', state: 'open' },
      { number: 12629, title: 'Fix 27 Sphinx warnings in the docs build', state: 'open' },
      { number: 12630, title: 'Render derived_from inconsistencies as an indented list', state: 'open' },
    ],
  },
  {
    repo: 'dask/distributed',
    description: 'Dashboard and documentation fixes in the Dask scheduler.',
    prs: [
      { number: 9373, title: 'Scale worker table warning colors with worker-ttl', state: 'open' },
      { number: 9371, title: 'Describe the fields returned by Client.scheduler_info', state: 'open' },
      { number: 9372, title: 'List cytoolz as an optional dependency', state: 'open' },
    ],
  },
  {
    repo: 'ibis-project/ibis',
    description: 'DuckDB backend fix for the Python dataframe library.',
    prs: [
      {
        number: 12140,
        title: 'Parse the CRS that DuckDB spatial >= 1.5 reports',
        state: 'open',
        note: 'Run in a downstream ibis 12 build on DuckDB 2.0; queued for maintainer review',
        noteHref: 'https://github.com/ibis-project/ibis/pull/12140#issuecomment-6640324590',
      },
    ],
  },
  {
    repo: 'ibis-project/ibis-substrait',
    description: 'Compiler fixes in the Ibis to Substrait translation layer.',
    prs: [
      { number: 1319, title: 'Require substrait below 0.27', state: 'open' },
      { number: 1320, title: "Pass the whitespace characters to Substrait's trim functions", state: 'open' },
      { number: 1321, title: 'Compile hour, minute, second and millisecond of a time', state: 'open' },
    ],
  },
  {
    repo: 'ibis-project/ibis-ml',
    description: 'Documentation fix for the Ibis machine-learning preprocessing library.',
    prs: [{ number: 185, title: 'Say that type selectors skip categorical columns', state: 'open' }],
  },
  {
    repo: 'malisper/pgrust',
    description: 'Contributor documentation for the Rust port of PostgreSQL.',
    prs: [{ number: 141, title: 'Record what a clone needs to rerun the regression suite', state: 'open' }],
  },
]

// Newest first. Titles and dates follow each event's own page.
export const TALKS = [
  {
    date: 'Nov 2026',
    event: 'Data Engineering & AI Leadership Summit',
    format: 'Roundtable',
    title: 'Is the GPU Fleet a Data Platform Problem?',
    description: 'Tracking GPU errors, measuring shared-GPU usage, and deciding who owns goodput data.',
    href: 'https://dataaileadership.com/speakers',
  },
  {
    date: 'Jun 2026',
    event: 'Databricks Data + AI Summit',
    format: 'Session',
    title: 'Run Databricks More Efficiently on AMD CPUs: Lessons from AMD’s GPU Telemetry Team',
    description: 'Running a production GPU telemetry pipeline on AMD CPUs, with higher throughput on less infrastructure.',
    href: 'https://www.databricks.com/dataaisummit/session/sponsored-amd-run-databricks-more-efficiently-amd-cpus-lessons-amds-gpu',
  },
  {
    date: 'May 2025',
    event: 'Data Summit 2025',
    format: 'Talk',
    title: 'Data Observability and Reliability Engineering in a Real-Time World',
    description: 'Finding and fixing pipeline problems before they reach analytics and machine learning models.',
    href: 'https://www.dbta.com/DataSummit/2025/program.aspx#17288',
  },
]

export const REVIEWING = [
  { venue: 'IEEE EDUCON', name: 'Global Engineering Education Conference', years: ['2026', '2027'] },
  { venue: 'ACM SIGKDD', name: 'Conference on Knowledge Discovery and Data Mining', years: ['2026'] },
  { venue: 'ACM PLDI', name: 'Conference on Programming Language Design and Implementation', years: ['2026'] },
]

export const EDUCATION = [
  {
    degree: 'M.S. Computer Science',
    school: 'University of North Carolina at Charlotte',
    meta: '2016 — 2017 · GPA 3.8 / 4.0',
  },
  {
    degree: 'B.S. Electronics & Communication Engineering',
    school: 'West Bengal University of Technology',
    meta: '2009 — 2013 · GPA 3.7 / 4.0',
  },
]

export const CERTIFICATIONS = [
  'Databricks Data Engineer Professional',
  'AWS Machine Learning — Specialty',
  'AWS Developer — Associate',
  'SnowPro Core',
  'GCP Professional Data Engineer',
]
