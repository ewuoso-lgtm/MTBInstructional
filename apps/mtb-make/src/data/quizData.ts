export type QuizQuestion = {
  question: string
  answers: [string, string, string, string]
  correct: number
  time: 20 | 30
  explanation: string
}

export type QuizRound = {
  title: string
  subtitle: string
  color: string
  icon: string
  objectives?: string[]
  questions: QuizQuestion[]
}

export const quizRounds: QuizRound[] = [
  {
    title: 'Five Modes of Communication',
    subtitle: 'Linguistic, visual, aural, spatial & gestural',
    color: '#5d50ce',
    icon: '🗣️',
    objectives: [
      'Define the linguistic, visual, aural, spatial, and gestural modes in their own words.',
      'Identify which modes are at work in a sample composition, such as a poster, podcast episode, or video.',
      'Explain how combining modes changes the meaning a message can carry.',
      'Compare what each mode makes easy and difficult to communicate.',
      'Select a mode or combination of modes for a specific communication goal and justify the choice.',
    ],
    questions: [
      { question: 'Which mode covers word choice, grammar, and sentence structure?', answers: ['Aural', 'Spatial', 'Linguistic', 'Gestural'], correct: 2, time: 20, explanation: 'Linguistic mode is about words: vocabulary, grammar, and structure, in writing or speech.' },
      { question: 'Background music and a speaker’s tone of voice are examples of which mode?', answers: ['Aural', 'Visual', 'Spatial', 'Linguistic'], correct: 0, time: 20, explanation: 'Aural mode includes music, sound effects, tone, volume, and silence.' },
      { question: 'Facial expressions, posture, and hand movements belong to which mode?', answers: ['Linguistic', 'Aural', 'Visual', 'Gestural'], correct: 3, time: 20, explanation: 'Gestural mode is meaning made through body movement, expression, and gesture.' },
      { question: 'Layout, white space, and the closeness of elements mainly show which mode?', answers: ['Linguistic', 'Spatial', 'Gestural', 'Aural'], correct: 1, time: 20, explanation: 'Spatial mode concerns how elements are arranged and organized in space.' },
      { question: 'Photographs, illustrations, and color are examples of which mode?', answers: ['Visual', 'Aural', 'Linguistic', 'Spatial'], correct: 0, time: 20, explanation: 'Visual mode covers images, color, and other things we see.' },
      { question: 'A photo essay adds a caption under each image. Which mode do captions add?', answers: ['Aural', 'Gestural', 'Linguistic', 'Spatial'], correct: 2, time: 20, explanation: 'Captions are words, so they add the linguistic mode to the visual one.' },
      { question: 'A video essay combines voiceover, images, and music. What is this called?', answers: ['A monomodal text', 'A multimodal composition', 'A purely linguistic draft', 'A single-channel message'], correct: 1, time: 20, explanation: 'A multimodal composition combines two or more modes to make meaning.' },
      { question: 'Why might a composer use more than one mode?', answers: ['More modes always make a message clearer', 'Audiences ignore text-only messages', 'Modes are interchangeable', 'Each mode makes different meanings possible'], correct: 3, time: 20, explanation: 'Modes have different strengths. Combining them lets each do what it does best.' },
    ],
  },
  {
    title: 'Design Thinking',
    subtitle: 'Empathize, define, ideate, prototype & test',
    color: '#df4770',
    icon: '🧐',
    objectives: [
      'Name the five stages of design thinking and arrange them in order.',
      'Describe the purpose and typical activities of each stage.',
      'Write a problem statement based on the needs of a specific group of users.',
      'Generate multiple ideas and build a low-cost prototype that can be tried with users.',
      'Explain why design thinking is iterative and how feedback from testing guides revision.',
    ],
    questions: [
      { question: 'What is the first stage of the design thinking process?', answers: ['Define', 'Empathize', 'Ideate', 'Prototype'], correct: 1, time: 20, explanation: 'Design thinking starts by understanding the people you are designing for.' },
      { question: 'In the Define stage, a team typically…', answers: ['Builds a final product', 'Votes on a color palette', 'Tests a model with users', 'Writes a problem statement based on user needs'], correct: 3, time: 20, explanation: 'Define turns what you learned about users into a clear problem to solve.' },
      { question: 'Which stage encourages many ideas, with judgment held back?', answers: ['Ideate', 'Empathize', 'Define', 'Test'], correct: 0, time: 20, explanation: 'Ideate is for generating many possibilities before choosing among them.' },
      { question: 'What is a prototype in design thinking?', answers: ['The final polished product', 'A user interview report', 'A quick, low-cost model used to try an idea', 'A list of design rules'], correct: 2, time: 20, explanation: 'Prototypes are rough and inexpensive so ideas can be tried and changed quickly.' },
      { question: 'Which stage puts a prototype in front of users to gather feedback?', answers: ['Empathize', 'Ideate', 'Define', 'Test'], correct: 3, time: 20, explanation: 'Test shows how real users respond so the team can learn and improve.' },
      { question: 'Which list shows the five stages in the correct order?', answers: ['Define, Empathize, Prototype, Ideate, Test', 'Empathize, Define, Ideate, Prototype, Test', 'Ideate, Empathize, Define, Test, Prototype', 'Empathize, Ideate, Define, Prototype, Test'], correct: 1, time: 30, explanation: 'The order is Empathize, Define, Ideate, Prototype, Test.' },
      { question: 'Testing shows users are confused by your prototype. What usually happens next?', answers: ['Stop; the process is finished', 'Blame users and keep it', 'Return to an earlier stage and revise', 'Publish it anyway'], correct: 2, time: 30, explanation: 'Design thinking is iterative. Test results often send teams back to an earlier stage.' },
      { question: 'A team interviews students about why they skip feedback. Which stage is this?', answers: ['Empathize', 'Prototype', 'Test', 'Ideate'], correct: 0, time: 30, explanation: 'Interviewing users to understand their needs is the Empathize stage.' },
    ],
  },
  {
    title: 'Design Choices',
    subtitle: 'Emphasis, contrast, organization, alignment & proximity',
    color: '#e28a24',
    icon: '🗳️',
    objectives: [
      'Define emphasis, contrast, organization, alignment, and proximity.',
      'Identify examples of each design choice in a sample design.',
      'Explain how proximity and organization help an audience see relationships among ideas.',
      'Analyze a weak design and diagnose which design choices need improvement.',
      'Revise a design by applying at least three of the design choices, and justify the changes by audience and purpose.',
    ],
    questions: [
      { question: 'Directing the audience’s attention to the most important element is called…', answers: ['Emphasis', 'Alignment', 'Proximity', 'Organization'], correct: 0, time: 20, explanation: 'Emphasis makes the key element stand out through size, position, or treatment.' },
      { question: 'Using differences in size, weight, or color so elements are easy to tell apart is…', answers: ['Alignment', 'Proximity', 'Contrast', 'Organization'], correct: 2, time: 20, explanation: 'Contrast is a noticeable difference between elements.' },
      { question: 'Lining up text and images along a shared edge creates…', answers: ['Contrast', 'Alignment', 'Proximity', 'Emphasis'], correct: 1, time: 20, explanation: 'Alignment gives a design order and shows that elements belong together.' },
      { question: 'Placing related items close together so they read as a group is…', answers: ['Alignment', 'Contrast', 'Emphasis', 'Proximity'], correct: 3, time: 20, explanation: 'Proximity groups related items by nearness and separates unrelated ones with space.' },
      { question: 'The overall order and structure that guides an audience through a design is…', answers: ['Contrast', 'Emphasis', 'Organization', 'Alignment'], correct: 2, time: 20, explanation: 'Organization is the logical arrangement of parts that shows where to look first, next, and last.' },
      { question: 'Why does proximity help readers?', answers: ['Items placed close together are seen as related', 'It makes every element the same size', 'It works only for photographs', 'It makes a design look longer'], correct: 0, time: 30, explanation: 'Nearness signals relationship, so readers can group information at a glance.' },
      { question: 'Dark navy text on a light background is easy to read. Which principle is at work?', answers: ['Proximity', 'Alignment', 'Organization', 'Contrast'], correct: 3, time: 20, explanation: 'A strong difference between text and background makes text legible.' },
      { question: 'Why does clear organization help an audience?', answers: ['It makes a design more colorful', 'It shows how ideas relate and where to look next', 'It lets designers skip having a purpose', 'It makes all text the same size'], correct: 1, time: 30, explanation: 'A logical structure guides readers through the content and shows how parts connect.' },
    ],
  },
  {
    title: 'The Rhetorical Situation',
    subtitle: 'Purpose, audience, message, context & speaker',
    color: '#158b85',
    icon: '📍',
    objectives: [
      'Identify the purpose, audience, message, context, and writer or speaker in a sample text.',
      'Explain how a change in audience or context affects choices of tone, content, and mode.',
      'Describe how a writer’s or speaker’s credibility and perspective shape how a message is received.',
      'Evaluate how well a composition fits its rhetorical situation.',
      'Plan a composition by writing a short analysis of its rhetorical situation before drafting.',
    ],
    questions: [
      { question: 'Which element answers “Why am I communicating?”', answers: ['Audience', 'Context', 'Message', 'Purpose'], correct: 3, time: 20, explanation: 'Purpose is the reason for communicating: to inform, persuade, entertain, or move to action.' },
      { question: 'Which element is the people who will read, hear, or view the work?', answers: ['Purpose', 'Audience', 'Message', 'Context'], correct: 1, time: 20, explanation: 'Audience includes who they are and what they already know and expect.' },
      { question: 'The main idea the communicator wants to get across is the…', answers: ['Context', 'Audience', 'Message', 'Purpose'], correct: 2, time: 20, explanation: 'The message is the central idea or claim being communicated.' },
      { question: 'The time, place, and circumstances surrounding a communication are its…', answers: ['Context', 'Message', 'Purpose', 'Writer or speaker'], correct: 0, time: 20, explanation: 'Context is the setting that shapes what is appropriate and effective.' },
      { question: 'Which element includes the communicator’s credibility, background, and perspective?', answers: ['Audience', 'Writer or speaker', 'Context', 'Purpose'], correct: 1, time: 20, explanation: 'Who is communicating affects how the audience receives the message.' },
      { question: 'You keep your purpose and message but write for a new group. What changed?', answers: ['Writer or speaker', 'Purpose', 'Message', 'Audience'], correct: 3, time: 30, explanation: 'Only the people being addressed changed, so the audience changed.' },
      { question: 'Why does an email to a professor sound different from a text to a friend?', answers: ['The audience and context differ', 'The topic must differ', 'Texts have no purpose', 'Professors dislike short words'], correct: 0, time: 30, explanation: 'Different audiences and settings call for different tone, word choice, and format.' },
      { question: 'Why analyze the rhetorical situation before you compose?', answers: ['To avoid revising', 'To guarantee agreement', 'To make informed choices about content, mode, and style', 'To skip planning'], correct: 2, time: 30, explanation: 'Understanding the situation helps you choose what to say and how to say it.' },
    ],
  },
  {
    title: 'The Writing Process',
    subtitle: 'Prewriting, drafting, revising, editing & publishing',
    color: '#3474c8',
    icon: '⚙️',
    objectives: [
      'List the five stages of the writing process and describe what happens in each.',
      'Distinguish revising from editing, using examples of each.',
      'Use a prewriting strategy, such as brainstorming, freewriting, or outlining, to generate ideas.',
      'Explain why the writing process is recursive and give an example of returning to an earlier stage.',
      'Plan how to publish a finished work for its intended audience in an appropriate and accessible format.',
    ],
    questions: [
      { question: 'Brainstorming, freewriting, and outlining belong to which stage?', answers: ['Revising', 'Editing', 'Prewriting', 'Publishing'], correct: 2, time: 20, explanation: 'Prewriting is planning and generating ideas before drafting.' },
      { question: 'Getting ideas into sentences without worrying about perfection is…', answers: ['Drafting', 'Editing', 'Publishing', 'Revising'], correct: 0, time: 20, explanation: 'Drafting is about getting ideas on the page; polishing comes later.' },
      { question: 'Reorganizing paragraphs, adding evidence, and clarifying your argument is…', answers: ['Editing', 'Revising', 'Prewriting', 'Publishing'], correct: 1, time: 20, explanation: 'Revising reworks big-picture matters: ideas, organization, and support.' },
      { question: 'Correcting grammar, spelling, and punctuation is…', answers: ['Prewriting', 'Drafting', 'Revising', 'Editing'], correct: 3, time: 20, explanation: 'Editing polishes sentence-level details and conventions.' },
      { question: 'Sharing finished work with its intended audience is…', answers: ['Publishing', 'Drafting', 'Editing', 'Prewriting'], correct: 0, time: 20, explanation: 'Publishing delivers the work to readers, listeners, or viewers.' },
      { question: 'Which task is revising rather than editing?', answers: ['Fixing a comma splice', 'Correcting a misspelled word', 'Moving the strongest evidence to the start', 'Standardizing capitalization'], correct: 2, time: 30, explanation: 'Moving evidence changes organization and emphasis; the others fix surface errors.' },
      { question: 'The writing process is best described as…', answers: ['A strict one-way sequence', 'Finished once a draft exists', 'Only for academic essays', 'Recursive: writers can loop back'], correct: 3, time: 20, explanation: 'Writers often return to earlier stages, such as revising while drafting.' },
      { question: 'Why do many writers edit after revising?', answers: ['Grammar never matters', 'Fixing sentences you may cut wastes effort', 'Revising only changes spelling', 'Editing must come before drafting'], correct: 1, time: 20, explanation: 'Big changes may remove sentences, so surface polishing comes last.' },
    ],
  },
]
