// Utility functions for date and time formatting

/**
 * Format date to readable string (e.g., "Nov 08, 2025")
 */
export const formatDate = (dateString) => {
  const date = new Date(dateString);
  const options = { year: 'numeric', month: 'short', day: '2-digit' };
  return date.toLocaleDateString('en-US', options);
};

/**
 * Get current date in YYYY-MM-DD format
 */
export const getCurrentDate = () => {
  const today = new Date();
  const year = today.getFullYear();
  const month = String(today.getMonth() + 1).padStart(2, '0');
  const day = String(today.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
};

/**
 * Get current time in 12-hour format (e.g., "6:30 PM")
 */
export const getCurrentTime = () => {
  const now = new Date();
  let hours = now.getHours();
  const minutes = String(now.getMinutes()).padStart(2, '0');
  const period = hours >= 12 ? 'PM' : 'AM';
  
  hours = hours % 12;
  hours = hours ? hours : 12; // Handle midnight (0 hours)
  
  return `${hours}:${minutes} ${period}`;
};

/**
 * Check if a date is today
 */
export const isToday = (dateString) => {
  const today = getCurrentDate();
  return dateString === today;
};

/**
 * Get relative time (e.g., "2 hours ago", "in 30 minutes")
 */
export const getRelativeTime = (dateString, timeString) => {
  const deliveryDateTime = new Date(`${dateString} ${timeString}`);
  const now = new Date();
  
  const diffMs = deliveryDateTime - now;
  const diffMins = Math.round(diffMs / 60000);
  
  if (diffMins < 0) {
    // Past time
    const absMins = Math.abs(diffMins);
    if (absMins < 60) {
      return `${absMins} minute${absMins !== 1 ? 's' : ''} ago`;
    } else {
      const hours = Math.floor(absMins / 60);
      return `${hours} hour${hours !== 1 ? 's' : ''} ago`;
    }
  } else {
    // Future time
    if (diffMins < 60) {
      return `in ${diffMins} minute${diffMins !== 1 ? 's' : ''}`;
    } else {
      const hours = Math.floor(diffMins / 60);
      return `in ${hours} hour${hours !== 1 ? 's' : ''}`;
    }
  }
};

/**
 * Get day of week from date string
 */
export const getDayOfWeek = (dateString) => {
  const date = new Date(dateString);
  const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  return days[date.getDay()];
};

/**
 * Check if a date is a weekend
 */
export const isWeekend = (dateString) => {
  const day = getDayOfWeek(dateString);
  return day === 'Saturday' || day === 'Sunday';
};

/**
 * Get dates for last N days
 */
export const getLastNDays = (n) => {
  const dates = [];
  for (let i = 0; i < n; i++) {
    const date = new Date();
    date.setDate(date.getDate() - i);
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    dates.push(`${year}-${month}-${day}`);
  }
  return dates.reverse();
};

/**
 * Format time with leading zeros (e.g., "9:5 PM" -> "09:05 PM")
 */
export const formatTime = (timeString) => {
  const [time, period] = timeString.split(' ');
  const [hours, minutes] = time.split(':');
  
  const formattedHours = hours.padStart(2, '0');
  const formattedMinutes = minutes.padStart(2, '0');
  
  return `${formattedHours}:${formattedMinutes} ${period}`;
};