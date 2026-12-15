import React, { useState, useRef, useEffect } from 'react';
import { Bot, Send, X, ArrowUpRight, Layers } from 'lucide-react';
import { processAIQuery, AIResponse } from '../data/aiKnowledge';
import { Project } from '../data/projectsData';
import { useRouter } from '../context/RouterContext';

interface AiAssistantModalProps {
  isOpen: boolean;
  onClose: () => void;
  onFilterCategory: (catId: string) => void;
  onSelectProject?: (project: Project) => void;
}

interface Message {
  id: string;
  sender: 'ai' | 'user';
  text: string;
  action?: AIResponse['action'];
  suggestedQuestions?: string[];
  recommendedProjects?: Project[];
}

export function AiAssistantModal({
  isOpen,
  onClose,
  onFilterCategory,
  onSelectProject,
}: AiAssistantModalProps) {
  const [input, setInput] = useState('');
  const [isThinking, setIsThinking] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const { navigate } = useRouter();

  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'welcome',
      sender: 'ai',
      text: "Hi! I'm Vigneshraj's **Portfolio Assistant**. Ask me about his **3D Design & Motion Reels**, **UI/UX & Figma prototypes**, **Vīzmaya Branding**, or **Resume & Experience**.",
      suggestedQuestions: [
        'Show 3D & motion work',
        'Show UI/UX & Figma projects',
        'Show branding work',
        'His work experience & education',
      ],
    },
  ]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isThinking]);

  if (!isOpen) return null;

  const handleSend = (textToSend?: string) => {
    const query = textToSend || input;
    if (!query.trim() || isThinking) return;

    const userMsg: Message = {
      id: Date.now().toString(),
      sender: 'user',
      text: query,
    };

    setMessages((prev) => [...prev, userMsg]);
    if (!textToSend) setInput('');
    setIsThinking(true);

    setTimeout(() => {
      const aiRes = processAIQuery(query);
      const aiMsg: Message = {
        id: (Date.now() + 1).toString(),
        sender: 'ai',
        text: aiRes.text,
        action: aiRes.action,
        suggestedQuestions: aiRes.suggestedQuestions,
        recommendedProjects: aiRes.recommendedProjects,
      };

      setMessages((prev) => [...prev, aiMsg]);
      setIsThinking(false);

      if (aiRes.action) {
        if (aiRes.action.type === 'FILTER_CATEGORY') {
          onFilterCategory(aiRes.action.target);
        } else if (aiRes.action.type === 'OPEN_LINK') {
          try {
            const parsed = new URL(aiRes.action.target, window.location.origin);
            if (parsed.protocol === 'https:' || parsed.origin === window.location.origin) {
              window.open(parsed.toString(), '_blank', 'noopener,noreferrer');
            }
          } catch {
            // Ignore invalid external action URLs
          }
        } else if (aiRes.action.type === 'SCROLL_TO') {
          const target = aiRes.action.target;
          if (target === 'experience') navigate('/about');
          else if (target === 'contact') navigate('/contact');
          else if (target === '3d-studio') navigate('/3d-studio');
          else {
            const el = document.getElementById(target);
            if (el) el.scrollIntoView({ behavior: 'smooth' });
          }
        }
      }
    }, 340);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Ask about Vigneshraj"
      className="fixed inset-0 z-[75] flex items-center justify-center p-3 sm:p-5 bg-black/80 backdrop-blur-md animate-fadeIn"
    >
      <div className="w-full max-w-xl bg-[#0F1522] rounded-3xl border border-slate-700/70 shadow-2xl overflow-hidden flex flex-col h-[620px] max-h-[90vh] relative text-slate-100">
        <div className="px-6 py-4 bg-[#131822] border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-full bg-[#2563EB] text-white flex items-center justify-center shrink-0">
              <Bot className="w-4 h-4" />
            </div>
            <div>
              <h3 className="font-heading font-bold text-[#F8FAFC] text-sm sm:text-base tracking-tight">
                Ask about Vigneshraj
              </h3>
              <p className="text-[11px] text-slate-400">Explore UI/UX, 3D motion, web & resume.</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-full text-slate-400 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
            aria-label="Close"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-5 space-y-4 text-xs sm:text-sm">
          {messages.map((m) => (
            <div key={m.id} className={`flex flex-col ${m.sender === 'user' ? 'items-end' : 'items-start'}`}>
              <div
                className={`max-w-[88%] rounded-2xl px-4 py-3 leading-relaxed whitespace-pre-line ${
                  m.sender === 'user'
                    ? 'bg-[#2563EB] text-white font-medium rounded-br-none'
                    : 'bg-[#131822] text-slate-200 border border-slate-800 rounded-bl-none'
                }`}
              >
                {m.text}
              </div>

              {m.recommendedProjects && m.recommendedProjects.length > 0 && (
                <div className="mt-3 w-full max-w-[92%] space-y-2">
                  <span className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider block">
                    Recommended Case Studies
                  </span>
                  <div className="grid grid-cols-1 gap-2">
                    {m.recommendedProjects.map((p) => (
                      <div
                        key={p.id}
                        onClick={() => {
                          if (onSelectProject) {
                            onSelectProject(p);
                            onClose();
                          }
                        }}
                        className="group bg-[#131822] hover:bg-slate-800/80 p-3 rounded-xl border border-slate-800 hover:border-[#38BDF8]/50 flex items-center justify-between gap-3 cursor-pointer transition-all"
                      >
                        <div className="flex items-center gap-3 overflow-hidden">
                          <div className="w-10 h-10 rounded-lg overflow-hidden bg-[#090D16] shrink-0 border border-slate-800 flex items-center justify-center">
                            {p.image ? (
                              <img src={p.image} alt={p.title} className="w-full h-full object-cover" />
                            ) : (
                              <Layers className="w-4 h-4 text-[#38BDF8]" />
                            )}
                          </div>
                          <div className="truncate">
                            <span className="text-[10px] uppercase font-semibold text-[#38BDF8] block">
                              {p.categoryLabel}
                            </span>
                            <h5 className="font-heading font-bold text-xs text-white truncate">{p.title}</h5>
                          </div>
                        </div>

                        <div className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#38BDF8] shrink-0">
                          <span>Open</span>
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {m.suggestedQuestions && m.suggestedQuestions.length > 0 && (
                <div className="flex flex-wrap gap-1.5 mt-2.5 max-w-[90%]">
                  {m.suggestedQuestions.map((q, qIdx) => (
                    <button
                      key={qIdx}
                      onClick={() => handleSend(q)}
                      className="text-[11px] px-3 py-1 rounded-full bg-[#131822] hover:bg-slate-800 border border-slate-700 text-slate-300 transition-colors cursor-pointer"
                    >
                      {q}
                    </button>
                  ))}
                </div>
              )}
            </div>
          ))}

          {isThinking && (
            <div className="flex items-center gap-1.5 px-4 py-3 bg-[#131822] border border-slate-800 rounded-2xl rounded-bl-none w-fit">
              <span className="w-1.5 h-1.5 bg-[#38BDF8] rounded-full animate-bounce" />
              <span className="w-1.5 h-1.5 bg-[#38BDF8] rounded-full animate-bounce [animation-delay:0.15s]" />
              <span className="w-1.5 h-1.5 bg-[#38BDF8] rounded-full animate-bounce [animation-delay:0.3s]" />
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSend();
          }}
          className="p-3 bg-[#131822] border-t border-slate-800 flex items-center gap-2"
        >
          <input
            type="text"
            maxLength={500}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask about 3D design, Figma, motion, resume..."
            className="flex-1 bg-[#0B0F17] border border-slate-700 rounded-full px-4 py-2.5 text-xs sm:text-sm text-white placeholder-slate-400 focus:outline-none focus:border-[#38BDF8] transition-colors"
          />
          <button
            type="submit"
            disabled={isThinking || !input.trim()}
            className="w-9 h-9 rounded-full bg-[#2563EB] disabled:bg-slate-700 text-white flex items-center justify-center shrink-0 hover:bg-[#3B82F6] transition-colors cursor-pointer"
            aria-label="Send"
          >
            <Send className="w-3.5 h-3.5" />
          </button>
        </form>
      </div>
    </div>
  );
}
