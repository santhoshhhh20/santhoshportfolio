export const GREETING = "Hey, welcome! I'm Santhosh's AI portfolio assistant. I'm here to help you explore his journey across software engineering, agentic AI, entrepreneurship, filmmaking, and beyond. Ask me anything about his professional journey, or pick a question below.";

export const FAQS = [
  { id: 'about', question: 'Who is Santhosh Kumar V?', answer: 'Santhosh Kumar V is a Full Stack Developer, AI Automation Engineer, and Founder of Intasia. He is a Computer Science undergraduate specializing in AI and Machine Learning at KIT – Kalaignar Karunanidhi Institute of Technology, Coimbatore, based in Tamil Nadu, India. He builds AI agents, business automation workflows, and web applications. He is also a filmmaker and has represented hockey at the SGFI national level.' },
  { id: 'skills', question: 'What are his technical skills?', answer: 'Languages: JavaScript, TypeScript, Python, C++, SQL. Frontend: React.js, Next.js, Tailwind CSS, shadcn/ui. Backend: Node.js, Express.js, FastAPI, REST APIs. Data: PostgreSQL, Supabase, MongoDB, Redis, pgvector. AI: LLM integration, RAG, multi-agent systems, n8n workflows. Cloud and DevOps: AWS, Vercel, Docker, Git.' },
  { id: 'intasia', question: 'What is Intasia?', answer: "Intasia is Santhosh's entrepreneurial initiative focused on AI, business automation, and intelligent SaaS products. Its focus areas include agentic AI solutions, AI-powered customer support, workflow automation, and multi-agent orchestration. The long-term vision is to integrate specialized AI agents into business operations so companies can run more efficiently." },
  { id: 'collaborate', question: 'How can I collaborate with Santhosh?', answer: 'You can connect with Santhosh on LinkedIn at linkedin.com/in/santhoshintasia, or message him on WhatsApp using the button below. For projects involving web development, AI chatbots, or business automation, share your requirements and he will follow up. This assistant cannot confirm meetings or commitments on his behalf.' },
] as const;

export const WHATSAPP_NUMBER = '919342035536';
export function whatsappUrl(question = '') {
  const message = question.trim()
    ? `Hi Santhosh, I came from your portfolio chatbot. My question: ${question.trim()}`
    : 'Hi Santhosh, I came from your portfolio chatbot.';
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}
