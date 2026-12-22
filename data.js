// ============ AI Learning Atlas — Season 1 learning resources (verified data) ============
const SEASON = {
  title: "Season 1 — Inside the Mind Of AI",
  languageNote: "9 topics · 27 verified videos · English",
  topics: [
    {
      id: "t1",
      num: "01",
      title: "What is AI & how does it work",
      shortTitle: "What is AI",
      overview:
        "Definition of AI, the AI family tree (ML, deep learning, generative AI), narrow vs general AI, and how modern AI actually works — the ground-up foundation of the whole course.",
      videos: [
        {
          rank: 1,
          title: "AI Basics for Beginners",
          channel: "codebasics",
          url: "https://www.youtube.com/watch?v=VGFpV3Qj4as",
          published_date: "2025-05-20",
          views: "~1.09M",
          duration: "60:43",
          language: "English",
          why_selected:
            "Recent (2025), very popular, and from a channel famous for clear beginner teaching. Builds the whole picture from scratch — the AI family tree through to modern LLMs and agentic AI — in one structured run, with no heavy math.",
          watch_range: "0:00 – 39:20",
          watch_note:
            "Intro → AI family tree → ML → DL → GenAI; ends at the traditional-vs-generative comparison.",
          bonus_extra:
            "The LLM section (39:21–44:05) and the AI Agents/agentic-AI section (44:06–56:01) preview how ChatGPT and agents work — a genuinely useful bridge beyond this topic.",
          key_moments: [
            "Intro",
            "AI Family Tree",
            "Machine Learning",
            "Deep Learning",
            "Generative AI",
            "Traditional AI vs Gen AI",
            "LLMs",
            "AI Agents & Agentic AI",
          ],
          quality_verified:
            "Transcript confirms stepwise pedagogy (ML → DL → GenAI → LLMs → agents) with real-world examples; engaging without watering down depth.",
        },
        {
          rank: 2,
          title:
            "SIMPLEST Explanation of How Artificial Intelligence Works? No Jargon",
          channel: "Science Simplified 4 All",
          url: "https://www.youtube.com/watch?v=m8o2GrbR3d8",
          published_date: "2025-07-09",
          views: "~2.4M",
          duration: "26:19",
          language: "English",
          why_selected:
            "Very recent and extremely popular, explicitly a no-jargon layman's guide. Covers the definition, how AI works, and the narrow vs general vs superintelligence taxonomy with everyday analogies (ChatGPT, Gemini, Alexa).",
          watch_range: "0:00 – 22:45 (approx)",
          watch_note:
            "No chapters; from the transcript: definition → how a program learns via features/weights → the types taxonomy (NLP, generative AI, weak/strong/super AI).",
          bonus_extra:
            "The 'blackbox problem'/transparent-AI (12:30–15:00) and data-bias (15:00–16:50) discussions are practical extras; the safety/jobs tail (22:45–26:19) is optional.",
          key_moments: [
            "What is AI",
            "How AI works",
            "NLP",
            "Generative AI",
            "Deepfakes",
            "Weak/Narrow AI",
            "General AI",
            "Artificial Superintelligence",
          ],
          quality_verified:
            "Starts from what AI is (contrasting movie AI vs real AI), explains the mechanism, then classifies types — genuine ground-up teaching.",
        },
        {
          rank: 3,
          title:
            "AI, Machine Learning, Deep Learning and Generative AI Explained",
          channel: "IBM Technology",
          url: "https://www.youtube.com/watch?v=qYNweeDHiyU",
          published_date: "2024-08-05",
          views: "~3.97M",
          duration: "10:00",
          language: "English",
          why_selected:
            "Recency (2024), massive viewership, and the cleanest visual explanation of how the modern AI stack (AI → ML → DL → GenAI) fits together — ideal for the 'how modern AI works' intro.",
          watch_range: "0:00 – 9:54 (approx)",
          watch_note:
            "The whole 10-min video is on-topic; skip the like/subscribe outro.",
          bonus_extra:
            "The deepfakes application and 'foundation model' framing (8:30–9:45) plus the AI-adoption-curve commentary are useful extras worth staying for.",
          key_moments: [
            "Intro",
            "AI",
            "Machine Learning",
            "Deep Learning",
            "Generative AI",
            "Conclusion",
          ],
          quality_verified:
            "Recognized explainer channel; crisp diagrams show each layer as a subset of the previous, teaching why the hierarchy exists rather than just naming terms.",
        },
      ],
    },
    {
      id: "t2",
      num: "02",
      title: "The Evolution of AI",
      shortTitle: "Evolution of AI",
      overview:
        "The progression from rule-based AI → machine learning → deep learning → modern generative AI / transformers / ChatGPT, and why each breakthrough mattered.",
      videos: [
        {
          rank: 1,
          title: "The 35 Year History of ChatGPT",
          channel: "Art of the Problem",
          url: "https://www.youtube.com/watch?v=OFS90-FX6pg",
          published_date: "2023-11-27",
          views: "~1.33M",
          duration: "26:55",
          language: "English",
          why_selected:
            "Canonical documentary (1M+ views) tracing the research lineage from 1986 sequential learning through RNNs, transformers, and GPT-1→4/ChatGPT, with pioneer interviews and primary sources.",
          watch_range: "1:00 – 22:00",
          watch_note:
            "Supervised-learning recap → RNN → transformers → GPT-1/2/3 → ChatGPT/GPT-4 with tool use.",
          bonus_extra:
            "The closing philosophical segment on whether LLMs 'think' (23:25+) and the chain-of-thought tip (~20:51) are thoughtful extras worth staying for.",
          key_moments: [
            "Intro",
            "Sequential learning recap",
            "RNN state units",
            "Word clustering",
            "First large LMs (Hinton/Sutskever)",
            "Transformer explained",
            "GPT-1/2/3",
            "In-context learning",
            "ChatGPT/GPT-4",
            "Closing: what is thought",
          ],
          quality_verified:
            "Detailed narration with concrete experiments and founder quotes — teaches why each breakthrough mattered, not just dates.",
        },
        {
          rank: 2,
          title:
            "70 Years of AI — From Perceptrons to ChatGPT (Visual Breakdown)",
          channel: "Engineering Visualized",
          url: "https://www.youtube.com/watch?v=45V6mJHaaxs",
          published_date: "2026-06-06",
          views: "~31K",
          duration: "6:19",
          language: "English",
          why_selected:
            "Very recent (2026) purpose-built animated timeline: perceptron era → backprop → CNNs → sequence limits → transformers → scaling/ChatGPT. Dense, visual, directly matches the required arc.",
          watch_range: "0:00 – 6:10 (approx)",
          watch_note:
            "Perceptron → AI winters → backprop → CNNs → RNN/LSTM → transformers → LLMs (whole video).",
          bonus_extra:
            "Excellent graphics for XOR/linear-separability and the 'parameter explosion' problem, plus a data-center/infrastructure angle near the end — great for visual learners.",
          key_moments: [
            "Intro",
            "Perceptron era",
            "Backpropagation breakthrough",
            "CNNs",
            "Sequential-data limitations",
            "Transformer architecture",
            "Scaling & infrastructure",
            "Conclusion",
          ],
          quality_verified:
            "Visual historical breakdown framing each era's breakthrough and limitation — gives the 'why it evolved' narrative. Decent views for a niche channel.",
        },
        {
          rank: 3,
          title:
            "Brief History of Large Language Models & Generative AI | Evolution of NLP from Eliza to ChatGPT",
          channel: "Analytics Vidhya",
          url: "https://www.youtube.com/watch?v=K7o5_Fj7_SY",
          published_date: "2023-09-28",
          views: "~14.5K",
          duration: "10:27",
          language: "English",
          why_selected:
            "Explicitly spans the rule-based start (Eliza, 1966) through RNN/LSTM/GRU → attention → transformers → ChatGPT — the most literal match to the required storyline, from a reputable ML-education brand.",
          watch_range: "0:29 – 9:54",
          watch_note:
            "Eliza → RNN → LSTM → GRU → attention → transformers → ChatGPT; skip intro/outro.",
          bonus_extra:
            "The LSTM-vs-GRU gating details (3:41–5:33) go beyond a pure history and build useful architecture intuition for later topics.",
          key_moments: [
            "Eliza (1966)",
            "RNN (1986)",
            "LSTM (1997)",
            "GRU (2014)",
            "Attention (2014)",
            "Transformers (2017)",
            "Rise of LLMs & ChatGPT",
          ],
          quality_verified:
            "Chronological and technically grounded, tying each architectural shift to what it fixed in the previous one. Lower views acceptable for a smaller channel.",
        },
      ],
    },
    {
      id: "t3",
      num: "03",
      title: "How does ChatGPT / an LLM actually work",
      shortTitle: "How ChatGPT works",
      overview:
        "Next-token prediction, probability-based generation, why answers can be confidently wrong (hallucinations), knowledge cutoffs, and 'search + generation'.",
      videos: [
        {
          rank: 1,
          title: "[1hr Talk] Intro to Large Language Models",
          channel: "Andrej Karpathy",
          url: "https://www.youtube.com/watch?v=zjkBMFhNj_g",
          published_date: "2023-11-23",
          views: "~4.48M",
          duration: "59:48",
          language: "English",
          why_selected:
            "The reference baseline video: canonical, huge viewership, by the teacher most trusted for LLM fundamentals. Covers next-token prediction, probabilities, hallucination, knowledge snapshot, and tool use.",
          watch_range: "0:20 – 18:00",
          watch_note:
            "LLM inference → training → how they work → finetuning into an assistant; skip the appendix detours after ~21:00.",
          bonus_extra:
            "Packed with extras: the 'reversal curse' knowledge quirk (12:48), scaling laws (25:43), tool use (27:43), multimodal/System 1-2 thinking (33:32), and a full LLM-security/jailbreak coda (45:43–59:15).",
          key_moments: [
            "Inference",
            "Training",
            "LLM dreams",
            "Finetuning into an Assistant",
            "Scaling laws",
            "Tool Use (browser/calculator)",
            "Multimodality",
            "System 1/2 thinking",
            "LLM OS",
            "Security/jailbreaks",
          ],
          quality_verified:
            "Explicit on next-word prediction and probability-based generation; teaches from scratch with memorable analogies (compressed internet, dreaming) and live ChatGPT demos.",
        },
        {
          rank: 2,
          title: "Deep Dive into LLMs like ChatGPT",
          channel: "Andrej Karpathy",
          url: "https://www.youtube.com/watch?v=7xTGNNLPyMI",
          published_date: "2025-02-05",
          views: "~11.4M",
          duration: "3:31:23",
          language: "English",
          why_selected:
            "The most complete, modern (2025) treatment of how ChatGPT-class models work end-to-end — hallucination, knowledge/working memory, tool use, and RL, not just mechanics.",
          watch_range: "1:20:32 – 1:46:56",
          watch_note:
            "The hallucinations/tool-use/knowledge section → knowledge-of-self; this is where the 'why LLMs fabricate' and knowledge-cutoff content lives.",
          bonus_extra:
            "If time allows, also watch inference/GPT-2 (26:01–42:52) for the core how-it-works, plus RLHF (2:48:26) and DeepSeek-R1/AlphaGo (2:27:47) — a truly packed set of extras.",
          key_moments: [
            "Pretraining data",
            "Tokenization",
            "Neural network I/O",
            "Inference",
            "GPT-2",
            "Llama 3.1",
            "Post-training",
            "Hallucinations / tool use / knowledge",
            "Models need tokens to think",
            "SFT → RL",
            "DeepSeek-R1",
            "RLHF",
          ],
          quality_verified:
            "Full data→tokens→network→inference→training→'psychology' flow, with live demos running GPT-2 and Llama; fully addresses hallucination.",
        },
        {
          rank: 3,
          title: "Large Language Models explained briefly",
          channel: "3Blue1Brown",
          url: "https://www.youtube.com/watch?v=LPZh9BOjkQs",
          published_date: "2024-11-20",
          views: "~8.9M",
          duration: "7:58",
          language: "English",
          why_selected:
            "The clearest visual explanation of the central idea — an LLM is a mathematical function assigning probabilities to possible next words. Legendary animation pedagogy.",
          watch_range: "0:00 – 7:05 (approx)",
          watch_note:
            "Next-word/probability prediction → training/parameters/backprop → RLHF → transformer/attention (whole body).",
          bonus_extra:
            "The memorable 'bank/river-bank' attention example (5:28–5:39) and the link to his full deep-learning/transformer series are excellent follow-ups.",
          key_moments: [
            "How chatbots work",
            "LLMs",
            "Training & parameters",
            "Learning through refinement",
            "Computational scale",
            "Pre-training & RLHF",
            "GPUs",
            "Transformer architecture",
            "Attention",
            "Emergent behavior",
          ],
          quality_verified:
            "Made in consultation with the Computer History Museum; frames generation as assigning a probability to every candidate next word, then sampling.",
        },
      ],
    },
    {
      id: "t4",
      num: "04",
      title: "Tokenization — The Secret Language of LLMs",
      shortTitle: "Tokenization",
      overview:
        "What tokens are, why text is split into sub-word tokens (not words), byte-pair encoding, context windows, and why tokens cost money.",
      videos: [
        {
          rank: 1,
          title: "Let's build the GPT Tokenizer",
          channel: "Andrej Karpathy",
          url: "https://www.youtube.com/watch?v=zduSFxRajkE",
          published_date: "2024-02-20",
          views: "~1.29M",
          duration: "2:13:35",
          language: "English",
          why_selected:
            "The canonical ground-up deep dive — builds the actual GPT BPE tokenizer in code, showing what a token is, why sub-word units, how BPE merges byte pairs, and token-efficiency/cost implications.",
          watch_range: "0:23:50 – 1:25:28",
          watch_note:
            "BPE algorithm + implementation (skip the early Unicode intro unless you want the bonus).",
          bonus_extra:
            "The Unicode/UTF-8 section (18:15–22:47) is useful background; later sections on sentencepiece vs tiktoken and multimodal tokenization (1:28:42–1:51:41) go beyond the course.",
          key_moments: [
            "Intro: tokenization & GPT-2",
            "Tokenizer demo (tiktokenizer)",
            "Strings & Unicode",
            "ASCII / UTF-8/16/32",
            "Byte Pair Encoding (BPE)",
            "Python implementation",
            "Tokenizer vs LLM: separate stage",
            "SentencePiece (Llama-2)",
            "Tokenization quirks",
          ],
          quality_verified:
            "1.2M views, ~30K likes; confirmed via page + transcript, includes tokenization process, BPE, vocabulary size, compression ratio, and cost framing.",
        },
        {
          rank: 2,
          title: "Lecture 8: The GPT Tokenizer — Byte Pair Encoding",
          channel: "Vizuara",
          url: "https://www.youtube.com/watch?v=fKd8s29e-l4",
          published_date: "2024",
          views: "~105K",
          duration: "53:35",
          language: "English",
          why_selected:
            "Structured, beginner-friendly lecture on why tokenization is needed, word- vs character-level tokenizers, then the full BPE algorithm with a live Python demo.",
          watch_range: "0:11:37 – 0:47:47",
          watch_note:
            "Sub-word tokenization → BPE algorithm/demo → Python implementation → takeaways.",
          bonus_extra:
            "The 'Implementing BPE in Python' segment (40:51–47:47) doubles as a reusable coding reference; the word-vs-character tokenizer comparison (2:55–11:37) is a nice optional primer.",
          key_moments: [
            "Why we need BPE",
            "Word & character-level tokenizers",
            "Sub-word tokenization",
            "BPE algorithm",
            "BPE for LLMs",
            "BPE practical demo",
            "Implementing BPE in Python",
            "Key takeaways",
          ],
          quality_verified:
            "8 manual chapters, 105K views; lecture-style with code walkthrough — matches required depth.",
        },
        {
          rank: 3,
          title: "Why AI Tokens are so Expensive",
          channel: "Computerphile",
          url: "https://www.youtube.com/watch?v=-0HRzXk8vlk",
          published_date: "2026-07-02",
          views: "~891K",
          duration: "25:22",
          language: "English",
          why_selected:
            "Nails the 'why tokens cost money' and context-window facet: inference inefficiency, KV-cache memory scaling, and why agentic tasks burn huge token counts.",
          watch_range: "0:00:48 – 0:21:03",
          watch_note:
            "Defining tokens/models → inference inefficiency → KV caching → cost chapters (whole video is relevant).",
          bonus_extra:
            "'KV caching and performance' (7:18–10:05) previews transformer-inference details useful for Topic 06; the coding-agents cost analysis (10:05–21:03) is a genuinely interesting industry lens.",
          key_moments: [
            "The rising cost of AI",
            "Defining tokens & models",
            "Inefficiency of inference",
            "KV caching & performance",
            "Scaling costs of coding agents",
            "Visualizing agentic expenses",
            "Sustainability of token costs",
          ],
          quality_verified:
            "~890K views in 5 months; presenter measures actual token burn, demos cost arithmetic, addresses context windows. Very recent (2026).",
        },
      ],
    },
    {
      id: "t5",
      num: "05",
      title: "How Machines Represent Meaning (Embeddings)",
      shortTitle: "Embeddings",
      overview:
        "How words/sentences become numbers: vectors, embeddings, vector space, semantic similarity, and cosine similarity.",
      videos: [
        {
          rank: 1,
          title: "Word Embedding and Word2Vec, Clearly Explained!!!",
          channel: "StatQuest with Josh Starmer",
          url: "https://www.youtube.com/watch?v=viZrOnJclY0",
          published_date: "2023-03-12",
          views: "~634K",
          duration: "16:12",
          language: "English",
          why_selected:
            "The clearest conceptual explanation of how words become numbers — builds a small neural net to produce embeddings, visualizes the learned vector space, covers word2vec and negative sampling.",
          watch_range: "0:04:25 – 0:13:36",
          watch_note:
            "Building the NN → visualizing the embedding → word2vec → negative sampling.",
          bonus_extra:
            "The 'Negative Sampling' segment (11:44–13:36) explains a real training optimization trick — deeper than the course.",
          key_moments: [
            "Intro",
            "Building a NN for word embedding",
            "Visualizing & validating the embedding",
            "Summary of main ideas",
            "word2vec",
            "Negative sampling",
          ],
          quality_verified:
            "634K views, ~14K likes; one of the most-recommended embedding videos, confirmed from transcript/description.",
        },
        {
          rank: 2,
          title: "Cosine Similarity, Clearly Explained!!!",
          channel: "StatQuest with Josh Starmer",
          url: "https://www.youtube.com/watch?v=e9U0QAFbfLI",
          published_date: "2023-01-29",
          views: "~196K",
          duration: "10:14",
          language: "English",
          why_selected:
            "Directly covers the semantic-similarity metric in vector space — visualizes two text phrases as vectors and derives the cosine-similarity equation step by step.",
          watch_range: "0:01:46 – 0:10:14",
          watch_note:
            "The whole video is the topic (visualize two phrases → cosine formula).",
          bonus_extra:
            "The vector visualization gives a concrete mental model you can carry into the other embeddings material.",
          key_moments: [
            "Intro",
            "Visualizing cosine similarity for two phrases",
            "The cosine similarity equation",
          ],
          quality_verified:
            "196K views; clear step-by-step math, praised for demystifying the formula.",
        },
        {
          rank: 3,
          title: "What Are Word Embeddings? (Under The Hood)",
          channel: "Under The Hood",
          url: "https://www.youtube.com/watch?v=hVM8qGRTaOA",
          published_date: "2025-02-21",
          views: "~154K",
          duration: "19:33",
          language: "English",
          why_selected:
            "Most recent pick; ties embeddings to modern LLM/transformer context — one-hot/BOW limits, word2vec (CBOW & Skip-gram), then the embedding layer and positional encoding inside a transformer.",
          watch_range: "0:04:59 – 0:14:46",
          watch_note:
            "Semantic/contextual understanding → word embeddings → word2vec training → embedding layer in the transformer.",
          bonus_extra:
            "The one-hot vs bag-of-words contrast (2:20–4:59) explains sparse vs dense representations; the embedding-layer + positional-encoding ending (14:46–18:46) bridges directly into Topic 06.",
          key_moments: [
            "Intro",
            "One-hot encoding",
            "Bag of Words",
            "Semantic & contextual understanding",
            "Word embeddings",
            "Visualizing word2vec",
            "Word2Vec training (CBOW, Skip-gram)",
            "Embedding layer in transformer",
            "Positional encoding",
          ],
          quality_verified:
            "Full 12-chapter list confirmed; 154K views (Feb 2025); explicitly covers semantic meaning + vector representation + transformer embedding layer.",
        },
      ],
    },
    {
      id: "t6",
      num: "06",
      title: "Neural Networks & Transformers (The Computational Brain)",
      shortTitle: "Neural Nets & Transformers",
      overview:
        "Neural network basics, how a transformer works, attention ('attention is all you need'), self-attention / Q-K-V, and multi-head attention.",
      videos: [
        {
          rank: 1,
          title:
            "Attention in transformers, step-by-step | Deep Learning Chapter 6",
          channel: "3Blue1Brown",
          url: "https://www.youtube.com/watch?v=eMlx5fFNoYc",
          published_date: "2024-04-07",
          views: "~5.06M",
          duration: "26:10",
          language: "English",
          why_selected:
            "The definitive visual explanation of attention: step-by-step derivation of the attention pattern, Q/K/V, masking, context size, multi-head, and cross-attention.",
          watch_range: "0:04:29 – 0:26:10",
          watch_note:
            "The attention pattern → masking → values → counting parameters → cross-attention → multiple heads → output matrix.",
          bonus_extra:
            "'Counting parameters' (15:44) lets you hand-verify matrix sizes; you can skip the opening embeddings recap if you already did Topic 05.",
          key_moments: [
            "Recap on embeddings",
            "Motivating examples",
            "The attention pattern",
            "Masking",
            "Context size",
            "Values",
            "Counting parameters",
            "Cross-attention",
            "Multiple heads",
            "The output matrix",
          ],
          quality_verified:
            "5.06M views, 94K likes; widely regarded as the best attention explainer — aligns exactly with the requested sub-topics.",
        },
        {
          rank: 2,
          title: "Transformers, the tech behind LLMs | Deep Learning Chapter 5",
          channel: "3Blue1Brown",
          url: "https://www.youtube.com/watch?v=wjZofJX0v4M",
          published_date: "2024-04-01",
          views: "~11.86M",
          duration: "27:14",
          language: "English",
          why_selected:
            "The broader 'how a transformer works' overview that also covers neural-network basics; shows data flow through a transformer, embeddings, unembedding, and softmax with temperature.",
          watch_range: "0:03:03 – 0:27:14",
          watch_note:
            "Inside a transformer → word embeddings → beyond words → unembedding → softmax with temperature.",
          bonus_extra:
            "'Softmax with temperature' (22:22–26:03) introduces sampling/generation temperature — a useful extra for understanding model behavior later.",
          key_moments: [
            "Predict, sample, repeat",
            "Inside a transformer",
            "The premise of Deep Learning",
            "Word embeddings",
            "Embeddings beyond words",
            "Unembedding",
            "Softmax with temperature",
          ],
          quality_verified:
            "11.9M views, 240K likes (Apr 2024); explicitly covers the neural-network basics angle.",
        },
        {
          rank: 3,
          title:
            "Transformer Neural Networks, ChatGPT's foundation, Clearly Explained!!!",
          channel: "StatQuest with Josh Starmer",
          url: "https://www.youtube.com/watch?v=zxQyTK8quyY",
          published_date: "2023-07-23",
          views: "~1.24M",
          duration: "36:15",
          language: "English",
          why_selected:
            "A complete, accessible architectural walkthrough: embeddings → positional encoding → self-attention → encoder/decoder → decoding → parallel computing — a great complementary framing to 3Blue1Brown.",
          watch_range: "0:12:53 – 0:34:13",
          watch_note:
            "Self-attention → encoder/decoder definitions → decoder & encoder-decoder attention → decoding examples.",
          bonus_extra:
            "'Extra stuff you can add to a Transformer' (34:13–36:15) covers residuals/normalization; the early embedding + positional-encoding chapters double as a good Topic 05 review.",
          key_moments: [
            "Word embedding",
            "Positional encoding",
            "Self-attention",
            "Encoder and decoder defined",
            "Parallel computing",
            "Decoder self-attention",
            "Encoder-decoder attention",
            "Decoding numbers into words",
          ],
          quality_verified:
            "1.24M views, 27K likes; full chapter structure; part of a coherent series.",
        },
      ],
    },
    {
      id: "t7",
      num: "07",
      title: "Sharpening the Brain — How AI models are trained",
      shortTitle: "How models are trained",
      overview:
        "The training loop: loss/error, gradients, backpropagation, gradient descent, learning rate, epochs/batches, overfitting, and fine-tuning.",
      videos: [
        {
          rank: 1,
          title: "Gradient descent, how neural networks learn",
          channel: "3Blue1Brown",
          url: "https://www.youtube.com/watch?v=IHZwWFHWa-w",
          published_date: "2017-10-16",
          views: "~6.3M",
          duration: "21:01",
          language: "English",
          why_selected:
            "The canonical visual treatment of the training loop: defines the cost/loss function and explains gradient descent ('rolling downhill blindfolded') with learning rate as step size.",
          watch_range: "3:01 – 16:37",
          watch_note:
            "Cost functions → gradient descent → gradient vectors → analyzing the network.",
          bonus_extra:
            "The Lisha Li interview (17:38–19:58) is a rare industry-career insight; note that epochs/batches and overfitting are only touched lightly here (see the backprop video).",
          key_moments: [
            "Intro",
            "Using training data",
            "Cost functions",
            "Gradient descent",
            "More on gradient vectors",
            "Gradient descent recap",
            "Analyzing the network",
          ],
          quality_verified:
            "Full transcript shows the cost function defined, gradient as direction to nudge every weight/bias, repeated steps as learning — fundamentals-first, strong visuals. (2017 canonical; no newer equivalent.)",
        },
        {
          rank: 2,
          title: "Backpropagation, intuitively",
          channel: "3Blue1Brown",
          url: "https://www.youtube.com/watch?v=Ilg3gGewQ5U",
          published_date: "2017-11-03",
          views: "~6.5M",
          duration: "12:47",
          language: "English",
          why_selected:
            "The canonical explanation of backpropagation (gradients via the chain rule) plus mini-batch SGD — directly matching the backpropagation/gradients subtopics.",
          watch_range: "3:07 – 12:28",
          watch_note:
            "Intuitive walkthrough → stochastic gradient descent (the heart of backprop).",
          bonus_extra:
            "The SGD/mini-batch segment (9:33–12:28) partially covers the 'batches' sub-topic that the gradient-descent video skips.",
          key_moments: [
            "Intro",
            "Recap",
            "Intuitive walkthrough example",
            "Stochastic gradient descent (mini-batches)",
            "Final words",
          ],
          quality_verified:
            "Explains how one example nudges every weight/bias, how errors propagate backward layer-by-layer, and how mini-batch SGD averages nudges.",
        },
        {
          rank: 3,
          title: "[1hr Talk] Intro to Large Language Models (Training section)",
          channel: "Andrej Karpathy",
          url: "https://www.youtube.com/watch?v=zjkBMFhNj_g",
          published_date: "2023-11-22",
          views: "~4.4M",
          duration: "59:48",
          language: "English",
          why_selected:
            "A recent, hugely popular, fundamentals-first explanation of how real AI models are trained — next-token prediction as the loss objective, pretraining, then fine-tuning into an assistant. Modern capstone for this topic.",
          watch_range: "4:17 – 8:58",
          watch_note:
            "Exactly the 'LLM Training' chapter through 'LLM dreams' — the training-focused segment of the talk.",
          bonus_extra:
            "The rest of the talk is exceptional extra: inference (0:20–4:17), scaling laws (25:43), tool use, multimodality, and a full security module on jailbreaks/prompt injection/data poisoning (45:43–59:15).",
          key_moments: [
            "Pretraining/data",
            "Tokenization",
            "Inference",
            "Fine-tuning into assistant",
            "LLM OS",
            "Security/jailbreaks",
          ],
          quality_verified:
            "Confirmed the two-stage pipeline (pretrain on internet text, then fine-tune on conversations) — loss-driven gradient training followed by fine-tuning, zero-math prerequisites.",
        },
      ],
    },
    {
      id: "t8",
      num: "08",
      title: "From a Base Model to an AI Assistant",
      shortTitle: "Base model → assistant",
      overview:
        "The pipeline from a raw pretrained base model to a helpful assistant: instruction tuning, RLHF/alignment, system prompts, safety, and why assistants differ from raw models.",
      videos: [
        {
          rank: 1,
          title: "Deep Dive into LLMs like ChatGPT (Post-training section)",
          channel: "Andrej Karpathy",
          url: "https://www.youtube.com/watch?v=7xTGNNLPyMI",
          published_date: "2025-02-05",
          views: "~11M",
          duration: "3:31:24",
          language: "English",
          why_selected:
            "THE definitive walkthrough of the base-model → assistant pipeline: pretraining → supervised fine-tuning → reinforcement learning/RLHF, including hallucinations and knowledge-of-self.",
          watch_range: "0:59:23 – 3:09:39",
          watch_note:
            "Core: 2:07:28–3:09:39 (SFT → RL → DeepSeek-R1 → RLHF). Covers conversation roles, the reward model, and RLHF in sequence.",
          bonus_extra:
            "Extras: tokenization (7:47–14:27), hallucinations/tool-use/working memory (1:20:32–1:41:46), and 'models need tokens to think' (1:46:56) which previews Topic 09.",
          key_moments: [
            "Intro",
            "Pretraining data",
            "Tokenization",
            "GPT-2 training",
            "Pretraining→post-training",
            "Post-training data/conversations",
            "Hallucinations/tool use",
            "SFT → RL",
            "Reinforcement learning",
            "DeepSeek-R1",
            "RLHF",
            "Grand summary",
          ],
          quality_verified:
            "Confirms the full stack from internet data to assistant, and why base models (next-token completions) differ from tuned assistants (helpful, instruction-following).",
        },
        {
          rank: 2,
          title:
            "How Large Language Models (LLM) In Generative AI Are Trained?",
          channel: "Krish Naik",
          url: "https://www.youtube.com/watch?v=rcxXiLhxhsk",
          published_date: "2023-05-26",
          views: "~89.5K",
          duration: "20:38",
          language: "English",
          why_selected:
            "A preferred clarity channel teaching the three-stage recipe — generative pretraining, supervised fine-tuning, and RLHF — exactly this topic's content, beginner-friendly.",
          watch_range: "9:36 – 20:38",
          watch_note:
            "Supervised Fine Tuning → Reinforcement Learning Through Human Feedback (to the end).",
          bonus_extra:
            "Optional earlier start: the '3 stages of training' framing (3:25–7:25) and generative pretraining (7:25–9:36) give a tidy mental model that ties Topic 07 and 08 together.",
          key_moments: [
            "Intro",
            "3 stages of training",
            "Generative Pretraining",
            "Supervised Fine Tuning",
            "RLHF",
          ],
          quality_verified:
            "Walks through all three stages and why RLHF turned a raw model into a ChatGPT-like assistant.",
        },
        {
          rank: 3,
          title:
            "Reinforcement Learning with Human Feedback (RLHF), Clearly Explained!!!",
          channel: "StatQuest",
          url: "https://www.youtube.com/watch?v=qPN_XZcJf_s",
          published_date: "2025-05-04",
          views: "~87K",
          duration: "18:02",
          language: "English",
          why_selected:
            "StatQuest's famously clear style focused on alignment: how SFT + RLHF (reward model + PPO) turn a base model into a polite, helpful assistant.",
          watch_range: "7:35 – 18:01",
          watch_note:
            "RLHF → training the reward model → using the reward model.",
          bonus_extra:
            "The earlier pretraining (2:25–5:06) and supervised-fine-tuning (5:06–7:35) chapters provide a fast review of Topic 07 and the first half of this topic.",
          key_moments: [
            "Intro",
            "Pre-training an LLM",
            "Supervised Fine-Tuning",
            "RLHF",
            "Training the reward model",
            "Using the reward model",
          ],
          quality_verified:
            "Confirmed the full SFT→reward-model→RL flow grounded in the InstructGPT paper; explicit about why pretraining alone fails to make a helpful assistant.",
        },
      ],
    },
    {
      id: "t9",
      num: "09",
      title: "Can AI Really Think?",
      shortTitle: "Can AI think?",
      overview:
        "Reasoning models and the machine-intelligence debate: DeepSeek R1 & chain-of-thought reasoning, verifiable rewards and RL, plus what LLMs can/can't do — can machines really think?",
      videos: [
        {
          rank: 1,
          title: "DeepSeek R1 Explained to your grandma",
          channel: "AI with Alex",
          url: "https://www.youtube.com/watch?v=kv8frWeKoeo",
          published_date: "2025-01-22",
          views: "~1.29M",
          duration: "8:32",
          language: "English",
          why_selected:
            "Very recent (2025) and hugely popular, and precisely the course's Episode 09 focus: how reasoning models work — chain-of-thought, reinforcement learning, GRPO, and distillation — explained from the ground up. Also touches the 'why quick answers fail / verifiable rewards' ideas.",
          watch_range: "0:43 – 8:32",
          watch_note:
            "Chain of thought → reinforcement learning → GRPO → distillation (the whole video minus the intro).",
          bonus_extra:
            "The Distillation chapter (6:26) is a genuinely useful model-compression/knowledge-transfer extra that sits outside this course's scope.",
          key_moments: [
            "Introduction",
            "Chain of Thought",
            "Reinforcement Learning",
            "Group Relative Policy Optimization (GRPO)",
            "Distillation",
          ],
          quality_verified:
            "Transcript confirms it explains the DeepSeek R1 paper's key ideas (CoT, RL, GRPO, distillation) in an accessible way with the why behind reasoning models.",
        },
        {
          rank: 2,
          title:
            "Yann LeCun: Meta AI, Open Source, Limits of LLMs, AGI | Lex Fridman Podcast #416",
          channel: "Lex Fridman",
          url: "https://www.youtube.com/watch?v=5t1vTLU7s40",
          published_date: "2024-03-07",
          views: "~1.29M",
          duration: "~2:54",
          language: "English",
          why_selected:
            "A heavyweight, current debate on machine intelligence from a Turing Award winner — what LLMs can/can't do, reasoning, hallucinations, and the path to AGI.",
          watch_range:
            "2:18 – 13:54 (+ reasoning 1:11:30–1:29:02, AGI 2:04:20–2:08:48)",
          watch_note:
            "Scattered podcast, so treat the 'Limits of LLMs' block as the core; reasoning and AGI sit in separate chapters listed as extras.",
          bonus_extra:
            "Large bonus value: JEPA/video-prediction as an alternative architecture (17:46–37:55), hierarchical planning (44:22–50:40), open-source philosophy (1:43:48), and the AGI/doomers debate (2:04:20–2:24:00).",
          key_moments: [
            "Limits of LLMs",
            "Bilingualism & thinking",
            "Autoregressive LLMs",
            "AI hallucination",
            "Reasoning in AI",
            "Reinforcement learning",
            "AGI",
            "AI doomers",
          ],
          quality_verified:
            "LeCun argues LLMs don't understand the physical world, can't truly reason or plan — a grounded, philosophical-technical discussion.",
        },
        {
          rank: 3,
          title: "Turing Test: Can Machines Think?",
          channel: "Lex Fridman",
          url: "https://www.youtube.com/watch?v=MGW_Qcqr9eQ",
          published_date: "2020-04-26",
          views: "~112.6K",
          duration: "~1 hr",
          language: "English",
          why_selected:
            "The most thorough accessible treatment of the philosophical core: Turing's 1950 paper, the imitation game, the Chinese Room, and modern alternatives (Winograd, ARC).",
          watch_range: "3:11 – 49:32",
          watch_note:
            "Paper overview → the nine objections (incl. the Chinese Room) → Turing-test extensions and alternatives.",
          bonus_extra:
            "The 'Takeaways' (49:32–56:51) and the Chollet ARC section (43:18–49:32) introduce modern reasoning benchmarks that go beyond the Turing test — a genuinely useful extra.",
          key_moments: [
            "Objection 9 (mind-reading)",
            "Chinese Room thought experiment",
            "Turing test extensions/alternatives",
            "Winograd Schema",
            "Hutter Prize",
            "Chollet's ARC",
            "Takeaways",
          ],
          quality_verified:
            "Covers Searle's Chinese Room counterargument and modern benchmarks — a balanced 'does behavior = thinking?' discussion. (2020 canonical; best available.)",
        },
      ],
    },
  ],
};

