import { useState } from 'react';
import { Pause, Play, Star } from 'lucide-react';
import { TESTIMONIALS, Testimonial } from '../data/properties';
import { ScrollReveal } from './ScrollReveal';

function ReviewCard({ item }: { item: Testimonial }) {
  return (
    <article className="w-[280px] sm:w-[360px] shrink-0 bg-white rounded-2xl sm:rounded-xl border border-[#EAE4D7] p-5 sm:p-6 shadow-[0_6px_20px_-10px_rgba(23,56,43,0.08)] flex flex-col justify-between">
      <div>
        <div className="flex items-center gap-3.5 mb-3.5 sm:mb-4">
          <div
            className="w-11 h-11 sm:w-12 sm:h-12 rounded-full flex items-center justify-center shrink-0 border border-[#E5DEC9] relative overflow-hidden"
            style={{ backgroundColor: item.avatarBg }}
            aria-hidden="true"
          >
            <svg
              viewBox="0 0 48 48"
              className="w-11 h-11 sm:w-12 sm:h-12"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <circle
                cx="24"
                cy="18"
                r="7.5"
                fill={item.avatarAccent}
                fillOpacity="0.85"
              />
              <path
                d="M10 42C10 34.268 16.268 28 24 28C31.732 28 38 34.268 38 42"
                fill={item.avatarAccent}
                fillOpacity="0.85"
              />
            </svg>
          </div>

          <div>
            <div
              className="flex items-center gap-0.5 text-[#D49A2A]"
              aria-label={`${item.rating} out of 5 stars`}
            >
              {Array.from({ length: item.rating }).map((_, idx) => (
                <Star
                  key={idx}
                  className="w-3.5 h-3.5 fill-current"
                  aria-hidden="true"
                />
              ))}
            </div>
            <p className="text-[11px] font-medium text-[#7B7263] mt-1">
              Sample Client Review
            </p>
          </div>
        </div>

        <blockquote className="text-[0.875rem] sm:text-sm text-[#454D47] leading-[1.65]">
          {item.quote}
        </blockquote>
      </div>

      <footer className="mt-4 sm:mt-5 pt-3.5 sm:pt-4 border-t border-[#F2EDE2]">
        <p className="text-sm font-semibold text-[#1A211D]">{item.name}</p>
        <p className="text-xs text-[#6D6557] mt-0.5">{item.role}</p>
      </footer>
    </article>
  );
}

export function TestimonialsSection() {
  const [isPaused, setIsPaused] = useState(false);

  return (
    <section id="testimonials" className="bg-[#F8F5EE] pt-14 pb-12 sm:pt-20 sm:pb-16 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          {/* Header Row */}
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-7 sm:mb-9">
            <div>
              <p className="text-[11px] font-semibold tracking-[0.2em] uppercase text-[#6D6557] mb-1.5">
                Testimonials
              </p>
              <h2 className="font-serif text-[clamp(1.85rem,4vw,2.6rem)] leading-tight text-[#1A211D]">
                What Our Clients Say
              </h2>
              <p className="mt-1.5 text-xs text-[#6D6557]">
                Illustrative sample client reviews — tap or hover any card to pause.
              </p>
            </div>

            <div className="flex items-center gap-2.5 shrink-0">
              <button
                type="button"
                onClick={() => setIsPaused((prev) => !prev)}
                aria-label={isPaused ? 'Resume review train' : 'Pause review train'}
                aria-pressed={isPaused}
                className="inline-flex items-center gap-2 liquid-glass-btn-light text-xs font-medium text-[#17382B] px-4 py-2 rounded-full cursor-pointer whitespace-nowrap"
              >
                {isPaused ? (
                  <>
                    <Play className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Resume Reviews</span>
                  </>
                ) : (
                  <>
                    <Pause className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Pause Reviews</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </ScrollReveal>
      </div>

      {/* Smooth Continuous Moving Train Marquee */}
      <div className="reviews-train-wrapper relative max-w-[1440px] mx-auto">
        <div
          className="hidden sm:block pointer-events-none absolute inset-y-0 left-0 w-16 z-10 bg-gradient-to-r from-[#F8F5EE] to-transparent"
          aria-hidden="true"
        />
        <div
          className="hidden sm:block pointer-events-none absolute inset-y-0 right-0 w-16 z-10 bg-gradient-to-l from-[#F8F5EE] to-transparent"
          aria-hidden="true"
        />

        <div
          className="reviews-train-track gap-4 sm:gap-6 px-4 py-2"
          data-paused={isPaused ? 'true' : 'false'}
        >
          {TESTIMONIALS.map((item) => (
            <ReviewCard key={`track-a-${item.id}`} item={item} />
          ))}
          {TESTIMONIALS.map((item) => (
            <ReviewCard key={`track-b-${item.id}`} item={item} />
          ))}
        </div>
      </div>
    </section>
  );
}
