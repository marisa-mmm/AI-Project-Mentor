import React, { useState, useRef, useEffect } from 'react';
import axios from 'axios';
import ReactMarkdown from 'react-markdown';
import { 
  Bot, 
  Send, 
  User, 
  Trash2, 
  ChevronDown, 
  Check, 
  CornerDownLeft,
  Sparkles,
  Award,
  Cpu,
  BookText,
  Wrench
} from 'lucide-react';

const API_BASE = 'http://127.0.0.1:8000';

const PERSONAS = [
  { id: 'general', label: 'Lead Mentor', icon: Bot, badge: 'General' },
  { id: 'viva', label: 'Viva Examiner', icon: Award, badge: 'Defense' },
  { id: 'architecture', label: 'Architect', icon: Cpu, badge: 'Design' },
  { id: 'thesis', label: 'Thesis Guide', icon: BookText, badge: 'Writing' },
  { id: 'debugger', label: 'Debugger', icon: Wrench, badge: 'Code' }
];

const QUICK_PROMPTS = [
  { label: '🎯 3 Tough Viva Questions', prompt: 'Simulate 3 tough viva defense questions an external examiner will ask about this project.' },
  { label: '🏗️ Review Architecture', prompt: 'Analyze potential scalability or latency bottlenecks in my proposed architecture.' },
  { label: '📚 IEEE Literature Tips', prompt: 'What key existing papers, tools, or IEEE citation benchmarks should I contrast this project against?' },
  { label: '💡 Tech Stack Defense', prompt: 'How should I defend my technology stack choices to a skeptical faculty review panel?' }
];