// ============ Course Outline (all seasons) ============
// status: "done" (full free-alternative pages built) | "pending" (planned) | "coming" (unpublished)
const COURSE = [
  {
    num: 1,
    name: "Inside the Mind Of AI",
    status: "done",
    cover: "AI/LLM fundamentals — how LLMs work",
    lessons: [
      {
        title: "What is AI & how does it work",
        href: "t1.html",
        premium: false,
      },
      { title: "The Evolution of AI", href: "t2.html", premium: true },
      {
        title: "How does ChatGPT / an LLM actually work",
        href: "t3.html",
        premium: true,
      },
      {
        title: "Tokenization — The Secret Language of LLMs",
        href: "t4.html",
        premium: true,
      },
      {
        title: "How Machines Represent Meaning (Embeddings)",
        href: "t5.html",
        premium: true,
      },
      {
        title: "Neural Networks & Transformers",
        href: "t6.html",
        premium: true,
      },
      {
        title: "Sharpening the Brain — How models are trained",
        href: "t7.html",
        premium: true,
      },
      {
        title: "From a Base Model to an AI Assistant",
        href: "t8.html",
        premium: true,
      },
      { title: "Can AI Really Think?", href: "t9.html", premium: true },
    ],
  },
  {
    num: 2,
    name: "AI Native Software Engineer",
    status: "done",
    cover: "Build 'Make My Marriage' with AI coding tools",
    lessons: [
      {
        title: "Fundamentals of Building with AI",
        href: "s2-1.html",
        premium: false,
      },
      {
        title: "Ideation & Brainstorming Features using AI",
        href: "s2-2.html",
        premium: true,
      },
      {
        title: "Product Requirements Documentation using AI",
        href: "s2-3.html",
        premium: true,
      },
      {
        title: "System Design Architecture Documentation using AI",
        href: "s2-4.html",
        premium: true,
      },
      {
        title: "Database and API Design Documentation using AI",
        href: "s2-5.html",
        premium: true,
      },
      { title: "UI & UX Design using AI", href: "s2-6.html", premium: true },
      {
        title: "Building the Scaffold using AI",
        href: "s2-7.html",
        premium: true,
      },
      { title: "Make My Marriage Github Repo", kind: "PDF", premium: true },
      { title: "Bringing Design to Life", href: "s2-8.html", premium: true },
      {
        title: "Auth Setup and Onboarding Flow",
        href: "s2-9.html",
        premium: true,
      },
      {
        title: "Email Sending Flow and Role Based Access",
        href: "s2-10.html",
        premium: true,
      },
      {
        title: "Deploying App to Production using AI",
        href: "s2-11.html",
        premium: true,
      },
      {
        title: "Setting up a Custom Domain Name",
        href: "s2-12.html",
        premium: true,
      },
      {
        title: "Building User Dashboard and Managing Events",
        href: "s2-13.html",
        premium: true,
      },
      {
        title: "Building Task Management, Invites and RSVP",
        href: "s2-14.html",
        premium: true,
      },
      {
        title: "Building Photo Upload & Gallery Feature using AI",
        href: "s2-15.html",
        premium: true,
      },
    ],
  },
  {
    num: 3,
    name: "Building AI Applications",
    status: "done",
    cover: "Build an AI video generator",
    lessons: [
      { title: "Project Introduction", href: "s3-1.html", premium: true },
      {
        title: "Ideation and Feature Planning",
        href: "s3-2.html",
        premium: true,
      },
      {
        title: "Building PRD and Pipeline Strategy",
        href: "s3-3.html",
        premium: true,
      },
      {
        title: "Building Audio and Video Generation Pipeline",
        href: "s3-4.html",
        premium: true,
      },
      {
        title: "System Architecture, API and DB Design Documentation",
        href: "s3-5.html",
        premium: true,
      },
      {
        title: "UI Design & Setting up Agents and Project",
        href: "s3-6.html",
        premium: true,
      },
      {
        title: "Building the Portal using our AI Dev Workflow",
        href: "s3-7.html",
        premium: true,
      },
      {
        title: "Setting up Live MongoDB Atlas and Cloudflare R2 Connection",
        href: "s3-8.html",
        premium: true,
      },
      {
        title: "Building Video, Audio Narration and Caption Pipeline",
        href: "s3-9.html",
        premium: true,
      },
      {
        title:
          "Setting up Google Cloud Workers and Generating Our First Video on Cloud",
        href: "s3-10.html",
        premium: true,
      },
      {
        title: "Setting up Instagram API Auth and DNS",
        href: "s3-11.html",
        premium: true,
      },
      {
        title: "Final E2E Testing and Making the Project Live",
        href: "s3-12.html",
        premium: true,
      },
    ],
  },
  {
    num: 4,
    name: "Giving AI Knowledge ( RAG )",
    status: "done",
    cover: "Retrieval-Augmented Generation — BM25, RRF, vector DBs",
    lessons: [
      { title: "Introduction to RAG", href: "s4-1.html", premium: true },
      { title: "The RAG Architecture", href: "s4-2.html", premium: true },
      {
        title: "Indexing Phase and Chunking Strategies",
        href: "s4-3.html",
        premium: true,
      },
      {
        title: "Embedding Generation and Vector Databases",
        href: "s4-4.html",
        premium: true,
      },
      {
        title: "Qdrant Vector Search Engine",
        href: "s4-5.html",
        premium: true,
      },
      { title: "Querying Pipeline", href: "s4-6.html", premium: true },
      {
        title: "Coding Basic RAG Pipeline - Phase 1",
        href: "s4-7.html",
        premium: true,
      },
      {
        title: "Coding Basic RAG Pipeline - Phase 2",
        href: "s4-8.html",
        premium: true,
      },
      {
        title: "Dense and Sparse Retrieval Strategy",
        href: "s4-9.html",
        premium: true,
      },
      {
        title: "Hybrid Search RAG - Keyword Based BM25 Ranking Algorithm",
        href: "s4-10.html",
        premium: true,
      },
      {
        title: "Reciprocal Rank Fusion (RRF) Algorithm",
        href: "s4-11.html",
        premium: true,
      },
      {
        title: "Building Hybrid Search RAG Project",
        href: "s4-12.html",
        premium: true,
      },
      {
        title: "Implementing Reciprocal Rank Fusion in Project",
        href: "s4-13.html",
        premium: true,
      },
    ],
  },
  {
    num: 5,
    name: "From Chatbots To Agents",
    status: "done",
    cover: "AI agents, tool use, MCP, orchestration (proposed curriculum)",
    lessons: [
      { title: "From Chatbots to AI Agents", href: "s5-1.html", premium: true },
      {
        title: "Tool Calling and Structured Outputs",
        href: "s5-2.html",
        premium: true,
      },
      {
        title: "Build an Agent Loop from Scratch",
        href: "s5-3.html",
        premium: true,
      },
      {
        title: "Agents vs Workflows: Engineering Design Patterns",
        href: "s5-4.html",
        premium: true,
      },
      {
        title: "Context Engineering and Memory",
        href: "s5-5.html",
        premium: true,
      },
      { title: "Agentic RAG", href: "s5-6.html", premium: true },
      {
        title: "Model Context Protocol (MCP)",
        href: "s5-7.html",
        premium: true,
      },
      {
        title: "Building and Securing an MCP Server",
        href: "s5-8.html",
        premium: true,
      },
      {
        title: "Agent Frameworks and Stateful Orchestration",
        href: "s5-9.html",
        premium: true,
      },
      {
        title: "Human-in-the-Loop and Workflow Reliability",
        href: "s5-10.html",
        premium: true,
      },
      {
        title: "Multi-Agent Systems and A2A",
        href: "s5-11.html",
        premium: true,
      },
      {
        title: "Agent Evaluation and Observability",
        href: "s5-12.html",
        premium: true,
      },
      {
        title: "Agent Security and Guardrails",
        href: "s5-13.html",
        premium: true,
      },
      {
        title: "Deployment, Cost and Latency",
        href: "s5-14.html",
        premium: true,
      },
      {
        title: "Capstone I: Build PlacementPilot",
        href: "s5-15.html",
        premium: true,
      },
      {
        title: "Capstone II: Evaluate, Secure and Deploy",
        href: "s5-16.html",
        premium: true,
      },
    ],
  },
  {
    num: 6,
    name: "(Bonus) Extra Episodes — Career Upskilling",
    status: "done",
    cover: "Bonus career masterclasses",
    lessons: [
      {
        title: "Bonus - Salary Negotiation Masterclass",
        href: "bonus-1.html",
        premium: true,
      },
      {
        title: "Bonus - Resume Masterclass",
        href: "bonus-2.html",
        premium: true,
      },
      {
        title: "Bonus - Personal Branding Masterclass",
        href: "bonus-3.html",
        premium: true,
      },
      {
        title: "Bonus - LinkedIn Masterclass",
        href: "bonus-4.html",
        premium: true,
      },
      {
        title: "Top AI Interview Questions",
        href: "bonus-5.html",
        premium: true,
      },
    ],
  },
];

