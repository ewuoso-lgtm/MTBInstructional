export const combiningModesTitle = 'Combining modes to make meaning'

export const combiningModesSteps = [
  {
    id: 'notice',
    title: 'Notice what each mode does',
    example: 'A campus poster shows a photo of a bicycle beside the words “Free bike repairs · Friday, 2–4 PM.”',
    prompt: 'How do the visual and linguistic modes work together?',
    choices: ['The photo tells you the exact time.', 'The photo shows the topic; the words give details you can act on.', 'The words and photo do exactly the same job.'],
    hint: 'Which part tells you what the event looks like, and which part gives you the time?',
    takeaway: 'The photo makes the topic recognizable at a glance. The words supply details the photo can’t communicate on its own.',
  },
  {
    id: 'arrange',
    title: 'Use space to guide attention',
    example: 'You’re designing a refill station sign with a bottle icon, the words “Refill here,” and three instructions.',
    prompt: 'Which layout helps someone use the station quickly?',
    choices: ['Make every element the same size and scatter them around.', 'Put the instructions in a dense paragraph with the icon underneath.', 'Place the icon beside “Refill here,” then stack the instructions in order below.'],
    hint: 'Think about what someone should notice first, then what they need to do next.',
    takeaway: 'Grouping the icon with the heading and ordering the steps uses the spatial mode to guide the reader from recognition to action.',
  },
  {
    id: 'adapt',
    title: 'Design for the audience',
    example: 'A short safety video uses a hand gesture to demonstrate where to press a button. A voice says, “Hold it for three seconds.” Some viewers watch without sound.',
    prompt: 'What change preserves the meaning for viewers watching on mute?',
    choices: ['Keep the gesture and add a caption: “Hold for 3 seconds.”', 'Turn up the narration and remove the gesture.', 'Add background music and leave the instruction spoken only.'],
    hint: 'Without sound, viewers still need to know both where to press and how long to hold.',
    takeaway: 'The gesture shows where to press, and the caption preserves the timing. Design each mode with the audience’s viewing conditions in mind.',
  },
] as const
