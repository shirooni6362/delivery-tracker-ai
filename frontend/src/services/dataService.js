import { users, getUserByEmail } from '../data/users';
import { currentDeliveries, getDeliveryByUserId } from '../data/deliveries';

/**
 * Get user data by email (matches Supabase auth email with mock data)
 */
export const getUserDataByEmail = (email) => {
  // Try to find user in mock data by email
  let user = getUserByEmail(email);
  
  // If not found, return first user as default (for testing)
  if (!user) {
    console.log('User not found in mock data, using default user');
    user = users[0]; // Default to first user
  }
  
  return user;
};

/**
 * Get current delivery for a user
 */
export const getCurrentDelivery = (userId) => {
  return getDeliveryByUserId(userId);
};

/**
 * Get all users (for admin dashboard)
 */
export const getAllUsers = () => {
  return users;
};

/**
 * Get all deliveries (for admin dashboard)
 */
export const getAllDeliveries = () => {
  return currentDeliveries;
};

/**
 * Get system statistics (for admin dashboard)
 */
export const getSystemStats = () => {
  const totalUsers = users.length;
  const totalDeliveries = currentDeliveries.length;
  
  const activeDeliveries = currentDeliveries.filter(
    d => d.status === 'in_transit' || d.status === 'scheduled'
  ).length;
  
  const avgSuccessRate = Math.round(
    users.reduce((sum, user) => sum + user.successRate, 0) / users.length
  );
  
  return {
    totalUsers,
    totalDeliveries,
    activeDeliveries,
    avgSuccessRate
  };
};