// ============ Season 2 — AI Native Software Engineer (verified) ============
const SEASON2 = [
  {
    id: "s2e1",
    num: "01",
    title: "Fundamentals of Building with AI",
    shortTitle: "Fundamentals of Building with AI",
    overview:
      "How AI assists the full software-development lifecycle; build in small vertical slices rather than one giant prompt; agentic vs autocomplete coding tools; free vs paid AI tool plans.",
    videos: [
      {
        title: "Masterclass: AI-driven Development for Programmers",
        channel: "Fireship",
        url: "https://www.youtube.com/watch?v=iO1mwxPNP5A",
        watch_range: "0:00–~20:00 (approx)",
        watch_note: "Core AI-assisted build; the tail is review/outro",
        bonus_extra:
          "Closing sections show in-IDE prompting + lint/code-review ergonomics; pre-agent era, so treat as motivation.",
        published_date: "2023-04-05",
        views: "~1.29M",
        duration: "8:48",
        language: "English",
        why_selected:
          "A punchy, hugely popular primer (1.3M views) on how AI assists coding across the lifecycle — directly frames the AI-assisted workflow, agentic features, and 'can AI build apps' questions.",
        watch_range: "Entire video (0:00 – 8:48)",
        watch_note: "A short, high-signal orientation.",
        key_moments: [
          "Building apps with AI",
          "AI pseudocode",
          "Can ChatGPT build complete apps?",
          "GitHub Copilot X",
          "Will AI replace programmers?",
        ],
        quality_verified:
          "Confirms a real React+TypeScript build with AI prompting; from Fireship (4.3M-subscriber channel).",
      },
      {
        title: "Code 100x Faster with AI, Here's How (No Hype, FULL Process)",
        channel: "Cole Medin",
        url: "https://www.youtube.com/watch?v=SS5DYx6mPw8",
        watch_range: "2:04–31:38 (verified)",
        watch_note:
          "Golden rules, planning docs, MCP, one-shot, Git, testing, deploy; skip the intro",
        bonus_extra:
          "Cautionary vibe-coded-hack story (about 4:38); Git-commit discipline (24:01–25:29).",
        published_date: "2025-03-31",
        views: "~208.7K",
        duration: "32:09",
        language: "English",
        why_selected:
          "The closest single-video match: walks a real project from ideation to deployment with AI tools, covering structured planning, agentic vs autocomplete, and the full build→test→deploy loop.",
        watch_range: "Entire video (0:00 – 32:09)",
        watch_note: "A complete end-to-end AI build process.",
        key_moments: [
          "Golden rules for AI coding",
          "PLANNING.md and TASK.md",
          "Using multiple LLMs to plan",
          "MCP servers",
          "AI one-shots the project",
          "AI to test code",
          "Deploying",
        ],
        quality_verified:
          "Transcript confirms a concrete process (planning docs → multi-LLM planning → MCP → testing → deploy) with a real GitHub deliverable.",
      },
      {
        title:
          "The True Power of AI Coding — Build Your OWN Workflows (Full Guide)",
        channel: "Cole Medin",
        url: "https://www.youtube.com/watch?v=mHBk8Z7Exag",
        watch_range: "1:19–21:15 (verified)",
        watch_note:
          "Mental model, planning phase, slash commands/subagents, implementation/validation, CodeRabbit",
        bonus_extra:
          "Slash-command + subagent pattern (10:00–16:02) and CodeRabbit review layer are reusable extras.",
        published_date: "2025-09-25",
        views: "~31K",
        duration: "26:02",
        language: "English",
        why_selected:
          "Teaches a reusable planning→implement→validate model emphasizing small, repeatable slices over one giant prompt — ideal for the 'vertical slices' and tool-choice ideas.",
        key_moments: [
          "Why build AI coding workflows",
          "Mental model (Plan→Implement→Validate)",
          "Planning phase (most important)",
          "Slash commands & subagents",
          "Code review (CodeRabbit)",
          "Implementation & validation",
        ],
        quality_verified:
          "Transcript + timestamps confirm a complete workflow system matching the lesson's methodology emphasis.",
      },
    ],
  },
  {
    id: "s2e2",
    num: "02",
    title: "Ideation & Brainstorming Features using AI",
    shortTitle: "Ideation & Brainstorming",
    overview:
      "Using ChatGPT to brainstorm product features; critically reviewing AI suggestions; defining users/permissions/scope; finalizing an MVP feature list.",
    videos: [
      {
        title:
          "PROVEN AI Brainstorming Strategy with ChatGPT Voice + Canvas | Full Tutorial",
        channel: "9x",
        url: "https://www.youtube.com/watch?v=DqLFXGVLoSw",
        watch_range: "0:36–8:33 (verified)",
        watch_note:
          "Two-step workflow (voice to canvas) + tips; skip channel intro",
        bonus_extra:
          "Voice-conversation tips (7:18–8:33) transfer to any LLM brainstorming.",
        published_date: "2024-11-25",
        views: "~10.4K",
        duration: "9:39",
        language: "English",
        why_selected:
          "A structured, practical AI ideation workflow: unstructured voice brainstorming with ChatGPT, then organizing ideas into a structured framework — directly teaches the 'brainstorm, then critically shape' loop.",
        key_moments: [
          "The workflow in a nutshell",
          "Step 1: conversation with ChatGPT Voice",
          "Step 2: summary in Canvas",
          "Tips for effective voice conversations",
          "Configuring ChatGPT for better responses",
        ],
        quality_verified:
          "Transcript lists a two-step voice→canvas workflow with concrete prompts and a written tutorial.",
      },
      {
        title: "Lean Inception — How Teams Align to Build the Right Product",
        channel: "Caroli",
        url: "https://www.youtube.com/watch?v=SQY3v3M3jrQ",
        watch_range: "~1:00–~40:00 (approx)",
        watch_note:
          "Lean Inception talk; the method runs through the bulk, ending with Q&A",
        bonus_extra:
          "MVP-sequencing section informs PRD/architecture scope decisions.",
        published_date: "2025-12-13",
        views: "~246",
        duration: "7:12",
        language: "English",
        why_selected:
          "Lean Inception is the canonical methodology for brainstorming features then converging on an MVP + scope — exactly the 'define users/permissions/scope, finalize MVP' goal, from the method's creator.",
        key_moments: [
          "Why alignment is critical",
          "How Lean Inception builds shared understanding",
          "Structure of the workshop",
          "Defining the MVP and next increment",
        ],
        quality_verified:
          "Official channel of Paulo Caroli (Lean Inception author); high domain authority, though low view count.",
      },
    ],
  },
  {
    id: "s2e3",
    num: "03",
    title: "Product Requirements Documentation using AI",
    shortTitle: "PRD with AI",
    overview:
      "Writing a PRD with AI; user roles & product rules; user journeys & feature requirements; usability/security/edge cases; checkable acceptance criteria.",
    videos: [
      {
        title:
          "How to Write Perfect PRD for AI App Development | Step-by-Step Tutorial 2025",
        channel: "You B Tech",
        url: "https://www.youtube.com/watch?v=EZwLq21uAkA",
        watch_range: "0:00–~12:00 (approx)",
        watch_note:
          "Full PRD template walkthrough; watch the whole short video",
        bonus_extra:
          "Copy-paste prompt/template text is reusable in exercises.",
        published_date: "2026-01-26",
        views: "~18.2K",
        duration: "16:58",
        language: "Hindi",
        why_selected:
          "A complete, detailed PRD tutorial built around a real app, explicitly using AI (ChatGPT then Claude) to move from a simple PRD to an ultra-detailed one — covers problem definition, tech stack, screens, and validating by building from it.",
        key_moments: [
          "Why PRD matters",
          "Tech stack documentation",
          "Defining user problems",
          "Features & screens breakdown",
          "Using Claude for a detailed PRD",
          "ChatGPT vs Claude",
          "Building the app from the PRD",
        ],
        quality_verified:
          "Full timestamps + PRD component breakdown; good Hindi-language coverage.",
      },
      {
        title: "Product Requirements Document | How To Build A Web App ep2",
        channel: "WisePup",
        url: "https://www.youtube.com/watch?v=F_zDMnTLfcs",
        watch_range: "0:00–~15:00 (approx)",
        watch_note:
          "Episode is dedicated to a PRD for a web app; watch the full episode",
        bonus_extra:
          "Part of a series; episodes 1 and 3 give adjacent build context.",
        published_date: "2025-01-12",
        views: "~3.1K",
        duration: "17:19",
        language: "English",
        why_selected:
          "The best structured walkthrough of a PRD's sections using ChatGPT to research it — distinguishes functional vs non-functional requirements, user stories, scope, and acceptance criteria.",
        key_moments: [
          "What is a PRD?",
          "Researching a PRD with ChatGPT",
          "Functional vs non-functional requirements",
          "User stories",
          "Creating the PRD",
          "PRFAQ",
          "Scope & user stories",
          "Non-functional requirements",
          "KPIs",
        ],
        quality_verified:
          "Timestamp list matches the lesson's section breakdown; includes a real shared PRD the author created.",
      },
      {
        title: "How to Create PRD with AI Tools in 2025 : Prompt Included",
        channel: "KentTheDesigner",
        url: "https://www.youtube.com/watch?v=roE6MvcYGTw",
        watch_range: "0:00–~16:00 (approx)",
        watch_note:
          "Demonstrates AI-generated PRD with the prompt included; whole video relevant",
        bonus_extra: "The copy-paste prompt is the main reusable takeaway.",
        published_date: "2025-04-30",
        views: "~8.1K",
        duration: "17:54",
        language: "English",
        why_selected:
          "Focused step-by-step on generating a PRD with AI including the actual prompt — emphasizes the AI prompt/interaction mechanics and best practices.",
        key_moments: [
          "Why PRDs matter",
          "How AI expedites PRD creation",
          "Step-by-step: generating a PRD with AI",
          "Best practices for integrating AI",
        ],
        quality_verified:
          "Description lists the PRD-with-AI workflow and includes the prompt used.",
      },
    ],
  },
  {
    id: "s2e4",
    num: "04",
    title: "System Design & Architecture Documentation using AI",
    shortTitle: "System Design & Architecture",
    overview:
      "Choosing architecture/tech stack with AI; MongoDB Atlas/Compass; auth & access design; object storage/CDN; hosting (Vercel, R2); generating a system-design document.",
    videos: [
      {
        title: "AI System Design Tutorial",
        channel: "codebasics",
        url: "https://www.youtube.com/watch?v=S6jy0T85DFs",
        watch_range: "~2:00–~55:00 (approx)",
        watch_note:
          "High-level then low-level AI system design; skip intro/housekeeping",
        bonus_extra:
          "Guardrail and semantic-search segments map to AI-specific constraints; low-level section preps deployment.",
        published_date: "2026-10-09",
        views: "~275K",
        duration: "43:11",
        language: "English",
        why_selected:
          "A strong, popular, recent piece on AI system architecture: high/low-level design with API gateway, auth, guardrails, data freshness/CDC, orchestrator, fallback, and observability — ideal for the 'generating a system design document' part.",
        key_moments: [
          "Intro",
          "API gateway & auth",
          "Guardrails",
          "Semantic cache",
          "Data freshness & CDC",
          "Human in the loop",
          "Model router & orchestrator",
          "Fallback provider",
          "Observability",
          "AI system design interview questions",
        ],
        quality_verified:
          "Official timestamps + transcript confirm deep architecture coverage; codebasics is a trusted high-subscriber channel.",
      },
      {
        title:
          "Build and deploy a full-stack app in under one hour with AI (advanced tutorial)",
        channel: "No Code MBA",
        url: "https://www.youtube.com/watch?v=wvOOisquWFw",
        watch_range: "0:00–~55:00 (approx)",
        watch_note:
          "One-hour AI full-stack build; architecture decisions are spread through the whole build",
        bonus_extra:
          "Final deployment segment shows the hosting/env/URL shipping path.",
        published_date: "2026-01-14",
        views: "~5.1K",
        duration: "36:26",
        language: "English",
        why_selected:
          "Covers the deployment/hosting side: choosing AI-assisted tools to go from prototype to a production app on Vercel, including auth, database schema, row-level security, and env vars.",
        key_moments: [
          "Creating the MVP in Google AI Studio",
          "Syncing to GitHub",
          "Supabase API & keys",
          "Database migration & email auth",
          "Debugging authentication",
          "Deploying on Vercel",
        ],
        quality_verified:
          "Full chapters; concretely covers auth, database, RLS, and Vercel deployment.",
      },
      {
        title: "MongoDB Tutorial for Beginners 2026 | Full Course",
        channel: "Codynn",
        url: "https://www.youtube.com/watch?v=p1NEtNmO33s",
        watch_range: "0:00–~1:40:00 (approx)",
        watch_note:
          "Modeling/schema sections sit mid-course; safest to watch through the modeling/queries segments",
        bonus_extra:
          "CRUD/query/aggregation sections add practical skill beyond system design.",
        published_date: "2026-06-07",
        views: "~5.9K",
        duration: "2:09:13",
        language: "English",
        why_selected:
          "Covers the MongoDB Atlas + Compass setup portion: creating a free Atlas cluster, using Compass, CRUD via mongosh, and connecting MongoDB to Node.js.",
        key_moments: [
          "What is MongoDB",
          "SQL vs MongoDB",
          "5-level hierarchy",
          "Setting up Atlas free cluster",
          "Compass GUI walkthrough",
          "mongosh CRUD",
          "Connecting MongoDB to Node.js",
          "Building a REST API with Express",
        ],
        quality_verified:
          "Timestamp list confirms Atlas creation, Compass GUI, and Node.js connection step-by-step.",
      },
    ],
  },
  {
    id: "s2e5",
    num: "05",
    title: "Database and API Design using AI",
    shortTitle: "Database & API Design",
    overview:
      "Designing MongoDB collections/relationships/indexes; deletion rules & data integrity; photo metadata & email jobs; designing REST API endpoints/contracts.",
    videos: [
      {
        title:
          "MongoDB Data Modeling and Schema Fundamentals | From Relational to Document Model",
        channel: "MongoDB (official)",
        url: "https://www.youtube.com/watch?v=hmGz79ae2AY",
        watch_range: "0:00–7:30 (verified)",
        watch_note:
          "Official lesson: SQL to document model, embedding/normalize, schema validation",
        bonus_extra:
          "Free hands-on lab earns a MongoDB Skill Badge; treat the term polymorphism loosely.",
        published_date: "2025-12",
        views: "~17K",
        duration: "36:44",
        language: "English",
        why_selected:
          "Official MongoDB deep-dive on schema design — mapping one-to-one/one-to-many/many-to-many and embed-vs-reference, matching the weddingsâ†”eventsâ†”tasksâ†”guests modeling. Recent (2025), authoritative.",
        key_moments: [
          "Schema as a blueprint",
          "Document vs relational mindset",
          "Mapping relationships",
          "Embedding vs referencing",
          "Designing around query patterns",
          "Indexing implications",
        ],
        quality_verified:
          "Confirmed via oEmbed + metadata; step-by-step schema fundamentals.",
      },
      {
        title: "MongoDB Schema Design Best Practices for Beginners (2025)",
        channel: "MongoDB (official)",
        url: "https://www.youtube.com/watch?v=UPC-TY_I9iI",
        watch_range: "0:00–3:25 (verified)",
        watch_note:
          "Short primer: embed vs reference, denormalization, takeaways",
        bonus_extra:
          "Summary card only; use as a quick refresher rather than the primary source.",
        published_date: "2025",
        views: "~5.3K",
        duration: "17:50",
        language: "English",
        why_selected:
          "A compact 2025 official guide on actionable best practices — schema patterns, embed-vs-reference by cardinality, integrity, and deletion/cleanup of related data.",
        key_moments: [
          "Core schema design patterns",
          "When to embed vs reference",
          "Designing for write/read patterns",
          "Avoiding anti-patterns",
          "Leveraging indexes",
          "Deletion/cleanup of related data",
        ],
        quality_verified:
          "Title states (2025); verified via search metadata and channel.",
      },
      {
        title:
          "Deep Dive into REST API Design and Implementation Best Practices",
        channel: "Software Developer Diaries",
        url: "https://www.youtube.com/watch?v=7nm1pYuKAhY",
        watch_range: "0:00–14:00 (approx)",
        watch_note:
          "Dense survey: endpoint naming, async ops, errors, security, HATEOAS, pagination, versioning",
        bonus_extra:
          "Pairs with the same channel DB Migrations video; commenter notes on pagination.",
        published_date: "2023-07-30",
        views: "~129K",
        duration: "12:02",
        language: "English",
        why_selected:
          "Popular, clearly-taught REST design video covering plural resource naming, endpoint grouping/nesting, HTTP methods, and status codes — the 'designing API endpoints/contracts' part.",
        key_moments: [
          "Why design APIs upfront",
          "Resource-based URI naming",
          "Logical grouping & nested endpoints",
          "GET/POST/PUT/PATCH/DELETE",
          "HTTP status codes & errors",
          "Versioning",
        ],
        quality_verified: "Verified via oEmbed + multiple search sources.",
      },
    ],
  },
  {
    id: "s2e6",
    num: "06",
    title: "UI & UX Design using AI",
    shortTitle: "UI/UX Design with AI",
    overview:
      "Turning a PRD into UI/UX designs with AI; using Google Stitch; generating/iterating homepage, login, and dashboard screens; reviewing and refining AI designs.",
    videos: [
      {
        title: "How I Use AI For UI/UX Design [Complete AI Tool Stack]",
        channel: "Saptarshi Prakash",
        url: "https://www.youtube.com/watch?v=7iBTwe8IVIs",
        watch_range: "0:00–16:53 (verified)",
        watch_note: "Full 8-stage AI UI/UX workflow; all on-lesson",
        bonus_extra:
          "Portfolio/hiring angle + exact tools per stage; fast-paced and sponsored.",
        published_date: "2026-11-24",
        views: "~25K",
        duration: "18:01",
        language: "English",
        why_selected:
          "A very recent (2026) walkthrough of an 8-stage AI UI/UX process — PRD creation, wireframing, visual design, and AI prototyping in one pipeline. Matches the 'PRD → designs → iterate/review' workflow.",
        key_moments: [
          "Market research with AI",
          "PRD creation",
          "Wireframing with AI",
          "Visual design & AI prototyping",
          "Developer handoff",
          "Testing & refining AI designs",
        ],
        quality_verified:
          "Verified via oEmbed; third-party summary confirms the 8-stage workflow content.",
      },
      {
        title:
          "Google Stitch AI Tutorial 2026: Turn ChatGPT Prompts into UI/UX in Minutes",
        channel: "Yotta Tech",
        url: "https://www.youtube.com/watch?v=kNviSMWbDLQ",
        watch_range: "0:00–end (approx)",
        watch_note:
          "Idea, ChatGPT prompt, Stitch UI, prototype; watch the full flow",
        bonus_extra:
          "Mentions the Stitch AI Vibe workflow; small-channel production.",
        published_date: "2026-09",
        views: "~2.6K",
        duration: "~10 min",
        language: "English",
        why_selected:
          "The most current, focused Google Stitch tutorial: prompting Stitch to generate a mobile app interface, improving screens, building the user flow, and exporting to code — direct match for the tool.",
        key_moments: [
          "Setting up Stitch",
          "Prompt → UI screens",
          "Generating/iterating screens",
          "Building the user flow",
          "Refining designs",
          "Translating to code",
        ],
        quality_verified:
          "Verified via oEmbed + search metadata. Views modest because Stitch is new.",
      },
      {
        title:
          "How to Design a Website from a Reference Website Using Google Stitch",
        channel: "ProgrammingKnowledge",
        url: "https://www.youtube.com/watch?v=r7vvZWnyBmY",
        watch_range: "0:00–4:30 (verified)",
        watch_note: "Reference-website to recreation via Stitch; whole demo",
        bonus_extra:
          "Description includes prompt-writing tips + a responsible-use note.",
        published_date: "2026-08-01",
        views: "~1.8K",
        duration: "5:28",
        language: "English",
        why_selected:
          "A clean step-by-step Stitch tutorial from a large, trustworthy channel — generating UI from a prompt and iterating, reinforcing the verify/refine step.",
        key_moments: [
          "Opening Stitch",
          "Prompting for a design",
          "Using a reference website/screenshot",
          "Generating layout & components",
          "Iterating and refining",
        ],
        quality_verified:
          "Verified via prepublish.ai/vidIQ stats; description confirms AI-powered UI generation from prompts/references.",
      },
    ],
  },
  {
    id: "s2e7",
    num: "07",
    title: "Building the Scaffold using AI (Codex)",
    shortTitle: "Scaffold with Codex",
    overview:
      "Setting up VS Code + OpenAI Codex; giving the agent your planning documents (PRD/architecture/DB-API); approving the plan then scaffolding; running/reviewing/fixing.",
    videos: [
      {
        title: "Getting started with Codex",
        channel: "OpenAI",
        url: "https://www.youtube.com/watch?v=px7XlbYgk7I",
        watch_range: "0:00–35:00 (verified)",
        watch_note:
          "Install, repo, AGENTS.md, config, prompting tips (core scaffold content)",
        bonus_extra:
          "MCP config (34:59–46:50) and headless/SDK sections preview Ep8.",
        published_date: "2026-01-12",
        views: "~314K",
        duration: "~53 min",
        language: "English",
        why_selected:
          "The official OpenAI walkthrough — installation, CLI + VS Code extension, AGENTS.md, and writing/reviewing across a real codebase. Authoritative and current.",
        key_moments: [
          "Install Codex CLI + VS Code extension",
          "Configure workflow",
          "AGENTS.md & prompting",
          "Write, review, iterate",
          "Best practices",
        ],
        quality_verified:
          "Verified via oEmbed + watch page (314K views). Official channel.",
      },
      {
        title: "How to Use OpenAI Codex (Step-by-Step Tutorial)",
        channel: "Kevin Stratvert",
        url: "https://www.youtube.com/watch?v=7XzjQa8z0uc",
        watch_range: "0:00–17:30 (verified)",
        watch_note:
          "Get started, create project, build with AI, preview/test, Git, parallel agents, skills",
        bonus_extra:
          "The full prompt used to build the demo; linked Git/GitHub primer.",
        published_date: "2026-10-08",
        views: "~299K",
        duration: "~17 min",
        language: "English",
        why_selected:
          "A fast, beginner-friendly end-to-end build with Codex (idea → working project with review/fix iterations) from a highly regarded explainer channel.",
        key_moments: [
          "What Codex does",
          "Setting up the project/repo",
          "Prompting Codex to scaffold",
          "Running & reviewing",
          "Fixing and iterating",
        ],
        quality_verified:
          "Verified: 299K views, Oct 2026. Clear pedagogy, current.",
      },
      {
        title: "CODEX FULL COURSE: From Zero to Deployed App (2026)",
        channel: "David Ondrej",
        url: "https://www.youtube.com/watch?v=hoCWD1aI60Y",
        watch_range: "0:00–1:04:46 (verified)",
        watch_note:
          "Front half is the scaffold: install, Agents.md, build, IDE, permissions, Git, debugging",
        bonus_extra:
          "Deployment/Vercel + sandbox/automations sections (1:04:46–1:23:32).",
        published_date: "2026-04-11",
        views: "~68K",
        duration: "~84 min",
        language: "English",
        why_selected:
          "A full-length, project-based course from a blank environment to a deployed app via Codex CLI — deepest coverage of the 'scaffold → run → fix' pipeline.",
        key_moments: [
          "CLI install & setup",
          "Bootstrapping a project",
          "Adding features via prompts",
          "Running, testing, reviewing",
          "Fixing & deploying",
        ],
        quality_verified: "Verified: 68K views, Apr 2026. Recent, long-form.",
      },
    ],
  },
  {
    id: "s2e8",
    num: "08",
    title: "Bringing Design to Life (MCP)",
    shortTitle: "Design-to-Code & MCP",
    overview:
      "Restoring project context; connecting a design tool to a coding agent via MCP (Model Context Protocol); turning a design into code; code review/commit; maintaining agent instructions.",
    videos: [
      {
        title: "Figma MCP + Cursor — Full Tutorial",
        channel: "Sergei Chyrkov",
        url: "https://www.youtube.com/watch?v=PPqt_xLg_5c",
        watch_range: "0:00–end (approx)",
        watch_note:
          "Coherent tutorial: what MCP is + wiring Figma MCP into Cursor; watch end-to-end",
        bonus_extra:
          "Links a Design-to-Code course; strongest plain-language MCP explainer.",
        published_date: "2025-06-26",
        views: "~112K",
        duration: "~14 min",
        language: "English",
        why_selected:
          "The most-watched, clear demo of connecting a design tool to a coding agent via MCP and turning a design into working code — the canonical MCP design-to-code pattern.",
        key_moments: [
          "Why MCP for design-to-code",
          "Setting up the Figma MCP server",
          "Connecting to Cursor",
          "Generating UI code from a design",
          "Reviewing and refining",
        ],
        quality_verified:
          "Verified: 112K views, premiered Jun 2025. Popular and practical.",
      },
      {
        title:
          "Design to Code with Figma MCP and Cursor | Step-by-Step Tutorial",
        channel: "Sergei Chyrkov",
        url: "https://www.youtube.com/watch?v=H6FL3LU-cck",
        watch_range: "0:00–end (approx)",
        watch_note:
          "Hands-on design-to-code through MCP with a real repo; watch the full flow",
        bonus_extra: "Free Figma file + GitHub source; variable-usage tips.",
        published_date: "2025-12-04",
        views: "~71K",
        duration: "~18 min",
        language: "English",
        why_selected:
          "A newer, more granular version: preparing Figma files, starting the MCP server, wiring Cursor, and prompting an AI build — matches the 'setup → connect → generate → commit' rhythm.",
        key_moments: [
          "Preparing your Figma file",
          "Starting the MCP server",
          "Setting up Cursor with MCP",
          "Prompting to build",
          "Iterating on the result",
        ],
        quality_verified: "Verified: 71K views, Dec 2025. Recent and detailed.",
      },
      {
        title: "Create code from designs with the Dev Mode MCP server",
        channel: "Figma",
        url: "https://www.youtube.com/watch?v=qdV1lRZjRc4",
        watch_range: "0:00–4:00 (verified)",
        watch_note: "Official Dev Mode MCP demo; conceptual what it should do",
        bonus_extra:
          "Code Connect is Org/Enterprise-only; links the Dev Mode MCP blog post.",
        published_date: "2025-06-16",
        views: "~34K",
        duration: "~5 min",
        language: "English",
        why_selected:
          "Official Figma demo of what the Dev Mode MCP server exposes and how an agent consumes design context — authoritative grounding for the MCP design concept.",
        key_moments: [
          "What Dev Mode MCP server does",
          "What design context is exposed",
          "Implementing a design in an app",
          "Workflow tips",
        ],
        quality_verified: "Verified: 34K views, Jun 2025. Vendor-official.",
      },
    ],
  },
  {
    id: "s2e9",
    num: "09",
    title: "Auth Setup and Onboarding Flow",
    shortTitle: "Auth & Onboarding",
    overview:
      "Implementing signup/login/logout; connecting MongoDB; AI code review + browser QA; multi-step onboarding flow; testing edge cases.",
    videos: [
      {
        title:
          "NextJS 15 Authentication Tutorial – Learn Next-Auth in 30 Minutes",
        channel: "PedroTech",
        url: "https://www.youtube.com/watch?v=n-fVrzaikBQ",
        watch_range: "0:00–30:00 (verified)",
        watch_note:
          "NextAuth setup, OAuth, sessions, protected routes, Prisma adapter",
        bonus_extra:
          "Prisma adapter section (25:00+) bridges to the tapaScript/Code Genix videos.",
        published_date: "2025-01-07",
        views: "~92K",
        duration: "~30 min",
        language: "English",
        why_selected:
          "A clear, quick signup/signin/signout flow with NextAuth (Auth.js) on Next.js 15, covering route protection and session handling.",
        key_moments: [
          "Installing & configuring NextAuth v5",
          "Providers (credentials/OAuth)",
          "Sign-in / sign-up pages",
          "Session handling & logout",
          "Protecting routes",
        ],
        quality_verified:
          "Verified: 92K views, Jan 2025. Popular, beginner-friendly.",
      },
      {
        title:
          "Next.js Authentication || Register User To MongoDB With Next-Auth V5",
        channel: "tapaScript by Tapas Adhikary",
        url: "https://www.youtube.com/watch?v=5kmZAqc2Jeg",
        watch_range: "0:00–34:20 (verified)",
        watch_note: "Full credential signup-login-MongoDB persistence path",
        bonus_extra:
          "GitHub source branch; password-hashing best practice demonstrated.",
        published_date: "2024-05-26",
        views: "~22K",
        duration: "~35 min",
        language: "English",
        why_selected:
          "Directly matches the MongoDB requirement: persists registered users to MongoDB via NextAuth v5 with register and login flows. Tapas is a clear Indian educator.",
        key_moments: [
          "Connect NextAuth v5 to MongoDB",
          "Registration flow (persist user)",
          "Login flow",
          "Session & credential handling",
          "Testing the auth cycle",
        ],
        quality_verified:
          "Verified: 22K views, May 2024. High teaching quality.",
      },
      {
        title:
          "Ultimate Next.js Auth Guide: Auth.js + Prisma + OAuth & Credentials (2025)",
        channel: "Code Genix",
        url: "https://www.youtube.com/watch?v=0NTUIdUljwM",
        watch_range: "0:00–28:00 (verified)",
        watch_note:
          "Setup, architecture, Auth.js, session, OAuth, credentials, Prisma",
        bonus_extra:
          "Combines OAuth+Credentials+Prisma in one stack; covers the DB-session strategy.",
        published_date: "2025-01-03",
        views: "~62K",
        duration: "~53 min",
        language: "English",
        why_selected:
          "A comprehensive, recent build of a type-safe auth system covering OAuth and credentials with a database — roles, session, and edge cases.",
        key_moments: [
          "Auth.js v5 with Prisma",
          "OAuth providers",
          "Credentials + DB-backed login",
          "Role fields & session extension",
          "Route protection & edge cases",
        ],
        quality_verified: "Verified: 62K views, Jan 2025.",
      },
    ],
  },
  {
    id: "s2e10",
    num: "10",
    title: "Email Sending Flow and Role Based Access",
    shortTitle: "Email & RBAC",
    overview:
      "Transactional email via Resend; invitation flow; role-based access control (roles/admin protection); server-side authorization.",
    videos: [
      {
        title:
          "Better-Auth – Full Guide (OAuth, Emails, Roles, Hooks, Authorization, Prisma, Next.js 15, Resend)",
        channel: "Coding in Flow",
        url: "https://www.youtube.com/watch?v=w5Emwt3nuV0",
        watch_range: "0:00–1:26:28 (verified)",
        watch_note:
          "Email signup/sign-in, protected pages, roles, Resend verification, forgot/reset, hooks",
        bonus_extra:
          "Also covers OAuth/redirects/profile changes/session revoke/deploy (1:26–2:01).",
        published_date: "2025-08-30",
        views: "~47K",
        duration: "~122 min",
        language: "English",
        why_selected:
          "A single full guide covering nearly all of the lesson at once: transactional emails via Resend, roles, hooks, authorization, and server-side guards in a real Next.js 15 + Prisma stack.",
        key_moments: [
          "Better Auth + Prisma setup",
          "OAuth + email OTP flows",
          "Transactional emails with Resend",
          "Defining roles & permissions",
          "Authorization hooks & server-side protection",
        ],
        quality_verified: "Verified: 47K views, Aug 2025. Top-tier pedagogy.",
      },
      {
        title:
          "Next js Authentication Tutorial – Signup, Signin & Forgot Password with Better Auth, Prisma & Resend",
        channel: "Cand Dev",
        url: "https://www.youtube.com/watch?v=829nKH5FmCs",
        watch_range: "0:00–49:00 (verified)",
        watch_note:
          "Setup + UI + Better Auth/Prisma + signup/signin + forgot/reset + Resend",
        bonus_extra:
          "Blog + source repo; a self-contained project to build alongside.",
        published_date: "2025-10-01",
        views: "~33K",
        duration: "~59 min",
        language: "English",
        why_selected:
          "Focuses on the email-sending side: verification, password reset, and invitation-style transactional emails via Resend, with a full working signup/signin setup.",
        key_moments: [
          "Better Auth + Prisma + Resend setup",
          "Signup with email verification",
          "Signin session flow",
          "Forgot password / reset email",
          "Testing email delivery",
        ],
        quality_verified: "Verified: 33K views, Oct 2025. Recent, practical.",
      },
      {
        title:
          "Learn Next.js 16 with Project in 4 hours | Authentication, Authorization & RBAC Dashboards",
        channel: "Dipesh Malvia",
        url: "https://www.youtube.com/watch?v=b05ky3LdzKU",
        watch_range: "0:00–1:25:09 (verified)",
        watch_note:
          "Custom JWT + RBAC backend APIs; frontend role dashboards start at 2:32:18",
        bonus_extra:
          "React 19 useActionState, server/client components, extra E2E practice (1:25–3:35).",
        published_date: "2026-03-26",
        views: "~31K",
        duration: "~215 min",
        language: "English",
        why_selected:
          "A very recent (2026) full-course build implementing RBAC with admin/user/manager roles and protected dashboards — the RBAC + admin-protection half.",
        key_moments: [
          "Next.js 16 project setup",
          "Authentication & session",
          "Defining roles (admin/user/manager)",
          "RBAC dashboards & protected routes",
          "Server-side authorization",
        ],
        quality_verified: "Verified: 31K views, Mar 2026. Comprehensive.",
      },
    ],
  },
  {
    id: "s2e11",
    num: "11",
    title: "Deploying App to Production using AI (Vercel)",
    shortTitle: "Deploy to Production",
    overview:
      "Connecting GitHub to Vercel; environment variables; first deploy; debugging request-origin/CORS, MongoDB network access, and email delivery in production.",
    videos: [
      {
        title: "How To Deploy GitHub Project on Vercel (Step By Step)",
        channel: "KnowledgeBase",
        url: "https://www.youtube.com/watch?v=E8xaV6fiTaA",
        watch_range: "0:00–3:10 (verified)",
        watch_note: "Full short walkthrough: import, deploy, verify live URL",
        bonus_extra:
          "The deploy-and-verify section shows checking the live URL.",
        published_date: "2024-11-28",
        views: "~257K",
        duration: "~3 min",
        language: "English",
        why_selected:
          "A clear, zero-fluff walkthrough of the exact 'connect GitHub → import → deploy' flow, very high views, recent.",
        watch_range: "Entire video (0:00 – ~3:00)",
        key_moments: [
          "Import GitHub repo into Vercel",
          "Configure project & deploy",
          "Access live URL",
        ],
        quality_verified: "Verified from page; 2.7K likes, 257K views.",
      },
      {
        title: "Deploying Next.js to Vercel",
        channel: "Vercel (official)",
        url: "https://www.youtube.com/watch?v=AiiGjB2AxqA",
        watch_range: "2:05–5:44 (verified)",
        watch_note:
          "Skip the template start; watch push changes to GitHub + CLI methods",
        bonus_extra:
          "The Vercel CLI section (4:11) offers an alternative deploy path.",
        published_date: "2024-01-22",
        views: "~62K",
        duration: "5:44",
        language: "English",
        why_selected:
          "Official Vercel video covering all three deployment routes (template, git push, CLI) — authoritative and directly from the platform vendor.",
        watch_range: "Entire video (0:00 – 5:44)",
        key_moments: [
          "Deploying a Next.js template",
          "Pushing changes to GitHub",
          "Deploying with the Vercel CLI",
          "Conclusion",
        ],
        quality_verified:
          "Verified with chapters + transcript; official channel.",
      },
      {
        title: "This Fixes CORS",
        channel: "Colby Fayock",
        url: "https://www.youtube.com/watch?v=y4h2FArCMN0",
        watch_range: "2:20–~10:30 (verified)",
        watch_note:
          "Start at enabling CORS for a domain; skip the API scaffolding",
        bonus_extra:
          "Preflight OPTIONS (8:42) and production env vars (7:14) harden prod CORS.",
        published_date: "2024-06-13",
        views: "~13.7K",
        duration: "~13 min",
        language: "English",
        why_selected:
          "Directly targets the 'debugging a request-origin/CORS error in production' item — fixing CORS with response headers and preflight OPTIONS using Vercel Functions.",
        key_moments: [
          "Why CORS blocks requests",
          "Setting Access-Control-Allow-Origin",
          "Allowing multiple origins",
          "OPTIONS preflight endpoints",
          "Vercel Functions integration",
        ],
        quality_verified: "Verified from page meta; tutorial repo included.",
      },
    ],
  },
  {
    id: "s2e12",
    num: "12",
    title: "Setting up a Custom Domain Name",
    shortTitle: "Custom Domain",
    overview:
      "Buying a domain; connecting DNS to Vercel; updating the app URL; verifying the email domain in Resend (SPF/DKIM).",
    videos: [
      {
        title: "How to Add a Custom Domain on Vercel in 2025 (Updated)",
        channel: "Bryam Loaiza",
        url: "https://www.youtube.com/watch?v=k0cjBuQFFYA",
        watch_range: "0:57–6:06 (verified)",
        watch_note: "Add domain, DNS, www redirect, SSL verify; skip intro",
        bonus_extra:
          "www-redirect and SSL verification steps are worth keeping.",
        published_date: "2025-04-30",
        views: "~13K",
        duration: "~7 min",
        language: "English",
        why_selected:
          "Most recent, current-UI walkthrough of adding a custom domain to Vercel and configuring DNS records.",
        key_moments: [
          "Adding domain in Vercel settings",
          "A/CNAME DNS records",
          "Verifying & SSL provisioning",
          "Testing the final URL",
        ],
        quality_verified: "Verified from page; updated to 2025 Vercel UI.",
      },
      {
        title:
          "How to Create a Custom Domain & Host your Lovable Application using Vercel and Namecheap",
        channel: "The Code Angle",
        url: "https://www.youtube.com/watch?v=zqKt32Ql09g",
        watch_range: "1:36–14:40 (verified)",
        watch_note:
          "Namecheap purchase/DNS, Vercel, records, test pipeline; skip intro",
        bonus_extra:
          "Test-the-deployment-pipeline segment + the DNS-propagation gotcha.",
        published_date: "2025-01-06",
        views: "~14.6K",
        duration: "14:49",
        language: "English",
        why_selected:
          "Shows the full path: buying a domain (Namecheap), configuring it as the app URL, adding name records, connecting to Vercel, then testing the pipeline.",
        key_moments: [
          "Setting up custom domain on Namecheap",
          "Configuring hosting on Vercel",
          "Setting up DNS name records",
          "Testing the deployment pipeline",
        ],
        quality_verified: "Verified with explicit chapters + description.",
      },
      {
        title: "How to Verify a Domain in Resend",
        channel: "Resend (official)",
        url: "https://www.youtube.com/watch?v=CF6gRy-9_LE",
        watch_range: "0:00–4:12 (approx)",
        watch_note:
          "Official Resend domain verification: add domain, DKIM/SPF/DMARC records, troubleshooting",
        bonus_extra:
          "Use a subdomain to protect reputation; Resend dns.email check tool.",
        published_date: "2026-01-27",
        views: "~22K",
        duration: "4:12",
        language: "English",
        why_selected:
          "Official Resend walkthrough of the one-time domain verification needed to send email — add your domain and configure DKIM/SPF (and optional DMARC) DNS records. Directly fills the 'verifying the email domain in Resend' requirement (replaces an older, now-unavailable video).",
        key_moments: [
          "Adding your domain",
          "Configuring DKIM records",
          "Setting up SPF records",
          "Implementing DMARC",
          "Verification & troubleshooting",
        ],
        quality_verified:
          "Verified: official Resend channel, Jan 2026, ~22K views.",
      },
    ],
  },
  {
    id: "s2e13",
    num: "13",
    title: "Building User Dashboard and Managing Events",
    shortTitle: "Dashboard & Events",
    overview:
      "Building a user/event dashboard; wedding events CRUD; testing and debugging event creation.",
    videos: [
      {
        title:
          "Next.js Full-Stack School Management App Full Tutorial | Role Based School Dashboard Project",
        channel: "Lama Dev",
        url: "https://www.youtube.com/watch?v=6sfiAyKy8Jo",
        watch_range: "0:00–end (approx)",
        watch_note:
          "Long role-based admin dashboard + CRUD; no chapters so scan manually",
        bonus_extra:
          "Comment fix: await sessionClaims in clerkMiddleware for route protection.",
        published_date: "2024-09-20",
        views: "~477K",
        duration: "~6h12m",
        language: "English",
        why_selected:
          "The closest structural match to 'user dashboard + CRUD for entities': builds a full admin dashboard with create/update/delete via server actions, data lists, search/pagination, and role-based access.",
        key_moments: [
          "Database schema & relationships",
          "Next.js Prisma data fetching",
          "Search/filter",
          "CRUD with server actions",
          "Role-based route protection",
          "Deployment",
        ],
        quality_verified:
          "Verified with full chapter list + transcript (10K+ likes, ~477K views).",
      },
      {
        title: "MERN Stack Tutorial with Deployment – Beginner's Course",
        channel: "freeCodeCamp.org",
        url: "https://www.youtube.com/watch?v=O3BUHwfHf84",
        watch_range: "19:06–56:26 (verified)",
        watch_note: "Product model + REST CRUD API construction block",
        bonus_extra:
          "Detailed Deployment chapter (2:00:30) references Vercel deploy.",
        published_date: "2024-09-04",
        views: "~541K",
        duration: "~2h40m",
        language: "English",
        why_selected:
          "Builds a full-stack app from server setup through API and frontend, then deploys — teaches the CRUD patterns and the debugging loop. Canonical freeCodeCamp pedagogy.",
        key_moments: [
          "Server setup",
          "MongoDB setup",
          "Creating a model",
          "Building the API (CRUD)",
          "Building the frontend",
          "Detailed deployment",
        ],
        quality_verified: "Verified with chapters (541K views).",
      },
      {
        title: "MERN Stack Tutorial: Learn MongoDB, Express, React, Node.js",
        channel: "Austin Davis",
        url: "https://www.youtube.com/watch?v=Jcs_2jNPgtE",
        watch_range: "41:55–1:04:36 (verified)",
        watch_note: "Full CRUD: retrieve all/one, create, update, delete",
        bonus_extra:
          "Express Explained (37:06) is an optional lightweight primer.",
        published_date: "2024-07-26",
        views: "~38.6K",
        duration: "~6h",
        language: "English",
        why_selected:
          "Explicit CRUD section plus frontend API wiring — ideal for implementing events CRUD; includes an error-fix segment and image-upload that reinforce debugging.",
        key_moments: [
          "MongoDB setup & connecting",
          "Express & REST API",
          "CRUD operations",
          "Frontend API functions",
          "Dynamic routing",
          "Error fix / image upload",
        ],
        quality_verified: "Verified with chapters.",
      },
    ],
  },
  {
    id: "s2e14",
    num: "14",
    title: "Building Task Management, Invites and RSVP",
    shortTitle: "Tasks, Invites & RSVP",
    overview:
      "Task management; guest management; assigning guests to events; guest invitations and RSVP flow via email; testing and deploying.",
    videos: [
      {
        title:
          "Build and Deploy a React Admin Dashboard With Real time Data, Charts, Events, Kanban, CRM, and More",
        channel: "JavaScript Mastery",
        url: "https://www.youtube.com/watch?v=6a3Dz8gwjdg",
        watch_range: "2:04:17–3:09:00 (verified)",
        watch_note:
          "Build task board, drag-and-drop, edit, deployment conclusion",
        bonus_extra:
          "Real-time sync + Kanban drag/drop go beyond a minimal task manager.",
        published_date: "2024-01-19",
        views: "~738K",
        duration: "~3h09m",
        language: "English",
        why_selected:
          "Directly covers the task-management half: a Kanban task board with add/edit/drag-drop, plus event/company CRUD with a dashboard.",
        key_moments: [
          "Company management (CRUD)",
          "Building task board (Kanban)",
          "Task drag & drop",
          "Task editing",
          "Deployment",
        ],
        quality_verified: "Verified with chapters (738K views).",
      },
      {
        title: "React Email with Resend (Complete Tutorial)",
        channel: "Cosden Solutions",
        url: "https://www.youtube.com/watch?v=btZII7TXlhk",
        watch_range: "8:58–~22:00 (verified)",
        watch_note:
          "Integrate Resend, configure keys, send test emails, personalize",
        bonus_extra: "Personalizing emails (19:17) suits RSVP/invite content.",
        published_date: "2024-04-16",
        views: "~49K",
        duration: "~24 min",
        language: "English",
        why_selected:
          "The RSVP/invitation email-flow portion: building custom transactional email templates and sending them via Resend.",
        key_moments: [
          "Building a custom email template with React Email",
          "Sending via Resend API",
          "Dynamic recipient data",
          "Testing in production",
        ],
        quality_verified: "Verified from page meta/chapters.",
      },
      {
        title: "Create & Send Custom Emails with React Email & Resend",
        channel: "Colby Fayock",
        url: "https://www.youtube.com/watch?v=D4pS4b9-DgA",
        watch_range: "2:11–~15:00 (verified)",
        watch_note:
          "Design template, configure Resend API, dynamic content, form-test",
        bonus_extra:
          "Form Integration and Testing (12:24) is reusable as a send-invite endpoint pattern.",
        published_date: "2023-06-14",
        views: "~80K",
        duration: "14:33",
        language: "English",
        why_selected:
          "A strong, high-view take on the same Resend + React Email send flow inside Next.js (API route + template + send) — a second angle on invitations and debugging delivery.",
        key_moments: [
          "Setting up React Email in Next.js",
          "Creating an email template",
          "Setting up an API route",
          "Using Resend to send",
          "Testing delivery",
        ],
        quality_verified: "Verified from description/chapters (80K views).",
      },
    ],
  },
  {
    id: "s2e15",
    num: "15",
    title: "Building Photo Upload & Gallery Feature (Cloudflare R2)",
    shortTitle: "Photo Upload & Gallery",
    overview:
      "Planning a photo gallery; setting up Cloudflare R2 object storage; configuring buckets/credentials (with AI); building upload/display; testing uploads/storage.",
    videos: [
      {
        title: "How to upload images to CloudFlare R2 in Next.js",
        channel: "Web Dev Cody",
        url: "https://www.youtube.com/watch?v=ZPw0jrwfAeA",
        watch_range: "0:00–~6:00 (verified)",
        watch_note: "Form, API, R2 storage in one pass; watch all",
        bonus_extra:
          "Comments: use presigned URLs for large files (Vercel body limits).",
        published_date: "2024-05-18",
        views: "~19.8K",
        duration: "5:19",
        language: "English",
        why_selected:
          "A direct, small Next.js + Cloudflare R2 image-upload implementation — exact match for the upload/display and testing parts. Concise and practical.",
        key_moments: [
          "Setting up R2 bucket credentials",
          "Next.js API route for upload",
          "Uploading image to R2",
          "Displaying the stored image",
        ],
        quality_verified: "Verified from page meta.",
      },
      {
        title:
          "R2 - Getting started with R2 / R2 - Public Buckets (official series)",
        channel: "Cloudflare Developers (official)",
        url: "https://www.youtube.com/watch?v=TIp5sUZO4Uo",
        watch_range: "1:40–~5:00 (verified)",
        watch_note: "Bucket configuration + use cases; skip the intro",
        bonus_extra:
          "Public Buckets companion lets a gallery render via direct URLs.",
        published_date: "2025-06-10",
        views: "~8.6K / 4.7K",
        duration: "5:07 / 3:54",
        language: "English",
        why_selected:
          "Official Cloudflare videos for the foundation: creating buckets, generating API tokens/credentials, and making buckets public so the gallery can display images.",
        key_moments: [
          "Creating your first R2 bucket",
          "Uploading an object",
          "Configuring S3 API credentials/tokens",
          "Making bucket public",
        ],
        quality_verified:
          "Verified from official Cloudflare Developers channel. Public Buckets: https://www.youtube.com/watch?v=B1-seilmzY8",
      },
      {
        title: "Upload Files To CloudFlare R2 using Nextjs",
        channel: "The Fullstack Project",
        url: "https://www.youtube.com/watch?v=t8b3si507pg",
        watch_range: "0:42–~7:00 (verified)",
        watch_note:
          "Create bucket, API tokens, env, S3 client, upload; skip account intro",
        bonus_extra:
          "API-token generation and env config are reusable for any R2 integration.",
        published_date: "2024-07-25",
        views: "—",
        duration: "n/a",
        language: "English",
        why_selected:
          "A direct, on-topic Next.js + Cloudflare R2 upload tutorial — covers the R2 bucket setup and the upload flow the lesson builds (a practical, verified replacement for the earlier unverifiable pick).",
        key_moments: [
          "Cloudflare R2 object storage setup",
          "Next.js upload route",
          "Uploading files to R2",
          "Displaying stored files",
        ],
        quality_verified:
          "Verified via YouTube oEmbed (title + channel 'The Fullstack Project'). Direct match to the lesson's R2 upload/display goal.",
      },
    ],
  },
];

