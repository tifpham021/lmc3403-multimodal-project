# LMC 3403 — Can AI make us feel less alone?

A React + Vite scrollytelling implementation of the open Figma design, **“Jordan — Can AI make us feel less alone?”** The layout, dialogue, muted chat bubbles, evidence cards, and story sequence were recreated by inspecting the design in the browser.

## Run locally

Requires Node.js 20.19+ or 22.12+.

```sh
npm install
npm run dev
```

Open the local URL printed by Vite.

```sh
npm run build
npm run preview
```

The production build is generated in `dist/`. Relative asset paths support serving it from a repository subdirectory. Deploy the build output, not the source files.

## Editing the story

- `src/App.jsx`: dialogue, scene order, evidence cards, and reflection choices.
- `src/useStoryMotion.js`: scroll triggers, chat entrances, typing dots, and the comparison timeline.
- `src/StoryMoments.jsx` and `src/storyMoments.css`: animated reply paths, Maya’s clock, Jordan’s warming room, and the calendar transition.
- `src/styles.css`: colors, responsive layouts, spacing, and typography.
- Inter fonts are served locally through `@fontsource/inter`.
- The opening character chapter introduces Jordan using the user's chosen illustration, served locally from `src/assets/jordan.png`. Its portrait, labels, and introduction animate into view before the first conversation.

ScrollTrigger brings Jordan’s messages in from the right and replies in from the left with a soft pop. Incoming replies briefly show animated typing dots before the text appears. Evidence cards slide and settle into place. Entrances replay when readers scroll back above them, and fast scrolling completes the animation so content is not left hidden. The illustrative reliance bar advances and the week-four background subtly darkens. On wide screens where the scene fits vertically, the two-conversation scene pins while messages, replies, and observations appear in sequence. Small screens use a flowing single-column comparison with individual message entrances. The story remains readable without animations.

The operating system’s reduced-motion preference disables scroll animations and pinning. The page footer also lets readers pause scroll effects. Choices use local component state and do not send data or use a live AI service.

The opening scenes use illustrated moments instead of repeating large message boxes. An outgoing violet signal and a pink return path show the AI’s immediate response; Maya’s clock advances from 9:02 PM to 11:32 PM before her reply appears. Both clock hands rotate around the shared SVG hub, with the minute hand completing two and a half turns and the hour hand advancing 75 degrees. Expand “Read the conversation” for the complete dialogue. A dim-room illustration warms around Jordan as the AI response helps the silence feel smaller. A tear-off calendar moves from Week 1 to Week 4 with three paper sheets. Each sheet peels free from the fixed rings for 0.35 seconds, develops a torn top edge, then drifts diagonally downward for 0.65 seconds before fading. The tear travels across the perforation in three stages, leaving a paper stub on the rings. Sheets alternate falling left and right, staying facing the reader throughout the movement. A 0.45-second pause separates sheets, and the calendar holds on Week 4 for 2.5 seconds before repeating while visible. A Replay calendar button restarts the sequence; scrolling away pauses it. Paused or reduced motion shows the final Week 4 page. These are local SVG/CSS illustrations using the existing Jordan asset, with static completed states when motion is paused or reduced.

The attachment bar fills from 8% to 88% as its own card moves from the lower to the upper part of the viewport. Its violet-to-coral fill is intentionally illustrative, not a measurement or diagnostic score. The animation reverses when scrolling upward; the complete static illustration is used with motion disabled.

The week-five comparison separates the simultaneous chats into lavender and sage-green panels, continuing the colors of the opening scenes. Channel headers, avatars, matching reply colors, and explicit response times identify AI and Maya without relying on color alone. The panels sit side by side on desktop and stack on mobile.

The comparison’s conclusion sits above a full-width research strip, with the author, finding, study limitation, and source link arranged horizontally on desktop and stacked on mobile.

Typing dots remain in the main chat bubbles and appear inside both illustrated opening replies before their text is revealed. Paused or reduced motion shows the completed reply immediately.

## Opening paths and replay

The opening buttons select different short scenes after Jordan’s introduction:

