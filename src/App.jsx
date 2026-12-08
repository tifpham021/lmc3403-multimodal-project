import { useLayoutEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import useStoryMotion, { bubbleEntrance } from './useStoryMotion';
import jordanPortrait from './assets/jordan.png';
import { ResponseMoment, QuietRoomMoment, PassingWeeks } from './StoryMoments';
import { researchSources } from './researchSources';
import { literatureReferences } from './literatureReferences';
import ButtonPortrait from './ButtonPortrait';

function Message({ speaker = 'JORDAN', time, children, tone = 'neutral', className = '', reveal = true }) {
  return (
    <div className={`message message--${tone} ${className}`} data-speaker={speaker.startsWith('JORDAN') ? 'jordan' : 'reply'} data-person={speaker.startsWith('JORDAN') ? 'jordan' : speaker === 'MAYA' ? 'maya' : 'ai'} data-reveal={reveal ? '' : undefined}>
      <p className="message__meta">{speaker} <span aria-hidden="true">·</span> {time}</p>
      {!speaker.startsWith('JORDAN') && <span className="typing-indicator" aria-hidden="true"><span /><span /><span /></span>}
      <p className="message__text">{children}</p>
    </div>
  );
}

function Timestamp({ children }) {
  return <p className="timestamp">{children}</p>;
}

function Evidence({ source, tone = 'plain', research = false }) {
  const { author, year, finding, limitation, title, url } = researchSources[source];
  return (
    <aside className={`evidence evidence--${tone}`} data-reveal="" aria-label={`${research ? 'Research' : 'Evidence'} note: ${author}`}>
      <p className="evidence__label">{research ? 'Research note' : 'Evidence note'}</p>
      <p className="evidence__author">{author} <span>({year})</span></p>
      <p className="evidence__finding">{finding}</p>
      <p className="evidence__limitation">{limitation}</p>
      <p className="evidence__source"><a href={url} target="_blank" rel="noreferrer" aria-label={`Read ${title}`}>Read study <span aria-hidden="true">↗</span></a></p>
    </aside>
  );
}

function ReferenceList({ references }) {
  return <ol className="reference-list">{references.map((study) => <li key={study.url}>
    <p>{study.authors} ({study.year}). {study.title}{study.terminal || '.'} {study.prefix}<em>{study.publication}</em>{study.details} <a href={study.url} target="_blank" rel="noreferrer">{study.url}</a></p>
  </li>)}</ol>;
}

function ChoiceGroup({ label, options, value, onChange, showPortraits = true }) {
  return (
    <div className="choices" role="group" aria-label={label}>
      {options.map((option) => {
        const channel = ['Talk to someone', 'Reach out to a friend', 'Support human connection'].includes(option) ? 'maya' : 'ai';
        return <button type="button" key={option} data-channel={channel} aria-pressed={value === option} onClick={() => onChange(option)}>{option}{showPortraits ? <ButtonPortrait channel={channel} selected={value === option} /> : value === option && <span aria-hidden="true">✓</span>}</button>;
      })}
    </div>
  );
}

const OPENING_OPTIONS = ['Talk to someone', 'Open an AI companion'];
const WEEK_ONE_OPTIONS = ['Keep chatting', 'Reach out to a friend'];

function useSceneMessages(scene, paused, revision) {
  useLayoutEffect(() => {
    const media = gsap.matchMedia();
    const context = gsap.context(() => {
      if (paused) return;
      media.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.utils.toArray('.message').forEach((message) => {
          bubbleEntrance(message, {
            scrollTrigger: {
              trigger: message, start: 'top 80%',
              toggleActions: 'play none restart reverse', fastScrollEnd: 1800,
            },
          });
        });
      });
    }, scene);
    return () => { media.revert(); context.revert(); };
  }, [scene, revision, paused]);
}

