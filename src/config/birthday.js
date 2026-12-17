// Central configuration file for SAMPLE SIZE — The Birthday Update.
// Edit this file to customize names, stats, dialogue, achievements, and credits.

export const BIRTHDAY_CONFIG = {
  friendName: 'Om',
  characterName: 'OM',
  nickname: 'Sample Size',
  player2Name: 'Saksham',
  characterClass: 'Engineering Student',
  currentHeight: "5'2\"",
  attemptedHeight: "5'3\"",
  hitboxSize: 'Extra Small',

  bootSequence: [
    { text: 'INITIALIZING SAMPLE SIZE...', tone: 'normal' },
    { text: 'LOADING COLLEGE MEMORIES...', tone: 'normal' },
    { text: 'CALCULATING HEIGHT...', tone: 'normal' },
    { text: 'SAMPLE SIZE INSUFFICIENT', tone: 'warn' },
    { text: 'LOADING RAGE MODULE...', tone: 'normal' },
    { text: 'WARNING: EXTREMELY UNSTABLE', tone: 'danger' },
    { text: 'SYSTEM READY', tone: 'success' },
  ],

  titleScreen: {
    mainTitle: 'SAMPLE SIZE',
    edition: 'THE BIRTHDAY UPDATE',
    subtitle: 'Another year older. Height patch not included.',
  },

  characterProfile: {
    profileFields: [
      { label: 'Height', value: "5'2\"", key: 'height' },
      { label: 'Hitbox', value: 'Extra Small', key: 'hitbox' },
      { label: 'Ragebait resistance', value: '4/100', key: 'resistance' },
      { label: 'Anger', value: '99/100', key: 'anger' },
    ],
    stats: [
      { key: 'projectSkills', label: 'Project skills', value: 93, max: 100, color: '#8CFA94' },
      { key: 'height', label: 'Height', value: 24, max: 100, color: '#FFDC70', clickable: true },
      { key: 'ragebaitResistance', label: 'Ragebait resistance', value: 4, max: 100, color: '#FF5555' },
      { key: 'anger', label: 'Anger', value: 99, max: 100, color: '#FF5555' },
      { key: 'friendship', label: 'Friendship', value: 100, max: 100, color: '#9B7EDE' },
    ],
    specialAbilities: [
      {
        name: 'Instant Rage Activation',
        desc: 'Zero cooldown. Triggered by any mild inconvenience or height comment.',
      },
      {
        name: 'Engineering Survival',
        desc: 'Capable of debugging at 3 AM fueled purely by caffeine and spite.',
      },
      {
        name: 'Compact Hitbox',
        desc: 'Extra Small frame grants unfair dodging advantages in tight spaces.',
      },
    ],
  },

  heightDlc: {
    buttonLabel: 'INSTALL HEIGHT DLC',
    terminalLines: [
      { text: 'Checking hardware compatibility...', type: 'info', progress: 18 },
      { text: 'Downloading additional height...', type: 'info', progress: 48 },
      { text: 'Attempting upgrade to 5\'3"...', type: 'warn', progress: 79 },
      { text: 'Installation progress: 99%', type: 'warn', progress: 99 },
      { text: 'ERROR: Hardware limitation detected.', type: 'error', progress: 99 },
      { text: "Maximum supported height: 5'2\"", type: 'error', progress: 99 },
      { text: 'Rolling back update...', type: 'warn', progress: 40 },
    ],
    finalBanner: 'INSTALLATION FAILED',
    simpleError: 'ERROR: Maximum supported height reached.',
  },

  heightClickRoasts: [
    'SYSTEM: Recalculating... Still 5\'2".',
    'WARNING: Clicking this stat will not add millimeters.',
    'HARDWARE CHECK: Growth module not found.',
    'PATCH NOTE: 5\'3" support has been permanently discontinued.',
    'TIP: At least your hitbox is Extra Small.',
  ],

  ragebaitSimulator: {
    buttons: [
      { id: 'short', label: 'Call him short', delta: 24, line: 'Bro what? Watch your mouth.' },
      { id: 'code', label: 'Criticise his code', delta: 18, line: "Shut up. It compiles on MY machine." },
      { id: 'calmdown', label: 'Say "calm down bro"', delta: 22, line: "I AM CALM. YOU'RE THE ONE TALKING." },
      { id: 'ragebaited', label: "Tell him he's getting ragebaited", delta: 26, line: "That's not even funny. Stop." },
      { id: 'notdeep', label: 'Say "it\'s not that deep"', delta: 20, line: 'BRO. IT IS THAT DEEP.' },
      { id: 'skills', label: 'Question his engineering skills', delta: 19, line: "I'M NOT EVEN ANGRY. JUST DISAPPOINTED IN YOU." },
    ],
    thresholdDialogue: [
      { min: 0, max: 19, text: 'Just chilling. Definitely not triggered.' },
      { min: 20, max: 39, text: 'Bro what?' },
      { min: 40, max: 59, text: 'Shut up.' },
      { min: 60, max: 79, text: "That's not even funny." },
      { min: 80, max: 99, text: 'BRO. I\'M NOT EVEN ANGRY.' },
      { min: 100, max: 100, text: 'FINAL BOSS ACTIVATED!!' },
    ],
  },

  engineeringSurvival: {
    advantageMessage: 'Being short finally has a competitive advantage.',
    bossName: 'PROJECT SUBMISSION',
  },

  achievements: [
    {
      id: 'min_height_max_anger',
      title: 'Minimum Height, Maximum Anger',
      description: 'Activate maximum rage.',
      icon: 'flame',
      secret: false,
    },
    {
      id: 'ragebait_victim',
      title: 'Professional Ragebait Victim',
      description: 'Successfully complete the ragebait simulator.',
      icon: 'skull',
      secret: false,
    },
    {
      id: 'works_on_laptop',
      title: 'It Works on My Laptop',
      description: 'Complete the engineering survival game.',
      icon: 'laptop',
      secret: false,
    },
    {
      id: 'compact_build',
      title: 'Compact Build',
      description: 'Attempt to install the height DLC.',
      icon: 'ruler',
      secret: false,
    },
    {
      id: 'factory_locked',
      title: 'Factory Locked',
      description: 'Maximum height reached. Further upgrades are not supported.',
      icon: 'lock',
      secret: true,
    },
    {
      id: 'level_up',
      title: 'Level Up',
      description: 'Reach the birthday ending.',
      icon: 'trophy',
      secret: false,
    },
  ],

  patchNotes: [
    'SAMPLE SIZE — BIRTHDAY UPDATE',
    '- Age increased by 1.',
    '- Height remains unchanged.',
    '- "5\'3" support has been permanently discontinued."',
    '- Ragebait vulnerability remains unpatched.',
    '- Engineering skills improved.',
    '- Friendship stability increased.',
    '- Several known bugs remain unresolved.',
    '- Future content confirmed.',
  ],

  finalMessage: `All jokes aside, bro.

College wouldn't have been the same without you. From building projects together to arguing over absolutely nothing and ragebaiting you just because I can, it's been a hell of a journey.

We've got a lot more projects to build, stupid ideas to execute and questionable decisions to make.

Happy birthday, Sample Size.`,

  finalBanner: {
    headline: 'CO-OP CAMPAIGN: FAR FROM OVER.',
    subline: 'PLAYER 2 CONNECTED.',
    prompt: 'Continue?',
  },

  credits: [
    { role: 'Main Character', name: 'Om' },
    { role: 'Alias', name: 'Sample Size' },
    { role: 'Player 2', name: 'Saksham' },
    { role: 'Development Team', name: 'Two Questionable Engineering Students' },
    { role: 'Ragebait Department', name: 'Saksham' },
    { role: 'Height Department', name: 'Under Maintenance' },
    { role: 'Special Thanks', name: 'Our Questionable College Decisions' },
  ],

  creditsEnding: {
    thanks: 'THANK YOU FOR PLAYING.',
    tbc: 'TO BE CONTINUED...',
  },
};
