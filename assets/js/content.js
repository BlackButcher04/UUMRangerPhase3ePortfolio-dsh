/*
 * UUM RANGER — PHASE 3 E-PORTFOLIO CONTENT
 * ------------------------------------------------------------
 * This is the single editing point for the website ("backend" content).
 * Edit the text, image paths, severity values and Figma link below.
 * No build step is required: save the file and refresh the page.
 *
 * Quick guide
 * - meta.defaultLayout : "signal" | "field-notes" | "storyboard"
 * - meta.showTemplateNotice : true while demo content is still in place
 * - Image paths are relative to index.html. Put your own images in assets/images/.
 * - endpoint.figmaUrl : paste a Figma prototype share URL. Leave "" for the
 *   placeholder state. The site converts it into a Figma embed automatically.
 * - Bracketed text like [this] marks content that still needs your evidence.
 */

window.PORTFOLIO_CONTENT = {
  meta: {
    title: "UUM Ranger — Phase 3 Usability E-Portfolio",
    description:
      "Usability testing, UX findings and prototype iteration for the UUM Ranger Phase 3 e-portfolio.",
    shortTitle: "UUM Ranger",
    tagline: "Phase 3 · Usability E-Portfolio",
    monogram: "UR",
    author: "[Your Name / Team]",
    course: "[Course code] · [Semester]",
    date: "[Date]",
    defaultLayout: "signal",
    showDesignSwitcher: true,
    showTemplateNotice: true,
    templateNotice:
      "Demo copy and placeholder images — update assets/js/content.js before submission.",
    layouts: [
      { id: "signal", label: "Signal" },
      { id: "field-notes", label: "Field Notes" },
      { id: "storyboard", label: "Storyboard" }
    ]
  },

  navigation: [
    { id: "usability-testing", number: "01", label: "Usability Testing" },
    { id: "ux-findings", number: "02", label: "Findings & Analysis" },
    { id: "prototype-iteration", number: "03", label: "Prototype Iteration" },
    { id: "phase-3-endpoint", number: "04", label: "Phase 3 Endpoint" }
  ],

  hero: {
    eyebrow: "Phase 3 · Usability E-Portfolio",
    title: "UUM Ranger",
    subtitle:
      "A tested and iterated prototype, documented through usability testing with five users.",
    summary:
      "This portfolio records how we planned testing, what we observed, what the evidence told us, and how each finding changed the prototype.",
    primaryCta: { label: "Explore the evidence", href: "#usability-testing" },
    secondaryCta: { label: "Open the prototype", href: "#phase-3-endpoint" },
    image: "assets/images/five-users-testing.svg",
    imageAlt: "Placeholder graphic representing five users testing a prototype",
    imageCaption:
      "Five users testing the prototype — replace with your own session photo.",
    stats: [
      { value: "5", label: "users tested" },
      { value: "3", label: "tasks observed" },
      { value: "3", label: "findings logged" },
      { value: "2", label: "prototype changes" }
    ]
  },

  usabilityTesting: {
    number: "01",
    kicker: "Usability Testing",
    title: "How we tested",
    lede:
      "A structured session with five users, designed to surface real behaviour before the next prototype iteration.",
    objectivesTitle: "Testing objectives",
    participantsTitle: "Participants (users)",
    participantsNote:
      "Five users took part. Keep profiles anonymised and replace the bracketed details.",
    tasksTitle: "Tasks & scenarios",
    objectives: [
      {
        title: "Evaluate task clarity",
        detail:
          "Check whether first-time users can understand and complete the core task without guidance."
      },
      {
        title: "Observe real behaviour",
        detail:
          "Capture where users hesitate, backtrack, misread the interface or ask for help."
      },
      {
        title: "Prioritise improvements",
        detail:
          "Use evidence from the sessions to rank usability problems before revising the prototype."
      }
    ],
    participants: [
      { id: "P1", name: "Participant 1", meta: "[Profile / programme / year]" },
      { id: "P2", name: "Participant 2", meta: "[Profile / programme / year]" },
      { id: "P3", name: "Participant 3", meta: "[Profile / programme / year]" },
      { id: "P4", name: "Participant 4", meta: "[Profile / programme / year]" },
      { id: "P5", name: "Participant 5", meta: "[Profile / programme / year]" }
    ],
    tasksNote:
      "Each scenario should describe a real goal, the starting point and the success criterion.",
    tasks: [
      {
        id: "T1",
        title: "Find and start the core task",
        detail:
          "[Describe the starting screen, the goal and what counts as success for the participant.]"
      },
      {
        id: "T2",
        title: "Complete the main flow",
        detail:
          "[Describe the steps the participant should attempt without guidance or hints.]"
      },
      {
        id: "T3",
        title: "Recover and find help",
        detail:
          "[Describe the error, edge case or support path you want to observe.]"
      }
    ],
    procedureTitle: "Testing procedure",
    procedure: [
      {
        step: "01",
        title: "Brief & consent",
        detail:
          "Explain the purpose, obtain consent and remind users that they are testing the prototype, not themselves."
      },
      {
        step: "02",
        title: "Think-aloud warm-up",
        detail:
          "Ask users to narrate what they notice, expect and try as they work through each task."
      },
      {
        step: "03",
        title: "Task rounds",
        detail:
          "Run each scenario in the same order, observing and recording without interrupting."
      },
      {
        step: "04",
        title: "Debrief",
        detail:
          "Ask follow-up questions about confusion, expectations and the overall experience."
      }
    ],
    mediaTitle: "Screenshots & photos",
    mediaNote:
      "Replace the placeholders with your own testing photos or screenshots.",
    media: [
      {
        src: "assets/images/session-01.svg",
        alt: "Placeholder for a usability testing session photo or screenshot",
        caption: "Session 01 — observe the task, not just the screen."
      },
      {
        src: "assets/images/session-02.svg",
        alt: "Placeholder for a second usability testing session screenshot",
        caption: "Session 02 — capture the moment users pause or backtrack."
      }
    ],
    observationsTitle: "Observation notes",
    observations: [
      { participant: "P1", note: "[What happened? Note the task, moment and behaviour.]" },
      { participant: "P2", note: "[What did this participant expect or try first?]" },
      { participant: "P3", note: "[Where did this participant hesitate or backtrack?]" },
      { participant: "P4", note: "[What worked without extra explanation?]" },
      { participant: "P5", note: "[What would you follow up on in the debrief?]" }
    ],
    observationsNote:
      "Write one concrete observation per participant; keep quotes and interpretations separate."
  },

  findings: {
    number: "02",
    kicker: "UX Findings & Analysis",
    title: "What the evidence told us",
    lede:
      "Observations from the testing sessions were grouped into usability problems, then ranked by their impact on users.",
    keyObservationsTitle: "Key observations",
    keyObservations: [
      {
        tag: "Observation 1",
        title: "[Repeated behaviour across tasks]",
        detail:
          "[What did multiple participants do, and on which task did it happen?]"
      },
      {
        tag: "Observation 2",
        title: "[Mismatch between expectation and interface]",
        detail:
          "[What did users expect to happen, and what did the prototype do instead?]"
      },
      {
        tag: "Observation 3",
        title: "[Friction that slowed completion]",
        detail:
          "[Where did users pause, re-read or recover from an error?]"
      }
    ],
    problemsTitle: "Usability problems",
    problems: [
      {
        id: "F1",
        title: "[Problem 1 — where users struggled]",
        evidence:
          "[Quote or observed moment that shows the issue, with participant and task reference.]",
        severity: "High",
        priority: "P1",
        implication:
          "[What the design should do differently, and why it matters.]"
      },
      {
        id: "F2",
        title: "[Problem 2 — a confusing label or flow]",
        evidence:
          "[Supporting evidence from the testing sessions.]",
        severity: "Medium",
        priority: "P2",
        implication:
          "[Which users are affected and what the next design decision should be.]"
      },
      {
        id: "F3",
        title: "[Problem 3 — a smaller polish issue]",
        evidence:
          "[Supporting evidence from the testing sessions.]",
        severity: "Low",
        priority: "P3",
        implication:
          "[What could improve the experience without changing the main flow.]"
      }
    ],
    implications: {
      title: "UX implications",
      lede: "What these findings mean for the next iteration.",
      points: [
        "[Implication 1 — which users are affected and why it matters.]",
        "[Implication 2 — the design decision this evidence supports.]",
        "[Implication 3 — what to test again after the change.]"
      ]
    }
  },

  iteration: {
    number: "03",
    kicker: "Prototype Iteration",
    title: "From before to after",
    lede:
      "Each change below connects a testing finding to a concrete design decision and its rationale.",
    changes: [
      {
        id: "Change 1",
        title: "[Short name for the first change]",
        before: "[What the prototype did before testing.]",
        finding: "[The finding from section 02 that triggered this change.]",
        change: "[What changed in the revised prototype.]",
        after: "[What the revised prototype does now.]",
        beforeImage: "assets/images/prototype-before-01.svg",
        beforeAlt: "Placeholder for the original prototype screenshot",
        beforeCaption: "Before — replace with the original prototype screenshot",
        afterImage: "assets/images/prototype-after-01.svg",
        afterAlt: "Placeholder for the revised prototype screenshot",
        afterCaption: "After — replace with the revised prototype screenshot",
        rationale:
          "[Explain why this change should resolve the finding, and what evidence supports it.]",
        principle:
          "[Design principle or guideline, e.g. Visibility of system status.]"
      },
      {
        id: "Change 2",
        title: "[Short name for the second change]",
        before: "[What the prototype did before testing.]",
        finding: "[The finding from section 02 that triggered this change.]",
        change: "[What changed in the revised prototype.]",
        after: "[What the revised prototype does now.]",
        beforeImage: "assets/images/prototype-before-02.svg",
        beforeAlt: "Placeholder for the second original prototype screenshot",
        beforeCaption: "Before — replace with the original prototype screenshot",
        afterImage: "assets/images/prototype-after-02.svg",
        afterAlt: "Placeholder for the second revised prototype screenshot",
        afterCaption: "After — replace with the revised prototype screenshot",
        rationale:
          "[Explain why this change should resolve the finding, and what evidence supports it.]",
        principle:
          "[Design principle or guideline used to justify the change.]"
      }
    ],
    reflectionTitle: "What did we learn from our users?",
    reflectionBody:
      "Testing with five users reminded us that [what surprised the team, what changed in your assumptions, and how the evidence shaped the next iteration].",
    reflectionPoints: [
      "[Key lesson 1 — what did the sessions teach you about your users?]",
      "[Key lesson 2 — what would you test differently next time?]"
    ],
    reflectionImage: "assets/images/five-users-testing.svg",
    reflectionImageAlt: "Placeholder for a photo of five users testing the prototype",
    reflectionCaption:
      "Five users testing the prototype — replace with your own testing photo."
  },

  endpoint: {
    number: "04",
    kicker: "Phase 3 Endpoint",
    title: "A tested and iterated prototype",
    lede:
      "The result of five user sessions, evidence-led analysis and a revised prototype.",
    summary:
      "[Write one or two sentences that connect your testing evidence to the final prototype and what it now does better.]",
    checklist: [
      "Usability testing completed with five users",
      "Findings prioritised with supporting evidence",
      "Revision rationale linked to design principles",
      "Tested prototype ready to share"
    ],
    figmaUrl:
      "https://www.figma.com/proto/KdYV4mnrqf0PfNhCQQ2oUO/myPlanner?node-id=0-1&t=TOQMwnwIjkQAd3t4-1",
    figmaTitle: "Embedded Figma prototype",
    figmaNote:
      "The interactive prototype is embedded from Figma. Use the button to open it in a new tab if the embed does not load.",
    figmaFallbackTitle: "Add your Figma prototype link",
    figmaFallbackDetail:
      "Set endpoint.figmaUrl in assets/js/content.js to your Figma prototype URL. The live embed will appear here.",
    figmaCtaLabel: "Open prototype in Figma"
  },

  footer: {
    note: "A static e-portfolio. No database or login required.",
    credit: "UUM Ranger · Phase 3 Usability E-Portfolio"
  }
};
