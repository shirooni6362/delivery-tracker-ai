// Mock data for 10 users
export const users = [
  {
    id: "user_1",
    name: "Rahul Sharma",
    email: "rahul.sharma@example.com",
    phone: "+91 98765 43210",
    location: "Koramangala, Bangalore",
    preferredTimes: ["6:30 PM", "7:00 PM", "7:30 PM"],
    deliveryHistory: [
      { date: "2025-10-15", time: "6:30 PM", status: "delivered", orderId: "ORD-1001" },
      { date: "2025-10-01", time: "7:00 PM", status: "delivered", orderId: "ORD-1002" },
      { date: "2025-09-20", time: "6:45 PM", status: "delivered", orderId: "ORD-1003" },
      { date: "2025-09-10", time: "8:00 PM", status: "rejected", orderId: "ORD-1004" },
      { date: "2025-08-25", time: "6:30 PM", status: "delivered", orderId: "ORD-1005" }
    ],
    totalDeliveries: 5,
    successRate: 80,
    currentLocation: "home",
    notificationPreference: "email"
  },
  {
    id: "user_2",
    name: "Priya Patel",
    email: "priya.patel@example.com",
    phone: "+91 98765 43211",
    location: "Indiranagar, Bangalore",
    preferredTimes: ["5:00 PM", "5:30 PM", "6:00 PM"],
    deliveryHistory: [
      { date: "2025-10-18", time: "5:30 PM", status: "delivered", orderId: "ORD-2001" },
      { date: "2025-10-05", time: "5:00 PM", status: "delivered", orderId: "ORD-2002" },
      { date: "2025-09-22", time: "6:00 PM", status: "delivered", orderId: "ORD-2003" },
      { date: "2025-09-15", time: "5:30 PM", status: "delivered", orderId: "ORD-2004" }
    ],
    totalDeliveries: 4,
    successRate: 100,
    currentLocation: "home",
    notificationPreference: "sms"
  },
  {
    id: "user_3",
    name: "Amit Kumar",
    email: "amit.kumar@example.com",
    phone: "+91 98765 43212",
    location: "Whitefield, Bangalore",
    preferredTimes: ["8:00 PM", "8:30 PM", "9:00 PM"],
    deliveryHistory: [
      { date: "2025-10-20", time: "8:00 PM", status: "delivered", orderId: "ORD-3001" },
      { date: "2025-10-10", time: "8:30 PM", status: "delivered", orderId: "ORD-3002" },
      { date: "2025-09-28", time: "9:00 PM", status: "delivered", orderId: "ORD-3003" },
      { date: "2025-09-18", time: "8:00 PM", status: "rejected", orderId: "ORD-3004" },
      { date: "2025-09-05", time: "8:30 PM", status: "delivered", orderId: "ORD-3005" },
      { date: "2025-08-22", time: "8:00 PM", status: "delivered", orderId: "ORD-3006" }
    ],
    totalDeliveries: 6,
    successRate: 83,
    currentLocation: "home",
    notificationPreference: "email"
  },
  {
    id: "user_4",
    name: "Sneha Reddy",
    email: "sneha.reddy@example.com",
    phone: "+91 98765 43213",
    location: "HSR Layout, Bangalore",
    preferredTimes: ["7:00 PM", "7:30 PM", "8:00 PM"],
    deliveryHistory: [
      { date: "2025-10-19", time: "7:30 PM", status: "delivered", orderId: "ORD-4001" },
      { date: "2025-10-08", time: "7:00 PM", status: "delivered", orderId: "ORD-4002" },
      { date: "2025-09-25", time: "8:00 PM", status: "delivered", orderId: "ORD-4003" }
    ],
    totalDeliveries: 3,
    successRate: 100,
    currentLocation: "home",
    notificationPreference: "email"
  },
  {
    id: "user_5",
    name: "Vikram Singh",
    email: "vikram.singh@example.com",
    phone: "+91 98765 43214",
    location: "Jayanagar, Bangalore",
    preferredTimes: ["6:00 PM", "6:30 PM", "7:00 PM"],
    deliveryHistory: [
      { date: "2025-10-17", time: "6:30 PM", status: "delivered", orderId: "ORD-5001" },
      { date: "2025-10-03", time: "6:00 PM", status: "delivered", orderId: "ORD-5002" },
      { date: "2025-09-21", time: "7:00 PM", status: "delivered", orderId: "ORD-5003" },
      { date: "2025-09-12", time: "6:30 PM", status: "delivered", orderId: "ORD-5004" },
      { date: "2025-08-30", time: "6:00 PM", status: "rejected", orderId: "ORD-5005" }
    ],
    totalDeliveries: 5,
    successRate: 80,
    currentLocation: "home",
    notificationPreference: "sms"
  },
  {
    id: "user_6",
    name: "Ananya Iyer",
    email: "ananya.iyer@example.com",
    phone: "+91 98765 43215",
    location: "Marathahalli, Bangalore",
    preferredTimes: ["5:30 PM", "6:00 PM", "6:30 PM"],
    deliveryHistory: [
      { date: "2025-10-16", time: "6:00 PM", status: "delivered", orderId: "ORD-6001" },
      { date: "2025-10-02", time: "5:30 PM", status: "delivered", orderId: "ORD-6002" },
      { date: "2025-09-19", time: "6:30 PM", status: "delivered", orderId: "ORD-6003" },
      { date: "2025-09-08", time: "6:00 PM", status: "delivered", orderId: "ORD-6004" }
    ],
    totalDeliveries: 4,
    successRate: 100,
    currentLocation: "home",
    notificationPreference: "email"
  },
  {
    id: "user_7",
    name: "Rohan Mehta",
    email: "rohan.mehta@example.com",
    phone: "+91 98765 43216",
    location: "Electronic City, Bangalore",
    preferredTimes: ["7:30 PM", "8:00 PM", "8:30 PM"],
    deliveryHistory: [
      { date: "2025-10-14", time: "8:00 PM", status: "delivered", orderId: "ORD-7001" },
      { date: "2025-09-30", time: "7:30 PM", status: "delivered", orderId: "ORD-7002" },
      { date: "2025-09-17", time: "8:30 PM", status: "rejected", orderId: "ORD-7003" },
      { date: "2025-09-05", time: "8:00 PM", status: "delivered", orderId: "ORD-7004" },
      { date: "2025-08-28", time: "7:30 PM", status: "delivered", orderId: "ORD-7005" },
      { date: "2025-08-15", time: "8:00 PM", status: "delivered", orderId: "ORD-7006" },
      { date: "2025-08-01", time: "8:30 PM", status: "delivered", orderId: "ORD-7007" }
    ],
    totalDeliveries: 7,
    successRate: 86,
    currentLocation: "home",
    notificationPreference: "email"
  },
  {
    id: "user_8",
    name: "Kavya Nair",
    email: "kavya.nair@example.com",
    phone: "+91 98765 43217",
    location: "Malleshwaram, Bangalore",
    preferredTimes: ["6:00 PM", "6:30 PM", "7:00 PM"],
    deliveryHistory: [
      { date: "2025-10-13", time: "6:30 PM", status: "delivered", orderId: "ORD-8001" },
      { date: "2025-09-29", time: "6:00 PM", status: "delivered", orderId: "ORD-8002" },
      { date: "2025-09-16", time: "7:00 PM", status: "delivered", orderId: "ORD-8003" }
    ],
    totalDeliveries: 3,
    successRate: 100,
    currentLocation: "home",
    notificationPreference: "sms"
  },
  {
    id: "user_9",
    name: "Arjun Desai",
    email: "arjun.desai@example.com",
    phone: "+91 98765 43218",
    location: "BTM Layout, Bangalore",
    preferredTimes: ["7:00 PM", "7:30 PM", "8:00 PM"],
    deliveryHistory: [
      { date: "2025-10-12", time: "7:30 PM", status: "delivered", orderId: "ORD-9001" },
      { date: "2025-09-27", time: "7:00 PM", status: "delivered", orderId: "ORD-9002" },
      { date: "2025-09-14", time: "8:00 PM", status: "rejected", orderId: "ORD-9003" },
      { date: "2025-09-03", time: "7:30 PM", status: "delivered", orderId: "ORD-9004" },
      { date: "2025-08-20", time: "7:00 PM", status: "delivered", orderId: "ORD-9005" }
    ],
    totalDeliveries: 5,
    successRate: 80,
    currentLocation: "home",
    notificationPreference: "email"
  },
  {
    id: "user_10",
    name: "Meera Joshi",
    email: "meera.joshi@example.com",
    phone: "+91 98765 43219",
    location: "Rajajinagar, Bangalore",
    preferredTimes: ["5:00 PM", "5:30 PM", "6:00 PM"],
    deliveryHistory: [
      { date: "2025-10-11", time: "5:30 PM", status: "delivered", orderId: "ORD-10001" },
      { date: "2025-09-26", time: "5:00 PM", status: "delivered", orderId: "ORD-10002" },
      { date: "2025-09-13", time: "6:00 PM", status: "delivered", orderId: "ORD-10003" },
      { date: "2025-09-02", time: "5:30 PM", status: "delivered", orderId: "ORD-10004" },
      { date: "2025-08-19", time: "5:00 PM", status: "delivered", orderId: "ORD-10005" },
      { date: "2025-08-05", time: "6:00 PM", status: "delivered", orderId: "ORD-10006" }
    ],
    totalDeliveries: 6,
    successRate: 100,
    currentLocation: "home",
    notificationPreference: "email"
  }
];

// Function to get user by ID
export const getUserById = (userId) => {
  return users.find(user => user.id === userId);
};

// Function to get user by email
export const getUserByEmail = (email) => {
  return users.find(user => user.email === email);
};