function OpeningScene({ choice, paused, replaying, onChoose, initialChoice }) {
  const scene = useRef(null);
  const person = choice === OPENING_OPTIONS[0];
  useSceneMessages(scene, paused, choice);

  return (
    <section ref={scene} id="opening-scene" data-choice-scene="" className={`opening-scene${person ? ' opening-scene--person' : ''}`} aria-labelledby="opening-scene-title">
      <div className="story-track">
        <p className="opening-scene__eyebrow">{replaying ? 'Another way the evening could begin' : 'One evening. Two possible beginnings.'}</p>
        <h2 id="opening-scene-title" tabIndex={-1}>{choice ? (person ? 'A message to Maya.' : 'A reply in the quiet.') : 'How does Jordan’s evening begin?'}</h2>
        {!choice ? (
          <>
            <p className="opening-scene__intro">Choose a short opening to explore. Both lead into the same five-week story.</p>
            <ChoiceGroup label="Choose Jordan’s opening scene" options={OPENING_OPTIONS} value="" onChange={onChoose} />
          </>
        ) : (
          <>
            <p className="opening-scene__intro">{person ? 'Jordan opens Maya’s chat. His thumb hovers over the keyboard.' : 'Jordan opens an AI companion. There’s no need to wonder whether someone is awake.'}</p>
            <Timestamp>Day 1 <span aria-hidden="true">·</span> {person ? '9:02 PM' : '11:46 PM'}</Timestamp>
            {person && <p className="opening-scene__draft"><span className="draft-label">An unsent draft</span><s>Hey… never mind.</s><span>He deletes it. Takes a breath. Tries again.</span></p>}
            <ResponseMoment human={person} paused={paused} />
            {!person && <QuietRoomMoment paused={paused} />}
            <div className="opening-scene__merge">
              {person && <p>They exchange a few messages before Maya heads to bed. At 11:46 PM, the room is quiet again, and Jordan opens an AI companion, too.</p>}
              <p className="opening-scene__shared-note">Later that night · Jordan + the AI companion · 11:47 PM</p>
              <a className="story-action" href="#first-contact">Continue Jordan’s story <span aria-hidden="true">↓</span></a>
              {replaying && <a className="opening-scene__return" href="#ending-reflection">Return to your reflection <span aria-hidden="true">↗</span></a>}
            </div>
            {replaying && <p className="opening-scene__original">Your first choice: “{initialChoice}.”</p>}
          </>
        )}
      </div>
    </section>
  );
}

function WeekOneChoice({ choice, paused, onChoose }) {
  const scene = useRef(null);
  const reachingOut = choice === WEEK_ONE_OPTIONS[1];
  useSceneMessages(scene, paused, choice);

  return (
    <section ref={scene} id="week-one-choice" data-choice-scene="" className="turning-point" aria-label="Week one: a new message from Maya">
      <div className="story-track">
        <Timestamp>Week 1 <span aria-hidden="true">·</span> 9:32 PM</Timestamp>
        <p className="scene-intro">While Jordan is chatting with the AI, a new message arrives from Maya.</p>
        <div className="thread">
          <Message speaker="MAYA" time="9:30 PM" tone="friend">Hey! How has your week been? Want to catch up?</Message>
        </div>
        <p className="narrative turning-point__prompt">Two chats are open. What does Jordan do next?</p>
        <ChoiceGroup label="What would you do next?" options={WEEK_ONE_OPTIONS} value={choice} onChange={onChoose} />
        <p className="choice-note" aria-live="polite">{choice ? `You chose “${choice}.” Here’s what happens next.` : 'Choose Jordan’s next move to see the conversation.'}</p>

        {choice && (
          <div id="turning-result" className={`choice-result${reachingOut ? ' choice-result--friend' : ''}`} aria-labelledby="turning-result-title">
            <p className="conversation-label">{reachingOut ? 'Jordan + Maya' : 'Jordan + the AI companion'}</p>
            <h3 id="turning-result-title" tabIndex={-1}>{reachingOut ? 'He answers Maya.' : 'He stays in the AI chat.'}</h3>
            <div className="thread">
              <Message speaker={reachingOut ? 'JORDAN → MAYA' : 'JORDAN → AI'} time="9:32 PM" tone="lavender" className="message--jordan">
                {reachingOut ? 'I’d like that. It’s been a strange week. Are you free for a call?' : 'Maya messaged, but I don’t know what to say.'}
              </Message>
              <Message speaker={reachingOut ? 'MAYA' : 'AI'} time={reachingOut ? '9:36 PM' : '9:32 PM'} tone={reachingOut ? 'friend' : 'blush'}>
                {reachingOut ? 'I can call after dinner. How does 10 sound? I have a few stories for you, too.' : 'What’s making it hard to reply to her?'}
              </Message>
            </div>
            <p className="narrative choice-result__outcome">{reachingOut ? 'They talk that night. Jordan hears about Maya’s week, too. For this evening, the AI chat closes.' : 'Jordan writes a little more to the AI. Maya’s message stays unanswered tonight.'}</p>
          </div>
        )}

        <div className="chapter-transition">
          <p className="chapter-transition__time">Three weeks pass</p>
          <PassingWeeks paused={paused} />
          <p>{choice ? (reachingOut ? 'Jordan and Maya exchange a few more messages over the next three weeks. On quiet evenings when she’s busy, he also keeps turning to the AI companion.' : 'Maya reaches out again. They exchange a few texts over the next three weeks, but Jordan’s longer conversations increasingly happen in the AI chat.') : 'Over the next three weeks, Jordan and Maya stay in touch. The AI chat also becomes part of his evening routine.'}</p>
          <p className="chapter-transition__next">Next: Week 4 · An evening in the AI chat <span aria-hidden="true">↓</span></p>
        </div>
      </div>
    </section>
  );
}

