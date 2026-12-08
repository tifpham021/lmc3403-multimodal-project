import { useLayoutEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

// One entrance per bubble: the container lands first, then its message arrives.
export function bubbleEntrance(message, options = {}) {
  const outgoing = message.dataset.speaker === 'jordan';
  const text = message.querySelector('.message__text');
  const meta = message.querySelector('.message__meta');
  const typing = message.querySelector('.typing-indicator');
  const timeline = gsap.timeline(options);

  timeline
    .fromTo(message, {
      x: outgoing ? 96 : -96,
      y: 64,
      scale: 0.86,
      rotation: outgoing ? 2 : -2,
      opacity: 0,
      transformOrigin: outgoing ? '100% 100%' : '0% 100%',
    }, {
      x: 0, y: 0, scale: 1, rotation: 0, opacity: 1,
      duration: 0.85, ease: 'back.out(1.25)',
    }, 0)
    .fromTo(meta, { opacity: 0, y: 6 }, { opacity: 1, y: 0, duration: 0.3 }, 0.25);

  if (typing) {
    timeline
      .set(text, { opacity: 0, y: 8 }, 0)
      .fromTo(typing, { opacity: 0 }, { opacity: 1, duration: 0.15 }, 0.3)
      .fromTo(typing.children, { y: 0, opacity: 0.35 }, {
        y: -5, opacity: 1, duration: 0.2, stagger: 0.12,
        repeat: 1, yoyo: true, ease: 'sine.inOut',
      }, 0.4)
      .to(typing, { opacity: 0, duration: 0.16 }, 1.08)
      .to(text, { opacity: 1, y: 0, duration: 0.4, ease: 'power2.out' }, 1.2);
  } else {
    timeline.fromTo(text, { opacity: 0, y: 12 }, {
      opacity: 1, y: 0, duration: 0.4, ease: 'power2.out',
    }, 0.3);
  }
  return timeline;
}

export default function useStoryMotion(page, paused) {
  useLayoutEffect(() => {
    if (paused) return;
    const media = gsap.matchMedia();
    const context = gsap.context(() => {
      media.add({
        motion: '(prefers-reduced-motion: no-preference)',
        desktop: '(min-width: 800px) and (min-height: 650px)',
      }, ({ conditions }) => {
        if (!conditions.motion) return;
        const stage = page.current.querySelector('.comparison-stage');
        // A pinned scene must fit the viewport, including when text is enlarged.
        const pinComparison = conditions.desktop && stage.offsetHeight < window.innerHeight * 0.88;
        const inPinnedScene = (element) => pinComparison && stage.contains(element);

        gsap.fromTo('.reading-progress__fill', { scaleX: 0 }, {
          scaleX: 1, ease: 'none',
          scrollTrigger: { trigger: page.current, start: 'top top', end: 'bottom bottom', scrub: true },
        });

        gsap.timeline({
          scrollTrigger: {
            trigger: '#meet-jordan', start: 'top 65%',
            toggleActions: 'play none none reverse', fastScrollEnd: 1800,
          },
        })
          .fromTo('.character-portrait__halo', { opacity: 0, y: 70, scale: 0.78, rotation: -8 }, {
            opacity: 1, y: 0, scale: 1, rotation: 0, duration: 1.1, ease: 'back.out(1.15)',
          }, 0)
          .fromTo('.character-portrait__image', { opacity: 0, y: 40, scale: 0.9 }, {
            opacity: 1, y: 0, scale: 1, duration: 0.9, ease: 'power3.out',
          }, 0.2)
          .fromTo('.character-portrait__label', { opacity: 0, y: 24, x: 20, rotation: 6 }, {
            opacity: 1, y: 0, x: 0, rotation: 0, duration: 0.7, stagger: 0.18, ease: 'back.out(1.4)',
          }, 0.65)
          .fromTo('.character-intro__copy > *', { opacity: 0, y: 28 }, {
            opacity: 1, y: 0, duration: 0.75, stagger: 0.12, ease: 'power3.out',
          }, 0.3);

        // Replay when scrolling back above a message, without hiding content
        // that is already behind a reader who has followed a deep link.
        gsap.utils.toArray('.message').forEach((message) => {
          if (message.closest('[data-choice-scene]') || inPinnedScene(message) || message.getBoundingClientRect().bottom < 0) return;
          bubbleEntrance(message, {
            scrollTrigger: {
              trigger: message, start: 'top 78%',
              toggleActions: 'play none none reverse', fastScrollEnd: 1800,
            },
          });
        });

        gsap.utils.toArray('[data-reveal]:not(.message)').forEach((element) => {
          if (element.closest('[data-choice-scene]') || inPinnedScene(element) || element.getBoundingClientRect().bottom < 0) return;
          const card = element.classList.contains('evidence');
          gsap.fromTo(element, {
            opacity: 0, y: card ? 36 : 40, x: card ? 42 : 0,
            rotation: card ? 3 : 0, scale: card ? 0.94 : 1,
          }, {
            opacity: 1, y: 0, x: 0, rotation: 0, scale: 1,
            duration: card ? 0.85 : 0.7, ease: 'power3.out',
            scrollTrigger: {
              trigger: element, start: 'top 78%',
              toggleActions: 'play none none reverse', fastScrollEnd: 1800,
            },
          });
        });

        gsap.fromTo('.reliance', { '--reliance-progress': 0.08 }, {
          '--reliance-progress': 0.88, ease: 'none',
          scrollTrigger: { trigger: '.reliance', start: 'top 85%', end: 'top 32%', scrub: 0.35, invalidateOnRefresh: true },
        });
        gsap.fromTo('#weeks-later', { backgroundColor: '#f5f5f5' }, {
          backgroundColor: '#e9e9e9', ease: 'none',
          scrollTrigger: { trigger: '#weeks-later', start: 'top 65%', end: 'bottom 80%', scrub: true },
        });

        if (page.current.querySelector('.hero').getBoundingClientRect().bottom > 0) {
          gsap.fromTo('.hero__headline-line', { opacity: 0, y: 36, rotation: 1 }, {
            opacity: 1, y: 0, rotation: 0, duration: 1,
            stagger: 0.16, ease: 'power3.out',
          });
          gsap.fromTo('.scroll-cue__arrow', { y: -3 }, {
            y: 5, duration: 1.2, ease: 'sine.inOut', repeat: -1, yoyo: true,
            scrollTrigger: { trigger: '.hero', start: 'top bottom', end: 'bottom top', toggleActions: 'play pause play pause' },
          });
        }

        if (pinComparison) {
          const outgoing = stage.querySelectorAll('.message--jordan');
          const timeline = gsap.timeline({
            scrollTrigger: {
              trigger: stage, start: 'top 8%', end: '+=1100',
              pin: true, scrub: 0.65, anticipatePin: 1, invalidateOnRefresh: true,
            },
          });
          timeline
            .add(bubbleEntrance(outgoing[0]), 0)
            .add(bubbleEntrance(outgoing[1]), 0.12)
            .add(bubbleEntrance(stage.querySelector('.comparison-reply--ai')), 0.85)
            .fromTo('.comparison-observation--ai', { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.4 }, 2.1)
            .add(bubbleEntrance(stage.querySelector('.comparison-reply--friend')), 2.7)
            .fromTo('.comparison-observation--friend', { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.4 }, 4)
            .fromTo('.comparison-conclusion', { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.5 }, 4.5)
            .fromTo(stage.querySelector('.evidence'), { opacity: 0, y: 30, rotation: 3 }, {
              opacity: 1, y: 0, rotation: 0, duration: 0.5,
            }, 4.5);
        }
      });
    }, page);

    let mounted = true;
    document.fonts.ready.then(() => { if (mounted) ScrollTrigger.refresh(); });
    return () => { mounted = false; media.revert(); context.revert(); };
  }, [page, paused]);
}