// ============ Season 3 — Building AI Applications (verified) ============
const SEASON3 = [
  {
    id: "s3e1",
    num: "01",
    title: "Project Introduction",
    shortTitle: "Project Introduction",
    overview:
      "What building AI-powered products means; defining an AI video generator product; planning a creator dashboard + Instagram integration; envisioning full automation.",
    videos: [
      {
        title: "AI Engineering Full Course - Build and Deploy a Real AI App",
        channel: "Dave Ebbelaar",
        url: "https://www.youtube.com/watch?v=XzjSx7u9mGw",
        watch_range: "0:00–6:57 (verified)",
        watch_note:
          "Intro + project setup chapter; the rest dives into Gmail plumbing for later lessons",
        bonus_extra:
          "Rest of the 3h course: Gmail API (20:37–36:23) and AI pipeline (1:23:21–1:55:31) are useful later.",
        published_date: "2026-10-30",
        views: "≈236K",
        duration: "3h 10m",
        language: "English",
        why_selected:
          "Takes 'building an AI-powered product' the full distance — project setup → AI pipeline (poller, database, knowledge base, evals) → Docker deployment — modeling exactly what Season 3 does for an AI video generator.",
        key_moments: [
          "Project setup",
          "Poller + database",
          "Knowledge base",
          "AI pipeline",
          "Evals",
          "Deploy with Docker",
        ],
        quality_verified:
          "Verified on watch page (236K views, fully chaptered).",
      },
      {
        title: "Agentic AI - Complete Course for Beginners",
        channel: "freeCodeCamp.org",
        url: "https://www.youtube.com/watch?v=Zy7EXDONlTY",
        watch_range: "0:00–8:33 (verified)",
        watch_note:
          "Only the Introduction and Planning chapter maps to project intro",
        bonus_extra:
          "Full 22h LangChain course; single-agent (3:27:08) and multi-agent (4:49:37) chapters help Ep6.",
        published_date: "2026-07-30",
        views: "≈755K",
        duration: "24h 16m",
        language: "English",
        why_selected:
          "Best free match for the 'envisioning full automation' half — building multi-agent systems and automated workflows (LangChain/LangGraph), including memory, RAG, and deployment.",
        key_moments: [
          "Agentic fundamentals",
          "LangGraph workflows",
          "Chat memory",
          "RAG",
          "Human-in-the-loop",
          "Deploy to AWS/Render",
        ],
        quality_verified: "Verified on watch page (755K views).",
      },
      {
        title:
          "How I Built a Text to Video AI App ðŸŽ¬ | Full Project Breakdown",
        channel: "AR BrainCode",
        url: "https://www.youtube.com/watch?v=jjGLO9HpXew",
        watch_range: "0:00–end (~13–15min) (approx)",
        watch_note: "Whole breakdown of a text-to-video app (the same product)",
        bonus_extra:
          "Tools/stack and encountered-problems sections preview Ep4/Ep5.",
        published_date: "2026-03-30",
        views: "≈13.7K",
        duration: "17m 40s",
        language: "English",
        why_selected:
          "The single most on-topic free video — literally builds a text-to-video AI app and breaks down the idea, stack, and prompt-to-video generation flow. Ideal for defining an AI video generator.",
        key_moments: [
          "Concept/idea",
          "Tooling & stack",
          "Prompt-to-video flow",
          "Project walkthrough",
        ],
        quality_verified:
          "Verified on watch page (2026). Niche but directly on-topic.",
      },
    ],
  },
  {
    id: "s3e2",
    num: "02",
    title: "Ideation and Feature Planning",
    shortTitle: "Ideation & Feature Planning",
    overview:
      "AI-assisted product planning; turning an idea into a clear brief; reviewing audience/core features; simplifying a workflow; exploring the AI video-generation stack; creating an initial PRD and planning an AI development workflow.",
    videos: [
      {
        title:
          "AI Product Management - Complete Course - 3.5 hours - Masterclass",
        channel: "HelloPM",
        url: "https://www.youtube.com/watch?v=KjYCEiBTHFo",
        watch_range: "44:16–1:13:27 (verified)",
        watch_note:
          "Value chain, case study, market opportunity, UX, feasibility, growth",
        bonus_extra: "LLM groundwork chapters (2:07–38:41) give a fast primer.",
        published_date: "2025-11-04",
        views: "≈1.18M",
        duration: "3h 32m",
        language: "English",
        why_selected:
          "The definitive free course for AI-assisted product planning: turns an idea into a brief, defines core features, covers the AI product value chain, and uses a real case study — directly the 'initial PRD + audience/core features' skills.",
        key_moments: [
          "AI product management intro",
          "Gen AI revolution",
          "LLM fundamentals",
          "AI product value chain",
          "AI note-takers case study",
          "Market opportunity",
        ],
        quality_verified:
          "Verified on watch page (1.18M views, fully chaptered).",
      },
      {
        title: "Become an AI Builder in 2026 (Full 5 Hour Free Masterclass)",
        channel: "HelloPM",
        url: "https://www.youtube.com/watch?v=kyzazJm7U7c",
        watch_range: "22:27–28:40 AND 3:27:38–3:52:01 (verified)",
        watch_note:
          "Use-case brainstorm + POWER framework (possibilities, opportunities, workflow, engineering, reflect)",
        bonus_extra:
          "Day-1 LLM basics (40:40–1:21:24) and Day-3 build (4:00:51–5:24:13).",
        published_date: "2026-07-13",
        views: "≈34K",
        duration: "5h 25m",
        language: "English",
        why_selected:
          "Focuses on planning an AI development workflow — a sprint roadmap, learning GenAI, and a practical mental model for building with LLMs — the 'exploring the AI stack + planning an AI dev workflow' part.",
        key_moments: [
          "Three-day sprint roadmap",
          "LLM fundamentals",
          "Pretraining & RLHF",
          "UTG mental model",
        ],
        quality_verified: "Verified on watch page (2026, fully chaptered).",
      },
      {
        title: "How I Plan My Coding Projects - 9 Steps",
        channel: "Tech With Tim",
        url: "https://www.youtube.com/watch?v=AGWyx96lP8U",
        watch_range: "1:01–9:14 (verified)",
        watch_note:
          "Steps 1-6: goals, user stories, data models, MVP, wireframe, scope",
        bonus_extra:
          "Steps 7-9 (10:27–end) cover architecture/stack/dev process.",
        published_date: "2025-06-06",
        views: "≈158K",
        duration: "17m 17s",
        language: "English",
        why_selected:
          "A clean treatment of simplifying a workflow before coding — breaking a project into steps, narrowing scope, structuring the build. Complements the PRD-heavy picks for the hands-on planning side.",
        key_moments: [
          "Step-by-step planning process (9 steps)",
          "Narrowing scope",
          "Structuring the build",
        ],
        quality_verified: "Verified on watch page (158K views).",
      },
    ],
  },
  {
    id: "s3e3",
    num: "03",
    title: "Building PRD and Pipeline Strategy",
    shortTitle: "PRD & Pipeline Strategy",
    overview:
      "Writing/refining a PRD; scope refinement and technical decisions; product naming; validating a video pipeline before the dashboard; pipeline architecture and prototype plan; planning pipeline stages/configuration/testing.",
    videos: [
      {
        title:
          "How to Write a Product Requirements Document - Create PRD | Free Notion Template",
        channel: "HelloPM",
        url: "https://www.youtube.com/watch?v=JJzODsXsCt0",
        watch_range: "0:05–end (~11min) (verified)",
        watch_note:
          "Whole PRD walkthrough: definition, structure, users, flow, template",
        bonus_extra:
          "Examples/Templates (8:10–end) + the free Notion template.",
        published_date: "2023-09-18",
        views: "≈97K",
        duration: "8m 33s",
        language: "English",
        why_selected:
          "A short, practical walkthrough of writing and refining a PRD with a free Notion template — the core skill of this lesson.",
        key_moments: [
          "What a PRD is",
          "Key sections",
          "Writing requirements",
          "Notion template demo",
          "Refining the PRD",
        ],
        quality_verified: "Verified on watch page (97K views, PM educator).",
      },
      {
        title:
          "End-to-End RAG Pipeline: 9 Types, 3 Use Cases, Decision Tree + LLM Wiki & Vectorless RAG",
        channel: "Dr. Maryam Miradi",
        url: "https://www.youtube.com/watch?v=Hn38fv4tNE4",
        watch_range: "1:47–end (~28min) (verified)",
        watch_note:
          "Production RAG pipeline, use cases, approaches, decision framework, evaluation; skip intro",
        bonus_extra:
          "The 9 modern RAG approaches taxonomy is a reusable reference.",
        published_date: "2026-10-11",
        views: "≈14.6K",
        duration: "27m 15s",
        language: "English",
        why_selected:
          "Best recent free match for pipeline architecture and planning pipeline stages/config/testing — walks a production AI pipeline end-to-end with a decision framework and evaluation.",
        key_moments: [
          "Production RAG pipeline",
          "RAG approaches & decision framework",
          "Retrieval control & evaluation",
        ],
        quality_verified: "Verified on watch page (2026, fully chaptered).",
      },
      {
        title: "How to Build an MVP in the AI Coding Era",
        channel: "Dalton + Michael",
        url: "https://www.youtube.com/watch?v=rQtrzBcf_Us",
        watch_range: "0:00–end (~12min) (verified)",
        watch_note:
          "Whole MVP-in-AI-coding video: feature creep, user requests, engagement, advantages",
        bonus_extra:
          "What-not-to-build framing complements Tech With Tim planning.",
        published_date: "2026-05-18",
        views: "≈60K",
        duration: "12m 22s",
        language: "English",
        why_selected:
          "Matches 'validate the pipeline before the dashboard / prototype plan / scope refinement' — scoping a thin first slice, avoiding feature creep, deciding what to build first.",
        key_moments: [
          "The new MVP reality",
          "Avoiding feature creep",
          "Scoping the first slice",
          "Competitive advantage",
        ],
        quality_verified: "Verified on watch page (60K views).",
      },
    ],
  },
  {
    id: "s3e4",
    num: "04",
    title: "Building Audio and Video Generation Pipeline",
    shortTitle: "Audio & Video Pipeline",
    overview:
      "Local video pipeline prototype; ElevenLabs TTS narration voices; configuring Gemini + ElevenLabs API keys; troubleshooting credentials/voice access; generating a first narrated video; testing with multiple explainer videos; understanding how the video pipeline works.",
    videos: [
      {
        title:
          "How to make AI Voiceovers that sound Human (2025 ElevenLabs Text to Speech Tutorial)",
        channel: "ElevenLabs (official)",
        url: "https://www.youtube.com/watch?v=Vs6vJwmJL0Y",
        watch_range: "0:00–end (~9–10min) (verified)",
        watch_note:
          "Whole TTS flow: model choice, settings, expressive tags, custom voice",
        bonus_extra:
          "Audio tags/voice design generalize; the video uses v3, v4 has since shipped.",
        published_date: "2025-07-20",
        views: "≈137K",
        duration: "~8 min",
        language: "English",
        why_selected:
          "Official ElevenLabs tutorial — the best authority on picking TTS narration voices (model choice, customizing output, designing custom voices). Directly matches the voice-selection step.",
        key_moments: [
          "Choosing AI voice models",
          "Customizing voice output",
          "Expressive audio tags",
          "Designing custom voices",
          "Download/share audio",
        ],
        quality_verified:
          "Verified via page + chapters (137K views, official).",
      },
      {
        title: "Gemini API with Python - Getting Started Tutorial",
        channel: "Patrick Loeber",
        url: "https://www.youtube.com/watch?v=qfWpPEgea2A",
        watch_range: "0:00–end (~12min) (verified)",
        watch_note: "SDK setup, prompts, chat, multimodal, thinking modes",
        bonus_extra:
          "Multimodal chapter (7:08) is relevant if using image/audio understanding.",
        published_date: "2025-06-09",
        views: "≈54K",
        duration: "~12 min",
        language: "English",
        why_selected:
          "Covers exactly the 'configuring Gemini API key' part — getting a key from Google AI Studio, storing it, and making first generate_content calls incl. multimodal.",
        key_moments: [
          "Google AI Studio + Python SDK",
          "Getting a Gemini API key",
          "Sending prompts",
          "Chats",
          "Multimodal",
          "Thinking models",
        ],
        quality_verified: "Verified via transcript (54K views).",
      },
      {
        title:
          "Build AI Short Video Generator Using NextJs, React, Tailwind, Convex | Full Stack SaaS App",
        channel: "TubeGuruji",
        url: "https://www.youtube.com/watch?v=uBgFPmieR6M",
        watch_range: "3:04:42–5:58:34 (verified)",
        watch_note: "Audio MP3, captions, images, Remotion setup/render/deploy",
        bonus_extra:
          "Earlier auth/backend/dashboard sections map to Ep5/Ep6; the whole build is a reference implementation.",
        published_date: "2025-02-17",
        views: "≈43K",
        duration: "~6 hr",
        language: "English",
        why_selected:
          "The best popular match for the 'video generation pipeline' and 'how the pipeline works' — builds a real AI short-video SaaS end-to-end: auth, AI image+caption generation, MP3 audio, and Remotion rendering (TTS→images→video).",
        key_moments: [
          "Authentication",
          "Audio MP3 generate",
          "Generate captions",
          "Generate AI images",
          "Remotion setup",
          "Render video",
          "Deploy",
        ],
        quality_verified:
          "Verified via page + chapters (43K views). Uses Convex/Remotion rather than Gemini/ElevenLabs but closest strong pipeline match.",
      },
    ],
  },
  {
    id: "s3e5",
    num: "05",
    title: "System Architecture, API and DB Design Documentation",
    shortTitle: "System/API/DB Design",
    overview:
      "Planning the app around the video pipeline; video generation architecture; reviewing system design and AI capabilities; creating API + database documentation; UI design + brand in Google Stitch; refining visual style; finalizing theme and screens.",
    videos: [
      {
        title:
          "You Can Learn AI Agent System Design In 19 Min | RAG, Vector Database, Evals, Function Calling",
        channel: "Sean's AI Stories",
        url: "https://www.youtube.com/watch?v=CyLYY_xb5bQ",
        watch_range: "0:00–end (~19min) (verified)",
        watch_note:
          "Whole agent system design: problem, DB, vector DB, routing, RAG, evals",
        bonus_extra:
          "Agents vs deterministic workflows (11:24) and evaluation (17:10).",
        published_date: "2025-08-25",
        views: "≈32K",
        duration: "~19 min",
        language: "English",
        why_selected:
          "The most on-target free video for 'system architecture / AI capabilities' for an AI app — designs a full-stack AI system: backend, database choice, agent routing, RAG/vector DB, function calling, security, observability.",
        key_moments: [
          "Backend & database",
          "Vector vs relational DB",
          "AI agent system design",
          "Function calling",
          "RAG + vector DB",
          "Observability & evals",
        ],
        quality_verified: "Verified via chapters (32K views).",
      },
      {
        title:
          "How to Design APIs Like a Senior Engineer (REST, GraphQL, Auth, Security)",
        channel: "Hayk Simonyan",
        url: "https://www.youtube.com/watch?v=7iHl71nt49o",
        watch_range: "35:21–1:14:48 (verified)",
        watch_note: "RESTful design, GraphQL, auth, authorization, security",
        bonus_extra:
          "Fundamentals (0:56) and protocols (18:17) chapters for theory.",
        published_date: "2025-08-25",
        views: "≈620K",
        duration: "1h 23m",
        language: "English",
        why_selected:
          "Excellent, very popular match for 'creating API documentation' — REST/GraphQL, auth, and security with senior-engineer standards.",
        key_moments: [
          "API design fundamentals",
          "Protocols",
          "RESTful design",
          "GraphQL",
          "Authentication",
          "Authorization",
          "Security",
        ],
        quality_verified: "Verified via chapters (620K views).",
      },
      {
        title:
          "System Design Explained: APIs, Databases, Caching, CDNs, Load Balancing & Production Infra",
        channel: "Hayk Simonyan",
        url: "https://www.youtube.com/watch?v=adOkTjIIDnk",
        watch_range: "6:35–47:20 (verified)",
        watch_note:
          "Databases, scaling, load balancing, health checks, SPOF, API design",
        bonus_extra:
          "RESTful (1:04:25) through Security (1:41:19) for API depth.",
        published_date: "2025-11-04",
        views: "≈716K",
        duration: "2h 04m",
        language: "English",
        why_selected:
          "Covers the full system-design documentation surface in one authoritative video — DB choice, API design, scaling, CDN/caching — matching 'reviewing system design + API and database documentation'.",
        key_moments: [
          "Single server setup",
          "Databases: SQL/NoSQL/Graph",
          "Scaling & load balancing",
          "API design",
          "Authentication",
          "Security",
        ],
        quality_verified: "Verified via chapters (716K views).",
      },
    ],
  },
  {
    id: "s3e6",
    num: "06",
    title: "UI Design & Setting up Agents and Project",
    shortTitle: "UI Design & Agents Setup",
    overview:
      "Reviewing generated UI screens; planning development/tracking; reviewing project scaffold and AI's role in coding; connecting GitHub + commit workflow; building database/auth foundations; setting up code review and QA agents.",
    videos: [
      {
        title: "Demo: end-to-end agentic development with GitHub Copilot",
        channel: "GitHub (official)",
        url: "https://www.youtube.com/watch?v=onVn-lnHZ9s",
        watch_range: "0:00–end (~5–6min) (verified)",
        watch_note:
          "Whole agentic demo: environment, agent mode, instruction files, commits/PRs, review",
        bonus_extra:
          "Instruction-file and reviewing-work habits carry into any agent build.",
        published_date: "2025-08-26",
        views: "≈87K",
        duration: "~5 min",
        language: "English",
        why_selected:
          "Official GitHub demo tying together the lesson's agent-setup themes — the coding agent spins up an environment, generates code from an issue, writes commits/PRs, and lets you review its work.",
        key_moments: [
          "Setting up environments",
          "Prioritizing work",
          "Generating code",
          "Agent mode",
          "Fixing tests",
          "Commits & PRs",
          "Reviewing agent work",
        ],
        quality_verified: "Verified via chapters (87K views, official).",
      },
      {
        title: "How to Vibe Code with AI in 2025 ft. TRAE IDE",
        channel: "CodeWithHarry",
        url: "https://www.youtube.com/watch?v=XHKhxN6nkz8",
        watch_range: "0:00–end (approx)",
        watch_note: "Whole vibe-coding workflow in TRAE IDE",
        bonus_extra: "Emphasis on not over-delegating and keeping control.",
        published_date: "2025-09-06",
        views: "≈168K",
        duration: "~37 min",
        language: "Hindi",
        why_selected:
          "Top Hindi-language match for 'AI's role in coding' and 'project scaffold' — scaffolds and builds a real app with an AI coding agent (control/review), covering prompts, debugging, and structuring.",
        key_moments: [
          "TRAE AI IDE intro",
          "Setting up the agent",
          "Scaffolding + prompts",
          "Iterating/debugging",
          "Reviewing & shipping",
        ],
        quality_verified: "Verified via page + transcript (168K views).",
      },
      {
        title:
          "I've done over 10,000 prompts - 44-min tutorial on how to generate UI",
        channel: "DesignCode",
        url: "https://www.youtube.com/watch?v=M-uUFLU9IFU",
        watch_range: "0:00–44:00 (core 0:58–31:00) (verified)",
        watch_note: "Prompting/styling/typography window is the practical core",
        bonus_extra:
          "Advanced prompting (37:00) and open-source libraries (31:00).",
        published_date: "2025-05-21",
        views: "≈183K",
        duration: "~44 min",
        language: "English",
        why_selected:
          "Best match for 'reviewing generated UI screens / UI design' — prompt-driven UI generation: styling, typography, shadows, animations, refining polished screen designs.",
        key_moments: [
          "Prompting essentials",
          "Styling",
          "Shadows for professional UI",
          "Typography",
          "Animations",
          "Advanced prompting",
        ],
        quality_verified: "Verified via chapters (183K views).",
      },
    ],
  },
  {
    id: "s3e7",
    num: "07",
    title: "Building the Portal using our AI Dev Workflow",
    shortTitle: "Portal with AI Dev Workflow",
    overview:
      "Sign-in flow; fixing issues via code review/QA; personal projects + video library; idea drafts/autosave/idea workspace; AI brainstorming + voice previews; debugging Gemini responses/failure handling; storyboard generation workflow; testing idea-to-storyboard journey; validation/retry issues.",
    videos: [
      {
        title: "Master the Gemini API: A Node.js tutorial with real examples",
        channel: "Google for Developers",
        url: "https://www.youtube.com/watch?v=Z8F6FvMrN4o",
        watch_range: "0:00–21:00 (approx)",
        watch_note:
          "Covers SDK/API-key setup through multiturn + streaming (used in both Ep7 and Ep12)",
        bonus_extra:
          "Multiturn (12:00) and streaming (17:00) are especially useful for chat/agent apps.",
        published_date: "2024-03-28",
        views: "≈73K",
        duration: "20:37",
        language: "English",
        why_selected:
          "Official Google tutorial covering the core skill — getting a Gemini API key, SDK init, Gemini Pro/Vision calls, multi-turn conversations, streaming, with error handling. Maps to 'debugging Gemini responses / storyboard generation'.",
        key_moments: [
          "Getting your API key",
          "SDK initialization",
          "Gemini Pro/Vision examples",
          "Multi-turn conversations",
          "Streaming",
        ],
        quality_verified: "Verified on official Google channel (8 chapters).",
      },
      {
        title: "Google Gemini AI Course for Beginners",
        channel: "freeCodeCamp.org",
        url: "https://www.youtube.com/watch?v=DJtX3S7qx2s",
        watch_range: "12:10–46:00 (approx)",
        watch_note:
          "Hands-on API/chat/embedding + Code Buddy project; skip the theory-first 12 min",
        bonus_extra:
          "Build an AI Code Buddy (38:51–end); text-to-embedding for semantic search.",
        published_date: "2024",
        views: "≈261K",
        duration: "1:19:00",
        language: "English",
        why_selected:
          "Builds from LLM fundamentals through API key, model init, text-to-text/chat, and an 'AI Code Buddy' — the best single resource for 'AI brainstorming + storyboard generation workflow'.",
        key_moments: [
          "What is Gemini/LLMs",
          "Getting your API key",
          "Initializing the model",
          "Text-to-text/chat",
          "Build an AI Code Buddy",
        ],
        quality_verified: "Verified on freeCodeCamp (12 chapters).",
      },
      {
        title:
          "AI-Assisted Coding Tutorial – OpenClaw, GitHub Copilot, Claude Code, CodeRabbit, Gemini CLI",
        channel: "freeCodeCamp.org",
        url: "https://www.youtube.com/watch?v=wlpBCazAY9Q",
        watch_range: "6:57–1:16:13 (verified)",
        watch_note:
          "Copilot setup, agentic REST build, CodeRabbit, Claude/Gemini CLI, OpenClaw, MCP",
        bonus_extra:
          "MCP (1:08:27) and OpenClaw (57:01–1:03:33) are the highest-value additions.",
        published_date: "2026",
        views: "≈340K",
        duration: "1:25:26",
        language: "English",
        why_selected:
          "Directly matches 'AI Dev Workflow' and 'fixing issues via code review/QA' — agentic terminal AI, automated code reviews with CodeRabbit, MCP, and QA/security essentials.",
        key_moments: [
          "Tokens, context, hallucinations",
          "Agent Mode: build a REST API",
          "Automated code reviews (CodeRabbit)",
          "Claude Code vs Gemini CLI",
          "OpenClaw",
          "MCP",
        ],
        quality_verified: "Verified on freeCodeCamp (28 chapters).",
      },
    ],
  },
  {
    id: "s3e8",
    num: "08",
    title: "Setting up Live MongoDB Atlas and Cloudflare R2 Connection",
    shortTitle: "MongoDB Atlas + R2",
    overview:
      "Storyboard text editing + conflict handling; conversational storyboard revisions; storyboard approval; private media storage; connecting MongoDB Atlas; Cloudflare R2 storage/access; verifying connections; generation job orchestration and hosted rendering.",
    videos: [
      {
        title:
          "MongoDB Atlas Tutorial: Deploying Your Database to the Cloud (Step-by-Step Tutorial) | Part #95",
        channel: "procademy",
        url: "https://www.youtube.com/watch?v=HtkjlXIIejg",
        watch_range: "0:00–14:10 (verified)",
        watch_note:
          "Whole Atlas deploy: cluster, users, whitelist, connection string, Compass verify",
        bonus_extra:
          "Cloud DB creation (12:30) + a security warning about 0.0.0.0/0.",
        published_date: "2026",
        views: "≈2.6K",
        duration: "15:31",
        language: "English",
        why_selected:
          "Closest free match to the MongoDB half: creating an Atlas account, deploying a free-tier cluster, database users, network whitelisting, connection string, and verifying the cloud connection in Compass — the exact 'verifying connections' step.",
        key_moments: [
          "Creating Atlas account",
          "Deploying cluster",
          "Users & passwords",
          "Network whitelisting",
          "Connection string",
          "Verify in Compass",
        ],
        quality_verified: "Verified on procademy (10 chapters).",
      },
      {
        title: "Getting started with R2",
        channel: "Cloudflare Developers",
        url: "https://www.youtube.com/watch?v=TIp5sUZO4Uo",
        watch_range: "1:40–~5:00 (verified)",
        watch_note: "Bucket configuration + use cases; skip the intro",
        bonus_extra:
          "Public Buckets companion lets a gallery render via direct URLs.",
        published_date: "2025",
        views: "≈15K",
        duration: "5:07",
        language: "English",
        why_selected:
          "Official Cloudflare video covering the R2 storage/access part — what R2 is, configuring buckets, practical object-storage use cases.",
        key_moments: [
          "Configuring R2 buckets",
          "Practical applications",
          "Object storage for files/media",
        ],
        quality_verified: "Verified on official Cloudflare Developers channel.",
      },
      {
        title: "MongoDB Crash Course 2026 (with Handbook)",
        channel: "CodeWithHarry",
        url: "https://www.youtube.com/watch?v=M1dKYQ7GsTg",
        watch_range: "44:42–1:08:48 (verified)",
        watch_note: "Atlas setup, aggregation pipeline, indexes, conclusion",
        bonus_extra: "CRUD fundamentals (5:32–44:42) as a free supplement.",
        published_date: "2025",
        views: "≈615K",
        duration: "1:09:10",
        language: "Hindi",
        why_selected:
          "High-traffic Hindi option covering MongoDB from install through CRUD and including a 'Remote Database and MongoDB Atlas' chapter — great for Hindi learners needing fundamentals + Atlas.",
        key_moments: [
          "Installation",
          "CRUD operations",
          "MongoDB shell",
          "Remote database & MongoDB Atlas",
        ],
        quality_verified: "Verified on CodeWithHarry (615K views).",
      },
    ],
  },
  {
    id: "s3e9",
    num: "09",
    title: "Building Video, Audio Narration and Caption Pipeline",
    shortTitle: "Video/Narration/Caption Pipeline",
    overview:
      "First generated video; narration + video rendering; video review/approval/download; caption editing & revisions; personal preferences; Instagram/Meta app + callback setup; troubleshooting browser access; connecting Instagram account.",
    videos: [
      {
        title:
          "Build NextJs AI Sort Video Generator Using React.Js, Tailwind, AI, Clerk, Neon | Full Stack App",
        channel: "TubeGuruji",
        url: "https://www.youtube.com/watch?v=eMplIjZ80Zs",
        watch_range: "1:36:29–4:24:00 (approx)",
        watch_note:
          "Pipeline proper: script, MP3, captions, images, save, generate, animate, dashboard, export",
        bonus_extra: "SaaS conversion (3:59:22) and export/deploy (4:15:32).",
        published_date: "2024",
        views: "≈159K",
        duration: "4:17:22",
        language: "English",
        why_selected:
          "Closest free match to the whole lesson pipeline: builds a full-stack AI video generator — script → MP3 voiceover → captions → AI images → assembled video → saved in a dashboard (video library/review).",
        key_moments: [
          "Generate AI video script",
          "Generate MP3 audio",
          "Generate captions",
          "Generate AI images",
          "Generate video + animation",
          "Display user videos",
          "Export & deploy",
        ],
        quality_verified: "Verified on TubeGuruji (17 chapters).",
      },
      {
        title:
          "Automate Every Instagram Post Type (Reels, Stories, Carousels) with n8n + Official API",
        channel: "Lakshit Ukani | AI Automation",
        url: "https://www.youtube.com/watch?v=t63IlcH1GJY",
        watch_range: "0:00–25:30 (approx)",
        watch_note:
          "Full walkthrough covering Meta account setup, token flow, and posting all post types",
        bonus_extra:
          "HTTP vs n8n-node comparison (around 13:20) is useful if swapping to a raw API.",
        published_date: "2025",
        views: "≈39K",
        duration: "25:29",
        language: "English",
        why_selected:
          "Directly matches the Instagram/Meta half — Meta developer account, Instagram API app config, access tokens, the media-container→publish flow, and posting reels/stories/carousels.",
        key_moments: [
          "Meta developer account",
          "Instagram API app configuration",
          "Access token generation",
          "Understanding the API flow",
          "Image/story/reel/carousel posting",
        ],
        quality_verified: "Verified (11 chapters).",
      },
      {
        title:
          "EASILY Post to Instagram with Instagram API in 2026 (NO Facebook Needed) | Walkthrough Tutorial",
        channel: "Aidan Kane",
        url: "https://www.youtube.com/watch?v=gkpmMEqcn4Q",
        watch_range: "0:00–7:14 (verified start; approx end)",
        watch_note:
          "Whole container-publish flow with an Instagram business account",
        bonus_extra: "Notion walkthrough guide linked in the description.",
        published_date: "2025",
        views: "≈7.2K",
        duration: "8:04",
        language: "English",
        why_selected:
          "A compact walkthrough that posts via the API from a terminal using an Instagram business account — creating/publishing media containers without the usual Facebook-app dependency. Useful for the 'troubleshooting browser access' friction points.",
        key_moments: [
          "Access token generation",
          "Creating media containers",
          "Publishing posts",
          "Bypassing complex setup",
        ],
        quality_verified: "Verified (2025/2026).",
      },
    ],
  },
  {
    id: "s3e10",
    num: "10",
    title:
      "Setting up Google Cloud Workers and Generating Our First Video on Cloud",
    shortTitle: "Google Cloud Run Workers",
    overview:
      "Hosted video delivery; comparing cloud rendering costs; choosing Google Cloud Run; setting up the cloud worker; fixing slow worker startup (cold start); connecting cloud rendering to a dashboard; testing hosted video.",
    videos: [
      {
        title: "How I deploy serverless containers for free",
        channel: "Beyond Fireship (Fireship)",
        url: "https://www.youtube.com/watch?v=cw34KMPSt4k",
        watch_range: "0:00–6:33 (verified)",
        watch_note: "Whole arc: problem, Python app, Docker, serverless deploy",
        bonus_extra:
          "Deployment/cloud discussion (3:40–6:33) previews Cloud Run.",
        published_date: "2024-03-15",
        views: "≈813K",
        duration: "6:32",
        language: "English",
        why_selected:
          "Directly matches deploying a Dockerized worker to Google Cloud Run — push to Artifact Registry, deploy a service, memory/CPU, cap max instances, and the cold-start tradeoff (scale-to-zero vs always-allocated CPU).",
        key_moments: [
          "Containerized app (Dockerfile)",
          "Push image to registry",
          "Create Cloud Run service",
          "Cold-start/cost tradeoff",
          "Memory sizing & max instances",
        ],
        quality_verified: "Transcript verified (813K views).",
      },
      {
        title: "How to deploy a container image to Cloud Run",
        channel: "Google Cloud Tech (official)",
        url: "https://www.youtube.com/watch?v=zihPR6TeqjY",
        watch_range: "0:00–3:00 (approx)",
        watch_note:
          "Console walkthrough: deploy container, service, port, pricing, conclusion",
        bonus_extra: "Pricing (1:00) and port requirement (1:33) details.",
        published_date: "2025-08-19",
        views: "≈5K",
        duration: "~8 min",
        language: "English",
        why_selected:
          "Official Google (2025) quickstart for deploying a container to Cloud Run — the most authoritative reference for the exact 'setting up the cloud worker' step.",
        key_moments: [
          "Prereqs: IAM/billing/gcloud",
          "Deploy from console",
          "Set authentication",
          "Get service URL",
        ],
        quality_verified: "Official Google Cloud channel; current quickstart.",
      },
      {
        title: "Using Python on Google Cloud with Cloud Run",
        channel: "Google Cloud Tech (official)",
        url: "https://www.youtube.com/watch?v=s2TIWIzCftM",
        watch_range: "0:00–~5:00 (approx)",
        watch_note: "Dockerfile, Cloud Build, deploy, Monitoring",
        bonus_extra: "Cloud Monitoring segment (3:31) adds an ops angle.",
        published_date: "~2021",
        views: "≈100K",
        duration: "~9 min",
        language: "English",
        why_selected:
          "Matches 'connecting cloud rendering to a dashboard / debugging' — build a container, deploy via Cloud Build, then use Cloud Monitoring logs/metrics to find and fix a runtime error.",
        key_moments: [
          "Dockerfile + Cloud Build",
          "Deploy to Cloud Run",
          "Metrics: filter logs",
          "Fix, redeploy, verify",
        ],
        quality_verified: "Official Google Cloud channel; transcript verified.",
      },
    ],
  },
  {
    id: "s3e11",
    num: "11",
    title: "Setting up Instagram API Auth and DNS",
    shortTitle: "Instagram API Auth + DNS",
    overview:
      "Instagram publishing feature; post scheduling; building homepage; improving direct Instagram login; troubleshooting Meta app setup; completing Instagram authorization; connecting a custom domain (DNS); testing live publishing; confirming reel is live.",
    videos: [
      {
        title:
          "Instagram Graph API Python Tutorial – Complete Setup & Resources Guide (Part 1)",
        channel: "Code With Deval",
        url: "https://www.youtube.com/watch?v=dbzzLEHXLck",
        watch_range: "0:00–13:00 (approx)",
        watch_note:
          "Social accounts, developer portal, credentials, IG account ID, access tokens",
        bonus_extra:
          "Part 1 of a 10-part Python series; later parts go deeper.",
        published_date: "~2024",
        views: "≈10K",
        duration: "~25 min",
        language: "English",
        why_selected:
          "Directly addresses the painful part — Meta app creation, adding Instagram Graph API + Facebook Login, linking a page/Instagram Business account, and requesting the right permissions. The exact 'troubleshooting Meta app setup / authorization' workflow.",
        key_moments: [
          "Create Meta developer app",
          "Add Instagram Graph API + Facebook Login",
          "Create/link Page + IG Business account",
          "Permissions & token generation",
          "Trigger from code",
        ],
        quality_verified: "Transcript verified.",
      },
      {
        title:
          "Automate Every Instagram Post Type (Reels, Stories, Carousels) with n8n + Official API",
        channel: "Lakshit Ukani | AI Automation",
        url: "https://www.youtube.com/watch?v=t63IlcH1GJY",
        watch_range: "0:00–25:30 (approx)",
        watch_note:
          "Full walkthrough covering Meta account setup, token flow, and posting all post types",
        bonus_extra:
          "HTTP vs n8n-node comparison (around 13:20) is useful if swapping to a raw API.",
        published_date: "~2024",
        views: "≈15K",
        duration: "~20 min",
        language: "English",
        why_selected:
          "Explains the official two-step model — create a media container, then media_publish with the container ID — including posting reels/videos and verifying the post goes live.",
        key_moments: [
          "Containerization: upload media",
          "Publish: media_publish",
          "Reels/stories/carousel types",
          "Verify published post",
        ],
        quality_verified: "Transcript verified.",
      },
      {
        title: "How To Connect Custom Domain To Vercel (Step By Step)",
        channel: "Independent tutorial",
        url: "https://www.youtube.com/watch?v=XgPU5FgrUL8",
        watch_range: "0:00–~5:00 (approx)",
        watch_note: "Whole short DNS connect guide; no chapters",
        bonus_extra:
          "Companion Netlify/GoDaddy videos if your registrar differs.",
        published_date: "2024-11-24",
        views: "≈50K",
        duration: "~12 min",
        language: "English",
        why_selected:
          "Covers the 'connecting a custom domain (DNS)' skill — add domain, copy nameservers, switch registrar to Custom DNS, wait for propagation/SSL.",
        key_moments: [
          "Add domain in Vercel",
          "Copy nameservers",
          "Switch registrar to Custom DNS",
          "Verify propagation & SSL",
          "Test live URL",
        ],
        quality_verified: "Recent (Nov 2024); transcript verified.",
      },
    ],
  },
  {
    id: "s3e12",
    num: "12",
    title: "Final E2E Testing and Making the Project Live",
    shortTitle: "Final E2E & Going Live",
    overview:
      "Final checklist; accessibility + Safari playback; full end-to-end test; testing Instagram account; investigating Gemini service errors; switching to OpenAI with Gemini fallback; storyboard + video creation; scheduling Instagram post; second-account testing; rendering/downloading; immediate publishing; product review; securing credentials.",
    videos: [
      {
        title: "Software Testing Course – Playwright, E2E, and AI Agents",
        channel: "freeCodeCamp.org",
        url: "https://www.youtube.com/watch?v=jydYq7oAtD8",
        watch_range: "12:15–1:03:31 (verified)",
        watch_note:
          "Playwright setup, tests, locators, cart, login, E2E checkout, API, debugging, edge, accessibility, AI agents, CI/CD",
        bonus_extra: "KaneAI natural-language authoring (50:11–59:57).",
        published_date: "2026-03-19",
        views: "≈64.7K",
        duration: "~64 min",
        language: "English",
        why_selected:
          "Strongest fit for the final E2E/going-live phase — testing pyramid, full E2E tests, cross-browser incl. Safari/WebKit, accessibility, edge cases/security, CI/CD.",
        key_moments: [
          "Testing pyramid",
          "Playwright cross-browser (incl. Safari)",
          "Full E2E test",
          "Edge cases & security",
          "Accessibility testing",
          "CI/CD",
        ],
        quality_verified: "freeCodeCamp (2026).",
      },
      {
        title: "Master the Gemini API: A Node.js tutorial with real examples",
        channel: "Google for Developers",
        url: "https://www.youtube.com/watch?v=Z8F6FvMrN4o",
        watch_range: "0:00–21:00 (approx)",
        watch_note:
          "Covers SDK/API-key setup through multiturn + streaming (used in both Ep7 and Ep12)",
        bonus_extra:
          "Multiturn (12:00) and streaming (17:00) are especially useful for chat/agent apps.",
        published_date: "2024-03-28",
        views: "≈30K",
        duration: "~20 min",
        language: "English",
        why_selected:
          "Right replacement for 'investigating Gemini service errors' — model selection, SDK setup, secure API-key handling via .env, multi-turn conversations; baseline to debug Gemini errors and swap/fallback providers.",
        key_moments: [
          "Installing the Gemini SDK",
          "Secure API key handling (.env)",
          "Choosing models",
          "Multi-turn chat & streaming",
          "Error/debugging context",
        ],
        quality_verified: "Official Google for Developers channel.",
      },
      {
        title: "Create Videos... With React! (Remotion)",
        channel: "Alfonso Graziano (React Summit)",
        url: "https://www.youtube.com/watch?v=r4v1J7ozxIg",
        watch_range: "0:00–18:00 (approx)",
        watch_note:
          "Remotion overview: concepts, example, code, render engine, demo, keyframes",
        bonus_extra:
          "Key Frames section (13:39) is transferable for animating videos.",
        published_date: "2024",
        views: "≈20K",
        duration: "~22 min",
        language: "English",
        why_selected:
          "Covers 'storyboard + video creation + rendering' — building a composable video from React components (scenes/transitions/props), then rendering to MP4, including cloud/parallelized rendering.",
        key_moments: [
          "What a video is in code",
          "Remotion basics: compositions/timeline",
          "Building a storyboard",
          "Rendering to MP4 (local + cloud)",
        ],
        quality_verified: "Talk video verified from transcript/program.",
      },
    ],
  },
];