- **Talk to someone:** Jordan hesitates over a draft, sends a message to Maya at 9:02 PM, and receives a reply two and a half hours later at 11:32 PM. They exchange a few messages before she heads to bed. Jordan also tries an AI companion at 11:46 PM.
- **Open an AI companion:** Jordan sends a message at 11:46 PM and receives an immediate response.

Both openings merge into the same main story at 11:47 PM. Readers who skip the hero buttons can choose a path after the character introduction. At the ending, an alternate-opening card remembers the original choice and offers the other path. Once both have been opened, either can be revisited. Replayed scenes include a direct return link to the final reflection, and the reflection response is preserved while switching paths. Reloading the page starts a fresh reading.

## Week-one choice and story continuity

At 9:30 PM in week one, Maya sends a new invitation to catch up while Jordan is using the AI chat. The 9:32 PM choice changes the next exchange:

- **Reach out to a friend:** Jordan replies to Maya, arranges a call, and talks with her that evening. A transition explains that they keep in touch over the following three weeks and Jordan also uses AI on other evenings.
- **Keep chatting:** Jordan continues with AI and leaves Maya’s message unanswered that night. The transition explains that they exchange texts later, while more of his longer conversations happen with AI.

Week four begins with an explicit “Back in the AI chat” heading and a new planned call with Maya. Missing that later call does not contradict a completed call in week one. Conversation labels, recipients, and time transitions identify which chat is being shown. The opening with Maya also changes the 11:47 PM dialogue so Jordan acknowledges their earlier exchange, and the after-midnight scene is labeled accordingly.

The final reflection choices remain reflective responses. Scene changes refresh scroll measurements, and selected scene headings receive keyboard focus after navigation. Replaying an opening preserves the separate week-one choice and the final reflection.

## Research sources

The five research cards draw only on the team’s paper, with publication years, short paraphrases, study limitations, and DOI links. The ending includes all seven complete references from the team’s supplied literature-review PDF; every in-story note uses only those seven sources. Full author names, journal details, and DOI links are preserved. Card summaries are centralized in `src/researchSources.js`, and the complete bibliography is in `src/literatureReferences.js`. Jordan’s fictional experience illustrates the topic; it is not a measured outcome from these studies.

- De Freitas et al. (2026), *AI Companions Reduce Loneliness*, Journal of Consumer Research. Published online in 2025; final journal issue in 2026. https://doi.org/10.1093/jcr/ucaf040
- Maples et al. (2024), *Loneliness and suicide mitigation for students using GPT3-enabled chatbots*, npj Mental Health Research. The card concerns self-reported companionship, not clinical efficacy. https://doi.org/10.1038/s44184-023-00047-6
- Skjuve et al. (2021), *My Chatbot Companion – a Study of Human-Chatbot Relationships*, International Journal of Human-Computer Studies. https://doi.org/10.1016/j.ijhcs.2021.102601

The design’s implementation annotations (for example, “messages reveal on scroll”) are implemented as behavior rather than displayed as story content. The original visual reference is an editable wireframe, so mobile layouts and interactive selected states are adaptations.

## Illustration credit

Jordan uses [Man icon #11107584](https://www.flaticon.com/free-icon/man_11107584), selected by the user and downloaded as a 512 × 512 PNG under the free Flaticon license with attribution. Required attribution is included in the site footer: [Young-man icons created by Magnific - Flaticon](https://www.flaticon.com/free-icons/young-man).

Human and AI buttons use the user's selected [Woman icon #11107554](https://www.flaticon.com/free-icon/woman_11107554) and [Robot mask icon #1079285](https://www.flaticon.com/free-icon/robot-mask_1079285), by Magnific on Flaticon. The original 512 × 512 PNG illustrations are served locally as `src/assets/maya.png` and `src/assets/robot.png`, with credit links in the footer.

Message colors consistently identify the speaker throughout every chapter: neutral for Jordan, purple for AI, and sage green for Maya. Section mood styling does not change that mapping.

Story choices and replay buttons use green for Maya/human outreach and purple for the AI companion, including their hover and selected states.

Choice buttons and story actions use pill shapes with subtle shadows, keeping the Maya/AI color mapping.
