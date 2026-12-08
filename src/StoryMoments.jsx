import { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import jordanPortrait from './assets/jordan.png';
import './storyMoments.css';

gsap.registerPlugin(ScrollTrigger);

const CALENDAR_TIMING = { peel: 0.35, fall: 0.65, between: 0.45, lead: 0.5, hold: 2.5 };

function useMomentMotion(root, paused, kind, replay) {
  useLayoutEffect(() => {
    if (paused) return;
    const media = gsap.matchMedia();
    const context = gsap.context(() => {
      media.add('(prefers-reduced-motion: no-preference)', () => {
        const timeline = gsap.timeline({
          scrollTrigger: {
            trigger: kind === 'weeks' ? root.current.querySelector('.calendar-flip__stack') : root.current,
            start: kind === 'weeks' ? 'center 65%' : 'top 74%', end: 'bottom 12%',
            toggleActions: kind === 'weeks' ? 'restart pause restart pause' : 'restart pause restart reset',
            fastScrollEnd: kind === 'weeks' ? false : 1800,
          },
        });
        if (kind === 'reply') {
          timeline
            .fromTo('.signal-out', { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 0.6, ease: 'power2.inOut' })
            .fromTo('.response-core', { scale: 0.8, opacity: 0.4 }, { scale: 1, opacity: 1, duration: 0.45, ease: 'back.out(2)' }, 0.42)
            .fromTo('.response-ring', { scale: 0.6, opacity: 0.7 }, { scale: 1.65, opacity: 0, duration: 0.85, stagger: 0.2, ease: 'power2.out' }, 0.45)
            .fromTo('.signal-back', { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 0.55, ease: 'power2.inOut' }, 0.65)
            .fromTo('.response-toast', { opacity: 0, y: 24, scale: 0.94 }, { opacity: 1, y: 0, scale: 1, duration: 0.6, ease: 'back.out(1.4)' }, 1.05);
        } else if (kind === 'wait') {
          timeline
            // Animate SVG attributes around the shared hub, avoiding CSS/SVG
            // transform-origin differences. 150 minutes = 900° / 75°.
            .fromTo('.waiting-minute', { attr: { transform: 'rotate(12 100 100)' } }, { attr: { transform: 'rotate(912 100 100)' }, duration: 3.2, ease: 'none' }, 0)
            .fromTo('.waiting-hour', { attr: { transform: 'rotate(271 100 100)' } }, { attr: { transform: 'rotate(346 100 100)' }, duration: 3.2, ease: 'none' }, 0)
            .fromTo('.waiting-arc', { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 3.2, ease: 'none' }, 0)
            .fromTo('.response-toast', { opacity: 0, y: 24, rotation: -2 }, { opacity: 1, y: 0, rotation: 0, duration: 0.6, ease: 'back.out(1.4)' }, 3.25);
        } else if (kind === 'room') {
          timeline.kill();
          gsap.timeline({
            scrollTrigger: { trigger: root.current, start: 'top 75%', end: 'bottom 55%', scrub: 0.5 },
          })
            .fromTo('.room-warmth', { opacity: 0 }, { opacity: 1, duration: 1 }, 0)
            .fromTo('.room-phone__screen', { backgroundColor: '#6f6587', boxShadow: '0 0 0px #ffe7b800' }, { backgroundColor: '#fff1c9', boxShadow: '0 0 48px #ffe7b888', duration: 0.8 }, 0)
            .fromTo('.room-silence', { opacity: 0.9 }, { opacity: 0.12, duration: 1 }, 0)
            .fromTo('.room-jordan', { y: 10 }, { y: 0, duration: 1 }, 0);
        } else if (kind === 'weeks') {
          const pages = root.current.querySelectorAll('.calendar-flip__page');
          const { peel, fall, between, lead, hold } = CALENDAR_TIMING;
          const turn = peel + fall;
          const finish = lead + (pages.length - 1) * (turn + between) + turn;
          timeline.repeat(-1).repeatDelay(hold);
          if (replay) replay.current = () => timeline.restart();
          timeline
            .set(pages, { visibility: 'visible', opacity: 1, rotationX: 0, rotation: 0, x: 0, y: 0, scale: 1, '--tear-left': '0px', '--tear-middle': '0px', '--tear-right': '0px', transformPerspective: 1200 }, 0)
            .fromTo('.calendar-flip__progress span', { scaleX: 0 }, { scaleX: 1, duration: finish, ease: 'sine.inOut' }, 0);
          pages.forEach((page, index) => {
            const start = lead + index * (turn + between);
            const direction = index % 2 === 0 ? -1 : 1;
            const cuts = direction < 0 ? ['--tear-left', '--tear-middle', '--tear-right'] : ['--tear-right', '--tear-middle', '--tear-left'];
            // Peel free of the fixed rings, then let the torn sheet fall.
            // Its face remains readable instead of flipping out of sight.
            timeline.set(page, { transformOrigin: direction < 0 ? '85% 0%' : '15% 0%' }, 0)
              .to(page, { rotationX: -8, rotation: direction * 4, y: 6, x: direction * 2, duration: peel, ease: 'sine.inOut' }, start)
              .to(page, { rotationX: -3, rotation: direction * 16, x: direction * 90, y: 200, scale: 0.94, duration: fall, ease: 'power1.in' }, start + peel)
              .to(page, { opacity: 0, duration: fall * 0.4, ease: 'sine.inOut' }, start + peel + fall * 0.6)
              .set(page, { visibility: 'hidden' }, start + turn);
            cuts.forEach((cut, part) => timeline.to(page, { [cut]: '7px', duration: peel * 0.5, ease: 'none' }, start + part * peel * 0.25));
          });
          timeline.fromTo('.calendar-flip__stack', { scale: 1 }, { scale: 1.012, duration: 0.3, yoyo: true, repeat: 1, ease: 'sine.inOut' }, finish + 0.05);
        }
        if (kind === 'reply' || kind === 'wait') {
          const arrival = kind === 'wait' ? 3.25 : 1.05;
          timeline
            .set('.response-toast__reply strong', { opacity: 0, y: 6 }, 0)
            .fromTo('.response-toast__typing', { opacity: 0 }, { opacity: 1, duration: 0.15 }, arrival + 0.15)
            .fromTo('.response-toast__typing i', { y: 0, opacity: 0.4 }, {
              y: -5, opacity: 1, duration: 0.2, stagger: 0.12,
              repeat: 1, yoyo: true, ease: 'sine.inOut',
            }, arrival + 0.25)
            .to('.response-toast__typing', { opacity: 0, duration: 0.15 }, arrival + 0.95)
            .to('.response-toast__reply strong', { opacity: 1, y: 0, duration: 0.35 }, arrival + 1.08);
        }
      });
    }, root);
    return () => { if (replay) replay.current = null; media.revert(); context.revert(); };
  }, [root, paused, kind, replay, CALENDAR_TIMING]);
}

function ConversationTranscript({ human }) {
  return (
    <details className="moment-transcript" onToggle={() => ScrollTrigger.refresh()}>
      <summary>Read the conversation</summary>
      <dl>
        <dt>Jordan · {human ? '9:02 PM' : '11:46 PM'}</dt>
        <dd>{human ? 'Hey Maya. It’s been a quiet day. Do you have a minute?' : 'Hey. I don’t really know who to talk to tonight.'}</dd>
        <dt>{human ? 'Maya · 11:32 PM' : 'AI companion · 11:46 PM'}</dt>
        <dd>{human ? 'Just saw this. Long day here too. Want to catch up tomorrow? I’d love to hear how you’re doing.' : 'I’m here. You can start wherever you like. What’s on your mind?'}</dd>
      </dl>
    </details>
  );
}

function IllustratedReply({ children }) {
  return <span className="response-toast__reply"><span className="response-toast__typing"><i /><i /><i /></span><strong>{children}</strong></span>;
}

export function ResponseMoment({ human = false, paused }) {
  const root = useRef(null);
  useMomentMotion(root, paused, human ? 'wait' : 'reply');

  return (
    <div ref={root} className={`response-moment${human ? ' response-moment--human' : ''}`}>
      <figure aria-label={human ? 'Waiting for Maya’s reply' : 'An immediate AI reply'}>
        <div className="response-canvas" aria-hidden="true">
          {human ? (
            <>
              <svg className="waiting-clock" viewBox="0 0 200 200">
                <circle cx="100" cy="100" r="83" fill="#fffdf8" stroke="#d5decd" strokeWidth="2" />
                {Array.from({ length: 12 }, (_, index) => <line key={index} x1="100" y1="26" x2="100" y2="33" transform={`rotate(${index * 30} 100 100)`} stroke="#b4c3ac" strokeWidth="2" />)}
                <circle className="waiting-arc" cx="100" cy="100" r="91" transform="rotate(-90 100 100)" pathLength="1" fill="none" stroke="#9ab58a" strokeWidth="4" strokeLinecap="round" strokeDasharray="1" />
                <text x="100" y="47" className="waiting-clock__number">12</text><text x="157" y="104" className="waiting-clock__number">3</text><text x="100" y="165" className="waiting-clock__number">6</text><text x="43" y="104" className="waiting-clock__number">9</text>
                <g className="waiting-hour" transform="rotate(346 100 100)"><line x1="100" y1="104" x2="100" y2="62" stroke="#626d5a" strokeWidth="5" strokeLinecap="round" /></g>
                <g className="waiting-minute" transform="rotate(192 100 100)"><line x1="100" y1="108" x2="100" y2="40" stroke="#9eaf8d" strokeWidth="3" strokeLinecap="round" /></g>
                <circle cx="100" cy="100" r="5" fill="#626d5a" />
              </svg>
              <span className="waiting-time waiting-time--sent">9:02<span>PM · Sent</span></span>
              <span className="waiting-time waiting-time--reply">11:32<span>PM · A reply</span></span>
              <span className="waiting-elapsed">2 hours 30 minutes later</span>
              <div className="response-toast"><span className="response-toast__avatar">M</span><span><small>Maya · 11:32 PM</small><IllustratedReply>Want to catch up tomorrow?</IllustratedReply></span></div>
            </>
          ) : (
            <>
              <svg className="response-paths" viewBox="0 0 760 360" preserveAspectRatio="none">
                <path d="M150 166 Q380 -30 610 166" fill="none" stroke="#dcd2ec" strokeWidth="2" strokeDasharray="5 10" />
                <path d="M610 180 Q380 345 150 180" fill="none" stroke="#e9c8d3" strokeWidth="2" strokeDasharray="5 10" />
                <path className="signal-out" d="M150 166 Q380 -30 610 166" fill="none" stroke="#a38ac9" strokeWidth="4" strokeLinecap="round" pathLength="1" strokeDasharray="1" />
                <path className="signal-back" d="M610 180 Q380 345 150 180" fill="none" stroke="#dda0b5" strokeWidth="4" strokeLinecap="round" pathLength="1" strokeDasharray="1" />
              </svg>
              <span className="response-route-label">A message out. A reply right back.</span>
              <div className="response-node response-node--jordan"><img src={jordanPortrait} width="512" height="512" alt="" /><span>Jordan</span></div>
              <div className="response-node response-node--ai">
                <span className="response-ring" /><span className="response-ring" />
                <span className="response-core"><svg viewBox="0 0 48 48"><path d="M24 5 C27 17 31 21 43 24 C31 27 27 31 24 43 C21 31 17 27 5 24 C17 21 21 17 24 5Z" fill="currentColor" /></svg></span>
                <span>AI companion</span>
              </div>
              <div className="response-toast"><span className="response-toast__status" /><span><small>AI companion · right away</small><IllustratedReply>I’m here.</IllustratedReply></span><span className="response-toast__spark" aria-hidden="true">✧</span></div>
            </>
          )}
        </div>
        <figcaption><span className="moment-eyebrow">{human ? 'Two and a half hours pass' : 'No waiting for someone to be awake'}</span><p>{human ? 'A familiar person, on her own time.' : 'An immediate reply.'}</p></figcaption>
      </figure>
      <ConversationTranscript human={human} />
    </div>
  );
}

export function QuietRoomMoment({ paused }) {
  const root = useRef(null);
  useMomentMotion(root, paused, 'room');
  return (
    <figure ref={root} className="quiet-moment" aria-label="Jordan’s room feels a little less lonely">
      <div className="quiet-room" role="img" aria-label="Jordan sits in a dim room. A warm light grows around him as a reply arrives.">
        <div className="room-window" aria-hidden="true"><span className="room-moon" /><i /><i /><i /></div>
        <div className="room-floor" aria-hidden="true" />
        <div className="room-warmth" aria-hidden="true" />
        <svg className="room-silence" viewBox="0 0 760 400" preserveAspectRatio="none" aria-hidden="true"><path d="M260 145 Q195 200 260 255 M230 120 Q145 200 230 280 M500 145 Q565 200 500 255 M530 120 Q615 200 530 280" fill="none" stroke="#b8afca" strokeWidth="2" strokeLinecap="round" /></svg>
        <span className="room-seat" aria-hidden="true" />
        <img className="room-jordan" src={jordanPortrait} width="512" height="512" alt="" />
        <div className="room-phone" aria-hidden="true"><span className="room-phone__screen"><i /><i /><i /></span></div>
        <span className="room-time" aria-hidden="true">11:46 PM</span>
      </div>
      <figcaption><span className="moment-eyebrow">The room is the same. Something feels different.</span><p>For the first time tonight,<br />the silence feels a little smaller.</p><small>Jordan decides to say more.</small></figcaption>
    </figure>
  );
}

export function PassingWeeks({ paused }) {
  const root = useRef(null);
  const replay = useRef(null);
  useMomentMotion(root, paused, 'weeks', replay);
  return (
    <div ref={root} className="calendar-journey">
      <div aria-hidden="true">
      <div className="calendar-journey__heading"><span>Evening after evening</span><span>21 days</span></div>
      <div className="calendar-flip">
        <div className="calendar-flip__stack">
          <div className="calendar-flip__face calendar-flip__final"><span>Week</span><strong>4</strong><small>Three weeks later</small><i className="calendar-flip__moon" /></div>
          {[1, 2, 3].map((week) => <div className="calendar-flip__face calendar-flip__page" key={week} style={{ zIndex: 4 - week }}>
            <span>Week</span><strong>{week}</strong><small>The evenings pass</small><i className="calendar-flip__moon" />
          </div>)}
          <span className="calendar-flip__stub" />
          <span className="calendar-flip__binding"><i /><i /></span>
        </div>
        <div className="calendar-flip__progress"><span /></div>
        <div className="calendar-flip__labels"><span>Week 1</span><span>Week 2</span><span>Week 3</span><span>Week 4</span></div>
      </div>
      <p className="calendar-journey__caption">One evening becomes a routine.</p>
      </div>
      <button type="button" className="calendar-replay" disabled={paused} onClick={() => {
        root.current?.scrollIntoView({ behavior: 'instant', block: 'center' });
        replay.current?.();
      }}>{paused ? 'Animation paused' : 'Replay calendar'} <span aria-hidden="true">↻</span></button>
    </div>
  );
}
