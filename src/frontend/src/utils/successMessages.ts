const successTemplates = [
  'Yayyy! I knew it, {name} 💖\n— {proposer}',
  'Best decision ever, {name} 🌸\nLove, {proposer}',
  'Every Valentine is better with you, {name} ✨\n— {proposer}',
  'You just made my heart bloom, {name} 🌹\nWith love, {proposer}',
  'I\'m so happy you said yes, {name}! 💕\n— {proposer}',
  'This is the start of something beautiful, {name} 💝\nLove, {proposer}',
  'You\'ve made me the happiest, {name}! 🥰\n— {proposer}',
  'Forever grateful you chose yes, {name} 💗\nWith all my love, {proposer}',
  'My heart is dancing, {name}! 💃\n— {proposer}',
  'You and me, {name}, always! 💖\nYours, {proposer}',
];

export function getRandomSuccessMessage(partnerName: string, proposerName: string): string {
  const template = successTemplates[Math.floor(Math.random() * successTemplates.length)];
  return template.replace('{name}', partnerName).replace('{proposer}', proposerName);
}
