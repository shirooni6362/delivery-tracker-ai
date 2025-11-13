// AI Logic to calculate delivery time match percentage

/**
 * Calculate match percentage for a given time slot
 * @param {Object} userPreferences - User's delivery preferences and history
 * @param {string} selectedTime - Time slot to evaluate (e.g., "6:30 PM")
 * @param {string} traffic - Traffic status: "low", "medium", "high"
 * @param {string} weather - Weather status: "clear", "cloudy", "rainy"
 * @param {string} dayOfWeek - Day of the week: "weekday" or "weekend"
 * @returns {number} - Match percentage (0-100)
 */
export const calculateTimeMatch = (userPreferences, selectedTime, traffic, weather, dayOfWeek = "weekday") => {
  let score = 0;
  const maxScore = 100;

  // 1. Historical Preference Match (40 points)
  // Check if the selected time matches user's preferred times
  if (userPreferences.preferredTimes && userPreferences.preferredTimes.includes(selectedTime)) {
    score += 40;
  } else {
    // Check if it's within 30 minutes of preferred times
    const isNearPreferred = userPreferences.preferredTimes?.some(preferredTime => {
      return isWithinTimeRange(selectedTime, preferredTime, 30);
    });
    if (isNearPreferred) {
      score += 25;
    } else {
      score += 10; // Some base score even if not preferred
    }
  }

  // 2. Traffic Factor (30 points)
  if (traffic === "low") {
    score += 30;
  } else if (traffic === "medium") {
    score += 20;
  } else if (traffic === "high") {
    score += 10;
  }

  // 3. Weather Factor (20 points)
  if (weather === "clear") {
    score += 20;
  } else if (weather === "cloudy") {
    score += 15;
  } else if (weather === "rainy") {
    score += 8;
  }

  // 4. Time of Day Factor (10 points)
  const timeCategory = categorizeTime(selectedTime);
  
  if (timeCategory === "evening" && dayOfWeek === "weekday") {
    // Evening deliveries are popular on weekdays
    score += 10;
  } else if (timeCategory === "afternoon" && dayOfWeek === "weekend") {
    // Afternoon deliveries are popular on weekends
    score += 10;
  } else if (timeCategory === "morning") {
    score += 5; // Morning deliveries are less preferred
  } else {
    score += 7;
  }

  // Ensure score doesn't exceed max
  return Math.min(score, maxScore);
};

/**
 * Predict the best delivery time for a user
 * @param {Object} userPreferences - User's delivery preferences
 * @param {string} currentTraffic - Current traffic status
 * @param {string} currentWeather - Current weather status
 * @returns {Object} - Best time slot with confidence and alternatives
 */
export const predictBestDeliveryTime = (userPreferences, currentTraffic = "low", currentWeather = "clear") => {
  // Get user's most preferred times
  const preferredTimes = userPreferences.preferredTimes || ["6:00 PM", "7:00 PM"];
  
  // Generate time slots to evaluate
  const timeSlots = generateTimeSlots();
  
  // Calculate match for each time slot
  const evaluatedSlots = timeSlots.map(time => ({
    time,
    confidence: calculateTimeMatch(userPreferences, time, currentTraffic, currentWeather),
    traffic: currentTraffic,
    weather: currentWeather,
    reason: generateReason(time, currentTraffic, currentWeather, userPreferences)
  }));

  // Sort by confidence (highest first)
  evaluatedSlots.sort((a, b) => b.confidence - a.confidence);

  return {
    bestTime: evaluatedSlots[0],
    alternatives: evaluatedSlots.slice(1, 4) // Top 3 alternatives
  };
};

/**
 * Check if two times are within a certain range (in minutes)
 */
const isWithinTimeRange = (time1, time2, rangeMinutes) => {
  const minutes1 = convertTimeToMinutes(time1);
  const minutes2 = convertTimeToMinutes(time2);
  return Math.abs(minutes1 - minutes2) <= rangeMinutes;
};

/**
 * Convert time string to minutes since midnight
 */
const convertTimeToMinutes = (timeStr) => {
  const [time, period] = timeStr.split(' ');
  let [hours, minutes] = time.split(':').map(Number);
  
  if (period === 'PM' && hours !== 12) {
    hours += 12;
  } else if (period === 'AM' && hours === 12) {
    hours = 0;
  }
  
  return hours * 60 + minutes;
};

