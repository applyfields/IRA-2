/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useRef, useState } from 'react';
import { LOGO_PATHS } from '../data/logoPaths';

const NAVY = '#0F2A43';
const GOLD = '#B97F3C';

// Straight-edged parts of the logo mark, in the order they are drawn.
const MARK = [
  { fill: NAVY, points: '277,343 176,432 176,604 194,604 194,438 260,379 260,604 277,604' },
  { fill: GOLD, points: '323,152 225,240 225,370 240,357 240,246 308,185 308,219 323,232' },
  { fill: NAVY, points: '301,231 301,479 335,450 335,307 363,331 363,472 378,484 378,298' },
  { fill: GOLD, points: '336,459 277,508 277,526 336,479 394,531 394,604 410,604 410,525' },
];

const PANES = [[316, 555], [341, 555], [316, 580], [341, 580]];

// The opening under the house's roof: the camera flies through it into the site.
const DOORWAY = '336,479 394,531 394,604 277,604 277,526';

const at = (seconds: number) => ({ animationDelay: `${seconds}s` });

export const IntroLoader: React.FC = () => {
  const [done, setDone] = useState(false);
  const [skipped, setSkipped] = useState(false);
  const [locked, setLocked] = useState(true);
  const introRef = useRef<HTMLDivElement>(null);

  // The prerendered intro starts before React loads; on a slow connection it may already be over.
  useEffect(() => {
    const zoom = introRef.current
      ?.getAnimations({ subtree: true })
      .find((a) => (a as CSSAnimation).animationName === 'intro-zoom');
    if (zoom?.playState === 'finished') setDone(true);
  }, []);

  useEffect(() => {
    if (!locked || done) return;
    document.documentElement.style.overflow = 'hidden';
    return () => {
      document.documentElement.style.overflow = '';
    };
  }, [locked, done]);

  if (done) return null;

  return (
    <div
      ref={introRef}
      className={`intro ${skipped ? 'intro-skipped' : ''}`}
      aria-hidden="true"
      onClick={() => {
        setLocked(false);
        setSkipped(true);
      }}
      onAnimationStart={(e) => ['intro-zoom', 'intro-skip'].includes(e.animationName) && setLocked(false)}
      onAnimationEnd={(e) => ['intro-zoom', 'intro-skip'].includes(e.animationName) && setDone(true)}
    >
      <svg viewBox="166 140 686 620" className="intro-logo" fillRule="evenodd">
        <g className="intro-camera">
          {/* Full-screen sheet with the doorway cut out of it */}
          <path fill="#FDFBF7" d={`M-6000-6000H7000V7000H-6000ZM${DOORWAY}Z`} />
          <polygon className="intro-door" fill="#FDFBF7" stroke="#FDFBF7" points={DOORWAY} />

          {MARK.map((part, i) => (
            <polygon
              key={part.points}
              className="intro-draw"
              style={at(i * 0.18)}
              points={part.points}
              pathLength={1}
              fill={part.fill}
              stroke={part.fill}
            />
          ))}
          <g className="intro-door">
            {PANES.map(([x, y], i) => (
              <rect key={`${x}-${y}`} className="intro-pop" style={at(1 + i * 0.09)} x={x} y={y} width="19" height="19" rx="1.5" fill={GOLD} />
            ))}
          </g>

          <path className="intro-rise" style={at(0.8)} fill={NAVY} d={LOGO_PATHS.i} />
          <path className="intro-rise" style={at(0.9)} fill={NAVY} d={LOGO_PATHS.r} />
          <path className="intro-rise" style={at(1)} fill={NAVY} d={LOGO_PATHS.a} />
          <circle className="intro-drop" style={at(1.25)} cx="468" cy="356" r="23.5" fill={GOLD} />

          <rect className="intro-line" style={at(1.4)} x="177" y="676" width="59" height="3" fill={GOLD} />
          <rect className="intro-line" style={at(1.4)} x="782" y="676" width="58" height="3" fill={GOLD} />
          <path className="intro-rise" style={at(1.4)} fill={GOLD} d={LOGO_PATHS.promoters} />
          <path className="intro-rise" style={at(1.6)} fill="#2B2B2B" d={LOGO_PATHS.tagline} />
        </g>
      </svg>
    </div>
  );
};