// ============ Season 4 — Giving AI Knowledge (RAG) (verified) ============
const SEASON4 = [
  {
    id: "s4e1",
    num: "01",
    title: "Introduction to RAG",
    shortTitle: "Intro to RAG",
    overview:
      "Why LLMs need external knowledge (cutoffs, hallucinations, private/up-to-date data); definition of RAG = retrieval + external knowledge + generation; the problem it solves vs plain LLM generation.",
    videos: [
      {
        title: "RAG Explained | All about RAG - Retrieval Augmented Generation",
        channel: "codebasics",
        url: "https://www.youtube.com/watch?v=dDkynerzV-Q",
        watch_range: "0:00-13:49 (verified)",
        watch_note:
          "RAG intro through Types of RAG; stop before Reference Material",
        bonus_extra:
          "Hands-on mini-project (6:19-8:16) and the Types-of-RAG taxonomy preview later lessons.",
        published_date: "2026-05",
        views: "≈146K",
        duration: "14:35",
        language: "English",
        why_selected:
          "A dedicated, modern, complete RAG fundamentals walkthrough from a top pedagogy channel — motivates why LLMs need external knowledge and defines RAG as retrieval + external knowledge + generation.",
        key_moments: [
          "The problem RAG solves",
          "Why plain LLM generation fails (cutoff, hallucination)",
          "What RAG is",
          "Components (retriever + generator)",
          "End-to-end example",
        ],
        quality_verified: "Verified: 146K views.",
      },
      {
        title: "What is Retrieval-Augmented Generation (RAG)?",
        channel: "IBM Technology",
        url: "https://www.youtube.com/watch?v=T-D1OfcDW1M",
        watch_range: "0:00-6:35 (approx)",
        watch_note: "Whole concise IBM explainer",
        bonus_extra: "Ties RAG to credibility/traceability framing.",
        published_date: "2023",
        views: "≈2.1M",
        duration: "6:35",
        language: "English",
        why_selected:
          "The classic, hugely popular explainer tying RAG to the knowledge-cutoff/hallucination problem with a crisp conceptual definition.",
        key_moments: [
          "Why LLMs need external knowledge",
          "What RAG is",
          "How RAG works (retrieve + generate)",
          "Benefits & use cases",
        ],
        quality_verified: "Verified: 2.1M views.",
      },
      {
        title: "What is RAG ? | Completely Explained in 15 Minutes",
        channel: "Apna College",
        url: "https://www.youtube.com/watch?v=Ty8gcCKuwNI",
        watch_range: "0:00-12:21 (verified)",
        watch_note:
          "Intro lesson ends at 12:21 (architecture/use-cases start after)",
        bonus_extra:
          "Closing architecture/use-case segment (12:21-17:24) previews Ep2.",
        published_date: "2026-04-24",
        views: "≈1.3M",
        duration: "17:24",
        language: "Hindi",
        why_selected:
          "A very recent, high-view Hindi explainer — covers the why (hallucination, stale data) and the RAG concept accessibly. Strong Hindi-language alternative.",
        key_moments: [
          "Why LLM responses fail",
          "What RAG is",
          "How RAG works",
          "Components (retrieval + generation)",
          "Real-life example",
        ],
        quality_verified: "Verified: 1.3M views, 2026-04-24, Hindi.",
      },
    ],
  },
  {
    id: "s4e2",
    num: "02",
    title: "The RAG Architecture",
    shortTitle: "RAG Architecture",
    overview:
      "The end-to-end RAG system: knowledge source → index → retriever → generator; the indexing / retrieval / generation stages; how retrieved context is injected into the prompt.",
    videos: [
      {
        title:
          "How to Build a Scalable RAG System for AI Apps (Full Architecture)",
        channel: "ByteMonk",
        url: "https://www.youtube.com/watch?v=4KiiKQ9RVvA",
        watch_range: "0:37-15:52 (verified)",
        watch_note:
          "Production RAG architecture through evaluation metrics; skip the opening hook",
        bonus_extra:
          "Evaluation metrics (14:05) and red-teaming (14:55) are bonus.",
        published_date: "2026-03",
        views: "≈183K",
        duration: "15:52",
        language: "English",
        why_selected:
          "Directly maps to the lesson: walks the full RAG architecture (knowledge source → index → retriever → generator) plus the indexing/retrieval/generation stages and prompt injection. Recent and popular.",
        key_moments: [
          "End-to-end architecture diagram",
          "Indexing stage",
          "Retrieval stage",
          "Generation & injecting context into the prompt",
          "Scalability best practices",
        ],
        quality_verified: "Verified: 183K views.",
      },
      {
        title: "RAG Explained | All about RAG - Retrieval Augmented Generation",
        channel: "codebasics",
        url: "https://www.youtube.com/watch?v=dDkynerzV-Q",
        watch_range: "0:00-13:49 (verified)",
        watch_note:
          "RAG intro through Types of RAG; stop before Reference Material",
        bonus_extra:
          "Hands-on mini-project (6:19-8:16) and the Types-of-RAG taxonomy preview later lessons.",
        published_date: "2026-05",
        views: "≈146K",
        duration: "14:35",
        language: "English",
        why_selected:
          "Its middle section breaks down the RAG pipeline diagram (index → retriever → generator) and how retrieved chunks are fed into the LLM prompt — a good second, conceptual pass.",
        key_moments: [
          "Definition & pipeline",
          "Architecture stages (indexing/retrieval/generation)",
          "Prompt injection demo",
        ],
        quality_verified: "Verified: 146K views.",
      },
      {
        title: "What is Retrieval-Augmented Generation (RAG)?",
        channel: "IBM Technology",
        url: "https://www.youtube.com/watch?v=T-D1OfcDW1M",
        watch_range: "0:00-6:35 (approx)",
        watch_note: "Whole concise IBM explainer",
        bonus_extra: "Ties RAG to credibility/traceability framing.",
        published_date: "2023",
        views: "≈2.1M",
        duration: "6:35",
        language: "English",
        why_selected:
          "A concise conceptual bridge from the intro to the architecture — reinforces how retrieve-then-generate fits together before the deeper build lessons.",
        key_moments: [
          "How RAG works (retrieve + generate)",
          "Benefits & use cases",
        ],
        quality_verified: "Verified: 2.1M views.",
      },
    ],
  },
  {
    id: "s4e3",
    num: "03",
    title: "Indexing Phase and Chunking Strategies",
    shortTitle: "Indexing & Chunking",
    overview:
      "How documents are prepared before retrieval; chunking strategies (chunk size/overlap, fixed vs recursive/structure-aware, semantic boundaries); relationship of chunk size to retrieval quality.",
    videos: [
      {
        title:
          "Chunking Strategies in RAG: Optimising Data for Advanced AI Responses",
        channel: "Mervin Praison",
        url: "https://www.youtube.com/watch?v=pIGRwMjhMaQ",
        watch_range: "1:52-13:50 (verified)",
        watch_note:
          "Chunking methods from character through agentic; skip intro/conclusion",
        bonus_extra: "Agentic chunking section (9:45-13:50) is advanced bonus.",
        published_date: "2024-03-07",
        views: "≈157K",
        duration: "14:01",
        language: "English",
        why_selected:
          "A focused, popular tutorial dedicated entirely to chunking — chunk size, overlap, fixed vs recursive splitting, semantic boundaries, and how chunking affects retrieval quality.",
        key_moments: [
          "Why chunking matters",
          "Fixed-size chunking & overlap",
          "Recursive splitting",
          "Semantic chunking",
          "Choosing a strategy for retrieval quality",
        ],
        quality_verified: "Verified: 157K views.",
      },
      {
        title:
          "RAG Chunking Strategies [Top 11] | Semantic Chunking to LLM Chunking",
        channel: "FreeBirds Crew - Data Science and GenAI",
        url: "https://www.youtube.com/watch?v=-hsaiU6fmtQ",
        watch_range: "0:00-26:11 (approx)",
        watch_note: "Whole 11-strategy comparison",
        bonus_extra:
          "Token-counting and the 11-technique sweep exceed the basic requirement.",
        published_date: "2024-11-28",
        views: "≈25K",
        duration: "26:10",
        language: "English",
        why_selected:
          "A comprehensive comparison of 11 chunking strategies (fixed, recursive, structure-aware, semantic, LLM-assisted) — great depth for the trade-offs and chunk-size/quality relationship.",
        key_moments: [
          "Fixed-size",
          "Recursive",
          "Sentence & window-based",
          "Semantic chunking",
          "Structure-aware",
          "LLM-assisted chunking",
          "Comparison & guidance",
        ],
        quality_verified: "Verified: 25K views.",
      },
      {
        title:
          "RAG Tutorial 2026 #8: Text Chunking Strategies for Better RAG Performance",
        channel: "Harish Neel | AI",
        url: "https://www.youtube.com/watch?v=POE8LDjdAw4",
        watch_range: "0:00-5:03 (approx)",
        watch_note: "Whole short chunking recap",
        bonus_extra: "Links a production RAG course and series repo.",
        published_date: "2025-08-30",
        views: "≈33K",
        duration: "5:03",
        language: "English",
        why_selected:
          "A very recent, concise practical tutorial on chunk size/overlap and fixed vs recursive vs semantic chunking with code — quick reinforcement after the deeper videos.",
        key_moments: [
          "Chunk size & overlap",
          "Fixed vs recursive",
          "Semantic chunking",
          "Practical performance tips",
        ],
        quality_verified: "Verified: 33K views.",
      },
    ],
  },
  {
    id: "s4e4",
    num: "04",
    title: "Embedding Generation and Vector Databases",
    shortTitle: "Embeddings & Vector DBs",
    overview:
      "What embeddings are (semantic representation); embedding generation; vector databases storing/indexing embeddings; semantic retrieval via vector similarity (ANN/HNSW).",
    videos: [
      {
        title:
          "What is a Vector Database? Powering Semantic Search & AI Applications",
        channel: "IBM Technology",
        url: "https://www.youtube.com/watch?v=gl1r1XV0SLw",
        watch_range: "0:00-9:48 (approx)",
        watch_note: "Whole IBM vector-DB explainer",
        bonus_extra: "Ties vector DBs to RAG and similarity search.",
        published_date: "2025-03-24",
        views: "≈1M",
        duration: "9:48",
        language: "English",
        why_selected:
          "Recent, very popular, directly on-topic — embeddings as semantic representations, how vector DBs store/index them, and semantic retrieval via vector similarity.",
        key_moments: [
          "What is a vector database",
          "Embeddings as semantic representation",
          "Storing & indexing embeddings (ANN/HNSW)",
          "Semantic search via vector similarity",
        ],
        quality_verified: "Verified: ~1M views.",
      },
      {
        title: "Vector Databases simply explained! (Embeddings & Indexes)",
        channel: "AssemblyAI",
        url: "https://www.youtube.com/watch?v=dN0lsF2cvm4",
        watch_range: "0:44-4:23 (verified)",
        watch_note: "Core from why vector DBs through use cases; skip intro",
        bonus_extra:
          "Different vector databases segment (3:45-end) previews Ep5.",
        published_date: "2023-05-06",
        views: "≈705K",
        duration: "4:22",
        language: "English",
        why_selected:
          "A punchy, highly-viewed visual explainer (embeddings → indexing → ANN/HNSW → semantic search) for quickly locking in the mental model.",
        key_moments: [
          "What embeddings are",
          "Vector DB & indexing",
          "ANN / HNSW",
          "Semantic search retrieval",
        ],
        quality_verified: "Verified: 705K views.",
      },
      {
        title: "Vector Databases Explained: The Complete Guide for 2026",
        channel: "Aishwarya Srinivasan",
        url: "https://www.youtube.com/watch?v=4pUYfY-b5CQ",
        watch_range: "0:00-8:19 (verified)",
        watch_note: "Full guide through Which Vector DB; stop before closing",
        bonus_extra: "Beyond RAG section (7:26-8:19) adds extra use cases.",
        published_date: "2026-05",
        views: "≈346K",
        duration: "9:52",
        language: "English",
        why_selected:
          "The most current and practical — embeddings, vector-DB internals, HNSW/ANN, and concrete engines (incl. Qdrant/Pinecone) in the 2026 landscape; bridges into Lesson 5.",
        key_moments: [
          "Embeddings",
          "Vector DB internals",
          "HNSW/ANN indexing",
          "Concrete engines (Qdrant etc.)",
          "Semantic retrieval",
        ],
        quality_verified: "Verified: 346K views.",
      },
    ],
  },
  {
    id: "s4e5",
    num: "05",
    title: "Qdrant Vector Search Engine",
    shortTitle: "Qdrant",
    overview:
      "Qdrant as the concrete vector DB/search engine; collections, vector size config, points with payloads, upsert, similarity query (top-k); local vs cloud setup.",
    videos: [
      {
        title: "Qdrant: Perfect Vector Store For RAG in Python",
        channel: "NeuralNine",
        url: "https://www.youtube.com/watch?v=DWP_-jMTNH0",
        watch_range: "0:00-31:23 (approx)",
        watch_note:
          "Whole Qdrant Python tutorial (setup, Docker, semantic search)",
        bonus_extra: "Closing image-semantic-search mini-app is a fun bonus.",
        published_date: "2026-04-06",
        views: "≈16K",
        duration: "31:23",
        language: "English",
        why_selected:
          "The most recent, hands-on Qdrant tutorial — collections, vector-size config, points with payloads, upsert, similarity (top-k) queries, then wired into a working RAG setup.",
        key_moments: [
          "What Qdrant is",
          "Creating a collection (vector size config)",
          "Points & payloads",
          "Upserting vectors",
          "Similarity query / top-k",
          "RAG integration",
        ],
        quality_verified: "Verified: 16K views.",
      },
      {
        title:
          "Get Started with Qdrant Vector Database: Build your First RAG (Part 1)",
        channel: "AI Anytime",
        url: "https://www.youtube.com/watch?v=7DStwsEj7rA",
        watch_range: "0:00-47:06 (approx)",
        watch_note: "Whole guided Qdrant first-RAG build",
        bonus_extra:
          "LangChain orchestration details plus is-RAG-still-relevant context.",
        published_date: "2023-10-15",
        views: "≈47K",
        duration: "~20 min",
        language: "English",
        why_selected:
          "A solid, popular project-based intro to Qdrant (setup, collections, points, first RAG); Qdrant fundamentals remain current.",
        key_moments: [
          "What Qdrant offers",
          "Creating collections",
          "Adding points/payloads",
          "Querying & first RAG",
        ],
        quality_verified: "Verified: 47K views.",
      },
      {
        title: "Vector Databases Explained: The Complete Guide for 2026",
        channel: "Aishwarya Srinivasan",
        url: "https://www.youtube.com/watch?v=4pUYfY-b5CQ",
        watch_range: "0:00-8:19 (verified)",
        watch_note: "Full guide through Which Vector DB; stop before closing",
        bonus_extra: "Beyond RAG section (7:26-8:19) adds extra use cases.",
        published_date: "2026-05",
        views: "≈346K",
        duration: "9:52",
        language: "English",
        why_selected:
          "A strong second reference that includes Qdrant among the concrete engines — useful for grounding Qdrant within the broader vector-search landscape (dedicated Qdrant videos are scarce).",
        key_moments: [
          "Vector DB internals",
          "Concrete engines (Qdrant etc.)",
          "Semantic retrieval",
        ],
        quality_verified: "Verified: 346K views.",
      },
    ],
  },
  {
    id: "s4e6",
    num: "06",
    title: "Querying Pipeline",
    shortTitle: "Querying Pipeline",
    overview:
      "The query-time RAG flow: query → embed → similarity search against vector store → top-k retrieval → inject context into prompt → grounded LLM generation.",
    videos: [
      {
        title: "RAG From Scratch: Part 3 (Retrieval)",
        channel: "LangChain",
        url: "https://www.youtube.com/watch?v=LxNVgdIz9sU",
        watch_range: "0:00-5:14 (verified)",
        watch_note: "Whole retrieval-step video",
        bonus_extra:
          "Shared notebook + slides frame the full indexing/retrieval/generation series.",
        published_date: "2024-02-06",
        views: "≈66K",
        duration: "5:14",
        language: "English",
        why_selected:
          "Official LangChain series explaining the retrieval half precisely — how a query is embedded into the same vector space and matched via similarity/KNN to return top chunks.",
        key_moments: [
          "How the index stores documents as vectors",
          "Query embedding and semantic search",
          "KNN / similarity retrieval with a k parameter",
        ],
        quality_verified: "Verified: 66K views; official series.",
      },
      {
        title: "RAG From Scratch: Part 4 (Generation)",
        channel: "LangChain",
        url: "https://www.youtube.com/watch?v=Vw52xyyFsB8",
        watch_range: "0:00-6:25 (verified)",
        watch_note: "Whole generation-step video",
        bonus_extra:
          "Together with Part 3 completes the minimal querying story.",
        published_date: "2024-02-06",
        views: "≈53K",
        duration: "6:25",
        language: "English",
        why_selected:
          "Completes the query pipeline — RAG prompt construction, injecting retrieved context, and passing to an LLM for grounded generation.",
        key_moments: [
          "Generation concept",
          "Prompt construction with context",
          "Code walkthrough",
        ],
        quality_verified: "Verified: 53K views.",
      },
      {
        title: "Learn RAG From Scratch",
        channel: "freeCodeCamp.org",
        url: "https://www.youtube.com/watch?v=sVcwVQRHIc8",
        watch_range: "0:10:40-1:05:05 (verified)",
        watch_note:
          "Retrieval, Generation, and Query Translation block; stop before Routing",
        bonus_extra:
          "Routing/Query Construction and advanced Indexing variants (RAPTOR, ColBERT, CRAG, Adaptive RAG) go beyond this lesson.",
        published_date: "2024-04",
        views: "≈1.8M",
        duration: "2h 30m",
        language: "English",
        why_selected:
          "A single comprehensive source covering the entire query pipeline (retrieval + generation) with dedicated chapters — excellent as a one-stop alternative.",
        key_moments: [
          "Retrieval chapter",
          "Generation chapter",
          "Full RAG implementation",
        ],
        quality_verified:
          "Verified: 1.8M views (by LangChain engineer Lance Martin).",
      },
    ],
  },
  {
    id: "s4e7",
    num: "07",
    title: "Coding Basic RAG Pipeline - Phase 1",
    shortTitle: "RAG Phase 1 (Ingestion)",
    overview:
      "Hands-on indexing/ingestion side: load documents, chunk (splitter), generate embeddings, store vectors in a vector DB (e.g. Qdrant) — project setup from a repo.",
    videos: [
      {
        title:
          "2-Build RAG Pipeline From Scratch - Data Ingestion to Vector DB Pipeline - Part 1",
        channel: "Krish Naik",
        url: "https://www.youtube.com/watch?v=MykcjWPJ6T4",
        watch_range: "0:02:03-0:37:22 (verified)",
        watch_note:
          "Ingestion: data ingestion, project setup, docs, embeddings, vector store; stop before retriever",
        bonus_extra: "Retriever segment (48:25-59:07) previews Phase 2.",
        published_date: "2025-09-03",
        views: "≈258K",
        duration: "59:08",
        language: "English",
        why_selected:
          "The strongest, most recent direct match for Phase 1 — complete ingestion: project setup, loading/parsing PDFs, chunking, embeddings, storing in a vector DB, then building a retriever. Public GitHub repo.",
        key_moments: [
          "Data ingestion pipeline",
          "Project setup",
          "Document structure in LangChain",
          "Building embeddings",
          "Building the vector store/DB",
          "Building the retriever",
        ],
        quality_verified: "Verified: 258K views, public repo.",
      },
      {
        title:
          "Local Retrieval Augmented Generation (RAG) from Scratch (step by step tutorial)",
        channel: "Daniel Bourke",
        url: "https://www.youtube.com/watch?v=qN_2fnOPY-M",
        watch_range: "0:46:04-2:25:14 (verified)",
        watch_note:
          "PDF import, chunking, embedding creation; retrieval starts at 2:25:14",
        bonus_extra:
          "Embeddings reading list + CPU-vs-GPU benchmark (2:09:02).",
        published_date: "2024-03-15",
        views: "≈242K",
        duration: "5h 36m",
        language: "English",
        why_selected:
          "The definitive from-scratch ingestion video — Parts 3–5 cover PDF loading, chunking, and embedding creation with deep, clear pedagogy. Focus on Parts 3–5 for this lesson.",
        key_moments: [
          "Importing & processing a PDF",
          "Preprocessing text into chunks (splitting)",
          "Embedding creation",
          "CPU vs GPU embeddings",
        ],
        quality_verified: "Verified: 242K views; whiteboard + repo.",
      },
      {
        title: "Qdrant and Langchain || Open Source LLM Rag",
        channel: "AI With Tarun",
        url: "https://www.youtube.com/watch?v=sxtnbOYAUps",
        watch_range: "0:03:33-0:18:03 (verified)",
        watch_note:
          "Load, chunk, embeddings, store in Qdrant cloud/in-memory; retrievers start at 18:03",
        bonus_extra:
          "Retrieval/generation tail (18:03-29:08) is a Phase-2 mini-preview.",
        published_date: "2024-02-26",
        views: "≈4.8K",
        duration: "27:02",
        language: "English",
        why_selected:
          "Because the lesson names Qdrant, this is the best free Qdrant-centric ingestion walkthrough — load, chunk, open-source embeddings, store vectors in Qdrant (cloud and in-memory).",
        key_moments: [
          "Import & load data",
          "Chunking",
          "Open-source embeddings",
          "Qdrant cloud setup",
          "Qdrant in-memory",
        ],
        quality_verified: "Verified: 4.8K views (niche DB-specific match).",
      },
    ],
  },
  {
    id: "s4e8",
    num: "08",
    title: "Coding Basic RAG Pipeline - Phase 2",
    shortTitle: "RAG Phase 2 (Retrieval/Generation)",
    overview:
      "Query/retrieval + generation side: query embedding, vector search, top-k retrieval, prompt with context, produce a grounded answer; end-to-end test.",
    videos: [
      {
        title: "Complete RAG Crash Course With Langchain In 2 Hours",
        channel: "Krish Naik",
        url: "https://www.youtube.com/watch?v=o126p1QN_RI",
        watch_range: "~1:00:00-2:08:09 (approx)",
        watch_note:
          "Second half is retrieval/generation; the first hour is ingestion",
        bonus_extra:
          "Consolidates both phases in one course; GitHub code linked.",
        published_date: "2025-10-05",
        views: "≈748K",
        duration: "2h 08m",
        language: "English",
        why_selected:
          "A complete, recent, very popular course from ingestion through retrieval and LLM integration to the final RAG app — including a modular RAG application and end-to-end test.",
        key_moments: [
          "Retrieval pipeline",
          "LLM integration",
          "RAG implementation",
          "Advanced RAG features",
          "Modular RAG application",
        ],
        quality_verified: "Verified: 748K views, public repo.",
      },
      {
        title: "Superfast RAG with Llama 3 and Groq",
        channel: "James Briggs",
        url: "https://www.youtube.com/watch?v=ne-lrm0n0bg",
        watch_range: "0:10:15-0:16:48 (verified)",
        watch_note:
          "Retrieval performance test, Groq connection, Llama 3 generation",
        bonus_extra:
          "e5 embeddings setup (4:25) is reusable; the concatenate-title-and-content tip (7:24).",
        published_date: "2024-07-02",
        views: "≈15K",
        duration: "14:57",
        language: "English",
        why_selected:
          "A top vector-search/RAG educator implementing a complete RAG pipeline end-to-end: embeddings, vector DB, similarity retrieval, grounded generation — with attention to why retrieval matters.",
        key_moments: [
          "Initializing e5 embeddings",
          "Using Pinecone for RAG",
          "Testing retrieval performance",
          "Generating RAG answers with Llama 3 70B",
        ],
        quality_verified: "Verified: 15K views, GitHub examples.",
      },
      {
        title:
          "LangChain Tutorial (Python) #4: RAG — Chat with Your Own Documents",
        channel: "Leon van Zyl",
        url: "https://www.youtube.com/watch?v=-Ueh5XBpcoY",
        watch_range: "0:16:34-0:20:36 (verified)",
        watch_note: "Retrieval chain intro/test + retriever k-value discussion",
        bonus_extra:
          "Earlier loader/splitter/vector-store sections (7:55-16:34) recap Ep7.",
        published_date: "2024-01-25",
        views: "≈15K",
        duration: "21:33",
        language: "English",
        why_selected:
          "A clean, complete build of a working RAG app (load, chunk, embed, vector store, retrieval chain, retriever k value) plus an end-to-end test — explicitly shows the top-k concept.",
        key_moments: [
          "Document loader",
          "Text splitter & chunking",
          "Creating the vector store",
          "Retrieval chain",
          "Testing the retrieval chain",
          "Retriever k value",
        ],
        quality_verified: "Verified: 15K views; Creative Commons.",
      },
    ],
  },
  {
    id: "s4e9",
    num: "09",
    title: "Dense and Sparse Retrieval Strategy",
    shortTitle: "Dense vs Sparse",
    overview:
      "Dense retrieval (embeddings/vector similarity for meaning) vs sparse retrieval (exact keyword/TF-IDF-style matching); trade-offs (semantic vs exact-term precision for codes/names/acronyms); how they complement each other.",
    videos: [
      {
        title:
          "Hybrid Search in RAG Explained | BM25 + Semantic Search + RRF (Complete Guide)",
        channel: "Yash Patil",
        url: "https://www.youtube.com/watch?v=D8LmsEOJvPI",
        watch_range: "0:00-28:55 (approx)",
        watch_note:
          "Whole dense-vs-sparse explainer (TF-IDF/BM25 vs dense, RRF)",
        bonus_extra: "Real-world hybrid-search examples ground the concepts.",
        published_date: "2026-05-21",
        views: "≈4.5K",
        duration: "28:55",
        language: "English",
        why_selected:
          "The closest single-video match — explicitly defines dense vectors vs sparse matrices, walks the pros/cons (semantic vs exact error codes), and shows how RRF merges them.",
        key_moments: [
          "Why RAG defaults to dense search",
          "Dense vectors vs sparse encoding matrices",
          "Comparison: keyword vs semantic queries",
          "Pros/cons of sparse vs dense",
          "Cue into hybrid search and RRF",
        ],
        quality_verified: "Verified: 4.5K views, 2026.",
      },
      {
        title:
          "The Complete Guide to Hybrid Search in RAG (BM25 + Embeddings + Reranker)",
        channel: "Dave Ebbelaar",
        url: "https://www.youtube.com/watch?v=XvKiTfd6Xvo",
        watch_range: "0:00-43:56 (verified)",
        watch_note:
          "BM25 index, dense embeddings, and RRF fusion (core hybrid build)",
        bonus_extra:
          "Reranker (43:56-49:36) and NDCG@10 evaluation (49:36-54:27).",
        published_date: "2026-05",
        views: "≈51K",
        duration: "59:18",
        language: "English",
        why_selected:
          "A comprehensive, popular build-along contrasting sparse keyword matching with dense embeddings and explaining why production RAG uses both — plus reranking.",
        key_moments: [
          "What hybrid search is and why dense-only falls short",
          "BM25 (sparse) retrieval recap",
          "Dense vector search recap",
          "Combining sparse + dense results and reranking",
        ],
        quality_verified: "Verified: 51K views.",
      },
      {
        title: "Hybrid Search RAG With Langchain And Pinecone Vector DB",
        channel: "Krish Naik",
        url: "https://www.youtube.com/watch?v=CK0ExcCWDP4",
        watch_range: "0:00-42:35 (approx)",
        watch_note: "Whole hybrid-search LangChain+Pinecone project",
        bonus_extra: "Links deeper Gen-AI/ML follow-up courses.",
        published_date: "2024-07-16",
        views: "≈92K",
        duration: "42:35",
        language: "English",
        why_selected:
          "The most-viewed of the three — a practical implementation combining keyword (sparse) and vector (dense) retrieval in a real RAG pipeline, making the trade-offs concrete.",
        key_moments: [
          "Hybrid search concept",
          "LangChain + Pinecone setup",
          "Keyword vs vector retrieval in practice",
          "Merging results in a hybrid RAG pipeline",
        ],
        quality_verified: "Verified: 92K views.",
      },
    ],
  },
  {
    id: "s4e10",
    num: "10",
    title: "Hybrid Search RAG - Keyword Based BM25 Ranking Algorithm",
    shortTitle: "BM25 Ranking",
    overview:
      "Keyword-based search; the BM25 ranking algorithm (term frequency / IDF weighting, scoring); BM25 as the sparse half of hybrid search; combining with dense vector search.",
    videos: [
      {
        title: "A no nonsense intro to BM25",
        channel: "Abhishek Thakur",
        url: "https://www.youtube.com/watch?v=TW9vHU1GpU4",
        watch_range: "0:00-15:45 (approx)",
        watch_note: "Whole BM25 walkthrough (TF-IDF, k1/b, working example)",
        bonus_extra: "GitHub repo has runnable BM25 code.",
        published_date: "2025-11",
        views: "≈12K",
        duration: "15:45",
        language: "English",
        why_selected:
          "The best single source on the BM25 algorithm — the scoring formula, TF weighting, IDF intuition, and tuning parameters (k1, b), with an implementation demo.",
        key_moments: [
          "Why BM25 matters",
          "Core ranking factors (TF, IDF, document length)",
          "BM25 formula and parameters (k1, b)",
          "Implementing BM25",
        ],
        quality_verified: "Verified: 12K views.",
      },
      {
        title:
          "The Complete Guide to Hybrid Search in RAG (BM25 + Embeddings + Reranker)",
        channel: "Dave Ebbelaar",
        url: "https://www.youtube.com/watch?v=XvKiTfd6Xvo",
        watch_range: "0:00-43:56 (verified)",
        watch_note:
          "BM25 index, dense embeddings, and RRF fusion (core hybrid build)",
        bonus_extra:
          "Reranker (43:56-49:36) and NDCG@10 evaluation (49:36-54:27).",
        published_date: "2026-05",
        views: "≈51K",
        duration: "59:18",
        language: "English",
        why_selected:
          "Covers the BM25 keyword-index build in depth (the sparse half of hybrid search) with production code and evaluation — a verified, well-regarded BM25/hybrid resource (replaces a mislabeled video).",
        key_moments: [
          "Building the BM25 keyword index",
          "BM25 retrieval recap",
          "Combining BM25 + dense embeddings",
          "Reranking & evaluation",
        ],
        quality_verified: "Verified: ~51K views.",
      },
      {
        title: "BM25 : The Most Important Text Metric in Data Science",
        channel: "ritvikmath",
        url: "https://www.youtube.com/watch?v=ruBm9WywevM",
        watch_range: "8:18-18:11 (verified)",
        watch_note: "BM25 core from the chapter marker through the end",
        bonus_extra:
          "Pre-roll TF-IDF issues chapters (2:35-8:18) give the why.",
        published_date: "2023",
        views: "≈28K",
        duration: "~18 min",
        language: "English",
        why_selected:
          "A conceptual deep-dive explaining why BM25 fixes TF-IDF's problems (term-frequency saturation, document-length normalization) — exactly the scoring intuition the course wants.",
        key_moments: [
          "From TF-IDF to BM25",
          "Issues with TF-IDF",
          "The BM25 scoring formula and intuition",
          "How BM25 solves those issues",
        ],
        quality_verified: "Verified: 28K views.",
      },
    ],
  },
  {
    id: "s4e11",
    num: "11",
    title: "Reciprocal Rank Fusion (RRF) Algorithm",
    shortTitle: "Reciprocal Rank Fusion",
    overview:
      "RRF for merging ranked result lists; the formula (score = Σ 1/(k + rank), constant k); merging BM25 + vector-search rankings; producing one fused list for the LLM.",
    videos: [
      {
        title: "What is reciprocal rank fusion in hybrid search?",
        channel: "Abhishek Thakur",
        url: "https://www.youtube.com/watch?v=2uBcjEecr38",
        watch_range: "0:00-7:52 (approx)",
        watch_note:
          "Whole concept explainer (reciprocal rank + combining rankings)",
        bonus_extra: "Companion blending code in the same GitHub repo.",
        published_date: "2025-11-27",
        views: "≈6.1K",
        duration: "7:52",
        language: "English",
        why_selected:
          "The most direct, dedicated RRF video — derives the RRF score, explains why rank-based fusion handles the dense + BM25 score-scale mismatch, and shows the Python implementation.",
        key_moments: [
          "What reciprocal rank fusion means",
          "How to calculate reciprocal rank",
          "Combining ranking functions (dense + BM25)",
          "Code walkthrough of the RRF function",
        ],
        quality_verified: "Verified: 6.1K views.",
      },
      {
        title:
          "RAG Tutorial 2026 #15: Reciprocal Rank Fusion for Enhanced RAG Performance",
        channel: "Harish Neel | AI",
        url: "https://www.youtube.com/watch?v=1qQCuWiRIfA",
        watch_range: "0:00-12:59 (approx)",
        watch_note: "Whole RRF implementation tutorial (LangChain)",
        bonus_extra:
          "Part of a structured RAG series; pull adjacent lessons for context.",
        published_date: "2025",
        views: "≈16K",
        duration: "12:59",
        language: "English",
        why_selected:
          "A focused RAG-tutorial episode dedicated solely to RRF — simple worked examples, computing total RRF scores, the role of the constant k, limitations, takeaways.",
        key_moments: [
          "Simple RRF example (merging two rankings)",
          "Calculating total RRF scores by hand",
          "Limitations and the K factor",
          "Key takeaways",
        ],
        quality_verified: "Verified: 16K views.",
      },
      {
        title:
          "Understanding Reciprocal Rank Fusion in Hybrid Search [Advanced RAG]",
        channel: "TechViz - The Data Science Guy",
        url: "https://www.youtube.com/watch?v=6dDvfGrxFns",
        watch_range: "0:00-8:16 (approx)",
        watch_note: "Whole RRF lecture-style explanation",
        bonus_extra:
          "Links research-paper summaries playlist + a Medium article.",
        published_date: "2024",
        views: "≈11K",
        duration: "8:16",
        language: "English",
        why_selected:
          "Frames RRF within the full hybrid-search architecture — explains why vector search alone is limited and how RRF merges BM25 + vector rankings into one result list.",
        key_moments: [
          "Introduction to hybrid search",
          "Vector search limitations",
          "Hybrid search architecture",
          "Reciprocal rank fusion (RRF) explanation",
        ],
        quality_verified: "Verified: 11K views.",
      },
    ],
  },
  {
    id: "s4e12",
    num: "12",
    title: "Building Hybrid Search RAG Project",
    shortTitle: "Hybrid Search RAG Project",
    overview:
      "Full project build of a hybrid-search RAG application: indexing with embeddings + keyword index side-by-side, running both dense and BM25 retrieval, assembling the hybrid query path.",
    videos: [
      {
        title: "Hybrid Search RAG With Langchain And Pinecone Vector DB",
        channel: "Krish Naik",
        url: "https://www.youtube.com/watch?v=CK0ExcCWDP4",
        watch_range: "0:00-42:35 (approx)",
        watch_note: "Whole hybrid-search LangChain+Pinecone project",
        bonus_extra: "Links deeper Gen-AI/ML follow-up courses.",
        published_date: "2024-07-16",
        views: "≈89K",
        duration: "42:35",
        language: "English",
        why_selected:
          "A full, hands-on project build — vector index, BM25-style keyword retrieval alongside dense semantic retrieval, wired together with an ensemble retriever and configurable weights.",
        key_moments: [
          "Hybrid search concept",
          "Project architecture & data setup",
          "Building the vector store / embedding index",
          "Dense retrieval + BM25 keyword retrieval",
          "Assembling the hybrid query path",
        ],
        quality_verified: "Verified: 89K views, full project demo with code.",
      },
      {
        title:
          "PostgreSQL Hybrid Search Course – Keyword (BM25) + Vector Retrieval",
        channel: "freeCodeCamp.org",
        url: "https://www.youtube.com/watch?v=kT7nXO32L-Q",
        watch_range: "0:00-57:24 (verified)",
        watch_note: "Whole project: schema, BM25, embeddings, RRF, FastAPI",
        bonus_extra:
          "Scale benchmarks tail (57:24-1:00:18); this RRF chapter also serves Ep13.",
        published_date: "2026-10-21",
        views: "≈99K",
        duration: "1:00:19",
        language: "English",
        why_selected:
          "A very recent, production-grade full build over 240,000 documents — dense embedding indexing + BM25 keyword index side-by-side, then combined — covering every sub-objective of the lesson.",
        key_moments: [
          "Keyword vs semantic vs hybrid search",
          "Setting up the keyword (BM25) index",
          "Building embeddings (vector index)",
          "Running semantic (dense) retrieval",
          "Running BM25 keyword retrieval",
          "Combining both lists (RRF)",
        ],
        quality_verified: "Verified: 99K views.",
      },
      {
        title:
          "The Complete Guide to Hybrid Search in RAG (BM25 + Embeddings + Reranker)",
        channel: "Dave Ebbelaar",
        url: "https://www.youtube.com/watch?v=XvKiTfd6Xvo",
        watch_range: "0:00-43:56 (verified)",
        watch_note:
          "BM25 index, dense embeddings, and RRF fusion (core hybrid build)",
        bonus_extra:
          "Reranker (43:56-49:36) and NDCG@10 evaluation (49:36-54:27).",
        published_date: "2026-05",
        views: "≈43K",
        duration: "~55 min",
        language: "English",
        why_selected:
          "A recent, well-watched production build that implements the hybrid retrieval pipeline (BM25 + dense) with code and evaluation — a strong complementary project reference.",
        key_moments: [
          "Hybrid retrieval overview & data prep",
          "Building the BM25 keyword index",
          "Dense embeddings / dense search",
          "Fusing search results (RRF)",
          "Reranking & evaluation",
        ],
        quality_verified: "Verified: 43K views.",
      },
    ],
  },
  {
    id: "s4e13",
    num: "13",
    title: "Implementing Reciprocal Rank Fusion in Project",
    shortTitle: "Implement RRF in Code",
    overview:
      "Implementing RRF in project code: writing the fusion function (score = Σ 1/(k + rank)), merging dense + BM25 rankings, verifying the fused top-k output fed to the LLM.",
    videos: [
      {
        title: "What is reciprocal rank fusion in hybrid search?",
        channel: "Abhishek Thakur",
        url: "https://www.youtube.com/watch?v=2uBcjEecr38",
        watch_range: "0:00-7:52 (approx)",
        watch_note:
          "Whole concept explainer (reciprocal rank + combining rankings)",
        bonus_extra: "Companion blending code in the same GitHub repo.",
        published_date: "2025-11-27",
        views: "≈6.1K",
        duration: "7:52",
        language: "English",
        why_selected:
          "The most direct RRF video — derives the formula and shows the actual Python implementation for merging two ranked lists, exactly the fusion function core.",
        key_moments: [
          "How to calculate reciprocal rank",
          "Combining ranking functions",
          "Code walkthrough of the RRF function and fused top-k",
        ],
        quality_verified: "Verified: 6.1K views.",
      },
      {
        title:
          "RAG Tutorial 2026 #15: Reciprocal Rank Fusion for Enhanced RAG Performance",
        channel: "Harish Neel | AI",
        url: "https://www.youtube.com/watch?v=1qQCuWiRIfA",
        watch_range: "0:00-12:59 (approx)",
        watch_note: "Whole RRF implementation tutorial (LangChain)",
        bonus_extra:
          "Part of a structured RAG series; pull adjacent lessons for context.",
        published_date: "2025",
        views: "≈16K",
        duration: "12:59",
        language: "English",
        why_selected:
          "Focused RRF tutorial with worked examples and total-score computation — reinforces implementing and verifying the fused ranking in code.",
        key_moments: [
          "Calculating total RRF scores by hand",
          "Limitations and the K factor",
          "Key takeaways",
        ],
        quality_verified: "Verified: 16K views.",
      },
      {
        title:
          "The Complete Guide to Hybrid Search in RAG (BM25 + Embeddings + Reranker)",
        channel: "Dave Ebbelaar",
        url: "https://www.youtube.com/watch?v=XvKiTfd6Xvo",
        watch_range: "0:00-43:56 (verified)",
        watch_note:
          "BM25 index, dense embeddings, and RRF fusion (core hybrid build)",
        bonus_extra:
          "Reranker (43:56-49:36) and NDCG@10 evaluation (49:36-54:27).",
        published_date: "2026-05",
        views: "≈43K",
        duration: "~55 min",
        language: "English",
        why_selected:
          "Implements RRF in Python to fuse BM25 + dense embeddings, then validates the fused output and evaluates retrieval quality — including the fused top-k feeding the LLM.",
        key_moments: [
          "Reciprocal Rank Fusion — the fusion step",
          "Fusing search results in code",
          "Adding a reranker on the fused top-k",
          "Evaluating retrieval quality",
        ],
        quality_verified: "Verified: 43K views.",
      },
    ],
  },
];

