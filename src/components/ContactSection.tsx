import React from 'react';
import { ArrowUpRight, Mail, MessageCircle } from 'lucide-react';
import { PaperPlane, type PaperPlaneData } from '@/components/ui/paper-plane';
import { ArrowFillButton } from '@/components/ui/arrow-fill-button';

const RECIPIENT_EMAIL = 'santhoshkumarcc01@gmail.com';
const LINKEDIN_URL = 'https://www.linkedin.com/in/santhoshintasia';
const WHATSAPP_URL = 'https://wa.me/919342035536';

function buildEmailFields(data: PaperPlaneData) {
  const sender = data.name || data.email || 'Portfolio Visitor';
  const subject = `Portfolio inquiry from ${sender}`;
  const body = [
    data.message,
    '',
    '---',
    `From: ${data.name || 'Not provided'}`,
    `Reply-To: ${data.email}`,
  ].join('\n');

  return { subject, body };
}

function buildMailtoUrl(data: PaperPlaneData) {
  const { subject, body } = buildEmailFields(data);
  return `mailto:${RECIPIENT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

function buildGmailUrl(data: PaperPlaneData) {
  const { subject, body } = buildEmailFields(data);
  return `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(RECIPIENT_EMAIL)}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

function openMailClient(data: PaperPlaneData) {
  const link = document.createElement('a');
  link.href = buildMailtoUrl(data);
  link.style.display = 'none';
  document.body.appendChild(link);
  link.click();
  link.remove();
}

export const ContactSection: React.FC = () => {
  return (
    <section
      id="contact"
      className="bg-[#0C0C0C] text-[#D7E2EA] py-24 px-5 sm:px-8 md:px-10 border-t border-[#D7E2EA]/10 relative z-10"
    >
      <div className="max-w-md mx-auto select-text">
        <PaperPlane
          to="Santhosh"
          accent="#B600A8"
          watermark={false}
          className="dark"
          sentTitle="Ready to send via your mail app"
          placeholder="Write a message — a project, an idea, or just hello…"
          onSent={openMailClient}
          sentActions={(submitted) => (
            <>
              <ArrowFillButton
                btnText="Open Mail App"
                href={buildMailtoUrl(submitted)}
                size="sm"
                bgColor="#B600A8"
                textColor="#FFFFFF"
                fillBgColor="#FFFFFF"
                fillTextColor="#0C0C0C"
                hoverFillBgColor="#FFFFFF"
                hoverFillTextColor="#0C0C0C"
                arrowColor="#B600A8"
                hoverArrowColor="#0C0C0C"
              />
              <ArrowFillButton
                btnText="Send via Gmail"
                href={buildGmailUrl(submitted)}
                target="_blank"
                rel="noopener noreferrer"
                size="sm"
                bgColor="#18181B"
                textColor="#F4F1EA"
                fillBgColor="#F4F1EA"
                fillTextColor="#0C0C0C"
                hoverFillBgColor="#FFFFFF"
                hoverFillTextColor="#0C0C0C"
                arrowColor="#0C0C0C"
                hoverArrowColor="#0C0C0C"
                className="border-white/30"
              />
            </>
          )}
        />
      </div>

      {/* Direct Contact Card: LinkedIn, WhatsApp, Email */}
      <div className="max-w-4xl mx-auto mt-14 select-text">
        <div className="rounded-[28px] border border-[#D7E2EA]/15 bg-[#121216] p-6 sm:p-8 shadow-[0_24px_60px_rgba(0,0,0,0.45)]">
          <div className="flex flex-wrap items-center justify-between gap-2 pb-5 mb-6 border-b border-[#D7E2EA]/10">
            <div>
              <span className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#D7E2EA]/50 block">
                Direct Channels
              </span>
              <h3 className="text-lg sm:text-xl font-bold uppercase tracking-wide text-white mt-0.5">
                Connect Directly
              </h3>
            </div>
            <span className="text-xs font-mono uppercase tracking-widest text-[#D7E2EA]/50">
              Founder @ Intasia
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* LinkedIn */}
            <a
              href={LINKEDIN_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="group rounded-2xl border border-[#D7E2EA]/12 bg-[#0C0C0F] p-5 flex flex-col justify-between gap-5 transition-all duration-300 hover:border-[#0A66C2] hover:-translate-y-0.5"
            >
              <div className="flex items-center justify-between">
                <div className="p-2.5 rounded-xl bg-white/[0.04] text-[#D7E2EA] transition-colors group-hover:bg-[#0A66C2]/20 group-hover:text-[#60A5FA]">
                  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
                  </svg>
                </div>
                <ArrowUpRight className="w-4 h-4 text-[#D7E2EA]/40 transition-all duration-300 group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </div>
              <div>
                <span className="text-[10px] font-mono uppercase tracking-widest text-[#D7E2EA]/50 block">
                  LinkedIn
                </span>
                <span className="text-sm font-semibold text-white break-all">
                  in/santhoshintasia
                </span>
              </div>
            </a>

            {/* WhatsApp */}
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="group rounded-2xl border border-[#D7E2EA]/12 bg-[#0C0C0F] p-5 flex flex-col justify-between gap-5 transition-all duration-300 hover:border-[#25D366] hover:-translate-y-0.5"
            >
              <div className="flex items-center justify-between">
                <div className="p-2.5 rounded-xl bg-white/[0.04] text-[#D7E2EA] transition-colors group-hover:bg-[#25D366]/20 group-hover:text-[#4ADE80]">
                  <MessageCircle className="w-5 h-5" />
                </div>
                <ArrowUpRight className="w-4 h-4 text-[#D7E2EA]/40 transition-all duration-300 group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </div>
              <div>
                <span className="text-[10px] font-mono uppercase tracking-widest text-[#D7E2EA]/50 block">
                  WhatsApp
                </span>
                <span className="text-sm font-semibold font-mono text-white">
                  +91 93420 35536
                </span>
              </div>
            </a>

            {/* Email */}
            <a
              href={`mailto:${RECIPIENT_EMAIL}`}
              className="group rounded-2xl border border-[#D7E2EA]/12 bg-[#0C0C0F] p-5 flex flex-col justify-between gap-5 transition-all duration-300 hover:border-[#B600A8] hover:-translate-y-0.5"
            >
              <div className="flex items-center justify-between">
                <div className="p-2.5 rounded-xl bg-white/[0.04] text-[#D7E2EA] transition-colors group-hover:bg-[#B600A8]/20 group-hover:text-[#F472B6]">
                  <Mail className="w-5 h-5" />
                </div>
                <ArrowUpRight className="w-4 h-4 text-[#D7E2EA]/40 transition-all duration-300 group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </div>
              <div>
                <span className="text-[10px] font-mono uppercase tracking-widest text-[#D7E2EA]/50 block">
                  Email
                </span>
                <span className="text-sm font-semibold font-mono text-white break-all">
                  {RECIPIENT_EMAIL}
                </span>
              </div>
            </a>
          </div>
        </div>

        <p className="mt-8 text-center text-[11px] font-mono uppercase tracking-widest text-[#D7E2EA]/40">
          &copy; {new Date().getFullYear()} Santhosh Kumar V. All rights reserved.
        </p>
      </div>
    </section>
  );
};
