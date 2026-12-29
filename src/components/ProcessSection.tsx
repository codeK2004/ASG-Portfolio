import { useState } from 'react';
import { PROCESS_STEPS, WORKFLOW_TOOLS } from '../data/portfolioData';

export function ProcessSection() {
  const [selectedStep, setSelectedStep] = useState(0);
  const current = PROCESS_STEPS[selectedStep];

  return (
    <section id="process" className="border-b border-white/10 bg-[#0B0B10] py-20 sm:py-24">
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-medium text-[#D4FF00]">02. My Creative Process</p>
            <h2
              className="mt-2 font-display text-[clamp(2rem,4vw,3.2rem)] font-bold leading-[1.05] tracking-[-0.03em] text-[#F4F4F0]"
              style={{ textWrap: 'balance' }}
            >
              From an idea to a{' '}
              <span className="font-editorial italic font-medium text-[#D4FF00]">post.</span>
            </h2>
          </div>

          <p className="max-w-md text-sm leading-relaxed text-[#A1A1AA]">
            A structured five-step rhythm combining analytical thinking with fast visual experimentation.
          </p>
        </div>

        {/* Interactive step selector */}
        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-7 divide-y divide-white/10 border-y border-white/10">
            {PROCESS_STEPS.map((step, idx) => {
              const isActive = idx === selectedStep;
              return (
                <button
                  key={step.number}
                  type="button"
                  onClick={() => setSelectedStep(idx)}
                  className={`flex w-full items-baseline justify-between gap-4 py-5 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4FF00] ${
                    isActive ? 'text-[#F4F4F0]' : 'text-[#A1A1AA] hover:text-[#F4F4F0]'
                  }`}
                >
                  <div className="flex items-baseline gap-5">
                    <span
                      className={`font-mono-tech text-xs font-medium ${
                        isActive ? 'text-[#D4FF00]' : 'text-[#71717A]'
                      }`}
                    >
                      {step.number}
                    </span>
                    <div>
                      <p className="text-xl font-bold tracking-tight sm:text-2xl">{step.title}</p>
                      <p className="mt-1 text-sm text-[#A1A1AA]">{step.summary}</p>
                    </div>
                  </div>
                  <span
                    aria-hidden="true"
                    className={`font-mono-tech text-xs shrink-0 transition-colors ${
                      isActive ? 'text-[#D4FF00]' : 'text-[#52525B]'
                    }`}
                  >
                    {isActive ? 'Active' : 'View'}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Detail panel + Tools */}
          <div className="space-y-6 lg:col-span-5">
            <div className="rounded-xl border border-white/12 bg-[#111118] p-6 sm:p-8">
              <p className="font-mono-tech text-xs text-[#D4FF00]">Step {current.number}</p>
              <h3 className="mt-2 text-2xl font-bold text-[#F4F4F0]">{current.title}</h3>
              <p className="mt-3 text-base leading-relaxed text-[#D4D4D8]">{current.detail}</p>
            </div>

            <div className="border-t border-white/10 pt-6">
              <p className="text-xs font-semibold text-[#F4F4F0]">Primary Creative Stack</p>
              <div className="mt-4 divide-y divide-white/10">
                {WORKFLOW_TOOLS.map((tool) => (
                  <div key={tool.name} className="flex flex-col gap-1 py-3.5 sm:flex-row sm:items-baseline sm:justify-between">
                    <span className="text-base font-bold text-[#F4F4F0]">{tool.name}</span>
                    <span className="text-xs text-[#A1A1AA] sm:text-right">{tool.role}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
