export const workflow = [
  {
    id: 'cast',
    name: 'Cast',
    summary: 'Create your characters before you generate a single shot.',
    details: ['Characters and their descriptions', 'Appearance details', 'Reference images', 'Character views'],
    outcome: 'A cast you can return to from any scene.',
  },
  {
    id: 'story',
    name: 'Story',
    summary: 'Turn an idea into scenes.',
    details: ['Logline', 'Synopsis', 'Script', 'Scenes'],
    outcome: 'A scene-by-scene plan for what needs to be generated.',
  },
  {
    id: 'generate',
    name: 'Generate',
    summary: 'Make video takes and keep the ones that work.',
    details: ['Generate video takes', 'Explore alternatives', 'Refine results', 'Select preferred takes'],
    outcome: 'A chosen take for each moment you need.',
  },
  {
    id: 'edit',
    name: 'Edit',
    summary: 'Assemble the film on a timeline.',
    details: ['Timeline arrangement', 'Transitions and text', 'Music and dialogue ducking', 'Preview'],
    outcome: 'A cut that plays as one film.',
  },
  {
    id: 'export',
    name: 'Export',
    summary: 'Turn the finished timeline into your short film.',
    details: ['Export the assembled film'],
    outcome: 'A final video on your own computer.',
  },
];
