import React, { useState, useRef, useEffect } from 'react';
import { HelpCircle, Code2, CheckCircle2, Copy, Sparkles, Send, Bot, User, MessageSquare, Zap } from 'lucide-react';
import { sound } from '../utils/sound';

export default function RecruiterQnABot() {
  const [activeTab, setActiveTab] = useState('live'); // 'live' or 'faqs'
  const [selectedQuestion, setSelectedQuestion] = useState(0);
  const [copied, setCopied] = useState(false);
  const [inputQuery, setInputQuery] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const chatEndRef = useRef(null);

  // Chat message history for Live AI Agent mode
  const [chatHistory, setChatHistory] = useState([
    {
      sender: 'bot',
      text: "Hello! I am Prasanna's AI Engineering Assistant. Ask me anything about his technical background, Agentic AI, C++, Python, or projects!",
      category: 'AI Assistant',
      snippet: null
    }
  ]);

  const qnaList = [
    {
      q: 'How do you handle concept and data drift in ML production models?',
      category: 'Machine Learning Architecture',
      answer: `To prevent model degradation over time, I implement continuous data distribution monitoring:

1. Statistical Drift Detection: Monitor feature distribution shifts using Kolmogorov-Smirnov (KS) tests and Population Stability Index (PSI) on incoming payloads.
2. Threshold Triggered Automated Retraining: Set automated retraining pipelines when prediction confidence metrics fall below defined SLAs.
3. Shadow Deployment: Deploy newly retrained candidate models in shadow mode parallel to production before promoting to primary inference traffic.`,
      snippet: `def detect_feature_drift(baseline_df, production_df, threshold=0.05):
    from scipy.stats import ks_2samp
    drift_report = {}
    for col in baseline_df.columns:
        stat, p_val = ks_2samp(baseline_df[col], production_df[col])
        drift_report[col] = {'drift_detected': p_val < threshold, 'p_value': p_val}
    return drift_report`
    },
    {
      q: 'Why choose FastAPI over Flask for high-concurrency microservices?',
      category: 'Backend Architecture & Concurrency',
      answer: `FastAPI provides fundamental performance and developer velocity advantages for high-concurrency systems:

1. Native Async/Await & ASGI: Built on Starlette and Pydantic, FastAPI leverages asynchronous I/O natively, handling 10,000+ concurrent connections with sub-20ms latency.
2. Automatic Pydantic Schema Validation: Payload typing errors are caught before hitting execution logic.
3. Auto-Generated OpenAPI / Swagger Docs: Zero-config interactive API documentation endpoints.`,
      snippet: `from fastapi import FastAPI, BackgroundTasks
from pydantic import BaseModel

app = FastAPI(title="Spam Classifier Microservice")

class MessagePayload(BaseModel):
    text: str
    threshold: float = 0.5

@app.post("/api/v1/classify")
async def classify_message(payload: MessagePayload):
    prob = await model_runner.predict_async(payload.text)
    return {"is_spam": prob > payload.threshold, "confidence": prob}`
    },
    {
      q: 'Explain your NLP text vectorization and classification pipeline.',
      category: 'Natural Language Processing',
      answer: `My end-to-end NLP classification pipeline follows a rigorous 4-step architecture:

1. Preprocessing: Tokenization, lowercasing, punctuation stripping, NLTK stop-word filtration, and Porter Stemming.
2. Vectorization: TF-IDF (Term Frequency-Inverse Document Frequency) with n-gram range (1,2) to capture word context combinations.
3. Model Training: Multinomial Naive Bayes and Linear SVM classifiers evaluated with 5-fold cross-validation.
4. Validation: Precision, Recall, and Confusion Matrix scoring aiming for minimum 98%+ precision on spam detection benchmarks.`,
      snippet: `from sklearn.pipeline import Pipeline
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.naive_bayes import MultinomialNB

nlp_pipeline = Pipeline([
    ('tfidf', TfidfVectorizer(ngram_range=(1, 2), stop_words='english')),
    ('clf', MultinomialNB(alpha=0.1))
])`
    },
    {
      q: 'How do you achieve sub-millisecond execution times in C++ & Python?',
      category: 'Algorithmic Optimization',
      answer: `Achieving sub-millisecond execution performance relies on strict computational complexity and memory cache alignment:

1. Cache Locality & Memory Alignment: Using contiguous vector memory layouts over pointers to eliminate CPU cache misses.
2. Bit Manipulation & Fast I/O: Employing bitwise masks for state tracking and disabling standard I/O synchronization in C++.
3. Optimal Algorithmic Complexity: Replacing O(N^2) nested comparisons with Hash Maps or Two-Pointer O(N) techniques.`,
      snippet: `#include <iostream>
#include <vector>

int main() {
    // Fast I/O Optimization for Competitive Benchmarks
    std::ios_base::sync_with_stdio(false);
    std::cin.tie(NULL);

    std::vector<int> data = {4, 12, 19, 27, 34, 45};
    // Sub-millisecond execution logic...
    return 0;
}`
    }
  ];

  const suggestedPrompts = [
    "Tell me about Prasanna's Agentic AI credentials & Oracle certification",
    "What full-stack & mobile apps has Prasanna developed?",
    "Explain Sentinel-AI-X threat detection architecture",
    "What is his education background and academic record?"
  ];

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [chatHistory, isTyping]);

  const generateAIResponse = (query) => {
    const q = query.toLowerCase();
    
    if (q.includes('agentic') || q.includes('oracle') || q.includes('certification') || q.includes('credential')) {
      return {
        text: `Prasanna is an **Oracle Certified Agentic AI Specialist** and AWS Cloud Certified Engineer. He specializes in designing autonomous LLM tool-calling loops, multi-agent workflows, and prompt verification pipelines.`,
        snippet: `// Oracle Agentic AI Tool Binding Schema
const agentLoop = new AgenticAIWorkflow({
  model: "oracle-agentic-v1",
  tools: [threatInspectionTool, codeAnalysisTool],
  verificationMode: "strict-zero-trust"
});`
      };
    } else if (q.includes('project') || q.includes('sentinel') || q.includes('threat') || q.includes('dsa') || q.includes('logiclens')) {
      return {
        text: `Prasanna's key engineered projects include:\n• **ResearchPilot**: AI-powered research paper discovery, hybrid RAG, integrity audit, and knowledge graph platform.\n• **AetherCode Cloud Sandbox**: Sandboxed Python web IDE with Pyodide WebAssembly & Docker isolation.\n• **Cybersecurity RAG Assistant**: FastAPI + React hybrid Vector/BM25 RAG with Docker & Kubernetes.\n• **DSA Visualizer Pro**: Interactive algorithm execution tracing engine & native Android APK (Java).`,
        snippet: `// Sentinel-AI-X Sub-30ms Payload Inspection Engine
async function inspectPayload(payload) {
  const threatScore = await zeroTrustModel.evaluate(payload);
  if (threatScore > 0.85) return quarantinePayload(payload);
  return forwardTraffic(payload);
}`
      };
    } else if (q.includes('education') || q.includes('cgpa') || q.includes('diploma') || q.includes('dypcet') || q.includes('nit')) {
      return {
        text: `Prasanna's Academic Background:\n🎓 **B.Tech in Computer Science & Engineering** @ DYPCET Kolhapur (2025–2028 | CGPA: 8.0/10)\n🎓 **Diploma in Electronics & Computer Engineering** @ New Institute of Technology (2023–2025 | **91.00% Top Distinction**)`,
        snippet: `// Academic Telemetry Summary
const educationProfile = {
  degree: "B.Tech Computer Science Engineering",
  institution: "DYPCET Kolhapur",
  diplomaScore: "91.00%",
  diplomaFocus: "Electronics, Microcontrollers & Software Systems"
};`
      };
    } else if (q.includes('skill') || q.includes('stack') || q.includes('python') || q.includes('c++') || q.includes('react')) {
      return {
        text: `Prasanna's Core Technical Stack:\n• **Languages:** Python, C++, Java, JavaScript, TypeScript, SQL, HTML/CSS\n• **AI/ML:** Agentic AI, NLP, Scikit-Learn, OpenCV, LLM Tool Calling\n• **Web & Mobile:** React, FastAPI, Node.js, Express, Android Studio (Java/Kotlin), Tailwind CSS\n• **Tools & Cloud:** AWS Cloud, Git, Docker, MySQL, Linux`,
        snippet: `std::vector<std::string> coreSkills = {
    "Agentic AI", "Python", "C++", "Java", 
    "React", "FastAPI", "Android Studio", "AWS"
};`
      };
    } else {
      return {
        text: `Thanks for your inquiry about Prasanna! Prasanna is a 3rd Year B.Tech CSE Student & AI/ML Developer skilled in Agentic AI, RAG systems, C++, Python, React, and Android development. Feel free to download his official resume or check out his live projects!`,
        snippet: `const developerInfo = {
  name: "Prasanna Bhurke",
  role: "3rd Year CSE Student | AI/ML & Full-Stack Developer",
  email: "prasannapbhurke@gmail.com",
  availability: "Open to Internships & SWE/AI-ML Roles"
};`
      };
    }
  };

  const handleSendQuery = (textToSend) => {
    const text = textToSend || inputQuery;
    if (!text.trim()) return;

    sound.playClick();

    const userMessage = { sender: 'user', text: text.trim() };
    setChatHistory((prev) => [...prev, userMessage]);
    setInputQuery('');
    setIsTyping(true);

    setTimeout(() => {
      const response = generateAIResponse(text);
      const botMessage = {
        sender: 'bot',
        text: response.text,
        category: 'AI Agent Response',
        snippet: response.snippet
      };
      setChatHistory((prev) => [...prev, botMessage]);
      setIsTyping(false);
      sound.playSuccess();
    }, 900);
  };

  const current = qnaList[selectedQuestion];

  const copySnippet = (codeText) => {
    sound.playClick();
    navigator.clipboard.writeText(codeText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-6">
      {/* Top Header & Mode Toggle */}
      <div className="p-4 rounded-xl bg-slate-950/80 border border-purple-500/30 flex flex-wrap items-center justify-between gap-4 text-xs font-mono">
        <div className="flex items-center gap-2 text-purple-300 font-bold">
          <HelpCircle size={16} />
          <span>Recruiter & Engineering Lead Technical Assistant</span>
        </div>

        {/* Tab Switcher */}
        <div className="flex items-center p-1 rounded-lg bg-slate-900 border border-slate-800 text-xs">
          <button
            onClick={() => { sound.playClick(); setActiveTab('live'); }}
            className={`px-3 py-1.5 rounded-md transition-all flex items-center gap-1.5 font-bold ${
              activeTab === 'live'
                ? 'bg-purple-600 text-white shadow-md'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <Sparkles size={13} />
            <span>Live AI Agent</span>
          </button>
          <button
            onClick={() => { sound.playClick(); setActiveTab('faqs'); }}
            className={`px-3 py-1.5 rounded-md transition-all flex items-center gap-1.5 font-bold ${
              activeTab === 'faqs'
                ? 'bg-purple-600 text-white shadow-md'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <Terminal size={13} />
            <span>Curated FAQs</span>
          </button>
        </div>
      </div>

      {activeTab === 'live' ? (
        /* LIVE AI AGENT CHAT MODE */
        <div className="glass-card p-6 border-purple-500/30 space-y-4">
          
          {/* Chat Window */}
          <div className="h-80 overflow-y-auto p-4 rounded-xl bg-slate-950/90 border border-slate-800 space-y-4">
            {chatHistory.map((msg, idx) => (
              <div
                key={idx}
                className={`flex gap-3 text-xs sm:text-sm font-mono ${
                  msg.sender === 'user' ? 'justify-end' : 'justify-start'
                }`}
              >
                {msg.sender === 'bot' && (
                  <div className="w-7 h-7 rounded-lg bg-purple-900/80 border border-purple-500/50 flex items-center justify-center text-purple-300 shrink-0 mt-0.5">
                    <Bot size={15} />
                  </div>
                )}

                <div
                  className={`p-3.5 rounded-2xl max-w-[85%] leading-relaxed ${
                    msg.sender === 'user'
                      ? 'bg-purple-600/90 text-white rounded-tr-none'
                      : 'bg-slate-900 border border-purple-500/20 text-slate-200 rounded-tl-none space-y-3'
                  }`}
                >
                  <div className="whitespace-pre-line">{msg.text}</div>

                  {msg.snippet && (
                    <div className="space-y-1.5 pt-2 border-t border-slate-800">
                      <div className="flex items-center justify-between text-[10px] text-purple-300">
                        <span className="flex items-center gap-1 font-bold">
                          <Code2 size={12} /> Execution Snippet:
                        </span>
                        <button
                          onClick={() => copySnippet(msg.snippet)}
                          className="hover:text-white flex items-center gap-0.5"
                        >
                          <Copy size={11} /> {copied ? 'Copied' : 'Copy'}
                        </button>
                      </div>
                      <pre className="p-2.5 rounded-lg bg-slate-950 border border-slate-800 text-[11px] font-mono text-purple-200 overflow-x-auto">
                        <code>{msg.snippet}</code>
                      </pre>
                    </div>
                  )}
                </div>

                {msg.sender === 'user' && (
                  <div className="w-7 h-7 rounded-lg bg-slate-800 border border-slate-700 flex items-center justify-center text-slate-300 shrink-0 mt-0.5">
                    <User size={15} />
                  </div>
                )}
              </div>
            ))}

            {isTyping && (
              <div className="flex gap-2 items-center text-xs font-mono text-purple-300">
                <Bot size={15} className="animate-spin text-purple-400" />
                <span>AI Agent is analyzing background context & generating response...</span>
              </div>
            )}
            <div ref={chatEndRef} />
          </div>

          {/* Quick Prompt Chips */}
          <div className="space-y-2">
            <span className="text-[11px] font-mono text-slate-400 flex items-center gap-1 font-bold">
              <Zap size={12} className="text-yellow-400" /> Suggested Prompts for Recruiters:
            </span>
            <div className="flex flex-wrap gap-2">
              {suggestedPrompts.map((prompt, idx) => (
                <button
                  key={idx}
                  onClick={() => handleSendQuery(prompt)}
                  onMouseEnter={() => sound.playHover()}
                  className="px-3 py-1.5 rounded-lg bg-slate-900/80 border border-slate-800 hover:border-purple-500/40 text-slate-300 hover:text-purple-300 text-xs font-mono transition-all text-left"
                >
                  {prompt}
                </button>
              ))}
            </div>
          </div>

          {/* Chat Input Field */}
          <div className="flex gap-2 pt-2">
            <input
              type="text"
              value={inputQuery}
              onChange={(e) => setInputQuery(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSendQuery()}
              placeholder="Ask anything about Prasanna's skills, Agentic AI, C++, or projects..."
              className="flex-1 px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 focus:border-purple-500 text-xs font-mono text-white placeholder-slate-500 outline-none"
            />
            <button
              onClick={() => handleSendQuery()}
              className="px-5 py-2.5 rounded-xl bg-purple-600 hover:bg-purple-500 text-white text-xs font-mono font-bold flex items-center gap-1.5 transition-all shadow-lg shadow-purple-600/30"
            >
              <Send size={14} />
              <span>Ask AI</span>
            </button>
          </div>
        </div>
      ) : (
        /* STATIC FAQS MODE */
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="space-y-3">
            {qnaList.map((item, idx) => (
              <button
                key={idx}
                onClick={() => { sound.playClick(); setSelectedQuestion(idx); setCopied(false); }}
                onMouseEnter={() => sound.playHover()}
                className={`w-full p-4 rounded-2xl border text-left text-xs font-mono transition-all flex flex-col justify-between gap-2 ${
                  selectedQuestion === idx
                    ? 'bg-purple-950/80 border-purple-400 text-white shadow-lg shadow-purple-950/60 ring-1 ring-purple-400/40'
                    : 'bg-slate-900/60 border-slate-800 text-slate-400 hover:text-slate-200 hover:border-purple-500/30'
                }`}
              >
                <span className="text-[10px] text-purple-300 font-bold uppercase tracking-wider">{item.category}</span>
                <span className="font-semibold text-slate-200">{item.q}</span>
              </button>
            ))}
          </div>

          <div className="lg:col-span-2 space-y-4 glass-card p-6 border-purple-500/30 flex flex-col justify-between">
            <div className="space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-slate-800">
                <span className="text-xs font-mono font-bold text-purple-300 uppercase tracking-widest">{current.category}</span>
                <span className="text-[11px] font-mono text-emerald-400 flex items-center gap-1">
                  <Sparkles size={13} /> Verified Technical Architecture Answer
                </span>
              </div>

              <h3 className="text-lg font-bold font-heading text-white">{current.q}</h3>

              <div className="p-4 rounded-xl bg-slate-950/70 border border-slate-800 text-xs sm:text-sm text-slate-300 leading-relaxed whitespace-pre-line">
                {current.answer}
              </div>
            </div>

            <div className="space-y-2 pt-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono text-purple-300 font-bold flex items-center gap-1.5">
                  <Code2 size={14} /> Production Implementation Snippet:
                </span>
                
                <button
                  onClick={() => copySnippet(current.snippet)}
                  className="px-3 py-1 rounded-lg bg-slate-900 border border-purple-500/30 text-purple-300 hover:text-white text-xs font-mono flex items-center gap-1 transition-colors"
                >
                  {copied ? <CheckCircle2 size={13} className="text-emerald-400" /> : <Copy size={13} />}
                  <span>{copied ? 'Copied' : 'Copy Code'}</span>
                </button>
              </div>

              <pre className="p-4 rounded-xl bg-slate-950 border border-purple-500/30 text-xs font-mono text-purple-200 overflow-x-auto leading-relaxed">
                <code>{current.snippet}</code>
              </pre>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