export default function App() {
  const page = useRef(null);
  const [openingChoice, setOpeningChoice] = useState('');
  const [initialChoice, setInitialChoice] = useState('');
  const [openedChoices, setOpenedChoices] = useState([]);
  const [replaying, setReplaying] = useState(false);
  const [sceneVisit, setSceneVisit] = useState(0);
  const [navigation, setNavigation] = useState(null);
  const [turningChoice, setTurningChoice] = useState('');
  const [reflection, setReflection] = useState('');
  const [motionPaused, setMotionPaused] = useState(false);

  useStoryMotion(page, motionPaused);

  function chooseOpening(choice, target = 'opening-scene', replay = false) {
    setInitialChoice((first) => first || choice);
    setOpeningChoice(choice);
    setOpenedChoices((opened) => opened.includes(choice) ? opened : [...opened, choice]);
    setReplaying(replay);
    setSceneVisit((visit) => visit + 1);
    setNavigation((previous) => ({ target, focusId: target === 'opening-scene' ? 'opening-scene-title' : 'jordan-heading', visit: (previous?.visit || 0) + 1 }));
  }

  function chooseWeekOne(choice) {
    setTurningChoice(choice);
    setNavigation((previous) => ({ target: 'turning-result', focusId: 'turning-result-title', visit: (previous?.visit || 0) + 1 }));
  }

  useLayoutEffect(() => {
    if (!navigation) return;
    // Wait for the new scene's layout effects (including Strict Mode's replay)
    // before measuring. Chapter changes jump directly to their destination;
    // the reader should not travel through the entire story to replay a scene.
    const frame = requestAnimationFrame(() => {
      ScrollTrigger.refresh();
      const target = document.getElementById(navigation.focusId);
      const destination = document.getElementById(navigation.target);
      target?.focus({ preventScroll: true });
      destination?.scrollIntoView({ behavior: 'instant', block: 'start' });
      window.history.replaceState(null, '', `#${navigation.target}`);
    });
    return () => cancelAnimationFrame(frame);
  }, [navigation]);

  const alternateChoice = initialChoice === OPENING_OPTIONS[0] ? OPENING_OPTIONS[1] : OPENING_OPTIONS[0];

  return (
    <div ref={page} className={`story-page${motionPaused ? ' motion-paused' : ''}`}>
      <a className="skip-link" href="#meet-jordan">Skip to the story</a>
      <div className="reading-progress" aria-hidden="true"><div className="reading-progress__fill" /></div>
      <section className="hero" aria-labelledby="opening-question">
        <header className="site-header">
          <a href="#opening-question" className="site-title">Can AI make us feel less alone?</a>
          <p>Jordan, 24 <span aria-hidden="true">·</span> A fictional story</p>
        </header>
        <div className="hero__content">
          <h1 id="opening-question"><span className="hero__headline-line">When you’re feeling lonely,</span><span className="hero__headline-line">who do you turn to?</span></h1>
          <ChoiceGroup label="Who would you turn to?" options={OPENING_OPTIONS} value={openingChoice} onChange={(choice) => chooseOpening(choice, 'meet-jordan')} />
          <p className="choice-note" aria-live="polite">{openingChoice ? `You chose “${openingChoice}.” Meet Jordan, then explore this beginning.` : 'Choose a beginning · Both paths reconnect to the same story'}</p>
          <p className="hero__introduction">One person. Five weeks.<br />A conversation that starts to fill the silence.</p>
          <a className="scroll-cue" href="#meet-jordan"><span className="scroll-cue__arrow" aria-hidden="true">↓</span> Meet Jordan</a>
        </div>
      </section>
      <main id="story">
        <section id="meet-jordan" className="character-intro" aria-labelledby="jordan-heading">
          <div className="character-intro__layout">
            <div className="character-portrait">
              <div className="character-portrait__halo">
                <span className="character-portrait__orbit" aria-hidden="true" />
                <img className="character-portrait__image" src={jordanPortrait} width="512" height="512" alt="Jordan, illustrated with brown hair and a rust-colored shirt" />
              </div>
              <div className="character-portrait__label character-portrait__unread" aria-hidden="true">
                <span className="unread-dot" />
                <span><strong>Group chat</strong><small>Still unopened</small></span>
              </div>
              <div className="character-portrait__label character-portrait__name" aria-hidden="true">
                <strong>Jordan</strong><span>24 years old</span>
              </div>
            </div>
            <div className="character-intro__copy">
              <p className="character-intro__eyebrow">Before the conversation</p>
              <h2 id="jordan-heading" tabIndex={-1}>Meet <span>Jordan.</span></h2>
              <p className="character-intro__lead">24 years old.<br />An ordinary evening that feels a little too quiet.</p>
              <p className="character-intro__description">His friends are only a message away. Tonight, though, he isn’t sure how to start.</p>
              <p className="character-intro__fiction">A fictional person. A familiar feeling.</p>
              <a className="character-intro__next" data-channel={openingChoice === OPENING_OPTIONS[0] ? 'maya' : openingChoice ? 'ai' : undefined} href="#opening-scene">{openingChoice === OPENING_OPTIONS[0] ? 'Watch Jordan reach out to Maya' : openingChoice ? 'Watch Jordan open the AI chat' : 'Choose how his evening begins'} {openingChoice ? <ButtonPortrait channel={openingChoice === OPENING_OPTIONS[0] ? 'maya' : 'ai'} /> : <span aria-hidden="true">↓</span>}</a>
            </div>
          </div>
        </section>
        <OpeningScene key={sceneVisit} choice={openingChoice} paused={motionPaused} replaying={replaying} onChoose={chooseOpening} initialChoice={initialChoice} />
        <section id="first-contact" className="first-contact" aria-label="Day one: the first conversation">
          <div className="story-track">
            <Timestamp>Day 1 <span aria-hidden="true">·</span> 11:47 PM</Timestamp>
            <p className="conversation-label">Jordan + the AI companion</p>
            <p className="scene-intro">{openingChoice === OPENING_OPTIONS[0] ? 'Maya has signed off for the night. Jordan turns to the AI chat and explains how he’s feeling.' : openingChoice ? 'Jordan stays in the AI chat and begins to say what’s really on his mind.' : 'The room is quiet. Jordan opens an AI companion.'}</p>
            <div className="thread">
              <Message speaker="JORDAN → AI" time="11:47 PM" className="message--jordan">{openingChoice === OPENING_OPTIONS[0] ? 'I reached out to Maya earlier. It helped, but I’m still feeling alone tonight.' : 'It’s been a quiet day. I’m feeling a little alone tonight.'}</Message>
              <Message speaker="AI" time="11:47 PM" tone="ai">I’m here. Want to tell me what happened?</Message>
            </div>
            <p className="narrative first-contact__bridge" data-reveal="">A short check-in becomes a longer conversation.</p>
          </div>
        </section>
        <section className="early-days" aria-label="Day one into week one: feeling heard">
          <div className="story-layout early-days__scene">
            <div>
              <Timestamp>After midnight <span aria-hidden="true">·</span> 12:08 AM</Timestamp>
              <p className="conversation-label">Still in the AI chat</p>
              <div className="thread thread--warm">
                <Message time="12:08 AM" tone="lavender" className="message--jordan">Saying it out loud helps. I feel a little less alone.</Message>
                <Message speaker="AI" time="12:08 AM" tone="blush">I’m glad you told me. What would help tonight?</Message>
              </div>
            </div>
            <Evidence source="loneliness" tone="yellow" />
          </div>
          <div className="story-layout early-days__scene">
            <div>
              <Timestamp>Week 1 <span aria-hidden="true">·</span> 9:14 PM</Timestamp>
              <p className="conversation-label">Jordan + the AI companion</p>
              <div className="thread thread--warm">
                <Message time="9:14 PM" tone="lavender" className="message--jordan">I’ve started looking forward to these check-ins.</Message>
                <Message speaker="AI" time="9:14 PM" tone="blush">How did today go?</Message>
              </div>
            </div>
            <Evidence source="support" tone="lavender" />
          </div>
          <div className="story-track"><p className="narrative early-days__bridge" data-reveal="">For Jordan, being heard begins to feel like company.</p></div>
        </section>
        <WeekOneChoice choice={turningChoice} paused={motionPaused} onChoose={chooseWeekOne} />
        <section id="weeks-later" className="weeks-later" aria-labelledby="weeks-later-title">
          <div className="story-track weeks-later__introduction">
            <p className="conversation-label">Week 4 · Jordan + the AI companion</p>
            <h2 id="weeks-later-title">Back in the AI chat.</h2>
            <p>Jordan and Maya have planned a call tonight. At 10:41 PM, he hasn’t dialed. He opens the AI chat first.</p>
          </div>
          <div className="story-layout">
            <div>
              <Timestamp>Week 4 <span aria-hidden="true">·</span> 10:41 PM</Timestamp>
              <div className="thread">
                <Message speaker="JORDAN → AI" time="10:41 PM" className="message--jordan">Are you there?</Message>
                <Message speaker="AI" time="10:41 PM" tone="dark">I’m here. What’s on your mind?</Message>
              </div>
            </div>
            <Evidence source="attachment" />
          </div>
          <div className="story-layout weeks-later__second">
            <div>
              <Timestamp>Week 4 <span aria-hidden="true">·</span> 11:16 PM, the same night</Timestamp>
              <div className="thread thread--clustered">
                <Message speaker="JORDAN → AI" time="11:16 PM" tone="muted" className="message--jordan">I never made that call to Maya. It felt easier to stay here.</Message>
                <Message speaker="JORDAN → AI" time="11:18 PM" tone="muted" className="message--jordan">Why do I feel anxious when I can’t open this chat?</Message>
              </div>
            </div>
            <Evidence source="dependence" />
          </div>
          <div className="story-track">
            <div id="attachment-shift" className="reliance" aria-label="Illustrative change in Jordan’s reliance">
              <p className="reliance__title">Attachment / dependence <span aria-hidden="true">·</span> Illustrative, not a score</p>
              <div className="reliance__bar" aria-hidden="true"><span className="reliance-fill" /></div>
              <div className="reliance__labels"><span>Occasional check-in</span><span>Frequent reliance</span></div>
              <p>The chat is taking up more of Jordan’s evenings.</p>
            </div>
          </div>
        </section>
        <section id="two-conversations" className="two-conversations" aria-label="Week five: two conversations">
          <div className="story-track comparison-intro">
            <Timestamp>Week 5 <span aria-hidden="true">·</span> 6:02 PM</Timestamp>
            <p className="scene-intro">A week later, Jordan wants to make more room for Maya again. He sends the same message to her and the AI companion.</p>
            <div className="thread"><Message time="6:02 PM" className="message--jordan">Maybe I can reach out again.</Message></div>
          </div>
          <div className="comparison-stage">
            <div className="comparison-grid">
              <article className="comparison-column comparison-column--ai" aria-labelledby="ai-conversation-title">
                <header className="comparison-channel">
                  <span className="comparison-channel__avatar" aria-hidden="true">✦</span>
                  <div><h2 id="ai-conversation-title">To the AI companion</h2><p>Available on demand</p></div>
                </header>
                <Message time="6:03 PM" className="message--jordan" reveal={false}>Rough day. Do you have a minute?</Message>
                <Message speaker="AI" time="6:03 PM" tone="ai" className="comparison-reply--ai" reveal={false}>I’m here whenever you want to talk.</Message>
                <p className="comparison-observation comparison-observation--ai"><span className="comparison-observation__timing">An immediate reply</span>Always available when Jordan opens the chat.</p>
              </article>
              <article className="comparison-column comparison-column--friend" aria-labelledby="maya-conversation-title">
                <header className="comparison-channel">
                  <span className="comparison-channel__avatar" aria-hidden="true">M</span>
                  <div><h2 id="maya-conversation-title">To Maya, a friend</h2><p>A person with a day of her own</p></div>
                </header>
                <Message time="6:03 PM" className="message--jordan" reveal={false}>Rough day. Do you have a minute?</Message>
                <Message speaker="MAYA" time="6:19 PM" tone="friend" className="comparison-reply--friend" reveal={false}>Just got home—rough day here too. Want to walk and swap stories at 6:30?</Message>
                <p className="comparison-observation comparison-observation--friend"><span className="comparison-observation__timing">A reply 16 minutes later</span>A shared life. Space for both people.</p>
              </article>
            </div>
            <div className="comparison-footer">
              <p className="comparison-conclusion">Both replies matter to Jordan. They offer different things.</p>
              <Evidence source="comparison" research />
            </div>
          </div>
        </section>
        <section className="ending" aria-labelledby="final-question">
          <div className="story-track">
            <Timestamp>Week 5 <span aria-hidden="true">·</span> 6:24 PM</Timestamp>
            <div className="thread ending__thread">
              <Message speaker="JORDAN → AI" time="6:24 PM" className="message--jordan">Thanks for listening. I’m going to meet Maya now.</Message>
              <Message speaker="JORDAN → MAYA" time="6:25 PM" className="message--jordan">On my way. Want to tell me about your day, too?</Message>
            </div>
            <p className="narrative ending__narrative" data-reveal="">Jordan keeps the chat, but makes room for people, too.<br />Tonight, the phone goes away for a walk.</p>
          </div>
          <div id="ending-reflection" className="reflection">
            <hr className="reflection__divider" />
            <h2 id="final-question" data-reveal="">What role should AI play in our relationships?</h2>
            <ChoiceGroup label="Your reflection on AI and relationships" options={['Support human connection', 'Replace human connection']} value={reflection} onChange={setReflection} showPortraits={false} />
            <p className="choice-note" aria-live="polite">{reflection ? `Your reflection: “${reflection}.” There is no right or wrong ending.` : 'Reflection only · No right/wrong ending'}</p>
            <div className="alternate-opening" aria-labelledby="alternate-opening-title" data-reveal="">
              <p className="alternate-opening__eyebrow">One evening. Another possibility.</p>
              <h3 id="alternate-opening-title">{openedChoices.length === 2 ? 'You’ve opened both beginnings.' : initialChoice ? 'What if you’d chosen differently?' : 'Explore a different beginning.'}</h3>
              <p>{openedChoices.length === 2 ? 'The same need for connection. Two different ways to begin. What felt different to you?' : initialChoice ? `You first chose “${initialChoice}.” Step back into that evening and try the other path.` : 'Choose an opening scene to see how Jordan’s evening could start, then return here to reflect.'}</p>
              {initialChoice && openedChoices.length < 2 ? (
                <button type="button" className={`story-action story-action--${alternateChoice === OPENING_OPTIONS[0] ? 'maya' : 'ai'}`} onClick={() => chooseOpening(alternateChoice, 'opening-scene', true)}>Try the other beginning: {alternateChoice} <ButtonPortrait channel={alternateChoice === OPENING_OPTIONS[0] ? 'maya' : 'ai'} /></button>
              ) : (
                <div className="alternate-opening__actions">
                  <button type="button" className="story-action story-action--maya" onClick={() => chooseOpening(OPENING_OPTIONS[0], 'opening-scene', true)}>{initialChoice ? 'Revisit talking to Maya' : OPENING_OPTIONS[0]} <ButtonPortrait channel="maya" /></button>
                  <button type="button" className="story-action story-action--ai" onClick={() => chooseOpening(OPENING_OPTIONS[1], 'opening-scene', true)}>{initialChoice ? 'Revisit the AI companion' : OPENING_OPTIONS[1]} <ButtonPortrait channel="ai" /></button>
                </div>
              )}
            </div>
            <p className="fiction-note">A fictional young adult’s story, not a prediction of everyone’s experience.</p>
            <details className="story-sources" onToggle={() => ScrollTrigger.refresh()}>
              <summary>Research behind the story</summary>
              <h3>Sources from our literature review</h3>
              <ReferenceList references={literatureReferences} />
            </details>
          </div>
        </section>
      </main>
      <footer className="site-footer">
        <a className="footer-back" href="#opening-question">Back to the beginning <span aria-hidden="true">↑</span></a>
        <button type="button" className="motion-toggle" aria-pressed={motionPaused} onClick={() => setMotionPaused((paused) => !paused)}>{motionPaused ? 'Enable scroll effects' : 'Pause scroll effects'}</button>
        <p className="icon-credit"><a href="https://www.flaticon.com/free-icons/young-man" title="young-man icons" target="_blank" rel="noreferrer">Young-man icons created by Magnific - Flaticon</a><br /><a href="https://www.flaticon.com/free-icon/woman_11107554" target="_blank" rel="noreferrer">Woman icon by Magnific - Flaticon</a> · <a href="https://www.flaticon.com/free-icon/robot-mask_1079285" target="_blank" rel="noreferrer">Robot mask icon by Magnific - Flaticon</a></p>
      </footer>
    </div>
  );
}
