export function getAttemptMessage(attempts: number, partnerName: string): string {
  if (attempts === 0) return '';

  // Easter egg for 20+ attempts
  if (attempts >= 20) {
    return `${attempts} attempts and counting... I think we both know the answer here, ${partnerName}! 💕`;
  }

  // 10+ attempts format
  if (attempts >= 10) {
    return `${attempts} attempts and counting... just say yes! 💕`;
  }

  // 5-9 attempts with partner name
  if (attempts >= 5) {
    const messages = [
      `Come on, ${partnerName}, you know you want to! 💕`,
      `${partnerName}, I'm not giving up! 😊`,
      `Still trying, ${partnerName}? Just say yes! 💖`,
      `${partnerName}, this could go on forever... 😉`,
      `You're making this harder than it needs to be, ${partnerName}! 💝`,
    ];
    return messages[(attempts - 5) % messages.length];
  }

  // 1-4 attempts exact messages
  const exactMessages = [
    'Nice try! 😏',
    'Almost got me there! 😄',
    'Not so fast! 😉',
    'Did you really think I\'d let you? 💕',
  ];

  return exactMessages[attempts - 1] || exactMessages[3];
}