/**
 * Categorize time into morning, afternoon, evening, night
 */
const categorizeTime = (timeStr) => {
  const minutes = convertTimeToMinutes(timeStr);
  
  if (minutes >= 360 && minutes < 720) { // 6 AM - 12 PM
    return "morning";
  } else if (minutes >= 720 && minutes < 1020) { // 12 PM - 5 PM
    return "afternoon";
  } else if (minutes >= 1020 && minutes < 1260) { // 5 PM - 9 PM
    return "evening";
  } else {
    return "night";
  }
};

/**
 * Generate common delivery time slots
 */
const generateTimeSlots = () => {
  return [
    "9:00 AM", "10:00 AM", "11:00 AM",
    "12:00 PM", "1:00 PM", "2:00 PM", "3:00 PM", "4:00 PM",
    "5:00 PM", "5:30 PM", "6:00 PM", "6:30 PM", "7:00 PM", "7:30 PM",
    "8:00 PM", "8:30 PM", "9:00 PM"
  ];
};

/**
 * Generate human-readable reason for the prediction
 */
const generateReason = (time, traffic, weather, userPreferences) => {
  const reasons = [];
  
  // Check if it matches user preference
  if (userPreferences.preferredTimes?.includes(time)) {
    reasons.push("matches your usual preference");
  }
  
  // Traffic reason
  if (traffic === "low") {
    reasons.push("light traffic expected");
  } else if (traffic === "medium") {
    reasons.push("moderate traffic");
  } else {
    reasons.push("heavy traffic expected");
  }
  
  // Weather reason
  if (weather === "clear") {
    reasons.push("clear weather");
  } else if (weather === "cloudy") {
    reasons.push("cloudy conditions");
  } else {
    reasons.push("rainy weather");
  }
  
  // Time of day context
  const timeCategory = categorizeTime(time);
  if (timeCategory === "evening") {
    reasons.push("popular evening slot");
  } else if (timeCategory === "afternoon") {
    reasons.push("afternoon availability");
  }
  
  return reasons.join(", ");
};

/**
 * Calculate user's overall delivery success rate
 */
export const calculateSuccessRate = (deliveryHistory) => {
  if (!deliveryHistory || deliveryHistory.length === 0) return 0;
  
  const successful = deliveryHistory.filter(d => d.status === "delivered").length;
  return Math.round((successful / deliveryHistory.length) * 100);
};

/**
 * Get most common delivery time from history
 */
export const getMostCommonTime = (deliveryHistory) => {
  if (!deliveryHistory || deliveryHistory.length === 0) return "6:00 PM";
  
  const timeCount = {};
  
  deliveryHistory.forEach(delivery => {
    const time = delivery.time;
    timeCount[time] = (timeCount[time] || 0) + 1;
  });
  
  let mostCommon = "6:00 PM";
  let maxCount = 0;
  
  for (const [time, count] of Object.entries(timeCount)) {
    if (count > maxCount) {
      maxCount = count;
      mostCommon = time;
    }
  }
  
  return mostCommon;
};

/**
 * Analyze delivery patterns by time of day
 */
export const analyzeDeliveryPatterns = (deliveryHistory) => {
  const patterns = {
    morning: 0,
    afternoon: 0,
    evening: 0,
    night: 0
  };
  
  if (!deliveryHistory || deliveryHistory.length === 0) {
    return patterns;
  }
  
  deliveryHistory.forEach(delivery => {
    const category = categorizeTime(delivery.time);
    patterns[category]++;
  });
  
  return patterns;
};

/**
 * Calculate estimated delivery time based on distance and traffic
 */
export const calculateETA = (distanceKm, traffic) => {
  // Base speed in km/h
  let speed = 30; // Normal city speed
  
  if (traffic === "low") {
    speed = 40;
  } else if (traffic === "medium") {
    speed = 25;
  } else if (traffic === "high") {
    speed = 15;
  }
  
  const timeInHours = distanceKm / speed;
  const timeInMinutes = Math.round(timeInHours * 60);
  
  return timeInMinutes;
};