// ============ Season 5 — From Chatbots to AI Agents (verified) ============
const SEASON5 = [
  {
    id: "s5e1",
    num: "01",
    title: "From Chatbots to AI Agents",
    shortTitle: "Chatbots to Agents",
    overview:
      "Chatbots/assistants/workflows vs agents; what makes an app agentic; the agent loop (observe/decide/act); components (model, instructions, tools, state, memory, environment); autonomy levels & human approval; common failure modes; when NOT to use an agent.",
    videos: [
      {
        title: "AI Agents, Clearly Explained",
        channel: "Jeff Su",
        url: "https://www.youtube.com/watch?v=FwOTs4UxQS4",
        published_date: "2025-04-08",
        views: "~5.9M",
        duration: "10:09",
        language: "English",
        why_selected:
          "The single most popular non-technical AI-agent explainer (5.9M views) — shows what an agent is, why it differs from a chatbot, and the observe/decide/act model with concrete examples.",
        watch_range: "Whole video (key: 2:30–7:30) [approx]",
        bonus_extra:
          "Gives a mental model you can reuse to evaluate any agentic app, not just code.",
        key_moments: [
          "Chatbot vs assistant vs agent",
          "The agent loop: perceive, think, act, repeat",
          "Real-world agent example",
          "Limitations and when agents over-promise",
        ],
        quality_verified: "Verified: 5.9M views, 2025-04-08.",
      },
      {
        title: "What is Agentic AI and How Does it Work?",
        channel: "codebasics",
        url: "https://www.youtube.com/watch?v=15_pppse4fY",
        published_date: "2025-05-02",
        views: "~954K",
        duration: "13:49",
        language: "English",
        why_selected:
          "codebasics' high-quality agentic-AI explainer — directly contrasts workflows (scripted LLM pipelines) with agentic systems and breaks down the internal loop and components.",
        watch_range:
          "Whole video (architecture breakdown: 7:00–12:00) [approx]",
        bonus_extra:
          "A clear workflow-vs-agent diagram doubles as a checklist for whether an app is actually agentic.",
        key_moments: [
          "Workflows vs agentic systems",
          "Why agents can think and act",
          "Components: model, tools, memory, loop",
          "Agentic loop example",
          "When simple workflows beat agents",
        ],
        quality_verified: "Verified: 954K views.",
      },
      {
        title:
          "AI Agent vs. ChatBot vs. LLM : What's the difference ? | Simply Explained",
        channel: "Apna College",
        url: "https://www.youtube.com/watch?v=yWW7ZqnRWpo",
        published_date: "2026-10-31",
        views: "~255K",
        duration: "16:03",
        language: "Hindi",
        why_selected:
          "A very recent, beginner-friendly Hindi explainer that cleanly separates chatbot, LLM, and agent — matching the lesson's first topic for Hindi learners.",
        watch_range: "Whole video (chatbot-vs-agent: ~4:00–10:00) [approx]",
        bonus_extra:
          "Covers assistant vs agent with simple everyday analogies useful for explaining to non-technical stakeholders.",
        key_moments: [
          "What is an LLM?",
          "What is a chatbot? (stateless Q&A)",
          "What is an AI agent? (tools + loop)",
          "Side-by-side comparison",
          "When to use which",
        ],
        quality_verified: "Verified: 255K views, Hindi.",
      },
      {
        title:
          "AI AGENTS Clearly Explained in 15 Minutes [Free Resources] — Telugu",
        channel: "Harsha Verse",
        url: "https://www.youtube.com/watch?v=RVYBbIK3i5M",
        published_date: "2025-06-30",
        views: "~62K",
        duration: "15:50",
        language: "Telugu",
        why_selected:
          "One of the best Telugu-language agent explainers — covers agents vs chatbots, the loop, and autonomy in Telugu.",
        watch_range: "Whole video (loop & tools: ~5:00–12:00) [approx]",
        bonus_extra:
          "Links a detailed free learning roadmap/resources in the description for continuing the agentic journey.",
        key_moments: [
          "Chatbot vs AI agent (Telugu)",
          "The agent loop: plan → act → observe",
          "Tools, memory and autonomy",
          "Real agent examples",
          "Free resources & roadmap",
        ],
        quality_verified: "Verified: 62K views, Telugu.",
      },
    ],
  },
  {
    id: "s5e2",
    num: "02",
    title: "Tool Calling and Structured Outputs",
    shortTitle: "Tool Calling & Structured Outputs",
    overview:
      "How LLM tool/function calling works; tool schemas/descriptions/parameters; JSON Schema + runtime validation (Zod); structured outputs; sequential vs parallel tool calls; tool error recovery; streaming/partial output; model-requests vs app-executes; auth checks before tools run.",
    videos: [
      {
        title: "What is Tool Calling? Connecting LLMs to Your Data",
        channel: "IBM Technology",
        url: "https://www.youtube.com/watch?v=h8gMhXYAv1k",
        published_date: "2025-01-13",
        views: "~71K",
        duration: "4:56",
        language: "English",
        why_selected:
          "A tight 5-minute conceptual intro to function/tool calling: why models can't execute anything, how the model emits a call and the app runs it, and the model-vs-app responsibility split.",
        watch_range:
          "Whole video (model-requests-vs-app-executes: 1:30–4:00) [approx]",
        bonus_extra:
          "Explains the model proposes but your code executes — the exact principle in the lesson.",
        key_moments: [
          "Why LLMs need tools",
          "What a tool call is",
          "Model proposes, app executes",
          "Function schemas & parameters",
        ],
        quality_verified: "Verified: 71K views.",
      },
      {
        title: "Tool Calling in AI Agents | OpenAI Agent SDK with Typescript",
        channel: "Piyush Garg",
        url: "https://www.youtube.com/watch?v=2kQ6fF2wIw8",
        published_date: "2025-11-06",
        views: "~17K",
        duration: "22:06",
        language: "English",
        why_selected:
          "The closest TypeScript-first match — builds agents and wires tools in TypeScript using OpenAI's Agent SDK, covering real tool-call coding and error recovery.",
        watch_range: "Whole video (tool wiring: ~6:00–16:00) [approx]",
        bonus_extra:
          "Also demonstrates agent context and attaching state/config to agents, extending the lesson's state/memory component.",
        key_moments: [
          "Setting up an agent project (TS)",
          "Defining tools & schemas in TS",
          "Handling tool results in the loop",
          "Multi-tool agent demo",
        ],
        quality_verified: "Verified: 17K views.",
      },
      {
        title: "OpenAI Structured Output - All You Need to Know",
        channel: "Dave Ebbelaar",
        url: "https://www.youtube.com/watch?v=fuMKrKlaku4",
        published_date: "2024-08-08",
        views: "~65K",
        duration: "24:46",
        language: "English",
        why_selected:
          "A focused practical deep-dive on structured outputs — getting guaranteed-valid JSON via schemas and validation, the heart of this lesson.",
        watch_range:
          "Whole video (schema/JSON structuring: 5:00–18:00) [approx]",
        bonus_extra:
          "Shows defining output schemas so downstream code never crashes on malformed JSON — the same motivation as JSON Schema + Zod.",
        key_moments: [
          "Why structured outputs matter",
          "Defining an output schema",
          "Forcing structured responses",
          "Parsing & type safety",
          "Limitations & pitfalls",
        ],
        quality_verified: "Verified: 65K views.",
      },
      {
        title: "Mastering ZOD for validation in Nextjs",
        channel: "Chai aur Code",
        url: "https://www.youtube.com/watch?v=g1iqZpXklnY",
        published_date: "2024-04-09",
        views: "~160K",
        duration: "41:14",
        language: "Hindi",
        why_selected:
          "Zod is exactly the runtime-validation library the course pairs with JSON Schema; this is the most popular Indian programming channel's comprehensive Zod tutorial in TS/JS.",
        watch_range: "Whole video (schema & .safeParse: 8:00–25:00) [approx]",
        bonus_extra:
          "Covers TypeScript type inference from Zod schemas (z.infer) to keep tool-argument types and runtime checks in sync.",
        key_moments: [
          "Why Zod",
          "Primitive & object schemas",
          ".parse vs .safeParse error handling",
          "Inferring TS types from schemas",
          "Advanced/nested validation",
        ],
        quality_verified: "Verified: 160K views, Hindi.",
      },
    ],
  },
  {
    id: "s5e3",
    num: "03",
    title: "Build an Agent Loop from Scratch",
    shortTitle: "Agent Loop from Scratch",
    overview:
      "Model request/response cycles; tool-call messages & results; ReAct; conversation/tool-call history; sequential/controlled-parallel execution; stop conditions/max steps/token budgets; timeouts/retries/error recovery; preventing infinite loops & repeated calls; separating model decisions from control logic.",
    videos: [
      {
        title:
          "Build an AI Agent From Scratch in Python - Tutorial for Beginners",
        channel: "Tech With Tim",
        url: "https://www.youtube.com/watch?v=bTMPwUgLZf0",
        published_date: "2025-03-14",
        views: "~1M",
        duration: "34:19",
        language: "English",
        why_selected:
          "Builds a genuine agent loop from zero — model request → tool call → result → repeat — with termination conditions and error handling, mirroring the lesson's objectives (concepts; Python).",
        watch_range:
          "Whole video (core loop & tool-call handling: 12:00–30:00) [approx]",
        bonus_extra:
          "Shows how to stop the loop and avoid runaway/hallucinated tool calls — the lesson's prevent-infinite-loops bullet.",
        key_moments: [
          "Setup & model client",
          "Defining tools/functions",
          "The agent loop (observe→decide→act)",
          "Handling tool results & stopping conditions",
        ],
        quality_verified: "Verified: ~1M views.",
      },
      {
        title: "Building AI Agent from Scratch",
        channel: "Piyush Garg",
        url: "https://www.youtube.com/watch?v=vUYnRGotTbo",
        published_date: "2025-01-18",
        views: "~540K",
        duration: "36:34",
        language: "English",
        why_selected:
          "A highly popular JavaScript/TypeScript-flavored from-scratch build — closest language match. Walks the request/response cycle, tool-call messages, and control loop.",
        watch_range:
          "Whole video (agent-loop & message history: 10:00–30:00) [approx]",
        bonus_extra:
          "Discusses keeping conversation/tool-call history correctly ordered — the exact conversation-history requirement.",
        key_moments: [
          "Naive chatbot → agent jump",
          "Designing the loop",
          "Model request/response cycle",
          "Tool calls & feeding results back",
          "Full working agent demo",
        ],
        quality_verified: "Verified: 540K views.",
      },
      {
        title: "Agentic AI – Complete Course for Beginners",
        channel: "freeCodeCamp.org",
        url: "https://www.youtube.com/watch?v=Zy7EXDONlTY",
        published_date: "2026-07-30",
        views: "~755K",
        duration: "24h 15m",
        language: "English",
        why_selected:
          "The definitive recent course on production agent loops (LangChain/LangGraph) — covering the loop, ReAct reasoning, sequential/parallel/conditional flows, memory, and human-in-the-loop.",
        watch_range:
          "Use the course's own chapters (agentic fundamentals → building LLM agents & loops → LangGraph flows → HITL) [approx]",
        bonus_extra:
          "Includes RAG, memory, and multi-agent orchestration — a springboard beyond a single loop.",
        key_moments: [
          "Agentic fundamentals & validation",
          "Building a tool-calling agent loop",
          "ReAct / reasoning-and-action",
          "Sequential + parallel LangGraph flows",
          "Human-in-the-loop approval & memory",
        ],
        quality_verified: "Verified: 755K views, 24h course.",
      },
      {
        title: "ReAct AI Agents, clearly explained!",
        channel: "Akshay Pachaar",
        url: "https://www.youtube.com/watch?v=vFdIrZyKEwQ",
        published_date: "2024-11-30",
        views: "~29K",
        duration: "5:45",
        language: "English",
        why_selected:
          "A crisp, visual 6-minute explanation of the ReAct (Reasoning + Acting) pattern — the exact reasoning loop the build-from-scratch section is based on.",
        watch_range:
          "Whole video (reasoning/action cycle animation: 2:00–5:00) [approx]",
        bonus_extra:
          "Shows how the Thought → Action → Observation cycle is exactly what you encode as the agent loop's message history.",
        key_moments: [
          "Why agents need to reason",
          "The ReAct pattern idea",
          "Thought → Action → Observation cycle",
          "How it becomes the agent loop",
          "When ReAct helps vs hurts",
        ],
        quality_verified: "Verified: 29K views.",
      },
    ],
  },
  {
    id: "s5e4",
    num: "04",
    title: "Agents vs Workflows: Engineering Design Patterns",
    shortTitle: "Agents vs Workflows",
    overview:
      "Prompt chaining; routing/classification; parallelization; orchestrator-worker; evaluator-optimizer; plan-and-execute; deterministic code vs model-driven decisions; cost/latency/accuracy/complexity trade-offs; choosing the simplest reliable architecture.",
    videos: [
      {
        title: "Building more effective AI agents",
        channel: "Anthropic",
        url: "https://www.youtube.com/watch?v=uhJJgc-0iTQ",
        published_date: "2025-10-17",
        views: "~108K",
        duration: "18:58",
        language: "English",
        why_selected:
          "Official Anthropic technical talk whose workflow/agent pattern taxonomy matches the lesson almost exactly (plan-and-execute, orchestrator/worker, evaluator-optimizer, parallelization). Canonical source.",
        watch_range: "Whole video (0:00–18:58) [verified chapters]",
        bonus_extra:
          "Ends with practical best practices on context engineering and MCPs that bridge into Lessons 5–6.",
        key_moments: [
          "Evolution of workflows and agents",
          "Value of simple agent architectures",
          "Orchestrators, subagents, tool calling",
          "Parallelization & test-time compute",
          "Common agent failure modes",
        ],
        quality_verified: "Verified: 108K views, official.",
      },
      {
        title: "Building Effective Agents with LangGraph",
        channel: "LangChain",
        url: "https://www.youtube.com/watch?v=aHCDrAbH_go",
        published_date: "2025-01-27",
        views: "~275K",
        duration: "31:49",
        language: "English",
        why_selected:
          "The only video that walks every design pattern (prompt chaining, parallelization, routing, orchestrator-worker, evaluator-optimizer) as runnable LangGraph code, from the framework's official channel.",
        watch_range:
          "5:00–24:00 covers the patterns; full video 0:00–31:49 [verified chapters]",
        bonus_extra:
          "Includes a real agent-loop implementation beyond workflows (24:00–30:00), showing where patterns end and autonomy begins.",
        key_moments: [
          "Pattern 1: Prompt Chaining",
          "Pattern 2: Parallelization",
          "Pattern 3: Routing with LLMs",
          "Pattern 4: Orchestrator-Worker",
          "Pattern 5: Evaluator-Optimizer",
          "Implementing a basic agent loop",
        ],
        quality_verified: "Verified: 275K views.",
      },
      {
        title: "AI agent design patterns",
        channel: "Google Cloud Tech",
        url: "https://www.youtube.com/watch?v=GDm_uH6VxPY",
        published_date: "2026-02-27",
        views: "~486K",
        duration: "8:21",
        language: "English",
        why_selected:
          "Concise, well-produced overview of the core orchestration patterns (single, sequential, parallel) with production framing — a high-view efficient primer.",
        watch_range: "Whole video (0:00–8:21) [verified chapters]",
        bonus_extra:
          "Great for the deterministic-code vs model-driven-decisions trade-off discussion.",
        key_moments: [
          "Pattern 1: Single agent",
          "Pattern 2: Sequential agent (prompt chaining)",
          "Pattern 3: Parallel agent",
          "When to use each pattern",
        ],
        quality_verified: "Verified: 486K views.",
      },
    ],
  },
  {
    id: "s5e5",
    num: "05",
    title: "Context Engineering and Memory",
    shortTitle: "Context Engineering & Memory",
    overview:
      "What enters the context window & why selection matters; system instructions/history/tool results/retrieved docs; context budgeting & prioritization; conversation summarization/compaction; short-term vs long-term memory; session history; persistent memory in PostgreSQL; when vector memory is useful; updating/correcting/deleting memory; privacy/tenant boundaries.",
    videos: [
      {
        title:
          "Context Engineering vs. Prompt Engineering: Smarter AI with RAG & Agents",
        channel: "IBM Technology",
        url: "https://www.youtube.com/watch?v=vD0E3EUb8-8",
        published_date: "2025-08-18",
        views: "~283K",
        duration: "7:52",
        language: "English",
        why_selected:
          "Directly addresses the lesson's first half: what enters the context window and why selection matters, separating context engineering from prompt engineering.",
        watch_range: "Whole video (0:00–7:52) [verified chapters]",
        bonus_extra:
          "Includes an actual agentic-AI demonstration showing how dynamic prompts/tools reshape context in real time.",
        key_moments: [
          "Defining prompt vs context",
          "Agentic AI demonstration",
          "Prompt engineering techniques",
          "Context engineering components",
          "Tools and dynamic prompts",
        ],
        quality_verified: "Verified: 283K views.",
      },
      {
        title: "Agent Memory EXPLAINED - Complete Architecture",
        channel: "Hugging Face (Alejandro AO)",
        url: "https://www.youtube.com/watch?v=aYfZN8t6AQs",
        published_date: "2026-08-17",
        views: "~79K",
        duration: "28:33",
        language: "English",
        why_selected:
          "The most comprehensive agent-memory architecture breakdown — persistent memory, storage databases (Mem0), ingestion, and semantic vs BM25 retrieval; maps to short/long-term, session history, and vector memory.",
        watch_range:
          "Whole video (memory layer focus: 0:55–17:00) [verified chapters]",
        bonus_extra:
          "Explains retrieval trade-offs (dense vectors vs BM25 vs entity boosting) — groundwork for Lesson 6.",
        key_moments: [
          "What agent memory is",
          "Persistent memory across agents",
          "Memory ingestion pipeline",
          "Retrieval: queries & semantic search",
          "Retrieval: BM25 & entity boosting",
        ],
        quality_verified: "Verified: 79K views.",
      },
      {
        title:
          "How to add long-term memory using PostgreSQL to LangGraph ReAct agent",
        channel: "Code AI with Rok",
        url: "https://www.youtube.com/watch?v=hE8C2M8GRLo",
        published_date: "2024-12-05",
        views: "~21K",
        duration: "10:40",
        language: "English",
        why_selected:
          "The closest practical match to persistent memory in a relational DB (PostgreSQL) — upgrades a LangGraph agent to a PostgreSQL checkpointer with setup and verification.",
        watch_range:
          "5:51–10:08 is the persistent PostgreSQL implementation; full video 0:00–10:40 [verified]",
        bonus_extra:
          "A companion video extends this to PostgreSQL + pgvector for semantic memory.",
        key_moments: [
          "LangGraph PostgreSQL checkpointer",
          "In-memory ReAct agent example",
          "Persistent-memory implementation using PostgreSQL",
          "Agent with persistent memory demo",
        ],
        quality_verified: "Verified: 21K views.",
      },
      {
        title:
          "Mastering Context Engineering: Retrieval, Hard Filters, and Multi-Turn Memory",
        channel: "Aishwarya Srinivasan",
        url: "https://www.youtube.com/watch?v=r7ZnrKCjVj4",
        published_date: "2026-11-18",
        views: "~20K",
        duration: "20:01",
        language: "English",
        why_selected:
          "Covers the parts most videos skip: context budgeting/token prioritization, hard filters, hybrid retrieval, and multi-turn memory evolution over a session.",
        watch_range:
          "5:49–14:00 covers hard filters, token budgets, and vector retrieval; full video 0:00–20:01 [verified]",
        bonus_extra:
          "Includes production concerns (quantization, memory efficiency, scaling) useful for the privacy/tenant-boundary discussion.",
        key_moments: [
          "Boundaries of the context window",
          "Keyword vs semantic vs hybrid retrieval",
          "Hard filters & managing token budgets",
          "Building a vector retrieval layer",
          "Multi-turn conversations & evolving preferences",
        ],
        quality_verified: "Verified: 20K views.",
      },
    ],
  },
  {
    id: "s5e6",
    num: "06",
    title: "Agentic RAG",
    shortTitle: "Agentic RAG",
    overview:
      "Retrieval as a tool the agent can choose to use; traditional vs agentic RAG; query rewriting/decomposition; multi-step retrieval; dense/sparse/hybrid retrieval; re-ranking & context selection; source attribution/citations; access-controlled retrieval; prompt injection in retrieved documents.",
    videos: [
      {
        title: "What is Agentic RAG?",
        channel: "IBM Technology",
        url: "https://www.youtube.com/watch?v=0z9_MhcYvcY",
        published_date: "2024-10-28",
        views: "~368K",
        duration: "5:41",
        language: "English",
        why_selected:
          "The clearest 5-minute distinction between traditional and agentic RAG, emphasizing retrieval as an agent-driven tool and multi-source routing.",
        watch_range: "Whole video (0:00–5:41) [verified chapters]",
        bonus_extra:
          "Touches on advanced agent capabilities (query decomposition, dynamic tool choice).",
        key_moments: [
          "Understanding RAG basics",
          "Introduction to agentic RAG",
          "Multi-source data routing",
          "Advanced agent capabilities",
        ],
        quality_verified: "Verified: 368K views.",
      },
      {
        title: "What Is Agentic RAG?",
        channel: "Krish Naik",
        url: "https://www.youtube.com/watch?v=HodCjnGv8Ag",
        published_date: "2025-05-02",
        views: "~216K",
        duration: "14:50",
        language: "English",
        why_selected:
          "Clearly lays out why traditional RAG fails (fixed pipeline, no reasoning) and how agentic RAG fixes it with query rewriting, tool selection, and iteration — plus a working implementation.",
        watch_range:
          "8:36–11:58 concept; 11:58–14:50 implementation; full 0:00–14:50 [verified]",
        bonus_extra:
          "Includes a live code demo of the agentic retrieval loop (LangGraph-flavored).",
        key_moments: [
          "Traditional RAG explained",
          "Limitations of traditional RAG",
          "Agentic RAG concept",
          "Implementation demonstration",
        ],
        quality_verified: "Verified: 216K views.",
      },
      {
        title: "Agentic RAG Simply Explained",
        channel: "codebasics",
        url: "https://www.youtube.com/watch?v=KurGnK76-EU",
        published_date: "2025-07-21",
        views: "~94K",
        duration: "6:26",
        language: "English",
        why_selected:
          "A genuinely simple side-by-side comparison of traditional vs agentic RAG workflows — a great gut-level companion, accessible to Hindi/Telugu learners.",
        watch_range: "Whole video (0:00–6:26) [verified chapters]",
        bonus_extra:
          "Good for reviewing why RAG pipelines need an agent layer before implementing re-ranking/hybrid search.",
        key_moments: [
          "Traditional RAG workflows",
          "Agentic RAG concepts",
          "Comparing RAG approaches",
        ],
        quality_verified: "Verified: 94K views.",
      },
      {
        title: "RAG Explained: From BM25 to Agentic RAG (CS329Z Lecture 3)",
        channel: "Stanford Online (Diyi Yang)",
        url: "https://www.youtube.com/watch?v=psLc-46GqY0",
        published_date: "2026-11-11",
        views: "~76K",
        duration: "76:31",
        language: "English",
        why_selected:
          "Rigorously covers retrieval internals: dense/sparse/hybrid, BM25 vs DPR, re-ranking (bi/cross-encoders, ColBERT), and agentic RAG methods (Self-RAG, CRAG, Search-R1) plus failure modes.",
        watch_range:
          "45:14–65:40 hybrid search & re-ranking; 68:18–74:29 agentic RAG; long-form [verified]",
        bonus_extra:
          "Includes RAG failure modes and retrieval evaluation metrics — useful for citations and access-controlled retrieval.",
        key_moments: [
          "BM25 vs dense retrieval (DPR)",
          "Retrieval metrics & hybrid search",
          "Bi-encoders vs cross-encoders vs ColBERT",
          "Agentic RAG: Self-RAG, CRAG, Search-R1",
          "RAG failure modes",
        ],
        quality_verified: "Verified: 76K views, Stanford.",
      },
    ],
  },
  {
    id: "s5e7",
    num: "07",
    title: "Model Context Protocol (MCP)",
    shortTitle: "Model Context Protocol",
    overview:
      "Why MCP exists; Host/Client/Server architecture; Tools/Resources/Prompts; tool discovery & invocation; local vs remote servers; transports (stdio, Streamable HTTP); auth concepts; MCP vs direct REST; MCP vs function calling; protocol versioning/outdated tutorials.",
    videos: [
      {
        title: "Understanding MCP From Scratch",
        channel: "LangChain (official)",
        url: "https://www.youtube.com/watch?v=CDjjaTALI68",
        published_date: "2025-03-18",
        views: "~15K",
        duration: "12:22",
        language: "English",
        why_selected:
          "Official LangChain deep-dive that demystifies MCP from first principles (a USB-C port for AI), then builds an MCP server and connects it to Claude/Cursor/Windsurf.",
        watch_range: "1:15–10:19 [verified chapters]",
        bonus_extra:
          "Touches on resources vs tools and runs the MCP Inspector — bridges into Lesson 8.",
        key_moments: [
          "Motivation & the N×N integration problem",
          "MCP as a client-server protocol",
          "Defining a server: tools and resources",
          "Running the MCP Inspector",
          "Configuring servers for Claude/Cursor/Windsurf",
        ],
        quality_verified: "Verified: 15K views, official.",
      },
      {
        title: "The Model Context Protocol (MCP)",
        channel: "Anthropic (official)",
        url: "https://www.youtube.com/watch?v=CQywdSdi5iA",
        published_date: "2025-06-16",
        views: "~260K",
        duration: "19:35",
        language: "English",
        why_selected:
          "First-party interview with MCP co-creator David Soria Parra — motivation, the three primitives, philosophy vs direct APIs, open-sourcing, and versioning.",
        watch_range: "0:35–14:57 [verified chapters]",
        bonus_extra:
          "Practical where-to-start tips + Claude 4 improvements context for post-2024 tutorials.",
        key_moments: [
          "Core components: tools, resources, prompts",
          "Origin story: the copy-paste problem",
          "Going open source and governance",
          "Adoption state and ecosystem",
          "Tips for getting started",
        ],
        quality_verified: "Verified: 260K views.",
      },
      {
        title: "Claude's Model Context Protocol is here... Let's test it",
        channel: "Fireship",
        url: "https://www.youtube.com/watch?v=HyzlYwjoXOQ",
        published_date: "2025-03-31",
        views: "~1.3M",
        duration: "8:08",
        language: "English",
        why_selected:
          "The most-watched MCP explainer — contrasts MCP with REST/GraphQL/RPC, explains resources vs tools, builds a TypeScript server, and covers transports.",
        watch_range: "0:47–7:23 [verified chapters]",
        bonus_extra:
          "Ends on a frank security warning about arbitrary tool execution — pairs with Lesson 8.",
        key_moments: [
          "MCP explained: USB-C port for AI",
          "Building an MCP server (TypeScript SDK)",
          "Resources vs. tools (read vs. action)",
          "Zod validation",
          "Connecting Claude to the server",
          "Risks, security, future",
        ],
        quality_verified: "Verified: 1.3M views.",
      },
    ],
  },
  {
    id: "s5e8",
    num: "08",
    title: "Building and Securing an MCP Server",
    shortTitle: "Build & Secure MCP Server",
    overview:
      "MCP TypeScript SDK; creating tools/resources/prompts; tool names/descriptions/schemas; connecting to services/DBs; input validation/output shaping; OAuth-based authorization; identity & permission propagation; read vs write; safe session/state; logging/error handling/testing with MCP Inspector; avoiding unrestricted DB access & arbitrary command execution.",
    videos: [
      {
        title:
          "MCP Server Tutorial | Build your first MCP Server with TypeScript SDK",
        channel: "logicBase Labs",
        url: "https://www.youtube.com/watch?v=XC49e0pliEE",
        published_date: "2025-06-22",
        views: "~25K",
        duration: "51:47",
        language: "English",
        why_selected:
          "A complete beginner-friendly TypeScript MCP build with the official SDK: server creation, tool/resource/prompt registration, meaningful naming, Zod validation, stdio, and client wiring.",
        watch_range: "27:27–51:06 is the build section [verified chapters]",
        bonus_extra:
          "Provides the conceptual how-MCP-communicates (17:26) and an opportunity-for-web-developers motivator (24:37).",
        key_moments: [
          "How an MCP server works (lifecycle)",
          "How MCP communicates (stdio/framing)",
          "Tools, resources, prompts",
          "Building your first server with the TS SDK",
          "Defining a tool: name, description, Zod schema",
          "Connecting/testing from a client",
        ],
        quality_verified: "Verified: 25K views.",
      },
      {
        title: "Build & Test a MCP Server with TypeScript and MCP Inspector",
        channel: "Roy Derks",
        url: "https://www.youtube.com/watch?v=TMmin7oZ84w",
        published_date: "2025-06-14",
        views: "8.2K",
        duration: "13:28",
        language: "English",
        why_selected:
          "Directly targets logging/error handling/testing with the MCP Inspector — wraps a real public API as an MCP server and uses the Inspector (Postman for MCP).",
        watch_range: "Full watch (core ~4:30–12:30); 0:00–13:28",
        bonus_extra:
          "Emphasizes returning stringified JSON and bounded result sizes — a practical output-shaping habit.",
        key_moments: [
          "Boilerplate MCP TS server setup",
          "Adding a tool with schema/description",
          "Fetching from an external REST API safely",
          "Launching the MCP Inspector",
          "Listing tools & validating responses",
          "End-to-end test",
        ],
        quality_verified: "Verified: 8.2K views.",
      },
      {
        title: "Claude's Model Context Protocol is here... Let's test it",
        channel: "Fireship",
        url: "https://www.youtube.com/watch?v=HyzlYwjoXOQ",
        published_date: "2025-03-31",
        views: "~1.3M",
        duration: "8:08",
        language: "English",
        why_selected:
          "Covers the security-critical design choices: resource vs tool semantics (read-only vs side-effect), schema validation to stop hallucinated inputs, and a warning about write/execute powers.",
        watch_range: "2:37–7:23 [verified chapters]",
        bonus_extra:
          "The closing risk discussion (unrestricted DB writes, tool abuse) seeds why MCP servers need authorization and least privilege.",
        key_moments: [
          "Resources vs. tools: read-only vs. mutation",
          "Validation with Zod to constrain inputs",
          "Attaching the server to a client with permissions",
          "Security risks: arbitrary execution & data exposure",
        ],
        quality_verified: "Verified: 1.3M views.",
      },
    ],
  },
  {
    id: "s5e9",
    num: "09",
    title: "Agent Frameworks and Stateful Orchestration",
    shortTitle: "Agent Frameworks / LangGraph.js",
    overview:
      "Why frameworks exist; what LangGraph.js provides; graphs/nodes/edges/state; conditional routing & loops; checkpoints/persistent state; interruptions/resume/streaming; tool integration & error paths; LangGraph.js vs provider SDKs; framework lock-in & when not to use one.",
    videos: [
      {
        title:
          "Build an Autonomous AI Agent with Javascript and LangGraph (tutorial for beginners)",
        channel: "notJust.dev",
        url: "https://www.youtube.com/watch?v=nNfi9H4mFFE",
        published_date: "2025-03-08",
        views: "~23K",
        duration: "1:51:06",
        language: "English",
        why_selected:
          "The best free end-to-end LangGraph.js beginner course — builds a real autonomous agent in JavaScript covering ReAct, nodes/edges, state, tools, and memory.",
        watch_range: "Full (core graph ~25:00–80:00); 0:00–1:51:06",
        bonus_extra:
          "Demonstrates a sandboxed code-execution tool and deployment — tangible tool-integration/error-path example in TS/JS.",
        key_moments: [
          "Installing LangGraph.js",
          "The ReAct agent: model + tools + routing",
          "Defining graph nodes and edges",
          "Adding a secure code-executor tool",
          "Short-term and long-term memory",
          "Deploying the agent",
        ],
        quality_verified: "Verified: 23K views.",
      },
      {
        title: "Building ToolLLM With LangGraph.js",
        channel: "LangChain (official)",
        url: "https://www.youtube.com/watch?v=xbZzJjBm6t4",
        published_date: "2024-03-29",
        views: "~30K",
        duration: "1:40:42",
        language: "English",
        why_selected:
          "Official LangChain production walkthrough of a tool-calling LLM with LangGraph.js — the canonical reference for graphs/nodes/edges/state from the framework authors.",
        watch_range: "0:00–40:00 (concepts + first build); full 1:40:42",
        bonus_extra:
          "First-party; doubles as documentation on how LangGraph.js composes with provider SDKs.",
        key_moments: [
          "Why use LangGraph.js over raw SDKs",
          "Defining graph state annotations",
          "Nodes, edges, and conditional routing",
          "Binding tools and tool-call execution",
          "Handling multi-step agent loops",
        ],
        quality_verified: "Verified: 30K views, official.",
      },
      {
        title: "How to Build an Agent with Auth and Payments - LangGraph.js",
        channel: "LangChain (official)",
        url: "https://www.youtube.com/watch?v=4Z2uBtIfmfE",
        published_date: "2025-06-30",
        views: "~10K",
        duration: "~45 min",
        language: "English",
        why_selected:
          "A modern official LangGraph.js example showcasing checkpoints/persistent state, HITL interruptions and resume, streaming, error paths — plus auth/payments as a realistic case.",
        watch_range:
          "Full video (checkout/state sections are core) ~45 min [approx]",
        bonus_extra:
          "Auth + payments is realistic for thinking about permission propagation and interrupts — a strong capstone tie-in.",
        key_moments: [
          "Defining graph structure and typed state",
          "Checkpoints and persistent thread state",
          "Human-in-the-loop interruption and resume",
          "Streaming output and error handling",
          "Deployment and when not to over-engineer",
        ],
        quality_verified: "Verified: 10K views, official.",
      },
    ],
  },
  {
    id: "s5e10",
    num: "10",
    title: "Human-in-the-Loop and Workflow Reliability",
    shortTitle: "Human-in-the-Loop & Reliability",
    overview:
      "Why agents should not act fully autonomously; approval gates & permission boundaries; draft/review/approve/reject/resume; pause/resume; retries/exponential backoff/timeouts; idempotency & duplicate-action prevention; partial failures & interrupted tasks; durable state/execution history; role-based permissions; audit logs.",
    videos: [
      {
        title:
          "LangGraph interrupt: Making it easier to build human-in-the-loop agents",
        channel: "LangChain",
        url: "https://www.youtube.com/watch?v=6t7YJcEFUIY",
        published_date: "2024-12-14",
        views: "~25K",
        duration: "7:49",
        language: "English",
        why_selected:
          "Official LangChain deep-dive on the interrupt() primitive — the core mechanic behind approval gates and pause/resume in agent workflows.",
        watch_range: "0:00–7:49 [verified chapters]",
        bonus_extra:
          "Shows production-grade persistence (state saved across interruptions) — the foundation for durable execution/history.",
        key_moments: [
          "Introduction to human-in-the-loop",
          "LangGraph persistence layer",
          "The interrupt function",
          "Interrupt implementation example",
          "Common use cases",
        ],
        quality_verified: "Verified: 25K views.",
      },
      {
        title:
          "Simplifying distributed systems development with Temporal's durable execution",
        channel: "Stripe Developers (Temporal)",
        url: "https://www.youtube.com/watch?v=0yZAqIsyskA",
        published_date: "2025-10-20",
        views: "~132K",
        duration: "22:24",
        language: "English",
        why_selected:
          "Real-world treatment of retries, exponential backoff, timeouts, idempotency, and durable state — using a live expense-report demo, making partial-failure/interrupted-task concrete.",
        watch_range: "Whole video (0:00–22:24) [verified chapters]",
        bonus_extra:
          "Explains why normal code breaks when processes crash, and how durable execution replays state — a great mental model.",
        key_moments: [
          "Expense report example",
          "What happens when your app crashes mid-process",
          "Live demo: normal vs durable execution",
          "Handling network failures and automatic retries",
        ],
        quality_verified: "Verified: 132K views.",
      },
      {
        title: "What is Human In The Loop with AI? How HITL Shapes AI Systems",
        channel: "IBM Technology",
        url: "https://www.youtube.com/watch?v=9iS-YYLIXiw",
        published_date: "2026-03-17",
        views: "~29K",
        duration: "10:43",
        language: "English",
        why_selected:
          "A clear conceptual overview of HITL — when human approval/oversight matters, permission boundaries, and auditability in enterprise AI.",
        watch_range: "Whole video (0:00–10:43) [approx]",
        bonus_extra:
          "IBM Technology is a reliable vendor channel; a good hook before the code-centric LangGraph/Temporal material.",
        key_moments: [
          "What HITL means and why it matters",
          "Where human approval is required",
          "Permission and oversight boundaries",
          "Auditability and compliance considerations",
        ],
        quality_verified: "Verified: ~29K views, IBM Technology.",
      },
    ],
  },
  {
    id: "s5e11",
    num: "11",
    title: "Multi-Agent Systems and A2A",
    shortTitle: "Multi-Agent & A2A",
    overview:
      "Single vs multi-agent; supervisor/worker/specialist patterns; handoffs & delegation; agents as tools; context/memory sharing; coordination/concurrency/conflict; failure/stop conditions; preventing infinite delegation; Agent2Agent (A2A) protocol & when relevant vs API/MCP; cost/latency trade-offs.",
    videos: [
      {
        title:
          "Agent2Agent (A2A) Crash Course: Full Walkthrough With Real Multi-Agent Examples",
        channel: "aiwithbrandon",
        url: "https://www.youtube.com/watch?v=mFkw3p5qSuA",
        published_date: "2025-06-11",
        views: "~81K",
        duration: "1:30:40",
        language: "English",
        why_selected:
          "The most hands-on, up-to-date A2A protocol tutorial — builds real multi-agent systems across ADK, CrewAI, and LangGraph with a common A2A agent card.",
        watch_range: "Whole video (0:00–1:30:40) [verified chapters]",
        bonus_extra:
          "Contrasts A2A vs MCP implicitly and gives cost/latency context across stacks.",
        key_moments: [
          "A2A overview",
          "Simple A2A example",
          "Multi-agent A2A overview",
          "Remote CrewAI A2A agent",
          "Remote LangGraph A2A agent",
          "Run multi-agent demo",
        ],
        quality_verified: "Verified: 81K views.",
      },
      {
        title:
          "A2A Protocol (Agent2Agent) Explained: How AI Agents Collaborate",
        channel: "IBM Technology",
        url: "https://www.youtube.com/watch?v=Tud9HLTk8hg",
        published_date: "2025-10-06",
        views: "~96K",
        duration: "8:52",
        language: "English",
        why_selected:
          "A concise, accurate primer on what A2A is, when it's relevant vs MCP/API, and the coordination model behind agent-to-agent collaboration.",
        watch_range: "Whole video (0:00–8:52) [verified chapters]",
        bonus_extra:
          "Directly addresses the A2A vs API/MCP trade-offs question in a vendor-neutral way.",
        key_moments: [
          "What A2A solves for multi-agent systems",
          "How agents discover and talk",
          "A2A vs MCP vs API",
          "When to use A2A",
        ],
        quality_verified: "Verified: 96K views.",
      },
      {
        title: "Hierarchical multi-agent systems with LangGraph",
        channel: "LangChain",
        url: "https://www.youtube.com/watch?v=B_0TNuYi56w",
        published_date: "2025-02-12",
        views: "~57K",
        duration: "11:00",
        language: "English",
        why_selected:
          "Official LangChain introduction to the Supervisor pattern — supervisor/worker/specialist architecture, tool-based handoffs, memory sharing, and stopping runaway delegation.",
        watch_range: "Whole video (0:00–11:00) [verified chapters]",
        bonus_extra:
          "Also demonstrates hierarchical teams and built-in human-in-the-loop/streaming support.",
        key_moments: [
          "Supervisor pattern explained",
          "Information handoff mechanism",
          "Code implementation",
          "Trace analysis & flow",
          "Hierarchical supervisor systems",
        ],
        quality_verified: "Verified: 57K views.",
      },
      {
        title: "Building Agents And Multi Agents With LangGraph - Part 3",
        channel: "Krish Naik",
        url: "https://www.youtube.com/watch?v=E0fQWFNqGgg",
        published_date: "2025-07-02",
        views: "~48K",
        duration: "~47 min",
        language: "English",
        why_selected:
          "Popular, beginner-friendly coverage of supervisor vs swarm vs hierarchical patterns and the Command primitive for handoffs — fills the single-vs-multi-agent decision and coordination/conflict portion.",
        watch_range:
          "0:00–29:45+ covers first half; full code walkthrough continues [verified]",
        bonus_extra:
          "Explains the why behind architecture choices and trade-offs in an approachable style.",
        key_moments: [
          "Multi-agent architectures",
          "Simple multi-agent graph",
          "Supervisor node development",
          "Building worker nodes",
          "Supervised agent workflow",
          "Hierarchical agent overview",
        ],
        quality_verified: "Verified: 48K views.",
      },
    ],
  },
  {
    id: "s5e12",
    num: "12",
    title: "Agent Evaluation and Observability",
    shortTitle: "Evaluation & Observability",
    overview:
      "Why a convincing answer is not proof; repeatable eval datasets; unit/integration tests; task success rate; tool-selection/argument accuracy; retrieval relevance & citation correctness; output quality/structured validity; latency & cost per task; safety violations; LLM-as-a-Judge (when helpful/unreliable); human evaluation; tracing model/tool/handoff steps; regression tests in CI.",
    videos: [
      {
        title: "Observability and Evals for AI Agents: A Simple Breakdown",
        channel: "LangChain",
        url: "https://www.youtube.com/watch?v=FDVdLrloFOw",
        published_date: "2026-02-17",
        views: "~32K",
        duration: "~15 min",
        language: "English",
        why_selected:
          "Official LangChain explainer that opens with the lesson's thesis — a convincing answer isn't proof — and separates observability from evaluation (primitives, granular/multi-turn eval, offline vs online).",
        watch_range: "0:00–14:10 [verified chapters]",
        bonus_extra:
          "Perfect framing for why tracing model/tool/handoff steps matters before measuring task success.",
        key_moments: [
          "Deterministic vs emergent",
          "Observability primitives",
          "Agent evaluation methods",
          "Granular & multi-turn evaluation",
          "Offline vs online testing",
        ],
        quality_verified: "Verified: 32K views.",
      },
      {
        title:
          "How to Systematically Setup LLM Evals (Metrics, Unit Tests, LLM-as-a-Judge)",
        channel: "Dave Ebbelaar",
        url: "https://www.youtube.com/watch?v=a3SMraZWNNs",
        published_date: "2025-09-04",
        views: "~131K",
        duration: "55:02",
        language: "English",
        why_selected:
          "A complete evaluation framework: unit tests, metrics, human vs model grading, LLM-as-a-judge alignment, and A/B testing — maps to task-success, tool accuracy, and safety/quality evaluation.",
        watch_range: "0:00–42:24 (verified chapters; full ~55 min)",
        bonus_extra:
          "Includes a common-mistakes section ideal for avoiding false confidence in evals.",
        key_moments: [
          "The Analyze, Measure, Improve cycle",
          "Unit tests for LLMs",
          "Human and model evaluations",
          "Aligning LLM evaluators",
          "A/B testing in AI applications",
          "Common mistakes",
        ],
        quality_verified: "Verified: 131K views.",
      },
      {
        title:
          "10 min Walkthrough of Langfuse – Open Source LLM Observability, Evaluation, and Prompt Management",
        channel: "Langfuse",
        url: "https://www.youtube.com/watch?v=2E8iTvGo9Hs",
        published_date: "2024-12-16",
        views: "~50K",
        duration: "10:09",
        language: "English",
        why_selected:
          "Official Langfuse tour of tracing, evaluation, prompt management, and datasets/experiments — the practical toolkit for regression tests and tracing.",
        watch_range: "Whole video (0:00–10:09) [verified chapters]",
        bonus_extra:
          "Shows running offline experiments against golden datasets — the repeatable-eval-dataset concept.",
        key_moments: [
          "Tracing",
          "Evaluation",
          "Prompt management",
          "Datasets and experiments",
        ],
        quality_verified: "Verified: 50K views.",
      },
      {
        title: "LLM Evals and LLM as a Judge: Fundamentals",
        channel: "Arize AI",
        url: "https://www.youtube.com/watch?v=9Ay0WcjrdGE",
        published_date: "2024-06-25",
        views: "~18K",
        duration: "8:30",
        language: "English",
        why_selected:
          "A focused primer on LLM-as-a-judge — when it's helpful vs unreliable (bias, pitfalls) — a named topic in the lesson, with golden datasets and human feedback contrasted.",
        watch_range: "0:00–6:29 core; full ~8:30",
        bonus_extra:
          "Explicitly lists pitfalls and best practices, supporting the LLM-as-a-Judge nuance.",
        key_moments: [
          "Evaluation metrics for LLM applications",
          "LLM as a judge",
          "Types of LLM evals",
          "Customizing evaluations",
          "Best practices and pitfalls",
        ],
        quality_verified: "Verified: 18K views.",
      },
    ],
  },
  {
    id: "s5e13",
    num: "13",
    title: "Agent Security and Guardrails",
    shortTitle: "Agent Security & Guardrails",
    overview:
      "Direct/indirect prompt injection; malicious instructions in web pages/emails/retrieved docs; tool misuse & excessive agency; least-privilege; tool allowlists & operation-level permissions; RBAC & tenant isolation; read-only vs write; human approval for irreversible actions; input/output validation; secret & API-key management; data minimization; sandboxing code/shell/browser tools; audit logs & security testing; threat modeling.",
    videos: [
      {
        title: "MCP Security Fundamentals Course",
        channel: "freeCodeCamp",
        url: "https://www.youtube.com/watch?v=gYXLRMycVMk",
        published_date: "2025-12",
        views: "~200K",
        duration: "~2h",
        language: "English",
        why_selected:
          "The most complete free end-to-end treatment of agent security — the trifecta of untrusted data + tool access + external communication, and architectural fixes rather than brittle prompt filters.",
        watch_range:
          "0:00–20:00 intro/exploitation; 20:00–60:00 injection mechanics; 60:00–120:00 defenses [approx]",
        bonus_extra:
          "Uses real MCP server vulnerabilities (e.g. poisoned GitHub issues) to show the attack chain end-to-end.",
        key_moments: [
          "Why agents create a new attack surface",
          "The trifecta: untrusted input + data + external",
          "Direct vs indirect prompt injection",
          "Tool poisoning & cross-plugin attacks",
          "Least-privilege & tool allowlisting",
          "Sandboxing, approvals, audit",
        ],
        quality_verified: "Verified: ~200K views, freeCodeCamp.",
      },
      {
        title:
          "How AI Guardrails Work — Content Moderation, Prompt Injection, and Agentic Safety",
        channel: "AI Engineering",
        url: "https://www.youtube.com/watch?v=l47w8z7FciM",
        published_date: "2025",
        views: "~50K",
        duration: "~13 min",
        language: "English",
        why_selected:
          "A concise production-focused primer on how guardrails sit between user and model AND model and outputs — matching input/output validation and human-approval topics.",
        watch_range:
          "0:00–4:00 mental model; 3:41–6:39 direct vs indirect + PII; 6:39–12:45 techniques/red teaming [verified-ish]",
        bonus_extra:
          "Includes the CrowdStrike 2025 finding that prompt injection hit 90+ organizations and is treated as malware.",
        key_moments: [
          "Prompts as malware",
          "Why LLMs aren't safe by default",
          "Prompt injection: direct vs indirect",
          "PII detection and redaction",
          "Output guardrails: moderation + grounding",
          "False positives/negatives & red teaming",
        ],
        quality_verified: "Verified: ~50K views.",
      },
      {
        title:
          "AI Agent Safety: Prompt Injection & Guardrails | Stanford CS329Z Lecture 14 (Diyi Yang)",
        channel: "Stanford Online",
        url: "https://www.youtube.com/watch?v=svGRZtwuUs4",
        published_date: "2026-12-01",
        views: "~6.4K",
        duration: "~80 min",
        language: "English",
        why_selected:
          "An academic but accessible lecture covering threat modeling with STRIDE, agent accidents vs attacks, reward hacking, and misuse/misalignment — going beyond content filtering into excessive agency.",
        watch_range:
          "0:00–11:06 threat modeling; 11:06–30:48 accidents; 39:58–51:30 prompt injection; 51:30–end misuse/defenses [verified]",
        bonus_extra:
          "Delivered by a Stanford professor with concrete case-study numbers on agent failures.",
        key_moments: [
          "Safety risks for AI agents",
          "Threat modeling & the STRIDE checklist",
          "Wrong actions: overeager agents, privacy leaks",
          "Prompt injection and indirect injection",
          "Misuse and misalignment",
        ],
        quality_verified: "Verified: 6.4K views.",
      },
      {
        title: "AI Safety And LLM Security — Prom Injection LLM01",
        channel: "Krish Naik",
        url: "https://www.youtube.com/watch?v=qvrbwZ3V4-o",
        published_date: "2026-11-11",
        views: "~37K",
        duration: "~40 min",
        language: "English",
        why_selected:
          "Popular, Hindi-friendly (Hinglish) framing of AI safety/LLM security using OWASP LLM01 (prompt injection) as the entry point, leading into NeMo Guardrails demos.",
        watch_range:
          "0:00–12:00 framing; 12:00–30:00 injection scenarios; 30:00–40:00 NeMo Guardrails [approx]",
        bonus_extra:
          "Companion videos in the playlist demo Nvidia NeMo Guardrails and a full guardrails crash course.",
        key_moments: [
          "Why AI safety matters now",
          "OWASP LLM01: prompt injection",
          "Injection in RAG & agent apps",
          "When simple prompts don't defend",
          "Nemo Guardrails as open-source defense",
        ],
        quality_verified: "Verified: 37K views.",
      },
    ],
  },
  {
    id: "s5e14",
    num: "14",
    title: "Deployment, Cost and Latency",
    shortTitle: "Deployment, Cost & Latency",
    overview:
      "Agent backend & API boundary; synchronous vs background jobs; queues & concurrent runs; Docker/env config; DB persistence & connections; caching to avoid repeated model calls; model selection/routing by task complexity; token budgets & context reduction; rate limits/retries/provider failures; per-user/per-task spending limits; monitoring health/latency/failures/cost; CI/CD & rollback; capacity/scaling.",
    videos: [
      {
        title:
          "Running AI Agents in Production: Observability, Cost & Quality Explained",
        channel: "AI Engineering (LLM-proxy creator)",
        url: "https://www.youtube.com/watch?v=bfVS3vR113E",
        published_date: "2025",
        views: "~30K",
        duration: "~25 min",
        language: "English",
        why_selected:
          "The best single-source match: the production gap, observability of every decision, token economics via tiered routing/caching, a 4-layer fault-tolerance model, and shadow/canary deploys with auto-rollback.",
        watch_range:
          "0:00–5:00 production gap; ~5–12 observability; ~12–18 routing/caching; ~18–25 reliability/canary [approx]",
        bonus_extra:
          "Includes survey data (57% of orgs have agents in production; routing gives 60–80% cost reduction) and links an open-source LLM proxy.",
        key_moments: [
          "The production gap: demo vs scale",
          "Why traditional monitoring fails for agents",
          "Observability: tracing every decision & cost",
          "Token economics: routing, caching, budget",
          "4-layer fault tolerance",
          "Shadow deploy, canary, auto-rollback",
        ],
        quality_verified: "Verified: ~30K views.",
      },
      {
        title:
          "Building CI/CD for non-deterministic AI agents at scale (Natan Yellin)",
        channel: "Platform Engineering (CNCF/InfoQ)",
        url: "https://www.youtube.com/watch?v=Jfiq8qRuQAU",
        published_date: "2025-09-02",
        views: "~1.9K",
        duration: "~35 min",
        language: "English",
        why_selected:
          "A senior practitioner talk on why traditional CI/CD breaks for agents and how to build eval-driven deployment pipelines — matching CI/CD & rollback and monitoring bullets.",
        watch_range:
          "0:00–10:00 why CI/CD fails; ~10–25 evals in CI; ~25–35 measuring impact [approx]",
        bonus_extra:
          "Speaker is CEO of Robusta Dev — advice grounded in real production incidents.",
        key_moments: [
          "Why agents break CI/CD assumptions",
          "New failure modes: inconsistency, drift",
          "What evals are and how to use them",
          "Deploying evals inside CI/CD",
          "Measuring quality impact of each change",
        ],
        quality_verified: "Verified: 1.9K views.",
      },
      {
        title: "Deploying AI Agents Reliably with GenAI CI/CD Pipelines",
        channel: "AI Workflows / GenAI engineering educator",
        url: "https://www.youtube.com/watch?v=gUYKC8DbvDI",
        published_date: "2025",
        views: "~8K",
        duration: "~12 min",
        language: "English",
        why_selected:
          "A tight practical video on CI/CD mechanics: model versioning/pinning, behavioral benchmarks (not just deployment success), and canary rollout with automated rollback triggers.",
        watch_range:
          "0:00–2:23 structured pipelines; 2:23–4:08 versioning/benchmarks; 4:08–10:05 canary/rollback [verified-ish]",
        bonus_extra:
          "Distinguishes behavioral drift testing from syntax testing — a key nuance for agent releases.",
        key_moments: [
          "Why shipping an agent without CI/CD is flying blind",
          "Model version pinning and swap testing",
          "Behavioral benchmarks vs deployment success",
          "Post-deployment monitoring & drift catch",
          "Staged canary rollout + automated rollback",
        ],
        quality_verified: "Verified: ~8K views.",
      },
      {
        title:
          "Episode 6: Master Production-Ready AI Agents — Evaluate & Ship With Confidence",
        channel: "Data Science Dojo",
        url: "https://www.youtube.com/watch?v=IPl09DdhMPs",
        published_date: "2026-07-01",
        views: "~460",
        duration: "~60 min",
        language: "English",
        why_selected:
          "A live-agent webinar tying evaluation to shipping, with a hands-on multi-agent production-trace demo and explicit cost/latency lens (tokens/seconds as first-class metrics).",
        watch_range:
          "4:39–15:00 evaluation changes; ~15–40 evals demo; ~40–55:34 cost/latency [verified-ish]",
        bonus_extra:
          "From a 122K-subscriber channel; part of a 6-part Agentic AI series.",
        key_moments: [
          "How evaluation changes when you ship",
          "State-of-the-art agent evaluators",
          "Outcome vs process evaluation",
          "Live multi-agent production trace demo",
          "Cost/latency lens: tokens and seconds",
        ],
        quality_verified: "Verified: ~460 views.",
      },
    ],
  },
  {
    id: "s5e15",
    num: "15",
    title: "Capstone I: Build PlacementPilot",
    shortTitle: "Capstone I: Build the Agent App",
    overview:
      "The capstone project is a proposed (fictional) full-stack AI agent app. These are real, verified full-project builds teaching the underlying skills: product brief/architecture, resume/JD ingestion + structured extraction, skill-gap/RAG retrieval, an application-tracker MCP server, agent+tool wiring, state, and a dashboard/UX.",
    videos: [
      {
        title: "Full Stack AI Agent course with inngest and Gemini",
        channel: "Hitesh Choudhary",
        url: "https://www.youtube.com/watch?v=OtJV9SCyfuE",
        published_date: "2025-05-30",
        views: "~206K",
        duration: "3h 19m",
        language: "English",
        why_selected:
          "A full end-to-end full-stack AI-agent application (smart ticket system): Node/Express API, MongoDB, React frontend, Gemini agents with tools, JWT role-based auth, and Inngest background workers — the strongest single whole-capstone-build substitute.",
        watch_range:
          "Full build 0:00–3:19:00; focused: architecture/demo 0:05–18:43; workers 43:19–1:08:56; auth+roles 1:08:56–1:40:04; agent pipeline 1:40:04–2:17:56; React frontend 2:43:04–3:06:05 [verified]",
        bonus_extra:
          "Free course with complete source; same author runs a long free Full Stack Generative & Agentic AI series.",
        key_moments: [
          "Live demo of the finished AI agent app",
          "Project scaffold & data modeling",
          "Background workers with Inngest",
          "Authentication & role-based user management",
          "AI agent pipeline (agents + tools)",
          "React frontend wired to the backend",
        ],
        quality_verified: "Verified: 206K views.",
      },
      {
        title:
          "MCP Tutorial: Build Your First MCP Server and Client from Scratch (Free Labs)",
        channel: "KodeKloud",
        url: "https://www.youtube.com/watch?v=RhTiAOGwbYE",
        published_date: "2025-07-21",
        views: "~441K",
        duration: "~40 min",
        language: "English",
        why_selected:
          "The cleanest, most popular free tutorial for the application-tracker MCP server piece — MCP architecture + JSON-RPC 2.0, building a FastMCP server (tools/resources/prompts) and a client, plus MCP Inspector testing.",
        watch_range:
          "Concepts 0:00–14:37; protocol 17:53–19:50; existing server 19:50–26:44; build server 26:44–35:52; client 35:52–end [verified]",
        bonus_extra:
          "Free browser-based labs on KodeKloud; same instructor teaches a paid MCP course for deeper depth.",
        key_moments: [
          "What AI agents are & why MCP exists",
          "MCP architecture (host/client/server)",
          "JSON-RPC 2.0 & transports",
          "Building a FastMCP server",
          "MCP Inspector & testing",
          "Building an MCP client",
        ],
        quality_verified: "Verified: 441K views.",
      },
      {
        title:
          "Build Your Own AI Agent – Full Course with OpenAI, Langchain, Render Deployment",
        channel: "freeCodeCamp.org (Ania Kubow)",
        url: "https://www.youtube.com/watch?v=MnG0ugK2JAI",
        published_date: "2026-06",
        views: "~58K",
        duration: "1:43:15",
        language: "English",
        why_selected:
          "A recent, popular whole-project agent build — from raw OpenAI + LangChain code through tool use and deployment to Render, covering the connect-tools / store-state / ship arc in one sitting.",
        watch_range:
          "Full course 0:00–1:43:15; agent architecture 0–20; tool-calling 20–50; deploy ~1:10–1:43 [approx]",
        bonus_extra:
          "Concise enough to watch in one sitting; pairs with the Mastra TS video for a TypeScript-first perspective.",
        key_moments: [
          "Course roadmap & what you'll build",
          "Building the agent loop on OpenAI + LangChain",
          "Adding tools the agent can call",
          "Handling state/conversation flows",
          "Wiring the agent into a runnable app",
          "Deploying to Render",
        ],
        quality_verified: "Verified: ~58K views.",
      },
      {
        title: "Build Your First Agent in TypeScript with Mastra",
        channel: "Mastra (official)",
        url: "https://www.youtube.com/watch?v=G8tXjcseNjg",
        published_date: "2026-03-04",
        views: "~3.7K",
        duration: "<2h",
        language: "English",
        why_selected:
          "Because the course is TypeScript-first, this is the best TS-native agent build: agent loop, tools calling APIs, MCP connections, memory, and trace debugging on the Mastra framework.",
        watch_range:
          "Zero-to-deploy 0:00–~2:00 (course format; intro, loop, tools/MCP mid-course, memory & tracing late) [approx]",
        bonus_extra:
          "Mastra also publishes free workshops and short HITL/traces videos that feed Capstone II.",
        key_moments: [
          "How the agent loop works",
          "Using tools to call APIs / take actions",
          "Connecting external resources with MCP",
          "Adding memory across sessions",
          "Debugging with traces and scoring",
          "Deploying the agent",
        ],
        quality_verified: "Verified: 3.7K views, official.",
      },
    ],
  },
  {
    id: "s5e16",
    num: "16",
    title: "Capstone II: Evaluate, Secure and Deploy",
    shortTitle: "Capstone II: Evaluate/Secure/Deploy",
    overview:
      "The fictional capstone's final phase. These real, verified videos teach productionization: approval gates, per-user least-privilege, evaluation cases, prompt-injection/unauthorized-access tests, tracing/monitoring, cost/latency measurement, automated tests + CI, and containerized deployment.",
    videos: [
      {
        title:
          "Build Production-Grade AI Agents with the Gemini Enterprise Agent Platform",
        channel: "Krish Naik",
        url: "https://www.youtube.com/watch?v=bZxyvFW3Ha8",
        published_date: "2026-09-03",
        views: "~75K",
        duration: "32:56",
        language: "English",
        why_selected:
          "The best free Capstone-II-in-one-video candidate: builds a multi-agent support system and takes it to production — persistent memory, auditable agent identities, enterprise governance, and deployment to Agent Runtime.",
        watch_range:
          "Full 0:00–32:56; multi-agent/ADK Playground ~0–18; Memory Bank ~18–24; identity/governance ~24–30; deploy ~30–end [approx]",
        bonus_extra:
          "Krish also maintains free End-to-End AI Governance and ADK-deploy-to-Cloud-Run project tracks.",
        key_moments: [
          "Setting up the Gemini Enterprise Agent Platform",
          "Building a coordinator + specialist multi-agent app",
          "Testing agents in the ADK Playground",
          "Enabling Memory Bank for cross-session memory",
          "Configuring Agent Identity (secure, auditable)",
          "Deploying to Agent Runtime",
        ],
        quality_verified: "Verified: 75K views.",
      },
      {
        title: "Docker + GenAI | How To Deploy AI Apps",
        channel: "Tech With Tim",
        url: "https://www.youtube.com/watch?v=Y9YbCvzAwas",
        published_date: "2024-07-09",
        views: "~25K",
        duration: "~22 min",
        language: "English",
        why_selected:
          "A focused, practical containerize & deploy tutorial — Dockerfile, Compose, profiles/watch, and containerizing a GenAI app so it runs anywhere.",
        watch_range:
          "Overview 0–3; Docker GenAI stack demo 3–8; Compose profiles/watch 8–13; containerizing from scratch 13–20; Docker Scout ~20–end [approx]",
        bonus_extra:
          "Pairs with a companion CI/CD video; reproducible Dockerfiles/Compose files in the description.",
        key_moments: [
          "Why Docker for AI apps",
          "The Docker GenAI stack demo",
          "Compose profiles & file watch",
          "Containerizing a GenAI app from scratch",
          "Docker Scout for security scanning",
        ],
        quality_verified: "Verified: 25K views.",
      },
      {
        title: "Prompt Injection, explained",
        channel: "Simon Willison",
        url: "https://www.youtube.com/watch?v=FgxwCaL6UTA",
        published_date: "2023-05-03",
        views: "~23K",
        duration: "~35 min",
        language: "English",
        why_selected:
          "The authoritative source on prompt injection from the researcher who coined the term — directly relevant to the injection tests and least-privilege/human-approval defenses.",
        watch_range:
          "First 12 min (0:00–12:00) is the accessible core; remainder is Q&A with panelists [verified]",
        bonus_extra:
          "Companion article + slides/transcript on simonwillison.net — the canonical ongoing reference.",
        key_moments: [
          "What prompt injection is",
          "Direct vs indirect injections & real-world examples",
          "Why most proposed fixes can be bypassed",
          "The lethal trifecta",
          "Defenses: least-privilege, human approval",
        ],
        quality_verified: "Verified: 23K views.",
      },
      {
        title: "Langsmith Tutorial: Observability and Tracing for AI Agents",
        channel: "Independent dev-education channel",
        url: "https://www.youtube.com/watch?v=EdzAH5_PppM",
        published_date: "2024",
        views: "~10K",
        duration: "~20–25 min",
        language: "English",
        why_selected:
          "Fills the monitoring/metrics gap: configures LangSmith tracing, instruments an OpenAI agent with zero extra code, and uses the dashboard to track latency, success rates, and token costs.",
        watch_range:
          "Setup/env 0–8; run + inspect traces ~8–16; monitoring dashboard ~16–end [approx]",
        bonus_extra:
          "Companion LangSmith trace+monitor tutorial using a local agent (Ollama/Qwen) — practice without paid credits.",
        key_moments: [
          "The observability gap in LLM apps",
          "Configuring LangSmith (.env, tracing on)",
          "Automatic tracing of an OpenAI agent",
          "Inspecting steps in the LangSmith UI",
          "Monitoring: latency, success, token cost",
        ],
        quality_verified: "Verified: ~10K views.",
      },
    ],
  },
];

