import Tag from "@/components/Tag";
import {
  Github,
  Briefcase,
  GraduationCap,
  Award,
  Shield,
  Sparkles,
  BookOpen,
  Brain,
  Database,
  Server,
  BarChart3,
  FileSearch,
  Activity,
  UtensilsCrossed,
  Eye,
  Image,
  MessageCircle,
  Mic,
} from "lucide-react";
import type { PinItem } from "@/components/PinGrid";

function PinSource() {
  return (
    <div className="flex items-center gap-2 px-4 py-2.5 mt-3 pt-3 border-t border-gray-100">
      <div className="w-7 h-7 rounded-full bg-[#e60023] flex items-center justify-center shrink-0">
        <span className="text-white text-[9px] font-bold">S</span>
      </div>
      <span className="text-xs font-semibold text-gray-800 truncate">
        Shruti Sridhar
      </span>
    </div>
  );
}

export function buildPins(): PinItem[] {
  return [
    {
      id: "codementor",
      category: "featured-project",
      href: "https://github.com/shruti25838/CodeMentor-AI",
      summary: {
        categoryLabel: "Featured Project",
        title: "CodeMentor AI",
        subtitle: "Multi-Agent Codebase Assistant",
        gradient: "bg-gradient-to-br from-violet-600 via-purple-600 to-indigo-700",
        icon: <Sparkles size={14} className="text-white/60" />,
        tags: ["FastAPI", "Next.js", "LangGraph", "RAG"],
        image: "/projects/codementor.png",
      },
      content: (
        <>
          <ul className="space-y-2 text-[13px] text-gray-600 leading-relaxed">
            <li>
              Cursor-like LLM assistant that indexes repositories with
              file-level citations
            </li>
            <li>
              Multi-agent orchestration: planner, retrieval, mentor, memory,
              validation
            </li>
            <li>
              Streaming responses (SSE) with fast-path retrieval and reranking
            </li>
            <li>
              Evaluation dashboard: latency, p95, citations per query, agent
              utilization
            </li>
            <li>LangGraph-based agent workflow with tool use</li>
            <li>Chunk-level and file-level citation grounding</li>
          </ul>
          <div className="flex flex-wrap gap-1.5 mt-3">
            <Tag>FastAPI</Tag>
            <Tag>Next.js</Tag>
            <Tag>LangGraph</Tag>
            <Tag>RAG</Tag>
          </div>
          <PinSource />
        </>
      ),
    },
    {
      id: "askmydocs",
      category: "project",
      href: "https://github.com/shruti25838/AskMyDocs",
      summary: {
        categoryLabel: "Project",
        title: "AskMyDocs",
        subtitle: "RAG Document Intelligence Platform",
        gradient: "bg-gradient-to-br from-slate-600 via-slate-700 to-slate-800",
        icon: <FileSearch size={14} className="text-white/50" />,
        tags: ["Python", "RAG", "Semantic Search", "OCR"],
        image: "/projects/askmydocs.png",
      },
      content: (
        <>
          <ul className="space-y-2 text-[13px] text-gray-600 leading-relaxed mb-3">
            <li>Transform static PDFs into interactive Q&A conversations</li>
            <li>Hybrid semantic search over document chunks</li>
            <li>OCR support for scanned documents</li>
            <li>Automated web-fallback when documents unavailable</li>
            <li>Batch processing and async document ingestion</li>
          </ul>
          <div className="flex flex-wrap gap-1.5">
            <Tag>Python</Tag>
            <Tag>RAG</Tag>
            <Tag>Semantic Search</Tag>
            <Tag>OCR</Tag>
          </div>
          <PinSource />
        </>
      ),
    },
    {
      id: "law-order-gpt",
      category: "project",
      href: "https://github.com/shruti25838/Law-and-Order-GPT",
      summary: {
        categoryLabel: "Project",
        title: "Law & Order: GPT",
        subtitle: "AI Analyst for Legal Professionals",
        gradient: "bg-gradient-to-br from-amber-500 via-orange-500 to-red-500",
        icon: <BookOpen size={14} className="text-white/50" />,
        tags: ["FastAPI", "React", "BM25", "Hybrid Retrieval"],
        image: "/projects/law-order-gpt.png",
      },
      content: (
        <>
          <ul className="space-y-2 text-[13px] text-gray-600 leading-relaxed">
            <li>
              LLM pipeline for summarization, Q&A, argument extraction on legal
              documents
            </li>
            <li>
              Hybrid retrieval (BM25 + vector) for multi-document reasoning
            </li>
            <li>
              Review time reduced{" "}
              <span className="font-semibold text-gray-800">55%</span> with
              citation-grounded outputs
            </li>
            <li>FastAPI backend and React frontend for PDF ingestion</li>
            <li>Multi-document reasoning with citation tracking</li>
            <li>Legal-specific prompt tuning for summaries and Q&A</li>
          </ul>
          <div className="flex flex-wrap gap-1.5 mt-3">
            <Tag>FastAPI</Tag>
            <Tag>React</Tag>
            <Tag>BM25</Tag>
            <Tag>Hybrid Retrieval</Tag>
          </div>
          <PinSource />
        </>
      ),
    },
    {
      id: "rag-to-riches",
      category: "project",
      href: "https://github.com/shruti25838/RAG-to-Riches",
      summary: {
        categoryLabel: "Project",
        title: "RAG-to-Riches",
        subtitle: "Embedding Backbone for RAG Apps",
        gradient: "bg-gradient-to-br from-sky-500 via-blue-600 to-indigo-600",
        icon: <Database size={14} className="text-white/50" />,
        tags: ["Python", "FAISS", "Pinecone", "RAG"],
        image: "/projects/rag-to-riches.png",
      },
      content: (
        <>
          <ul className="space-y-2 text-[13px] text-gray-600 leading-relaxed">
            <li>
              Lightweight, Gunicorn-powered API that transforms text into
              384-dimensional semantic vectors
            </li>
            <li>Batch processing and cosine similarity endpoint</li>
            <li>
              Semantic retrieval across{" "}
              <span className="font-semibold text-gray-800">10k+ documents</span>{" "}
              using FAISS & Pinecone
            </li>
            <li>Scalable REST APIs for low-latency matching workflows</li>
            <li>Resume-JD semantic matching at scale</li>
            <li>LLM reasoning plus rule-based validation to reduce hallucinations</li>
          </ul>
          <div className="flex flex-wrap gap-1.5 mt-3">
            <Tag>Python</Tag>
            <Tag>FAISS</Tag>
            <Tag>Pinecone</Tag>
            <Tag>RAG</Tag>
          </div>
          <PinSource />
        </>
      ),
    },
    {
      id: "pneumoscan",
      category: "project",
      href: "https://github.com/shruti25838/PneumoScan-AI",
      summary: {
        categoryLabel: "Project",
        title: "PneumoScan AI",
        subtitle: "Medical Vision Pipeline",
        gradient: "bg-gradient-to-br from-teal-600 via-cyan-600 to-blue-600",
        icon: <Activity size={14} className="text-white/50" />,
        tags: ["PyTorch", "Python", "Computer Vision", "MVC"],
        image: "/projects/pneumoscan.png",
      },
      content: (
        <>
          <ul className="space-y-2 text-[13px] text-gray-600 leading-relaxed mb-3">
            <li>Production-ready Medical Vision pipeline with PyTorch</li>
            <li>Strictly decoupled MVC architecture, SOLID principles</li>
            <li>Automated training and evaluation pipelines</li>
            <li>Strictly typed, testable deep learning workflows</li>
            <li>Model checkpointing and experiment logging</li>
          </ul>
          <div className="flex flex-wrap gap-1.5">
            <Tag>PyTorch</Tag>
            <Tag>Python</Tag>
            <Tag>Computer Vision</Tag>
            <Tag>MVC</Tag>
          </div>
          <PinSource />
        </>
      ),
    },
    {
      id: "restaurant-analytics",
      category: "project",
      href: "https://github.com/shruti25838/Restaurant-Analytics",
      summary: {
        categoryLabel: "Project",
        title: "Restaurant Analytics",
        subtitle: "End-to-End Restaurant Intelligence",
        gradient: "bg-gradient-to-br from-orange-500 via-amber-500 to-yellow-500",
        icon: <UtensilsCrossed size={14} className="text-white/50" />,
        tags: ["Jupyter", "Data Analytics", "KPI", "Time-Series"],
        image: "/projects/restaurant-analytics.png",
      },
      content: (
        <>
          <ul className="space-y-2 text-[13px] text-gray-600 leading-relaxed mb-3">
            <li>Transform raw transactional data into actionable insights</li>
            <li>Automated business KPI reporting and dashboards</li>
            <li>Excel and BI-ready exports for stakeholders</li>
            <li>Time-series revenue prediction</li>
            <li>End-to-end data pipeline from ingestion to visualization</li>
          </ul>
          <div className="flex flex-wrap gap-1.5">
            <Tag>Jupyter</Tag>
            <Tag>Data Analytics</Tag>
            <Tag>KPI</Tag>
            <Tag>Time-Series</Tag>
          </div>
          <PinSource />
        </>
      ),
    },
    {
      id: "marketing-campaign",
      category: "project",
      href: "https://github.com/shruti25838/Marketing-Campaign-Response-Prediction-System",
      summary: {
        categoryLabel: "Project",
        title: "Marketing Campaign ML",
        subtitle: "Response Prediction",
        gradient: "bg-gradient-to-br from-pink-500 via-rose-500 to-red-500",
        icon: <BarChart3 size={14} className="text-white/50" />,
        tags: ["LightGBM", "XGBoost", "SHAP", "SMOTE"],
        image: "/projects/marketing-campaign.png",
      },
      content: (
        <>
          <div className="grid grid-cols-2 gap-2 mb-3">
            <div className="bg-[#efefef] rounded-xl p-3 text-center">
              <p className="text-lg font-bold text-gray-900">0.93</p>
              <p className="text-[10px] text-gray-400 font-bold uppercase">
                ROC-AUC
              </p>
            </div>
            <div className="bg-[#efefef] rounded-xl p-3 text-center">
              <p className="text-lg font-bold text-gray-900">0.86</p>
              <p className="text-[10px] text-gray-400 font-bold uppercase">
                F1 Score
              </p>
            </div>
          </div>
          <ul className="space-y-2 text-[13px] text-gray-600 leading-relaxed">
            <li>
              E2E ML pipeline: SMOTE, Logistic, XGBoost, LightGBM
            </li>
            <li>5-fold cross-validation and automated artifact logging</li>
            <li>SHAP explainability with dashboard-ready ROI outputs</li>
            <li>Class-imbalance handling for conversion prediction</li>
            <li>Power BI and Tableau export modules</li>
          </ul>
          <div className="flex flex-wrap gap-1.5 mt-3">
            <Tag>LightGBM</Tag>
            <Tag>XGBoost</Tag>
            <Tag>SHAP</Tag>
            <Tag>SMOTE</Tag>
          </div>
          <PinSource />
        </>
      ),
    },
    {
      id: "vision-assist",
      category: "project",
      href: "https://github.com/shruti25838/Vision-Assist-AI",
      summary: {
        categoryLabel: "Project",
        title: "Vision-Assist-AI",
        subtitle: "Real-time Navigation for Visually Impaired",
        gradient: "bg-gradient-to-br from-cyan-600 to-blue-700",
        icon: <Eye size={14} className="text-white/50" />,
        tags: ["Python", "OpenCV", "Spatial Audio"],
        image: "/projects/vision-assist.png",
      },
      content: (
        <>
          <ul className="space-y-2 text-[13px] text-gray-600 leading-relaxed mb-3">
            <li>Translates the visual world into audio cues</li>
            <li>Real-time navigation assistant for visually impaired users</li>
            <li>Python, OpenCV, and spatial audio feedback</li>
          </ul>
          <div className="flex flex-wrap gap-1.5">
            <Tag>Python</Tag>
            <Tag>OpenCV</Tag>
            <Tag>Spatial Audio</Tag>
          </div>
          <PinSource />
        </>
      ),
    },
    {
      id: "neural-caption",
      category: "project",
      href: "https://github.com/shruti25838/NeuralCaption",
      summary: {
        categoryLabel: "Project",
        title: "NeuralCaption",
        subtitle: "Multimodal Image Captioning",
        gradient: "bg-gradient-to-br from-orange-600 to-amber-600",
        icon: <Image size={14} className="text-white/50" />,
        tags: ["CNN-LSTM", "VGG16", "Jupyter"],
        image: "/projects/neural-caption.png",
      },
      content: (
        <>
          <ul className="space-y-2 text-[13px] text-gray-600 leading-relaxed mb-3">
            <li>Multimodal image captioning with CNN-LSTM architecture</li>
            <li>VGG16 for visual feature extraction, LSTM for sequence generation</li>
            <li>0.544 BLEU-1 score on Flickr8k dataset</li>
          </ul>
          <div className="flex flex-wrap gap-1.5">
            <Tag>CNN-LSTM</Tag>
            <Tag>VGG16</Tag>
            <Tag>Jupyter</Tag>
          </div>
          <PinSource />
        </>
      ),
    },
    {
      id: "ollama-chat",
      category: "project",
      href: "https://github.com/shruti25838/OllamaChat",
      summary: {
        categoryLabel: "Project",
        title: "OllamaChat",
        subtitle: "Private Local LLM Interface",
        gradient: "bg-gradient-to-br from-emerald-600 to-green-700",
        icon: <MessageCircle size={14} className="text-white/50" />,
        tags: ["HTML", "Ollama", "Llama", "Mistral"],
        image: "/projects/ollama-chat.png",
      },
      content: (
        <>
          <ul className="space-y-2 text-[13px] text-gray-600 leading-relaxed mb-3">
            <li>Private, local web interface for Ollama</li>
            <li>Interact with Llama 3, Mistral, Gemma on your own hardware</li>
            <li>Zero tracking, zero cloud, 100% data ownership</li>
          </ul>
          <div className="flex flex-wrap gap-1.5">
            <Tag>HTML</Tag>
            <Tag>Ollama</Tag>
            <Tag>Llama</Tag>
          </div>
          <PinSource />
        </>
      ),
    },
    {
      id: "jarvis-voice",
      category: "project",
      href: "https://github.com/shruti25838/Jarvis-Voice-Assistant",
      summary: {
        categoryLabel: "Project",
        title: "Jarvis-Voice-Assistant",
        subtitle: "Local-First Voice AI",
        gradient: "bg-gradient-to-br from-amber-500 to-yellow-600",
        icon: <Mic size={14} className="text-white/50" />,
        tags: ["JavaScript", "Flask", "LLM"],
        image: "/projects/jarvis-voice.png",
      },
      content: (
        <>
          <ul className="space-y-2 text-[13px] text-gray-600 leading-relaxed mb-3">
            <li>Jarvis-style voice assistant for edge AI experimentation</li>
            <li>Flask REST API bridges browser voice commands with local LLMs</li>
            <li>No cloud, no tracking, fully local</li>
          </ul>
          <div className="flex flex-wrap gap-1.5">
            <Tag>JavaScript</Tag>
            <Tag>Flask</Tag>
            <Tag>LLM</Tag>
          </div>
          <PinSource />
        </>
      ),
    },
    {
      id: "ai-engineer",
      category: "experience",
      summary: {
        categoryLabel: "Experience",
        title: "AI Engineer",
        subtitle: "PM Accelerator · Sep-Dec 2025",
        gradient: "bg-gradient-to-br from-slate-700 via-slate-800 to-gray-900",
        icon: <Briefcase size={14} className="text-white/50" />,
        tags: ["RAG", "HNSW", "Groq", "Llama 3.1", "E5-Large"],
        image: "/experience/ai-engineer.jpg",
      },
      content: (
        <>
          <ul className="space-y-3 text-[14px] text-gray-600 leading-relaxed">
            <li>
              Built{" "}
              <span className="font-semibold text-gray-800">VerifyLens</span>,
              RAG-based fact-checking over federal datasets
            </li>
            <li>
              <span className="font-semibold text-gray-800">1M+</span> vectors
              with{" "}
              <span className="font-semibold text-gray-800">5-10ms</span>{" "}
              retrieval via HNSW indexing
            </li>
            <li>Dual-retrieval: RPC &lt;10ms + Python fallback ~500ms</li>
            <li>
              Groq-hosted Llama 3.1 (70B/8B) → manual verification reduced{" "}
              <span className="font-semibold text-gray-800">60%</span>
            </li>
            <li>
              Reasoning accuracy improved{" "}
              <span className="font-semibold text-gray-800">25%</span> via prompt
              engineering
            </li>
          </ul>
          <div className="flex flex-wrap gap-1.5 mt-4">
            <Tag>RAG</Tag>
            <Tag>HNSW</Tag>
            <Tag>Groq</Tag>
            <Tag>Llama 3.1</Tag>
            <Tag>E5-Large</Tag>
          </div>
          <PinSource />
        </>
      ),
    },
    {
      id: "ml-intern",
      category: "experience",
      summary: {
        categoryLabel: "Experience",
        title: "ML / AI Intern",
        subtitle: "NIOT Chennai · Jan-May 2024",
        gradient: "bg-gradient-to-br from-teal-500 via-emerald-500 to-green-600",
        icon: <Briefcase size={14} className="text-white/50" />,
        tags: ["CNNs", "Deep Learning", "Computer Vision"],
        image: "/experience/ml-intern.jpg",
      },
      content: (
        <>
          <ul className="space-y-3 text-[14px] text-gray-600 leading-relaxed">
            <li>
              Coral reef monitoring via CNNs:{" "}
              <span className="font-semibold text-gray-800">92% accuracy</span>{" "}
              on 10k+ images
            </li>
            <li>Designed instrumentation with five sensors and VGG-19 for reef health analysis</li>
            <li>Improved model efficiency to 90%</li>
            <li>Deployed robotic fish for autonomous underwater data collection</li>
            <li>Design patent for Deep Dive Ocean Explorer</li>
            <li>Collaborated with marine scientists on AI workflows</li>
          </ul>
          <div className="flex flex-wrap gap-1.5 mt-4">
            <Tag>CNNs</Tag>
            <Tag>Deep Learning</Tag>
            <Tag>Computer Vision</Tag>
          </div>
          <PinSource />
        </>
      ),
    },
    {
      id: "smartinternz",
      category: "experience",
      summary: {
        categoryLabel: "Experience",
        title: "Student Intern",
        subtitle: "SmartInternz · May-Sep 2023",
        gradient: "bg-gradient-to-br from-blue-600 via-indigo-600 to-purple-700",
        icon: <Briefcase size={14} className="text-white/50" />,
        tags: ["React", "Flask", "Mobile", "Full-stack"],
        image: "/experience/smartinternz.jpg",
      },
      content: (
        <>
          <ul className="space-y-3 text-[14px] text-gray-600 leading-relaxed">
            <li>Led a team of five to develop elderly health monitoring solutions</li>
            <li>Built front-end and back-end pages with seamless UI/backend integration</li>
            <li>Designed accessible, responsive mobile application</li>
          </ul>
          <div className="flex flex-wrap gap-1.5 mt-4">
            <Tag>React</Tag>
            <Tag>Flask</Tag>
            <Tag>Mobile</Tag>
          </div>
          <PinSource />
        </>
      ),
    },
    {
      id: "skills-llm",
      category: "skills",
      summary: {
        categoryLabel: "Skills",
        title: "LLMs & NLP",
        gradient: "bg-gradient-to-br from-violet-600 to-indigo-700",
        icon: <Brain size={14} className="text-white/60" />,
        tags: ["Transformers", "Attention", "RAG", "Prompt Eng.", "Embeddings", "LangChain", "LangGraph", "SSE"],
        image: "/skills/llms-nlp.png",
      },
      content: (
        <div>
          <div className="flex flex-wrap gap-1.5">
            <Tag>Transformers</Tag>
            <Tag>Attention</Tag>
            <Tag>RAG</Tag>
            <Tag>Prompt Eng.</Tag>
            <Tag>Embeddings</Tag>
            <Tag>LangChain</Tag>
            <Tag>LangGraph</Tag>
            <Tag>SSE</Tag>
          </div>
          <PinSource />
        </div>
      ),
    },
    {
      id: "skills-ml",
      category: "skills",
      summary: {
        categoryLabel: "Skills",
        title: "ML & Deep Learning",
        gradient: "bg-gradient-to-br from-[#e60023] to-[#c7001e]",
        icon: <Brain size={14} className="text-white/60" />,
        tags: ["PyTorch", "Hugging Face", "Scikit-learn", "XGBoost", "CNNs", "GANs", "LSTM", "LightGBM", "SMOTE", "BLEU"],
        image: "/skills/ml-deep-learning.png",
      },
      content: (
        <div>
          <div className="flex flex-wrap gap-1.5">
            <Tag>PyTorch</Tag>
            <Tag>Hugging Face</Tag>
            <Tag>Scikit-learn</Tag>
            <Tag>XGBoost</Tag>
            <Tag>CNNs</Tag>
            <Tag>GANs</Tag>
            <Tag>LSTM</Tag>
            <Tag>LightGBM</Tag>
            <Tag>SMOTE</Tag>
            <Tag>BLEU</Tag>
          </div>
          <PinSource />
        </div>
      ),
    },
    {
      id: "skills-data",
      category: "skills",
      summary: {
        categoryLabel: "Skills",
        title: "Data & Retrieval",
        gradient: "bg-gradient-to-br from-sky-500 to-blue-600",
        icon: <Database size={14} className="text-white/60" />,
        tags: ["Pinecone", "FAISS", "pgvector", "BM25", "Hybrid Search", "Vector DBs", "Semantic Search"],
        image: "/skills/data-retrieval.png",
      },
      content: (
        <div>
          <div className="flex flex-wrap gap-1.5">
            <Tag>Pinecone</Tag>
            <Tag>FAISS</Tag>
            <Tag>pgvector</Tag>
            <Tag>BM25</Tag>
            <Tag>Hybrid Search</Tag>
            <Tag>Vector DBs</Tag>
            <Tag>Semantic Search</Tag>
          </div>
          <PinSource />
        </div>
      ),
    },
    {
      id: "skills-mlops",
      category: "skills",
      summary: {
        categoryLabel: "Skills",
        title: "MLOps & Systems",
        gradient: "bg-gradient-to-br from-slate-600 to-slate-800",
        icon: <Server size={14} className="text-white/60" />,
        tags: ["FastAPI", "Flask", "REST APIs", "Docker", "Kubernetes", "AWS EC2", "CI/CD", "Gunicorn", "Next.js", "React"],
        image: "/skills/mlops-systems.png",
      },
      content: (
        <div>
          <div className="flex flex-wrap gap-1.5">
            <Tag>FastAPI</Tag>
            <Tag>Flask</Tag>
            <Tag>REST APIs</Tag>
            <Tag>Docker</Tag>
            <Tag>Kubernetes</Tag>
            <Tag>AWS EC2</Tag>
            <Tag>CI/CD</Tag>
            <Tag>Gunicorn</Tag>
            <Tag>Next.js</Tag>
            <Tag>React</Tag>
          </div>
          <PinSource />
        </div>
      ),
    },
    {
      id: "skills-programming",
      category: "skills",
      summary: {
        categoryLabel: "Skills",
        title: "Programming",
        gradient: "bg-gradient-to-br from-emerald-600 to-teal-700",
        icon: <BookOpen size={14} className="text-white/60" />,
        tags: ["Python", "SQL", "Pandas", "NumPy", "Git", "JavaScript", "TypeScript"],
        image: "/skills/programming.png",
      },
      content: (
        <div>
          <div className="flex flex-wrap gap-1.5">
            <Tag>Python</Tag>
            <Tag>SQL</Tag>
            <Tag>Pandas</Tag>
            <Tag>NumPy</Tag>
            <Tag>Git</Tag>
            <Tag>JavaScript</Tag>
            <Tag>TypeScript</Tag>
          </div>
          <PinSource />
        </div>
      ),
    },
    {
      id: "skills-vision",
      category: "skills",
      summary: {
        categoryLabel: "Skills",
        title: "Computer Vision & Image",
        gradient: "bg-gradient-to-br from-cyan-600 to-blue-700",
        icon: <Eye size={14} className="text-white/60" />,
        tags: ["OpenCV", "Image Processing", "VGG16", "CNN", "Instrumentation", "Spatial Audio", "CNN-LSTM"],
        image: "/skills/computer-vision.png",
      },
      content: (
        <div>
          <div className="flex flex-wrap gap-1.5">
            <Tag>OpenCV</Tag>
            <Tag>Image Processing</Tag>
            <Tag>VGG16</Tag>
            <Tag>CNN</Tag>
            <Tag>Instrumentation</Tag>
            <Tag>Spatial Audio</Tag>
            <Tag>CNN-LSTM</Tag>
          </div>
          <PinSource />
        </div>
      ),
    },
    {
      id: "skills-fullstack",
      category: "skills",
      summary: {
        categoryLabel: "Skills",
        title: "Full-Stack & Interfaces",
        gradient: "bg-gradient-to-br from-fuchsia-600 to-pink-600",
        icon: <Server size={14} className="text-white/60" />,
        tags: ["React", "Next.js", "Flask", "Integration", "UI/UX", "HTML"],
        image: "/skills/fullstack-interfaces.png",
      },
      content: (
        <div>
          <div className="flex flex-wrap gap-1.5">
            <Tag>React</Tag>
            <Tag>Next.js</Tag>
            <Tag>Flask</Tag>
            <Tag>Integration</Tag>
            <Tag>UI/UX</Tag>
            <Tag>HTML</Tag>
          </div>
          <PinSource />
        </div>
      ),
    },
    {
      id: "skills-cloud",
      category: "skills",
      summary: {
        categoryLabel: "Skills",
        title: "Cloud & Infrastructure",
        gradient: "bg-gradient-to-br from-sky-600 to-indigo-600",
        icon: <Server size={14} className="text-white/60" />,
        tags: ["AWS", "GCP", "Cloud", "Docker", "Kubernetes", "Terraform", "EC2"],
        image: "/skills/cloud-infrastructure.png",
      },
      content: (
        <div>
          <div className="flex flex-wrap gap-1.5">
            <Tag>AWS</Tag>
            <Tag>GCP</Tag>
            <Tag>Cloud</Tag>
            <Tag>Docker</Tag>
            <Tag>Kubernetes</Tag>
            <Tag>Terraform</Tag>
            <Tag>EC2</Tag>
          </div>
          <PinSource />
        </div>
      ),
    },
    {
      id: "skills-analytics",
      category: "skills",
      summary: {
        categoryLabel: "Skills",
        title: "Data Analytics & Eval",
        gradient: "bg-gradient-to-br from-rose-600 to-pink-600",
        icon: <BarChart3 size={14} className="text-white/60" />,
        tags: ["Jupyter", "Time-Series", "KPI", "SHAP", "Power BI"],
        image: "/skills/data-analytics.png",
      },
      content: (
        <div>
          <div className="flex flex-wrap gap-1.5">
            <Tag>Jupyter</Tag>
            <Tag>Time-Series</Tag>
            <Tag>KPI</Tag>
            <Tag>SHAP</Tag>
            <Tag>Power BI</Tag>
          </div>
          <PinSource />
        </div>
      ),
    },
    {
      id: "responsible-ai",
      category: "philosophy",
      summary: {
        categoryLabel: "Philosophy",
        title: "Responsible AI & Evaluation",
        gradient: "bg-gradient-to-br from-emerald-500 via-green-600 to-teal-600",
        icon: <Shield size={14} className="text-white/50" />,
        tags: ["SHAP", "Drift Monitor", "Bias Analysis", "Benchmarking"],
        image: "/skills/responsible-ai.png",
      },
      content: (
        <>
          <p className="text-[13px] text-gray-600 leading-relaxed">
            Production AI must be transparent, auditable, and fair. My work
            emphasizes rigorous evaluation benchmarks, monitoring drift, and
            SHAP explainability to surface model decision rationale.
          </p>
          <div className="flex flex-wrap gap-1.5 mt-3">
            <Tag>SHAP</Tag>
            <Tag>Drift Monitor</Tag>
            <Tag>Bias Analysis</Tag>
            <Tag>Benchmarking</Tag>
          </div>
          <PinSource />
        </>
      ),
    },
    {
      id: "patent",
      category: "patent",
      href: "https://github.com/shruti25838/Design-and-Implementation-of-Instrumentation-for-Monitoring-Coral-Reefs",
      summary: {
        categoryLabel: "Patent",
        title: "Design Patent: Coral Reef Monitoring",
        gradient: "bg-gradient-to-br from-yellow-500 via-amber-500 to-orange-500",
        icon: <Award size={14} className="text-white/60" />,
        image: "/projects/coral-reef-monitoring-system.png",
        tags: ["CNNs", "VGG-19", "Computer Vision", "Deep Learning"],
      },
      content: (
        <>
          <p className="text-[13px] text-gray-600 leading-relaxed">
            Co-inventor of a patented instrument for real-time automated coral
            reef health assessment using deep learning and underwater imaging
            systems.
          </p>
          <div className="flex flex-wrap gap-1.5 mt-3">
            <Tag>CNNs</Tag>
            <Tag>VGG-19</Tag>
            <Tag>Computer Vision</Tag>
            <Tag>Deep Learning</Tag>
          </div>
          <PinSource />
        </>
      ),
    },
    {
      id: "education",
      category: "education",
      summary: {
        categoryLabel: "Education",
        title: "Education",
        gradient: "bg-gradient-to-br from-indigo-600 via-blue-700 to-slate-800",
        icon: <GraduationCap size={14} className="text-white/50" />,
        image: "/education/education.jpg",
      },
      content: (
        <div className="space-y-3">
          <div>
            <h3 className="text-[14px] font-bold text-gray-900">
              M.S. Computer Engineering
            </h3>
            <p className="text-[13px] text-gray-500">New York University</p>
            <p className="text-[12px] font-semibold text-gray-700">GPA: 3.75/4</p>
            <p className="text-[11px] text-gray-400">Aug 2024 - Present</p>
          </div>
          <div className="w-full h-px bg-gray-100" />
          <div>
            <h3 className="text-[14px] font-bold text-gray-900">
              B.Tech CS & Engineering
            </h3>
            <p className="text-[13px] text-gray-500">
              Vellore Institute of Technology
            </p>
            <p className="text-[12px] font-semibold text-gray-700">GPA: 3.4/4</p>
            <p className="text-[11px] text-gray-400">Sep 2020 - May 2024</p>
          </div>
          <PinSource />
        </div>
      ),
    },
    {
      id: "evaluation",
      category: "evaluation",
      summary: {
        categoryLabel: "Evaluation",
        title: "Evaluation Expertise",
        gradient: "bg-gradient-to-br from-cyan-500 via-teal-500 to-emerald-600",
        icon: <Server size={14} className="text-white/50" />,
      },
      content: (
        <div className="space-y-2">
          {[
            "Cross-validation & Benchmarking",
            "Drift Monitoring in Production",
            "Explainability (SHAP)",
            "Bias & Hallucination Analysis",
            "Performance Alerting",
          ].map((item) => (
            <div
              key={item}
              className="flex items-center gap-2.5 text-[13px] text-gray-600"
            >
              <div className="w-2 h-2 rounded-full bg-[#e60023] shrink-0" />
              {item}
            </div>
          ))}
          <PinSource />
        </div>
      ),
    },
  ];
}
