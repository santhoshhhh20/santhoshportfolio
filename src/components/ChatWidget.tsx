import { useEffect, useRef, useState } from 'react';
import { MessageCircle, Send, X } from 'lucide-react';
import { FAQS, GREETING, whatsappUrl } from '../chat/config';

type Message = { id: number; role: 'user' | 'assistant'; content: string; whatsapp?: string };
const opening: Message = { id: 0, role: 'assistant', content: GREETING };

export function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([opening]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const endRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const idRef = useRef(1);

  useEffect(() => { if (open) { inputRef.current?.focus(); endRef.current?.scrollIntoView({ behavior: 'smooth' }); } }, [open, messages, loading]);
  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => { if (event.key === 'Escape') setOpen(false); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  async function send(raw: string) {
    const question = raw.trim();
    if (!question || question.length > 500 || loading) return;
    const user: Message = { id: idRef.current++, role: 'user', content: question };
    const next = [...messages, user];
    setMessages(next);
    setInput('');
    const faq = FAQS.find((item) => item.question.toLowerCase() === question.toLowerCase());
    if (faq) {
      setMessages([...next, { id: idRef.current++, role: 'assistant', content: faq.answer, whatsapp: whatsappUrl(question) }]);
      return;
    }
    setLoading(true);
    try {
      const response = await fetch('/api/chat', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: next.slice(-10).map(({ role, content }) => ({ role, content })) }),
      });
      const result = await response.json();
      if (!response.ok && response.status !== 429) throw new Error('Chat unavailable');
      setMessages((current) => [...current, {
        id: idRef.current++, role: 'assistant', content: typeof result.reply === 'string' ? result.reply : "I couldn't answer that right now.",
        whatsapp: result.escalate ? whatsappUrl(question) : undefined,
      }]);
    } catch {
      setMessages((current) => [...current, { id: idRef.current++, role: 'assistant', content: "I couldn't answer that right now. You can continue on WhatsApp.", whatsapp: whatsappUrl(question) }]);
    } finally { setLoading(false); }
  }

  return (
    <div className="fixed bottom-5 right-5 z-[100] select-text sm:bottom-6 sm:right-6">
      {open && <section aria-label="Portfolio assistant" className="fixed inset-0 flex flex-col bg-[#111114] text-[#E8E9EE] shadow-2xl sm:absolute sm:inset-auto sm:bottom-16 sm:right-0 sm:h-[560px] sm:w-[380px] sm:rounded-2xl sm:border sm:border-white/15">
        <header className="flex items-center justify-between border-b border-white/10 p-4">
          <div><h2 className="font-semibold">Ask about Santhosh</h2><p className="text-xs text-white/55">AI portfolio assistant</p></div>
          <button aria-label="Close chat" onClick={() => setOpen(false)} className="rounded-lg p-2 hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-fuchsia-400"><X size={19}/></button>
        </header>
        <div className="flex-1 space-y-4 overflow-y-auto p-4" aria-live="polite" data-lenis-prevent>
          {messages.map((message) => <div key={message.id} className={message.role === 'user' ? 'ml-8' : 'mr-8'}>
            <div className={`whitespace-pre-wrap rounded-2xl px-4 py-3 text-sm leading-relaxed ${message.role === 'user' ? 'bg-[#B600A8] text-white' : 'bg-white/10 text-[#E8E9EE]'}`}>{message.content}</div>
            {message.id === 0 && <div className="mt-3 flex flex-wrap gap-2">{FAQS.map((faq) => <button key={faq.id} onClick={() => void send(faq.question)} className="rounded-full border border-fuchsia-400/40 px-3 py-1.5 text-xs text-fuchsia-200 hover:bg-fuchsia-500/20 focus-visible:outline focus-visible:outline-2 focus-visible:outline-fuchsia-400">{faq.question}</button>)}</div>}
            {message.whatsapp && <a href={message.whatsapp} target="_blank" rel="noopener noreferrer" className="mt-2 inline-block rounded-lg bg-[#168A47] px-3 py-2 text-xs font-semibold text-white hover:bg-[#13743B] focus-visible:outline focus-visible:outline-2 focus-visible:outline-white">Continue on WhatsApp</a>}
          </div>)}
          {loading && <p className="text-sm text-white/60" role="status">Typing…</p>}
          <div ref={endRef}/>
        </div>
        <div className="border-t border-white/10 p-3">
          <a className="mb-2 inline-block text-xs text-green-400 underline focus-visible:outline focus-visible:outline-2" href={whatsappUrl()} target="_blank" rel="noopener noreferrer">Chat on WhatsApp</a>
          <form onSubmit={(event) => { event.preventDefault(); void send(input); }} className="flex items-end gap-2">
            <label className="sr-only" htmlFor="chat-question">Your question</label>
            <textarea ref={inputRef} id="chat-question" value={input} onChange={(event) => setInput(event.target.value)} maxLength={500} rows={2} placeholder="Ask a question…" onKeyDown={(event) => { if (event.key === 'Enter' && !event.shiftKey) { event.preventDefault(); void send(input); } }} className="max-h-24 min-h-12 flex-1 resize-none rounded-lg border border-white/20 bg-white/5 p-2 text-sm outline-none focus-visible:border-fuchsia-400"/>
            <button aria-label="Send message" disabled={loading || !input.trim()} className="rounded-lg bg-[#B600A8] p-3 text-white disabled:opacity-40 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white"><Send size={18}/></button>
          </form>
          <div className="mt-1 text-right text-[10px] text-white/50">{input.length}/500</div>
        </div>
      </section>}
      <button aria-label={open ? 'Close portfolio assistant' : 'Open portfolio assistant'} onClick={() => setOpen((value) => !value)} className="rounded-full bg-[#B600A8] p-4 text-white shadow-lg shadow-fuchsia-900/30 hover:bg-[#9D0091] focus-visible:outline focus-visible:outline-2 focus-visible:outline-white">{open ? <X size={24}/> : <MessageCircle size={24}/>}</button>
    </div>
  );
}
