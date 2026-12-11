'use client';

import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

export interface FaqEntry {
  question: string;
  answer: string;
}

export function FaqView({ entries }: { entries: FaqEntry[] }) {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <div className="divide-y divide-[#E7E7E7] rounded-lg border border-[#D5D9D9] bg-[#FFFFFF] px-5">
      {entries.map((entry, idx) => {
        const isOpen = openIdx === idx;
        return (
          <div key={entry.question}>
            <button
              type="button"
              onClick={() => setOpenIdx(isOpen ? null : idx)}
              aria-expanded={isOpen}
              className="flex w-full items-center justify-between gap-4 py-4 text-left"
            >
              <span className="font-semibold text-[#0F1111] sm:text-base">{entry.question}</span>
              <ChevronDown
                className={`h-4 w-4 shrink-0 text-[#565959] transition-transform ${isOpen ? 'rotate-180' : ''}`}
              />
            </button>
            {isOpen && (
              <div className="pb-4 text-sm leading-relaxed text-[#565959]">{entry.answer}</div>
            )}
          </div>
        );
      })}
    </div>
  );
}
