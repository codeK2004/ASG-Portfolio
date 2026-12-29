import { useState } from 'react';
import { ArrowUpRight, Check, Copy, Mail } from 'lucide-react';
import { SOCIAL_LINKS } from '../data/portfolioData';
import { ChromeStar } from './ChromeMotif';

export function ConnectFooter() {
  const [copied, setCopied] = useState(false);
  const [senderName, setSenderName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [message, setMessage] = useState('');
  const [draftSent, setDraftSent] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SOCIAL_LINKS.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  const handleInquirySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(
      `Creative Collaboration Inquiry — ${senderName || 'Portfolio Visitor'}`,
    );
    const body = encodeURIComponent(
      `${message || "Hi Steffanie, I'd love to discuss a creative opportunity."}\n\nFrom: ${senderName || 'N/A'}\nEmail: ${senderEmail || 'N/A'}`,
    );
    window.location.href = `mailto:${SOCIAL_LINKS.email}?subject=${subject}&body=${body}`;
    setDraftSent(true);
  };

  return (
    <footer id="connect" className="bg-[#07070A] grain-overlay">
      <div className="mx-auto max-w-[1380px] px-5 py-20 sm:px-8 sm:py-28">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
          {/* Left CTA & Direct Links */}
          <div className="lg:col-span-7 space-y-6">
            <p className="text-xs font-medium text-[#D4FF00]">07. Connect</p>
            <h2
              className="font-display text-[clamp(2.35rem,5.4vw,4.5rem)] font-extrabold leading-[0.98] tracking-[-0.035em] text-[#F4F4F0]"
              style={{ textWrap: 'balance' }}
            >
              Let's create something{' '}
              <span className="font-editorial italic font-medium text-[#D4FF00]">memorable.</span>
            </h2>
            <p className="max-w-xl text-base leading-relaxed text-[#B4B4BC]">
              Open to content creation opportunities, creative collaborations, social media projects
              and sports and entertainment opportunities.
            </p>

            {/* Direct links list */}
            <div className="pt-4 divide-y divide-white/10 border-y border-white/10 max-w-xl">
              <div className="flex flex-wrap items-center justify-between gap-3 py-4">
                <div>
                  <p className="text-xs text-[#71717A]">Email</p>
                  <a
                    href={`mailto:${SOCIAL_LINKS.email}`}
                    className="text-sm font-medium text-[#F4F4F0] hover:text-[#D4FF00]"
                  >
                    {SOCIAL_LINKS.email}
                  </a>
                </div>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex min-h-[36px] items-center gap-1.5 rounded-sm border border-white/15 px-3 py-1.5 text-xs font-medium text-[#D4D4D8] transition-colors hover:border-[#D4FF00] hover:text-[#D4FF00]"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#D4FF00]" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      Copy
                    </>
                  )}
                </button>
              </div>

              <a
                href={SOCIAL_LINKS.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between gap-3 py-4 text-sm font-medium text-[#F4F4F0] transition-colors hover:text-[#D4FF00]"
              >
                <div>
                  <p className="text-xs font-normal text-[#71717A]">Instagram</p>
                  <p className="font-mono-tech">{SOCIAL_LINKS.instagramHandle}</p>
                </div>
                <ArrowUpRight className="h-4 w-4 shrink-0" />
              </a>

              <a
                href={SOCIAL_LINKS.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between gap-3 py-4 text-sm font-medium text-[#F4F4F0] transition-colors hover:text-[#D4FF00]"
              >
                <div>
                  <p className="text-xs font-normal text-[#71717A]">LinkedIn</p>
                  <p>Alamanda Steffanie Grace</p>
                </div>
                <ArrowUpRight className="h-4 w-4 shrink-0" />
              </a>
            </div>
          </div>

          {/* Right quick brief form launching email client */}
          <form
            onSubmit={handleInquirySubmit}
            className="rounded-xl border border-white/15 bg-[#101016] p-6 sm:p-8 lg:col-span-5 space-y-5"
          >
            <div>
              <h3 className="text-lg font-bold text-[#F4F4F0]">Start a Conversation</h3>
              <p className="mt-1 text-xs text-[#A1A1AA]">
                Drafts a direct email straight to {SOCIAL_LINKS.email}.
              </p>
            </div>

            <div className="space-y-4">
              <div>
                <label htmlFor="contact-name" className="block text-xs font-medium text-[#D4D4D8]">
                  Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  value={senderName}
                  onChange={(e) => setSenderName(e.target.value)}
                  placeholder="Your name or agency"
                  className="mt-1.5 w-full rounded-sm border border-white/15 bg-[#0A0A0F] px-3.5 py-2.5 text-sm text-[#F4F4F0] placeholder-[#52525B] focus:border-[#D4FF00] focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="contact-email" className="block text-xs font-medium text-[#D4D4D8]">
                  Email
                </label>
                <input
                  id="contact-email"
                  type="email"
                  required
                  value={senderEmail}
                  onChange={(e) => setSenderEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="mt-1.5 w-full rounded-sm border border-white/15 bg-[#0A0A0F] px-3.5 py-2.5 text-sm text-[#F4F4F0] placeholder-[#52525B] focus:border-[#D4FF00] focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="contact-message" className="block text-xs font-medium text-[#D4D4D8]">
                  Opportunity or Project
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell me about the role, timeline, or campaign idea."
                  className="mt-1.5 w-full resize-none rounded-sm border border-white/15 bg-[#0A0A0F] px-3.5 py-2.5 text-sm text-[#F4F4F0] placeholder-[#52525B] focus:border-[#D4FF00] focus:outline-none"
                />
              </div>
            </div>

            <button
              type="submit"
              className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-sm bg-[#D4FF00] px-5 py-3 text-sm font-semibold text-[#07070A] transition-colors hover:bg-[#e1ff47] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F4F4F0]"
            >
              <Mail className="h-4 w-4" />
              Let's Work Together
            </button>

            {draftSent && (
              <p className="text-xs text-[#D4FF00]">
                Email draft opened in your default mail app. You can also copy {SOCIAL_LINKS.email} directly.
              </p>
            )}
          </form>
        </div>

        {/* Quiet Footer */}
        <div className="mt-20 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-8 text-xs text-[#71717A] sm:flex-row sm:items-center">
          <div className="flex items-center gap-2.5">
            <ChromeStar className="h-3.5 w-3.5 text-[#D4FF00]" />
            <span>© {new Date().getFullYear()} Alamanda Steffanie Grace</span>
          </div>
          <p>
            Independent digital creator & design portfolio · {SOCIAL_LINKS.instagramHandle}
          </p>
        </div>
      </div>
    </footer>
  );
}
