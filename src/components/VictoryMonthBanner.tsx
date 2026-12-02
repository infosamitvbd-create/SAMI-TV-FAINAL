import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';

const DISPLAY_DURATION_MS = 5000;

export const VictoryMonthBanner: React.FC = () => {
  const [isVisible, setIsVisible] = useState(true);
  const [logoError, setLogoError] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(false);
    }, DISPLAY_DURATION_MS);

    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {isVisible && (
        <div
          role="status"
          aria-live="polite"
          aria-label="মহান বিজয়ের মাস — সামি টেলিভিশন"
          className="fixed inset-0 z-[120] flex items-center justify-center p-3.5 sm:p-6 pointer-events-none select-none print:hidden"
        >
          {/* Dark atmospheric overlay behind the centered banner */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: shouldReduceMotion ? 0.15 : 0.45, ease: 'easeOut' }}
            className="absolute inset-0 bg-black/75 backdrop-blur-[3px]"
          />

          {/* Centered Broadcast Commemorative Banner */}
          <motion.div
            initial={
              shouldReduceMotion
                ? { opacity: 0 }
                : { opacity: 0, scale: 0.94, y: 14 }
            }
            animate={
              shouldReduceMotion
                ? { opacity: 1 }
                : { opacity: 1, scale: 1, y: 0 }
            }
            exit={
              shouldReduceMotion
                ? { opacity: 0 }
                : { opacity: 0, scale: 0.97, y: -8 }
            }
            transition={{
              duration: shouldReduceMotion ? 0.2 : 0.55,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="relative w-full max-w-[360px] sm:max-w-[540px] md:max-w-[680px] lg:max-w-[740px] max-h-[90dvh] overflow-hidden rounded-2xl border border-amber-400/35 bg-gradient-to-br from-[#012920] via-[#043d2f] to-[#011812] shadow-[0_28px_80px_rgba(0,0,0,0.75)]"
          >
            {/* Subtle Bangladesh Red & Green Broadcast Atmospheric Glow */}
            <div
              aria-hidden="true"
              className="absolute -top-24 -left-24 w-72 h-72 rounded-full bg-[#006A4E]/45 blur-3xl pointer-events-none"
            />
            <div
              aria-hidden="true"
              className="absolute -bottom-24 -right-20 w-72 h-72 rounded-full bg-[#F42A41]/25 blur-3xl pointer-events-none"
            />

            {/* Subtle Sunburst Architectural Rays */}
            <div
              aria-hidden="true"
              className="absolute inset-0 opacity-[0.07] pointer-events-none"
              style={{
                backgroundImage:
                  'repeating-conic-gradient(from 210deg at 26% 58%, rgba(255,255,255,0.45) 0deg 6deg, transparent 6deg 18deg)',
              }}
            />

            {/* Inner Hairline Frame & Corner Filigree Accents */}
            <div className="relative m-2 sm:m-3 rounded-xl border border-white/12 bg-black/15 overflow-hidden">
              {/* Top Broadcast Channel Strip */}
              <div className="flex items-center justify-between gap-3 px-4 sm:px-6 py-2.5 sm:py-3 border-b border-white/10 bg-black/25">
                <div className="flex items-center gap-2.5 min-w-0">
                  {!logoError ? (
                    <img
                      src="/sami_logo.png"
                      alt="SAMI TV"
                      onError={() => setLogoError(true)}
                      referrerPolicy="no-referrer"
                      className="h-7 sm:h-8 w-auto object-contain shrink-0 drop-shadow-sm"
                    />
                  ) : (
                    <div className="h-7 w-7 sm:h-8 sm:w-8 rounded-md bg-[#cc0000] flex items-center justify-center text-white font-black text-xs shrink-0">
                      S
                    </div>
                  )}
                  <div className="flex items-center gap-2 text-xs sm:text-sm font-bold text-white/95 truncate">
                    <span className="tracking-tight">সামি টেলিভিশন</span>
                    <span className="text-white/30" aria-hidden="true">·</span>
                    <span className="font-brand tracking-wider text-amber-300/95 text-[11px] sm:text-xs font-extrabold">
                      SAMI TV
                    </span>
                  </div>
                </div>

                <span className="text-[11px] sm:text-xs font-semibold text-emerald-100/80 whitespace-nowrap shrink-0">
                  বিশেষ নিবেদন
                </span>
              </div>

              {/* Main Responsive Content Body */}
              <div className="px-5 py-5 sm:px-8 sm:py-7 md:px-9 md:py-8 grid grid-cols-1 md:grid-cols-12 gap-5 md:gap-7 items-center">
                {/* Left / Top Graphic Column: Waving Bangladesh Flag & National Martyrs' Memorial */}
                <div className="md:col-span-5 flex items-center justify-center">
                  <div className="relative w-full max-w-[210px] sm:max-w-[235px] md:max-w-full aspect-[4/3] rounded-xl bg-gradient-to-b from-[#064e3b]/55 via-[#022c22]/70 to-[#011812]/90 border border-emerald-400/20 p-3 flex items-center justify-center overflow-hidden shadow-inner">
                    {/* Subtle crimson dawn halo behind memorial */}
                    <div
                      aria-hidden="true"
                      className="absolute bottom-2 left-1/2 -translate-x-1/2 w-32 h-32 rounded-full bg-[#F42A41]/30 blur-2xl"
                    />

                    <svg
                      viewBox="0 0 280 210"
                      className="w-full h-full relative z-10 drop-shadow-[0_10px_20px_rgba(0,0,0,0.45)]"
                      aria-hidden="true"
                    >
                      <defs>
                        {/* Bangladesh Green Gradient with Fabric Folds */}
                        <linearGradient id="bdFlagGreen" x1="0%" y1="0%" x2="100%" y2="15%">
                          <stop offset="0%" stopColor="#005a42" />
                          <stop offset="28%" stopColor="#007354" />
                          <stop offset="55%" stopColor="#00553e" />
                          <stop offset="80%" stopColor="#007a5a" />
                          <stop offset="100%" stopColor="#004d38" />
                        </linearGradient>

                        {/* Bangladesh Red Disc Gradient */}
                        <radialGradient id="bdFlagRed" cx="42%" cy="40%" r="58%">
                          <stop offset="0%" stopColor="#ff3b52" />
                          <stop offset="65%" stopColor="#f42a41" />
                          <stop offset="100%" stopColor="#c41429" />
                        </radialGradient>

                        {/* Golden Flagpole Gradient */}
                        <linearGradient id="goldPole" x1="0%" y1="0%" x2="100%" y2="0%">
                          <stop offset="0%" stopColor="#b48327" />
                          <stop offset="45%" stopColor="#f8de7e" />
                          <stop offset="100%" stopColor="#9c6b19" />
                        </linearGradient>

                        {/* Memorial Concrete Gradient */}
                        <linearGradient id="memorialShade" x1="0%" y1="0%" x2="100%" y2="100%">
                          <stop offset="0%" stopColor="#f8fafc" stopOpacity="0.92" />
                          <stop offset="55%" stopColor="#cbd5e1" stopOpacity="0.8" />
                          <stop offset="100%" stopColor="#64748b" stopOpacity="0.7" />
                        </linearGradient>

                        <linearGradient id="memorialCrimson" x1="0%" y1="0%" x2="0%" y2="100%">
                          <stop offset="0%" stopColor="#f42a41" stopOpacity="0.85" />
                          <stop offset="100%" stopColor="#881337" stopOpacity="0.9" />
                        </linearGradient>
                      </defs>

                      {/* Horizon / Dawn Sun Arc */}
                      <circle cx="176" cy="146" r="46" fill="#F42A41" opacity="0.22" />
                      <circle cx="176" cy="146" r="34" fill="#F42A41" opacity="0.32" />

                      {/* National Martyrs' Memorial (Jatiya Smriti Soudho) Silhouette on Right */}
                      <g transform="translate(110, 52)" opacity="0.92">
                        {/* Outer lowest wings */}
                        <polygon points="66,118 8,118 66,94" fill="#0f5132" opacity="0.85" />
                        <polygon points="66,118 124,118 66,94" fill="#0b3d26" opacity="0.9" />
                        {/* Pair 2 */}
                        <polygon points="66,118 18,118 66,78" fill="#146c43" opacity="0.9" />
                        <polygon points="66,118 114,118 66,78" fill="#0e4f31" opacity="0.95" />
                        {/* Pair 3 */}
                        <polygon points="66,118 28,118 66,62" fill="#e2e8f0" opacity="0.35" />
                        <polygon points="66,118 104,118 66,62" fill="#94a3b8" opacity="0.3" />
                        {/* Pair 4 */}
                        <polygon points="66,118 37,118 66,44" fill="#e2e8f0" opacity="0.55" />
                        <polygon points="66,118 95,118 66,44" fill="#94a3b8" opacity="0.45" />
                        {/* Pair 5 */}
                        <polygon points="66,118 46,118 66,26" fill="#f1f5f9" opacity="0.72" />
                        <polygon points="66,118 86,118 66,26" fill="#cbd5e1" opacity="0.62" />
                        {/* Central Tallest Spire */}
                        <polygon points="66,118 55,118 66,4" fill="url(#memorialShade)" />
                        <polygon points="66,118 77,118 66,4" fill="url(#memorialCrimson)" />
                        {/* Base plinth */}
                        <rect x="4" y="118" width="124" height="5" rx="1.5" fill="#e2e8f0" opacity="0.55" />
                        <rect x="18" y="123" width="96" height="3.5" rx="1" fill="#f5d061" opacity="0.45" />
                      </g>

                      {/* Waving Flag of Bangladesh on Golden Pole */}
                      <g transform="translate(26, 22)">
                        {/* Pole Base */}
                        <rect x="4" y="148" width="18" height="5" rx="2" fill="url(#goldPole)" />
                        <rect x="8" y="144" width="10" height="4" rx="1" fill="url(#goldPole)" />
                        {/* Pole Shaft */}
                        <rect x="11" y="10" width="4" height="136" rx="2" fill="url(#goldPole)" />
                        {/* Pole Finial */}
                        <circle cx="13" cy="7" r="4.5" fill="#f8de7e" />
                        <circle cx="13" cy="7" r="2.2" fill="#b48327" />

                        {/* Waving Flag Cloth */}
                        <motion.g
                          animate={
                            shouldReduceMotion
                              ? undefined
                              : {
                                  skewY: [0, 1.4, -0.8, 0],
                                  scaleX: [1, 0.985, 1.01, 1],
                                }
                          }
                          transition={
                            shouldReduceMotion
                              ? undefined
                              : {
                                  duration: 3.6,
                                  repeat: Infinity,
                                  ease: 'easeInOut',
                                }
                          }
                          style={{ transformOrigin: '15px 45px' }}
                        >
                          {/* Flag Border Glow */}
                          <path
                            d="M15 16 C52 9, 88 24, 128 15 C144 11, 156 13, 165 16 L165 102 C154 99, 141 97, 126 101 C88 110, 52 95, 15 102 Z"
                            fill="url(#bdFlagGreen)"
                            stroke="rgba(255,255,255,0.22)"
                            strokeWidth="1"
                          />

                          {/* Subtle fabric wave highlight/shadow lines */}
                          <path
                            d="M48 14 C46 42, 49 72, 46 100"
                            stroke="rgba(255,255,255,0.12)"
                            strokeWidth="7"
                            fill="none"
                          />
                          <path
                            d="M98 18 C95 45, 99 74, 96 103"
                            stroke="rgba(0,0,0,0.18)"
                            strokeWidth="9"
                            fill="none"
                          />
                          <path
                            d="M138 14 C135 42, 139 71, 136 99"
                            stroke="rgba(255,255,255,0.1)"
                            strokeWidth="6"
                            fill="none"
                          />

                          {/* Official Red Disc (Offset toward hoist) */}
                          <circle cx="81" cy="59" r="26" fill="url(#bdFlagRed)" />
                        </motion.g>
                      </g>

                      {/* Decorative Golden Laurel & Horizon Line */}
                      <line
                        x1="20"
                        y1="184"
                        x2="260"
                        y2="184"
                        stroke="rgba(245, 208, 97, 0.35)"
                        strokeWidth="1"
                      />
                    </svg>
                  </div>
                </div>

                {/* Right / Bottom Editorial Typography Column */}
                <div className="md:col-span-7 flex flex-col items-center md:items-start text-center md:text-left space-y-2.5 sm:space-y-3.5">
                  {/* Date & Occasion Kicker */}
                  <div className="flex items-center gap-2.5 text-amber-300 text-xs sm:text-sm font-bold tracking-wide">
                    <span className="hidden sm:inline-block w-5 h-[1.5px] bg-[#F42A41]" aria-hidden="true" />
                    <span>১৬ ডিসেম্বর — মহান বিজয় দিবস</span>
                  </div>

                  {/* Primary Display Headline */}
                  <h2 className="text-[28px] sm:text-4xl lg:text-[42px] font-black text-white leading-[1.15] tracking-tight text-balance drop-shadow-[0_2px_10px_rgba(0,0,0,0.45)]">
                    মহান বিজয়ের মাস
                  </h2>

                  {/* Dual-Color Red & Green Editorial Divider */}
                  <div className="flex items-center gap-1.5 pt-0.5" aria-hidden="true">
                    <span className="w-12 sm:w-16 h-[3px] rounded-full bg-[#F42A41]" />
                    <span className="w-8 sm:w-10 h-[3px] rounded-full bg-[#10b981]" />
                    <span className="w-3 h-[3px] rounded-full bg-amber-300/90" />
                  </div>

                  {/* Tribute Subtitle */}
                  <p className="text-base sm:text-lg lg:text-[21px] font-semibold text-emerald-50 leading-relaxed pt-0.5">
                    বীর শহীদদের প্রতি বিনম্র শ্রদ্ধা
                  </p>

                  {/* Quiet Broadcast Channel Attribution */}
                  <p className="text-xs sm:text-[13px] font-medium text-emerald-200/75 leading-relaxed pt-1 border-t border-white/10 w-full">
                    মুক্তিযুদ্ধের চেতনা ও স্বাধীনতার গৌরবময় অভিযাত্রায় — সামি টেলিভিশন
                  </p>
                </div>
              </div>

              {/* Smooth 5-Second Auto-Dismiss Broadcast Hairline Bar */}
              <div className="h-[3px] w-full bg-white/10 overflow-hidden">
                <motion.div
                  initial={{ scaleX: 1 }}
                  animate={{ scaleX: 0 }}
                  transition={{
                    duration: DISPLAY_DURATION_MS / 1000,
                    ease: 'linear',
                  }}
                  style={{ transformOrigin: 'left center' }}
                  className="h-full w-full bg-gradient-to-r from-[#00a878] via-amber-400 to-[#F42A41]"
                />
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
