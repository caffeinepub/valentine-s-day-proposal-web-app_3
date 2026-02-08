export function getValentineCountdown(): { days: number; isToday: boolean } {
  const now = new Date();
  const currentYear = now.getFullYear();
  
  // Valentine's Day this year
  let valentinesDay = new Date(currentYear, 1, 14); // Month is 0-indexed (1 = February)
  
  // If Valentine's Day has passed this year, calculate for next year
  if (now > valentinesDay) {
    valentinesDay = new Date(currentYear + 1, 1, 14);
  }
  
  // Calculate days difference
  const diffTime = valentinesDay.getTime() - now.getTime();
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  
  return {
    days: diffDays,
    isToday: diffDays === 0,
  };
}