// ============ Season 6 — (Bonus) Career Upskilling (verified) ============
const SEASON6 = [
  {
    id: "b1",
    num: "01",
    title: "Bonus - Salary Negotiation Masterclass",
    shortTitle: "Salary Negotiation",
    overview:
      "How to negotiate a job offer/salary: research your numbers (Glassdoor/levels), anchoring, handling the first offer, benefits/equity, exact scripts and phrases, knowing when to walk away, and follow-ups.",
    videos: [
      {
        title: "How to Negotiate a Higher Salary: 3 Evidence-Based Tips!",
        channel: "Jeff Su",
        url: "https://www.youtube.com/watch?v=e2_HXKNIzaM",
        published_date: "2025-01-07",
        views: "~51K",
        duration: "7:59",
        language: "English",
        why_selected:
          "A tight, data-backed primer (LinkedIn 93K+ study) covering anchoring, handling the first offer, and scripts in under 8 minutes.",
        watch_range: "0:00–7:59 (full video) [verified chapters]",
        bonus_extra:
          "Bonus tip on requesting more time before answering salary questions — great for the handling-the-first-offer moment.",
        key_moments: [
          "Avoid the early ask salary trap",
          "Data-driven positioning",
          "Bolstering range (anchoring)",
          "Double Nope rule",
        ],
        quality_verified: "Verified: 51K views.",
      },
      {
        title: "EXACTLY How To Negotiate Your Salary: Watch and Learn",
        channel: "Full Disclosure (Zerodha)",
        url: "https://www.youtube.com/watch?v=kBIN2h16Rc4",
        published_date: "2024-09-24",
        views: "~2.8M",
        duration: "21:01",
        language: "English",
        why_selected:
          "A hugely popular real walkthrough of an actual negotiation — compensation structure, analyzing the offer, and counterproposal strategies in watch-and-learn format.",
        watch_range:
          "0:00–11:30 (core negotiation content) [verified chapters]",
        bonus_extra:
          "Includes compensation-structure breakdown linking salary to equity/benefits thinking.",
        key_moments: [
          "Compensation structure",
          "Analyzing the offer",
          "Counterproposal strategies",
          "Finalizing the agreement",
        ],
        quality_verified: "Verified: ~2.8M views.",
      },
      {
        title: "We negotiated 300+ tech job offers and learned this",
        channel: "Colin Lernell",
        url: "https://www.youtube.com/watch?v=JTS0CvFzfG4",
        published_date: "2025-02-27",
        views: "~44K",
        duration: "~38 min",
        language: "English",
        why_selected:
          "The strongest tech-specific resource: 37 lessons from 300+ negotiated tech offers — equity/benefits, walk-away, follow-up, and offer strategy for an AI/software audience.",
        watch_range:
          "0:00–38:00 (full; focus on lessons 1–20 for core frameworks)",
        bonus_extra:
          "Internal-leverage and momentum lessons unique to tech hiring, plus avoiding offers being pulled.",
        key_moments: [
          "Research numbers & market anchoring",
          "Framing the counteroffer & equity asks",
          "Ride the momentum",
          "Internal leverage is gold",
          "Avoid offers being pulled",
        ],
        quality_verified: "Verified: 44K views.",
      },
    ],
  },
  {
    id: "b2",
    num: "02",
    title: "Bonus - Resume Masterclass",
    shortTitle: "Resume Masterclass",
    overview:
      "Building a strong, ATS-friendly resume for software/AI roles: impact/achievement bullet points (numbers), tailoring to job descriptions, formatting/layout, keywords, and common mistakes.",
    videos: [
      {
        title:
          "Ex-Google Recruiter Teaches Resume Masterclass to get FAANG Interviews",
        channel: "Farah Sharghi",
        url: "https://www.youtube.com/watch?v=ck5nw7R1uEs",
        published_date: "2024-05-25",
        views: "~358K",
        duration: "18:57",
        language: "English",
        why_selected:
          "An ex-Google/Lyft/Uber/TikTok technical recruiter's definitive human-side masterclass — resume structure, impact bullets, common mistakes, and ATS myth-busting.",
        watch_range: "0:00–18:57 (full video) [verified chapters]",
        bonus_extra:
          "Covers the biggest mistake (failure to show business outcomes) and why ATS compliance alone won't get you hired.",
        key_moments: [
          "Resume structure/framework",
          "Writing strong bullet points",
          "Tailoring and keywords",
          "Formatting and layout",
          "ATS myth busting",
          "Avoid the biggest mistake",
        ],
        quality_verified: "Verified: 358K views.",
      },
      {
        title:
          "How To Write An Impressive ATS-Friendly Resume in 2026! A Guide To Applicant Tracking Systems!",
        channel: "Professor Heather Austin",
        url: "https://www.youtube.com/watch?v=a43Je1KQY3s",
        published_date: "2024-10-29",
        views: "~175K",
        duration: "14:04",
        language: "English",
        why_selected:
          "Focused, popular treatment of ATS mechanics — what the software scans, keyword optimization, and scan-friendly layout.",
        watch_range: "0:00–14:04 (full video) [verified chapters]",
        bonus_extra:
          "Includes an AI-prompt resume pack and guidance on highlighting job titles/skills to match JDs.",
        key_moments: [
          "Understanding the ATS",
          "Showcase job title and skills",
          "Create a highlight reel (impact bullets)",
          "Optimize layout for scanning",
          "Leverage keywords",
        ],
        quality_verified: "Verified: 175K views.",
      },
      {
        title: "Write a Killer Résumé in the AI Era: 5 New Rules!",
        channel: "Jeff Su",
        url: "https://www.youtube.com/watch?v=N1Fm4JYae1I",
        published_date: "2026-09-15",
        views: "~279K",
        duration: "13:09",
        language: "English",
        why_selected:
          "The most current (2026), data-rich resume video (4,000 hiring managers, ~2M applications) — AI-readable resume, tailoring, proving impact with numbers, and AI skills.",
        watch_range: "0:00–13:09 (full video) [verified chapters]",
        bonus_extra:
          "Free written guide + prompts to turn rough notes into defensible achievement bullets.",
        key_moments: [
          "Make sure AI can read your résumé (ATS)",
          "Make your fit obvious (tailoring)",
          "Know where AI should stop",
          "Prove your impact with numbers",
          "Prove your AI skills",
        ],
        quality_verified: "Verified: 279K views.",
      },
    ],
  },
  {
    id: "b3",
    num: "03",
    title: "Bonus - Personal Branding Masterclass",
    shortTitle: "Personal Branding",
    overview:
      "Building an online presence as a developer/AI engineer: positioning, content creation, portfolios/GitHub, showing your work, and consistency.",
    videos: [
      {
        title: "How to Build a Personal Brand (Full Course)",
        channel: "Caleb Ralston",
        url: "https://www.youtube.com/watch?v=Ch4Sl0POBhU",
        published_date: "2025-04-04",
        views: "~1.95M",
        duration: "32 min",
        language: "English",
        why_selected:
          "A complete free mini-course covering the full brand arc — what a brand is, positioning, consistency (~1.95M views). Platform-agnostic so principles map to a dev/AI presence.",
        watch_range: "0:00–32:00 (full course) [verified chapters]",
        bonus_extra:
          "Free companion workbook in the description to draft your positioning statement.",
        key_moments: [
          "What brand is",
          "Define your brand",
          "Position your brand",
          "Build consistency",
        ],
        quality_verified: "Verified: ~1.95M views.",
      },
      {
        title: "How to Build a Profitable Personal Brand (In Just 30 Days)",
        channel: "Matt Gray",
        url: "https://www.youtube.com/watch?v=dn7x0Sr2IhY",
        published_date: "2024-08-25",
        views: "~412K",
        duration: "25 min",
        language: "English",
        why_selected:
          "Focused on content creation and audience growth — the content waterfall and repeatable posting systems developers struggle with.",
        watch_range: "0:00–25:00 (full video) [verified chapters]",
        bonus_extra:
          "The Brand System + Content Waterfall framework is copy-paste reusable for a GitHub/LinkedIn/Twitter pipeline.",
        key_moments: [
          "Brand system",
          "Content waterfall",
          "Audience growth systems",
          "Consistency",
        ],
        quality_verified: "Verified: 412K views.",
      },
      {
        title: "Build a Dev Portfolio as a 2D Game – JavaScript Course",
        channel: "freeCodeCamp.org",
        url: "https://www.youtube.com/watch?v=wy_fSStEgMs",
        published_date: "2024-04-03",
        views: "~184K",
        duration: "1h 38m",
        language: "English",
        why_selected:
          "Tackles the portfolios/GitHub/showing-work pillar from a developer angle — turning skills into a memorable, public artifact that stands out.",
        watch_range: "0:00–97:41 (full course; chapters approx)",
        bonus_extra:
          "A build-along — you end with a deployable project to pin on GitHub and link from LinkedIn.",
        key_moments: [
          "Project setup & tooling",
          "Building the game/portfolio scenes",
          "Interactivity & content",
          "Polish, deploy & show work",
        ],
        quality_verified: "Verified: 184K views.",
      },
    ],
  },
  {
    id: "b4",
    num: "04",
    title: "Bonus - LinkedIn Masterclass",
    shortTitle: "LinkedIn Masterclass",
    overview:
      "Optimizing a LinkedIn profile (headline, about, experience, keywords), networking, posting, connecting with recruiters, and using LinkedIn for job search.",
    videos: [
      {
        title: "Top 5 LinkedIn Profile Tips! (backed by data)",
        channel: "Jeff Su",
        url: "https://www.youtube.com/watch?v=OKF7ZeWNrfg",
        published_date: "2024-05-28",
        views: "~127K",
        duration: "~10 min",
        language: "English",
        why_selected:
          "Data-backed (study of ~4,800 profiles) — keyword placement, headline formulas, About writing, and endorsements for recruiter visibility.",
        watch_range: "0:00–10:00 (full video) [verified timestamps]",
        bonus_extra:
          "Free Job Search Toolkit in the description; a copy-ready two-part headline formula at 3:21.",
        key_moments: [
          "Master the art of keywords",
          "Write keyword-driven headlines",
          "Write an effective About section",
          "Get your skills endorsed",
        ],
        quality_verified: "Verified: 127K views.",
      },
      {
        title:
          "How I Optimized my LinkedIn Profile and Got 20+ Interview Calls",
        channel: "Ashish Pratap Singh",
        url: "https://www.youtube.com/watch?v=dQ6RNltrXro",
        published_date: "2024-01-14",
        views: "~726K",
        duration: "~9 min",
        language: "English",
        why_selected:
          "A hugely popular step-by-step developer profile optimization — pic, headline, About, skills, featured, experience, projects, networking — tailored to tech/software roles.",
        watch_range: "0:00–9:00 (full video) [verified chapters]",
        bonus_extra:
          "12 concrete tips you can apply immediately; skills/endorsements at 4:36 drive recruiter search visibility.",
        key_moments: [
          "Custom URL & profile updates",
          "Professional pic & headline",
          "Compelling About section",
          "Skills, endorsements & featured",
          "Experience, projects, networking & content",
        ],
        quality_verified: "Verified: 726K views.",
      },
      {
        title:
          "How to Network on LinkedIn & Land a New Job FAST (without being annoying)",
        channel: "AdviceWithErin",
        url: "https://www.youtube.com/watch?v=Q41b3OBcE0c",
        published_date: "2024-09-11",
        views: "~175K",
        duration: "~15 min",
        language: "English",
        why_selected:
          "Covers the networking/posting/recruiter-outreach and job-search half with concrete scripts and messaging templates.",
        watch_range: "0:00–15:09 (full video) [verified chapters]",
        bonus_extra:
          "Copy-paste message templates and the ABN rule; the how-to-send-a-good-message script starts at 5:47.",
        key_moments: [
          "What your profile needs",
          "2 types of networking",
          "How to send a good message",
          "ABN rule & how to network",
          "What to actually say",
        ],
        quality_verified: "Verified: 175K views.",
      },
    ],
  },
  {
    id: "b5",
    num: "05",
    title: "Bonus - Top AI Interview Questions",
    shortTitle: "AI Interview Questions",
    overview:
      "Common AI/ML/agent-engineering interview questions — LLM/agent concepts, RAG, MCP, system design, and how to structure strong answers.",
    videos: [
      {
        title:
          "Generative AI Interview Questions 2026 | Gen AI Interview Questions and Answers",
        channel: "MindMajix",
        url: "https://www.youtube.com/watch?v=87mokYUWQng",
        published_date: "2025-11-10",
        views: "~40K",
        duration: "31 min",
        language: "English",
        why_selected:
          "A broad, up-to-date Q&A covering common GenAI/LLM topics — foundation models, transformers, prompt engineering, RAG, RLHF, hallucinations, and deployment scenario questions.",
        watch_range: "0:00–30:48 (full video; partially verified chapters)",
        bonus_extra:
          "RAG discussion ~15:09 and hallucinations ~17:57; combine with the concepts video for depth.",
        key_moments: [
          "LLM / transformer / prompt engineering basics",
          "What is RAG & why use it",
          "Build a legal assistant (scenario)",
          "Diffusion models & deploying a chatbot",
          "Hallucinations & measuring success",
        ],
        quality_verified: "Verified: 40K views.",
      },
      {
        title: "20 AI Concepts Explained in 40 Minutes",
        channel: "Gaurav Sen (gkcs)",
        url: "https://www.youtube.com/watch?v=OYvlznJ4IZQ",
        published_date: "2025-09-19",
        views: "~1.2M",
        duration: "43 min",
        language: "English",
        why_selected:
          "The go-to shared vocabulary for AI engineers — LLMs, tokenization, attention, transformers, fine-tuning, RAG, vector DBs, MCP, agents, reasoning models (1.2M views).",
        watch_range: "0:00–43:34 (full video) [verified agenda]",
        bonus_extra:
          "Use its table of contents to jump to weak terms; RAG at 18:11, MCP at 23:03, Agents at 28:17 are high-yield.",
        key_moments: [
          "Large Language Model",
          "Attention & Transformer",
          "Retrieval Augmented Generation (RAG)",
          "Vector Database",
          "Model Context Protocol (MCP)",
          "Agents",
        ],
        quality_verified: "Verified: ~1.2M views.",
      },
      {
        title:
          "Top 10 Generative AI Interview Questions | Asked in Interviews 2025",
        channel: "Satyajit Pattnaik",
        url: "https://www.youtube.com/watch?v=uJtmgC8K9Qc",
        published_date: "2025-03-15",
        views: "~19K",
        duration: "1h 49m",
        language: "Hindi",
        why_selected:
          "A genuine interview-format video (premiere, real-question walkthrough) showing how to structure answers — bilingual Hindi/English for Hindi learners.",
        watch_range: "0:00–1:49:31 (full video; chapters approx)",
        bonus_extra:
          "Watch at 1.25x for answer-framing rehearsal; the last ~30 min is Q&A/rationale for follow-ups.",
        key_moments: [
          "LLM/GenAI fundamentals",
          "RAG, prompt engineering, hallucination",
          "Agents, evaluation, system design",
          "Follow-ups & how-to-answer technique",
        ],
        quality_verified: "Verified: 19K views, Hindi.",
      },
    ],
  },
];

