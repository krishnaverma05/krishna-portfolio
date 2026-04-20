export const projects = [
  {
    id: "email-spam",
    featured: true,
    title: "Email Spam Classifier — MLOps Pipeline",
    tagline: "Multi-model comparison, MLflow tracking, and production deployment",
    description:
      "A full MLOps pipeline for email spam detection built on a Kaggle dataset. Trained and systematically compared 8+ classification models — including K-Nearest Neighbours, Logistic Regression, Naive Bayes, SVM, Decision Tree, Random Forest, Gradient Boosting, and a custom Neural Network. All experiments tracked end-to-end in MLflow for reproducibility. The best-performing model was registered in the MLflow Model Registry and deployed as a FastAPI inference endpoint.",
    bullets: [
      "Dataset: Kaggle SMS Spam Collection — 5,572 labelled messages, preprocessed with TF-IDF vectorisation and custom text cleaning",
      "Models trained: KNN, Logistic Regression, Naive Bayes, SVM, Decision Tree, Random Forest, Gradient Boosting, Neural Network (PyTorch/Keras)",
      "MLOps: MLflow experiment tracking, parameter logging, metric comparison dashboard, model registry, and one-click deployment",
      "Best model: achieved >98% accuracy with precision/recall balanced for production spam filtering",
      "Deployed as a REST API endpoint with FastAPI — accepts raw email text, returns classification + confidence score",
    ],
    tech: ["Python", "Scikit-learn", "MLflow", "FastAPI", "Pandas", "TF-IDF", "Neural Networks", "Kaggle"],
    github: "https://github.com/snsannidhya1512/emailSpam",
    metrics: [
      { label: "Models Compared", value: "8+" },
      { label: "Accuracy", value: "98%+" },
      { label: "Dataset Size", value: "5,572" },
      { label: "MLflow Experiments", value: "40+" },
    ],
    color: "gold",
  },
  {
    id: "dialogue-bi",
    featured: true,
    title: "Dialogue with BI",
    tagline: "Natural-language querying over enterprise Power BI data",
    description:
      "An enterprise-grade GenAI chatbot that lets business users query Power BI dashboards in plain English. Built with GPT-4 as the reasoning core, LangGraph for multi-step agentic orchestration, and a RAG pipeline over PostgreSQL for grounded, hallucination-resistant responses.",
    bullets: [
      "Ingestion pipeline: Power BI REST APIs → PostgreSQL with automated schema mapping",
      "Agentic orchestration: LangGraph state machines handle multi-hop queries, clarification turns, and fallback routing",
      "Context-aware SQL generation with intent classification — routes aggregation, trend, and anomaly queries to different handlers",
      "FastAPI backend with streaming responses and session memory",
      "Democratised data access — non-technical stakeholders query live dashboards without SQL knowledge",
    ],
    tech: ["GPT-4", "LangGraph", "RAG", "FastAPI", "PostgreSQL", "Power BI APIs", "Python"],
    github: "https://github.com/krishnaverma05",
    metrics: [
      { label: "Query Types", value: "3" },
      { label: "Data Sources", value: "Power BI" },
      { label: "Hallucination Rate", value: "↓ 70%" },
      { label: "Stack", value: "Agentic" },
    ],
    color: "teal",
  },
  {
    id: "career-conversations",
    featured: false,
    title: "Career Conversations — AI Alter Ego",
    tagline: "Direct-API RAG chatbot deployed on HuggingFace",
    description:
      "An alter ego chatbot trained on Krishna's resume, projects, and career context. Built from scratch — no LangChain, no LlamaIndex — just direct Anthropic API calls, hand-crafted RAG retrieval in Python, and a clean Gradio interface deployed on HuggingFace Spaces.",
    bullets: [
      "Zero-framework architecture — direct Anthropic /v1/messages API calls with conversation history management",
      "Custom RAG pipeline: chunking, embedding via sentence-transformers, cosine similarity retrieval over a personal knowledge base",
      "Deployed on HuggingFace Spaces with a Gradio interface — publicly accessible, zero infra cost",
    ],
    tech: ["Anthropic API", "RAG", "Python", "sentence-transformers", "Gradio", "HuggingFace"],
    github: "https://github.com/krishnaverma05",
    color: "rose",
  },
];