export default function ChatMentorPage({ user, activeBlueprint, projects: propProjects = [] }) {
  const [projects, setProjects] = useState(propProjects);
  const [currentProject, setCurrentProject] = useState(activeBlueprint || (propProjects[0] || null));
  const [selectedPersona, setSelectedPersona] = useState('general');
  const [messages, setMessages] = useState([
    {
      sender: 'bot',
      text: "Hello! I am your lead academic project mentor. Select a mentoring persona (Viva Examiner, Architect, Thesis Guide) or ask me any question about your capstone system."
    }
  ]);
  const [inputQuery, setInputQuery] = useState('');
  const [loading, setLoading] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const messagesEndRef = useRef(null);
  const dropdownRef = useRef(null);

  // Close dropdown on outside click
  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setDropdownOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Fetch user projects list
  useEffect(() => {
    if (user?.email) {
      axios.get(`${API_BASE}/api/user/history?email=${encodeURIComponent(user.email)}`)
        .then((res) => {
          const list = res.data || [];
          setProjects(list);
          if (!currentProject && list.length > 0) {
            const activeMatch = activeBlueprint 
              ? list.find(p => (p.project_details?.name || p.name) === (activeBlueprint.project_details?.name || activeBlueprint.name))
              : null;
            setCurrentProject(activeMatch || list[0]);
          }
        })
        .catch(() => {});
    }
  }, [user, activeBlueprint]);

  useEffect(() => {
    if (activeBlueprint) {
      setCurrentProject(activeBlueprint);
    } else if (projects.length > 0 && !currentProject) {
      setCurrentProject(projects[0]);
    }
  }, [activeBlueprint, projects]);

  // Load chat history from localStorage
  useEffect(() => {
    if (currentProject) {
      const projName = currentProject?.project_details?.name || currentProject?.name;
      if (projName) {
        const savedChatKey = `mentor_chat_${user?.email || 'guest'}_${projName}`;
        const saved = localStorage.getItem(savedChatKey);
        if (saved) {
          try {
            const parsed = JSON.parse(saved);
            if (Array.isArray(parsed) && parsed.length > 0) {
              setMessages(parsed);
              return;
            }
          } catch (e) {}
        }
      }
    }
  }, [currentProject, user]);

  const saveChatHistory = (newMessages) => {
    setMessages(newMessages);
    const projName = currentProject?.project_details?.name || currentProject?.name;
    if (projName) {
      const savedChatKey = `mentor_chat_${user?.email || 'guest'}_${projName}`;
      localStorage.setItem(savedChatKey, JSON.stringify(newMessages));
    }
  };

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, loading]);

  const executeSend = async (queryText) => {
    if (!queryText || loading) return;

    const userMsg = queryText;
    setInputQuery('');
    const updatedWithUser = [...messages, { sender: 'user', text: userMsg }];
    saveChatHistory(updatedWithUser);
    setLoading(true);

    const projName = currentProject?.project_details?.name || currentProject?.name || 'My Capstone Project';
    const projContext = `
      Domain: ${currentProject?.project_details?.domain || 'Engineering'}
      Problem Statement: ${currentProject?.project_details?.problem_statement || ''}
      Scope: ${currentProject?.scope_definition || ''}
      Tech Stack: ${currentProject?.technology_stack || ''}
    `;

    try {
      const res = await axios.post(`${API_BASE}/api/mentor/chat`, {
        project_name: projName,
        context: projContext,
        query: userMsg,
        mode: selectedPersona
      });

      const reply = res.data?.reply || 'Could not generate advice at this moment.';
      saveChatHistory([...updatedWithUser, { sender: 'bot', text: reply, persona: selectedPersona }]);
    } catch (err) {
      console.error(err);
      saveChatHistory([
        ...updatedWithUser, 
        { sender: 'bot', text: 'Error connecting to the AI Mentor server. Please ensure the backend server is running.' }
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleSendMessage = (e) => {
    e?.preventDefault();
    if (!inputQuery.trim()) return;
    executeSend(inputQuery.trim());
  };

  const handleClearChat = () => {
    const cleared = [
      {
        sender: 'bot',
        text: "Conversation cleared. Feel free to ask another question about your system design or viva preparation."
      }
    ];
    saveChatHistory(cleared);
  };

  const currentName = currentProject?.project_details?.name || currentProject?.name || 'Select Project';
  const currentDomain = currentProject?.project_details?.domain || 'General';

  return (
    <div className="p-4 sm:p-6 flex flex-col items-center justify-center min-h-full text-slate-900 dark:text-slate-100 transition-colors">
      <div className="h-[calc(100vh-3.5rem)] flex flex-col overflow-hidden max-w-5xl mx-auto w-full bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 rounded-3xl shadow-xs transition-colors">
        
        {/* 1. FIXED TOP HEADER */}
        <div className="px-6 py-4 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between shrink-0 bg-white dark:bg-slate-900 z-10 transition-colors">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400 border border-blue-100 dark:border-blue-900 flex items-center justify-center font-black">
              <Bot className="w-5 h-5"/>
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-lg font-black text-slate-900 dark:text-white tracking-tight">
                  AI Mentor Chat
                </h2>
                <span className="flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-200/80 dark:border-emerald-800 text-[10px] font-black uppercase text-emerald-700 dark:text-emerald-400 tracking-wider">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                  Online
                </span>
              </div>
              <p className="text-xs font-semibold text-slate-400 dark:text-slate-500">
                Multi-persona technical mentoring and viva preparation.
              </p>
            </div>
          </div>

          {/* Project Selector Dropdown + Clear Chat */}
          <div className="flex items-center gap-2">
            <div className="relative" ref={dropdownRef}>
              <button
                type="button"
                onClick={() => setDropdownOpen(!dropdownOpen)}
                className="flex items-center gap-2.5 px-3.5 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:border-blue-400 text-xs font-bold text-slate-800 dark:text-slate-200 transition-all cursor-pointer max-w-xs"
              >
                <span className="truncate max-w-[140px] font-black text-slate-900 dark:text-white">{currentName}</span>
                <span className="px-1.5 py-0.5 rounded bg-blue-100/80 dark:bg-blue-900/60 text-blue-800 dark:text-blue-200 text-[10px] uppercase font-black shrink-0">
                  {currentDomain}
                </span>
                <ChevronDown className={`w-3.5 h-3.5 text-slate-400 transition-transform ${dropdownOpen ? 'rotate-180' : ''}`} />
              </button>

              {dropdownOpen && (
                <div className="absolute right-0 mt-2 w-72 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-xl z-50 p-1.5 space-y-1 max-h-64 overflow-y-auto">
                  {projects.map((proj, idx) => {
                    const pName = proj.project_details?.name || proj.name;
                    const isSel = (currentProject?.name === proj.name || currentProject?.project_details?.name === pName);
                    return (
                      <div
                        key={idx}
                        onClick={() => {
                          setCurrentProject(proj);
                          setDropdownOpen(false);
                        }}
                        className={`p-2.5 rounded-xl text-xs font-bold flex items-center justify-between cursor-pointer transition-all ${
                          isSel ? 'bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-400' : 'text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800'
                        }`}
                      >
                        <span className="truncate flex-1">{pName}</span>
                        {isSel && <Check className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400 shrink-0 stroke-[3]"/>}
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            <button
              onClick={handleClearChat}
              title="Clear Chat History"
              className="w-9 h-9 rounded-xl bg-slate-50 dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 border border-slate-200 dark:border-slate-700 text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 flex items-center justify-center transition-all cursor-pointer"
            >
              <Trash2 className="w-4 h-4"/>
            </button>
          </div>
        </div>

        {/* 2. PERSONA SELECTOR TOOLBAR */}
        <div className="px-6 py-2.5 bg-slate-50/80 dark:bg-slate-900/60 border-b border-slate-100 dark:border-slate-800 flex items-center gap-2 overflow-x-auto scrollbar-none shrink-0 transition-colors">
          <span className="text-[10px] font-black uppercase tracking-wider text-slate-400 dark:text-slate-500 mr-1 whitespace-nowrap">
            Mentor Mode:
          </span>
          {PERSONAS.map((p) => {
            const Icon = p.icon;
            const active = selectedPersona === p.id;
            return (
              <button
                key={p.id}
                type="button"
                onClick={() => setSelectedPersona(p.id)}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer whitespace-nowrap ${
                  active
                    ? 'bg-blue-600 text-white shadow-xs font-black'
                    : 'bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:border-slate-300'
                }`}
              >
                <Icon className={`w-3.5 h-3.5 ${active ? 'text-white' : 'text-blue-600 dark:text-blue-400'}`} />
                <span>{p.label}</span>
              </button>
            );
          })}
        </div>

        {/* 3. MIDDLE CHAT SCROLL AREA */}
        <div className="flex-1 overflow-y-auto p-6 space-y-5 scrollbar-thin scrollbar-thumb-slate-200 dark:scrollbar-thumb-slate-800">
          {messages.map((msg, index) => {
            const isUser = msg.sender === 'user' || msg.role === 'user';
            const textContent = msg.text || msg.content || '';
            return (
              <div
                key={index}
                className={`flex items-start gap-3 ${isUser ? 'flex-row-reverse' : 'flex-row'}`}
              >
                <div className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 font-bold text-xs shadow-xs ${
                  isUser 
                    ? 'bg-slate-900 dark:bg-slate-800 text-white' 
                    : 'bg-blue-600 text-white shadow-blue-500/20'
                }`}>
                  {isUser ? <User className="w-4 h-4"/> : <Bot className="w-4 h-4 stroke-[2.5]"/>}
                </div>

                <div className={`max-w-[80%] rounded-2xl p-4 text-sm leading-relaxed ${
                  isUser
                    ? 'bg-blue-600 text-white rounded-tr-xs font-medium'
                    : 'bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 rounded-tl-xs shadow-2xs'
                }`}>
                  {isUser ? (
                    <p className="whitespace-pre-wrap">{textContent}</p>
                  ) : (
                    <ReactMarkdown
                      components={{
                        p: ({ node, ...props }) => <p className="mb-2.5 last:mb-0 leading-relaxed" {...props} />,
                        strong: ({ node, ...props }) => <strong className="font-bold text-slate-950 dark:text-white" {...props} />,
                        ul: ({ node, ...props }) => <ul className="list-disc list-outside ml-5 mb-3 space-y-1.5" {...props} />,
                        ol: ({ node, ...props }) => <ol className="list-decimal list-outside ml-5 mb-3 space-y-1.5" {...props} />,
                        li: ({ node, ...props }) => <li className="leading-relaxed" {...props} />,
                        code: ({ node, inline, className, children, ...props }) => {
                          const match = /language-(\w+)/.exec(className || '');
                          if (!inline && match) {
                            return (
                              <pre className="my-2.5 rounded-xl bg-slate-950 text-slate-100 p-3 font-mono text-xs overflow-x-auto border border-slate-800">
                                <code className={className} {...props}>{children}</code>
                              </pre>
                            );
                          }
                          return (
                            <code className="bg-slate-200/80 dark:bg-slate-700 text-slate-900 dark:text-slate-100 px-1.5 py-0.5 rounded font-mono text-xs font-bold" {...props}>
                              {children}
                            </code>
                          );
                        },
                        pre: ({ node, children, ...props }) => <>{children}</>
                      }}
                    >
                      {textContent}
                    </ReactMarkdown>
                  )}
                </div>
              </div>
            );
          })}

          {loading && (
            <div className="flex items-start gap-3">
              <div className="w-9 h-9 rounded-xl bg-blue-600 text-white flex items-center justify-center shrink-0 font-bold text-xs shadow-xs animate-pulse">
                <Bot className="w-4 h-4 stroke-[2.5]"/>
              </div>
              <div className="bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl rounded-tl-xs p-4 flex items-center gap-2 shadow-2xs">
                <span className="w-2 h-2 rounded-full bg-blue-600 animate-bounce" />
                <span className="w-2 h-2 rounded-full bg-blue-600 animate-bounce [animation-delay:0.2s]" />
                <span className="w-2 h-2 rounded-full bg-blue-600 animate-bounce [animation-delay:0.4s]" />
                <span className="text-xs font-bold text-slate-500 dark:text-slate-400 ml-1">
                  Consulting {PERSONAS.find(p => p.id === selectedPersona)?.label}...
                </span>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* 4. QUICK PROMPT CHIPS */}
        <div className="px-6 py-2 border-t border-slate-100 dark:border-slate-800/80 bg-slate-50/50 dark:bg-slate-900/60 flex items-center gap-2 overflow-x-auto scrollbar-none shrink-0">
          <span className="text-[10px] font-black uppercase tracking-wider text-slate-400 dark:text-slate-500 whitespace-nowrap">
            Quick Prompts:
          </span>
          {QUICK_PROMPTS.map((qp, idx) => (
            <button
              key={idx}
              type="button"
              disabled={loading}
              onClick={() => executeSend(qp.prompt)}
              className="px-2.5 py-1 rounded-lg bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:border-blue-400 hover:bg-blue-50 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 text-xs font-semibold whitespace-nowrap transition-all cursor-pointer shadow-2xs disabled:opacity-50"
            >
              {qp.label}
            </button>
          ))}
        </div>

        {/* 5. BOTTOM INPUT BAR */}
        <div className="p-4 border-t border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-900 shrink-0 transition-colors">
          <form onSubmit={handleSendMessage} className="relative flex items-center">
            <input
              type="text"
              value={inputQuery}
              onChange={(e) => setInputQuery(e.target.value)}
              placeholder={`Ask ${PERSONAS.find(p => p.id === selectedPersona)?.label} about ${currentName}...`}
              className="w-full pl-5 pr-14 py-3.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 focus:border-blue-600 dark:focus:border-blue-500 rounded-2xl text-sm font-semibold text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:ring-4 focus:ring-blue-100 dark:focus:ring-blue-900/40 transition-all"
            />
            <button
              type="submit"
              disabled={!inputQuery.trim() || loading}
              className="absolute right-2.5 p-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl shadow-xs transition-all cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
            >
              <Send className="w-4 h-4"/>
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}