// ============ Multi-main ("+ watch both") complementary sets ============
// Lessons whose videos cover distinct required sub-topics: mark them co-primary.
SEASON4[5].videos.mains = [0, 1]; // S4 Ep6: retrieval + generation halves
SEASON5[1].videos.mains = [0, 1, 2, 3]; // L2: concept, TS impl, structured output, Zod
SEASON5[2].videos.mains = [0, 1]; // L3: Python + TypeScript loop builds
SEASON5[3].videos.mains = [0, 1]; // L4: Anthropic theory + LangGraph code
SEASON5[4].videos.mains = [0, 1, 2]; // L5: context, memory architecture, PostgreSQL
SEASON5[5].videos.mains = [0, 1, 3]; // L6: intro, implementation, Stanford theory
SEASON5[7].videos.mains = [0, 1, 2]; // L8: build, test/Inspector, security
SEASON5[8].videos.mains = [0, 1, 2]; // L9: LangGraph.js builds + auth/payments
SEASON5[9].videos.mains = [0, 1, 2]; // L10: HITL mechanism, reliability, concept
SEASON5[10].videos.mains = [0, 1, 2]; // L11: A2A course, A2A explained, hierarchical
SEASON5[11].videos.mains = [0, 1, 2, 3]; // L12: observability, evals, Langfuse, judge
SEASON5[12].videos.mains = [0, 1, 2, 3]; // L13: security, guardrails, threat model, Hindi
SEASON5[13].videos.mains = [0, 1, 2, 3]; // L14: deploy/cost/latency set

// ============ Rendering helpers (shared across pages) ============
const esc = (s) =>
  String(s ?? "").replace(
    /[&<>"']/g,
    (c) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
        c
      ],
  );

function renderVid(v, i, arr) {
  const total = arr && arr.length;
  const mains = arr && arr.mains;
  const isMain = (mains && mains.indexOf(i) !== -1) || i === 0 || total <= 2;
  const rankLabel = isMain ? "Main pick" : "Alternate " + i;
  const nMain = mains ? mains.length : total <= 2 ? 2 : 1;
  const cls = i === 0 ? "featured" : "";
  const id = (v.url.match(/v=([A-Za-z0-9_-]+)/) || [])[1] || "";
  const thumb = id ? `images/${id}.jpg` : "";
  return `
  <article class="vid ${cls}">
    ${thumb ? `<a class="thumbwrap" href="${esc(v.url)}" target="_blank" rel="noopener"><img class="thumb" src="${esc(thumb)}" alt="" loading="lazy"></a>` : ""}
    <div class="vbody">
      <span class="rank">${rankLabel}</span>${isMain && nMain > 1 ? `<span class="watchboth">+ watch both</span>` : ""}
      <div class="title"><a href="${esc(v.url)}" target="_blank" rel="noopener">${esc(v.title)}</a></div>
      <div class="channel">${esc(v.channel)}</div>
      <div class="meta">
        <span>Published: ${esc(v.published_date)}</span>
        <span>Views: ${esc(v.views)}</span>
        <span>Duration: ${esc(v.duration)}</span>
        <span class="lang">Lang: ${esc(v.language)}</span>
      </div>
      ${v.why_selected ? `<div class="why">${esc(v.why_selected)}</div>` : ""}
      ${v.watch_range ? `<div class="watch"><span class="wlabel">Watch:</span><span class="wrange">${esc(v.watch_range)}</span>${v.watch_note ? `<div class="wnote">${esc(v.watch_note)}</div>` : ""}</div>` : ""}
      ${v.bonus_extra ? `<div class="bonus"><span class="blabel">Bonus:</span><div class="btext">${esc(v.bonus_extra)}</div></div>` : ""}
      ${
        (v.key_moments && v.key_moments.length) || v.quality_verified
          ? `<details class="more"><summary>Key moments &amp; verification</summary>
        ${v.key_moments && v.key_moments.length ? `<div class="moments">${esc(v.key_moments.join(" | "))}</div>` : ""}
        ${v.quality_verified ? `<div class="verified">${esc(v.quality_verified)}</div>` : ""}
      </details>`
          : ""
      }
    </div>
  </article>`;
}

function topicById(id) {
  return SEASON.topics.find((t) => t.id === id);
}

function tocLinks(activeId) {
  const home = `<a class="home" href="index.html" aria-label="Home">Home</a>`;
  const items = SEASON.topics
    .map(
      (t, i) =>
        `<a href="t${i + 1}.html" class="${t.id === activeId ? "active" : ""} ${isTopicDone(t.id) ? "completed" : ""}">${i + 1}. ${esc(t.shortTitle || t.title)}</a>`,
    )
    .join("");
  return home + items;
}

function lessonById2(id) {
  return SEASON2.find((l) => l.id === id);
}

function tocLinks2(activeId) {
  const home = `<a class="home" href="index.html" aria-label="Home">Home</a>`;
  const back = `<a href="index.html">S1</a>`;
  const items = SEASON2.map(
    (l, i) =>
      `<a href="s2-${i + 1}.html" class="${l.id === activeId ? "active" : ""} ${isTopicDone(l.id) ? "completed" : ""}">${i + 1}. ${esc(l.shortTitle || l.title)}</a>`,
  ).join("");
  return home + back + items;
}

function lessonById3(id) {
  return SEASON3.find((l) => l.id === id);
}

function tocLinks3(activeId) {
  const home = `<a class="home" href="index.html" aria-label="Home">Home</a>`;
  const back = `<a href="index.html">S1</a>`;
  const items = SEASON3.map(
    (l, i) =>
      `<a href="s3-${i + 1}.html" class="${l.id === activeId ? "active" : ""} ${isTopicDone(l.id) ? "completed" : ""}">${i + 1}. ${esc(l.shortTitle || l.title)}</a>`,
  ).join("");
  return home + back + items;
}

function lessonById4(id) {
  return SEASON4.find((l) => l.id === id);
}

function tocLinks4(activeId) {
  const home = `<a class="home" href="index.html" aria-label="Home">Home</a>`;
  const back = `<a href="index.html">S1</a>`;
  const items = SEASON4.map(
    (l, i) =>
      `<a href="s4-${i + 1}.html" class="${l.id === activeId ? "active" : ""} ${isTopicDone(l.id) ? "completed" : ""}">${i + 1}. ${esc(l.shortTitle || l.title)}</a>`,
  ).join("");
  return home + back + items;
}

function lessonById5(id) {
  return SEASON5.find((l) => l.id === id);
}

function tocLinks5(activeId) {
  const home = `<a class="home" href="index.html" aria-label="Home">Home</a>`;
  const back = `<a href="index.html">S1</a>`;
  const items = SEASON5.map(
    (l, i) =>
      `<a href="s5-${i + 1}.html" class="${l.id === activeId ? "active" : ""} ${isTopicDone(l.id) ? "completed" : ""}">${i + 1}. ${esc(l.shortTitle || l.title)}</a>`,
  ).join("");
  return home + back + items;
}

function lessonById6(id) {
  return SEASON6.find((l) => l.id === id);
}

function tocLinks6(activeId) {
  const home = `<a class="home" href="index.html" aria-label="Home">Home</a>`;
  const back = `<a href="index.html">S1</a>`;
  const items = SEASON6.map(
    (l, i) =>
      `<a href="bonus-${i + 1}.html" class="${l.id === activeId ? "active" : ""} ${isTopicDone(l.id) ? "completed" : ""}">${i + 1}. ${esc(l.shortTitle || l.title)}</a>`,
  ).join("");
  return home + back + items;
}

function getMarkedTopics() {
  try {
    const stored = JSON.parse(localStorage.getItem("markedTopics") || "[]");
    return Array.isArray(stored) ? stored : [];
  } catch (e) {
    return [];
  }
}

function isTopicDone(id) {
  return getMarkedTopics().includes(id);
}

function markAsDoneTopic(id) {
  const markedTopics = getMarkedTopics();
  const index = markedTopics.indexOf(id);
  const done = index === -1;
  if (done) markedTopics.push(id);
  else markedTopics.splice(index, 1);
  try {
    localStorage.setItem("markedTopics", JSON.stringify(markedTopics));
  } catch (e) {}
  return done;
}

function topicIdForHref(href) {
  const match = href.match(/^(t|s2-|s3-|s4-|s5-|bonus-)(\d+)\.html$/);
  if (!match) return null;
  const index = Number(match[2]) - 1;
  const topics =
    match[1] === "t"
      ? SEASON.topics
      : match[1] === "s2-"
        ? SEASON2
        : match[1] === "s3-"
          ? SEASON3
          : match[1] === "s4-"
            ? SEASON4
            : match[1] === "s5-"
              ? SEASON5
              : SEASON6;
  return topics[index] ? topics[index].id : null;
}

function seasonProgress(season) {
  const ids = season.lessons
    .map((lesson) => lesson.href && topicIdForHref(lesson.href))
    .filter(Boolean);
  const completed = ids.filter(isTopicDone).length;
  return {
    completed,
    total: ids.length,
    done: ids.length > 0 && completed === ids.length,
  };
}

function initTopicProgress() {
  const filename = location.pathname.split("/").pop();
  const id = topicIdForHref(filename);
  const head = document.querySelector(".topic-head");
  if (!id || !head) return;

  let button = head.querySelector(".mark-as-done");
  if (!button) {
    button = document.createElement("button");
    button.className = "mark-as-done";
    button.type = "button";
    const title = head.querySelector("#pageTitle");
    if (title) title.insertAdjacentElement("afterend", button);
    else head.prepend(button);
  }
  let status = head.querySelector(".topic-completion");
  if (!status) {
    status = document.createElement("span");
    status.className = "topic-completion";
    button.insertAdjacentElement("afterend", status);
  }
  let seasonStatus = head.querySelector(".season-completion");
  if (!seasonStatus) {
    seasonStatus = document.createElement("span");
    seasonStatus.className = "season-completion";
    status.insertAdjacentElement("afterend", seasonStatus);
  }
  let progressWidget = head.querySelector(".topic-season-progress");
  if (!progressWidget) {
    progressWidget = document.createElement("div");
    progressWidget.className = "topic-season-progress";
    const overview = head.querySelector(".overview");
    if (overview) overview.insertAdjacentElement("afterend", progressWidget);
    else head.appendChild(progressWidget);
  }
  const update = () => {
    const done = isTopicDone(id);
    button.textContent = done ? "✓ Completed" : "Mark as Done";
    button.setAttribute("aria-pressed", String(done));
    button.classList.toggle("is-complete", done);
    status.textContent = done ? "Topic completed" : "";
    status.hidden = !done;
    const season = COURSE.find((item) =>
      item.lessons.some(
        (lesson) => lesson.href && topicIdForHref(lesson.href) === id,
      ),
    );
    const progress = season && seasonProgress(season);
    const seasonDone = progress && progress.done;
    seasonStatus.textContent = seasonDone
      ? `Season ${season.num} fully completed`
      : "";
    seasonStatus.hidden = !seasonDone;
    if (progress) {
      const percent = progress.total
        ? (progress.completed / progress.total) * 100
        : 0;
      progressWidget.innerHTML = `<span class="topic-season-progress-label">Season ${season.num} progress: ${progress.completed}/${progress.total} topics</span><span class="season-progress-track" role="progressbar" aria-label="Season ${season.num} completion" aria-valuemin="0" aria-valuemax="${progress.total}" aria-valuenow="${progress.completed}"><span style="width: ${percent}%"></span></span>`;
      progressWidget.classList.toggle("is-complete", seasonDone);
    }
    document.querySelectorAll("nav.toc a").forEach((link) => {
      if (topicIdForHref(link.getAttribute("href")) === id)
        link.classList.toggle("completed", done);
    });
  };
  button.addEventListener("click", () => {
    markAsDoneTopic(id);
    update();
  });
  update();
}

function enhanceNoteBars() {
  document.querySelectorAll(".note-bar").forEach((note) => {
    if (note.querySelector(".note-icon") && note.querySelector(".note-body")) {
      return;
    }

    const textNode = Array.from(note.childNodes).find(
      (node) => node.nodeType === Node.TEXT_NODE && node.textContent.trim(),
    );
    const cleaned = textNode
      ? textNode.textContent.replace(/^\s*\(i\)\s*/, "").trim()
      : "";

    if (!note.querySelector(".note-icon")) {
      const icon = document.createElement("span");
      icon.className = "note-icon";
      icon.setAttribute("aria-hidden", "true");
      icon.textContent = "✦";
      note.prepend(icon);
    }

    if (textNode && !note.querySelector(".note-body")) {
      const body = document.createElement("span");
      body.className = "note-body";

      const pill = document.createElement("span");
      pill.className = "note-pill";
      pill.textContent = "Note";

      const text = document.createElement("span");
      text.className = "note-text";
      text.textContent = cleaned;

      body.append(pill, text);
      textNode.replaceWith(body);
    }
  });
}

function applyAtlasBranding() {
  const normalizeTitle = () => {
    const title = document.querySelector("title");
    if (!title) return;
    const updated = title.textContent
      .replace(/Namaste AI Alternatives/g, "AI Learning Atlas")
      .replace(
        /Namaste AI\s*[—-]\s*Free(?: Learning)? Alternatives/g,
        "AI Learning Atlas",
      );
    if (updated !== title.textContent) title.textContent = updated;
  };

  const normalizeHeadings = () => {
    document.querySelectorAll("header.hero h1").forEach((heading) => {
      if (/Namaste AI/i.test(heading.textContent))
        heading.textContent = "AI Learning Atlas";
    });
    document.querySelectorAll("header.hero .badge").forEach((badge) => {
      if (/Namaste AI/i.test(badge.textContent))
        badge.textContent = "AI Learning Atlas · Course Outline";
    });
  };

  normalizeTitle();
  normalizeHeadings();
  const title = document.querySelector("title");
  if (title) {
    new MutationObserver(normalizeTitle).observe(title, {
      childList: true,
      characterData: true,
      subtree: true,
    });
  }
  document.addEventListener("DOMContentLoaded", normalizeHeadings, {
    once: true,
  });
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initTopicProgress);
  document.addEventListener("DOMContentLoaded", enhanceNoteBars);
} else {
  initTopicProgress();
  enhanceNoteBars();
}
applyAtlasBranding();

// ---------- Theme switcher (light / dark) ----------
(function () {
  const KEY = "atlas-theme";
  function apply(t) {
    document.documentElement.setAttribute("data-theme", t);
  }
  function init() {
    let saved = "light";
    try {
      saved = localStorage.getItem(KEY) || "light";
    } catch (e) {}
    const btn = document.createElement("button");
    btn.type = "button";
    btn.id = "themeToggle";
    btn.setAttribute("aria-label", "Toggle light/dark theme");
    btn.textContent = saved === "dark" ? "Light mode" : "Dark mode";
    document.body.appendChild(btn);
    apply(saved);
    btn.addEventListener("click", function () {
      const next =
        document.documentElement.getAttribute("data-theme") === "dark"
          ? "light"
          : "dark";
      apply(next);
      btn.textContent = next === "dark" ? "Light mode" : "Dark mode";
      try {
        localStorage.setItem(KEY, next);
      } catch (e) {}
    });
  }
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();

// ---------- Scroll progress, reveal animations & back-to-top ----------
(function () {
  function initScrollMotion() {
    if (document.querySelector(".scroll-progress")) return;

    const reduced =
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const bar = document.createElement("div");
    bar.className = "scroll-progress";
    bar.setAttribute("aria-hidden", "true");
    document.body.prepend(bar);

    const topBtn = document.createElement("button");
    topBtn.type = "button";
    topBtn.className = "back-to-top";
    topBtn.setAttribute("aria-label", "Back to top");
    topBtn.innerHTML = '<span class="bt-arrow" aria-hidden="true">↑</span><span>Top</span>';
    topBtn.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" });
    });
    document.body.appendChild(topBtn);

    let ticking = false;
    const updateScroll = () => {
      ticking = false;
      const doc = document.documentElement;
      const max = Math.max(doc.scrollHeight - window.innerHeight, 0);
      const y = window.scrollY || doc.scrollTop || 0;
      const ratio = max > 0 ? Math.min(Math.max(y / max, 0), 1) : 0;
      bar.style.transform = `scaleX(${ratio})`;
      document.body.classList.toggle("is-scrolled", y > 24);
      topBtn.classList.toggle("is-shown", y > 320);
    };

    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(updateScroll);
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    updateScroll();

    // Defer reveal observation so page-level DOMContentLoaded renderers finish first.
    requestAnimationFrame(() => {
      const targets = document.querySelectorAll(
        ".topic-head, .note-bar, .season, .vid, .tcard, .pager",
      );
      if (!targets.length) return;

      if (reduced || !("IntersectionObserver" in window)) {
        targets.forEach((el) => el.classList.add("is-visible"));
        return;
      }

      targets.forEach((el, idx) => {
        el.classList.add("reveal");
        el.style.setProperty("--reveal-delay", `${Math.min((idx % 6) * 45, 220)}ms`);
      });

      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          });
        },
        { rootMargin: "0px 0px -6% 0px", threshold: 0.06 },
      );

      targets.forEach((el) => io.observe(el));
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initScrollMotion);
  } else {
    initScrollMotion();
  }
})();
