// Mock data for current active deliveries
export const currentDeliveries = [
  {
    id: "delivery_1",
    userId: "user_1",
    orderId: "ORD-1006",
    orderDate: "2025-11-06",
    productName: "Wireless Headphones",
    status: "in_transit",
    currentLocation: "Delivery Hub - Koramangala",
    predictedTime: "6:30 PM",
    confidence: 95,
    trafficStatus: "low",
    weatherStatus: "clear",
    distance: "3.2 km",
    estimatedDelay: 0,
    deliveryRoute: [
      { stop: 1, location: "Warehouse", time: "4:00 PM", status: "completed" },
      { stop: 2, location: "Sorting Center", time: "4:45 PM", status: "completed" },
      { stop: 3, location: "Delivery Hub", time: "5:30 PM", status: "current" },
      { stop: 4, location: "Customer Location", time: "6:30 PM", status: "pending" }
    ]
  },
  {
    id: "delivery_2",
    userId: "user_2",
    orderId: "ORD-2005",
    orderDate: "2025-11-06",
    productName: "Smart Watch",
    status: "in_transit",
    currentLocation: "Delivery Hub - Indiranagar",
    predictedTime: "5:30 PM",
    confidence: 92,
    trafficStatus: "medium",
    weatherStatus: "clear",
    distance: "2.8 km",
    estimatedDelay: 5,
    deliveryRoute: [
      { stop: 1, location: "Warehouse", time: "3:30 PM", status: "completed" },
      { stop: 2, location: "Sorting Center", time: "4:15 PM", status: "completed" },
      { stop: 3, location: "Delivery Hub", time: "5:00 PM", status: "current" },
      { stop: 4, location: "Customer Location", time: "5:30 PM", status: "pending" }
    ]
  },
  {
    id: "delivery_3",
    userId: "user_3",
    orderId: "ORD-3007",
    orderDate: "2025-11-06",
    productName: "Gaming Keyboard",
    status: "scheduled",
    currentLocation: "Warehouse",
    predictedTime: "8:00 PM",
    confidence: 88,
    trafficStatus: "low",
    weatherStatus: "clear",
    distance: "8.5 km",
    estimatedDelay: 0,
    deliveryRoute: [
      { stop: 1, location: "Warehouse", time: "6:00 PM", status: "pending" },
      { stop: 2, location: "Sorting Center", time: "6:45 PM", status: "pending" },
      { stop: 3, location: "Delivery Hub", time: "7:30 PM", status: "pending" },
      { stop: 4, location: "Customer Location", time: "8:00 PM", status: "pending" }
    ]
  },
  {
    id: "delivery_4",
    userId: "user_4",
    orderId: "ORD-4004",
    orderDate: "2025-11-06",
    productName: "Bluetooth Speaker",
    status: "in_transit",
    currentLocation: "Sorting Center",
    predictedTime: "7:30 PM",
    confidence: 90,
    trafficStatus: "low",
    weatherStatus: "clear",
    distance: "4.1 km",
    estimatedDelay: 0,
    deliveryRoute: [
      { stop: 1, location: "Warehouse", time: "4:30 PM", status: "completed" },
      { stop: 2, location: "Sorting Center", time: "5:15 PM", status: "current" },
      { stop: 3, location: "Delivery Hub", time: "6:45 PM", status: "pending" },
      { stop: 4, location: "Customer Location", time: "7:30 PM", status: "pending" }
    ]
  },
  {
    id: "delivery_5",
    userId: "user_5",
    orderId: "ORD-5006",
    orderDate: "2025-11-06",
    productName: "Laptop Backpack",
    status: "in_transit",
    currentLocation: "Delivery Hub - Jayanagar",
    predictedTime: "6:30 PM",
    confidence: 94,
    trafficStatus: "low",
    weatherStatus: "clear",
    distance: "2.5 km",
    estimatedDelay: 0,
    deliveryRoute: [
      { stop: 1, location: "Warehouse", time: "4:00 PM", status: "completed" },
      { stop: 2, location: "Sorting Center", time: "4:50 PM", status: "completed" },
      { stop: 3, location: "Delivery Hub", time: "5:40 PM", status: "current" },
      { stop: 4, location: "Customer Location", time: "6:30 PM", status: "pending" }
    ]
  },
  {
    id: "delivery_6",
    userId: "user_6",
    orderId: "ORD-6005",
    orderDate: "2025-11-07",
    productName: "Fitness Tracker",
    status: "scheduled",
    currentLocation: "Warehouse",
    predictedTime: "6:00 PM",
    confidence: 91,
    trafficStatus: "medium",
    weatherStatus: "cloudy",
    distance: "5.3 km",
    estimatedDelay: 10,
    deliveryRoute: [
      { stop: 1, location: "Warehouse", time: "3:00 PM", status: "pending" },
      { stop: 2, location: "Sorting Center", time: "4:00 PM", status: "pending" },
      { stop: 3, location: "Delivery Hub", time: "5:15 PM", status: "pending" },
      { stop: 4, location: "Customer Location", time: "6:00 PM", status: "pending" }
    ]
  },
  {
    id: "delivery_7",
    userId: "user_7",
    orderId: "ORD-7008",
    orderDate: "2025-11-06",
    productName: "USB-C Hub",
    status: "in_transit",
    currentLocation: "Delivery Hub - Electronic City",
    predictedTime: "8:00 PM",
    confidence: 89,
    trafficStatus: "high",
    weatherStatus: "clear",
    distance: "12.4 km",
    estimatedDelay: 15,
    deliveryRoute: [
      { stop: 1, location: "Warehouse", time: "5:00 PM", status: "completed" },
      { stop: 2, location: "Sorting Center", time: "6:00 PM", status: "completed" },
      { stop: 3, location: "Delivery Hub", time: "7:15 PM", status: "current" },
      { stop: 4, location: "Customer Location", time: "8:00 PM", status: "pending" }
    ]
  },
  {
    id: "delivery_8",
    userId: "user_8",
    orderId: "ORD-8004",
    orderDate: "2025-11-06",
    productName: "Phone Case",
    status: "in_transit",
    currentLocation: "Sorting Center",
    predictedTime: "6:30 PM",
    confidence: 93,
    trafficStatus: "low",
    weatherStatus: "clear",
    distance: "3.7 km",
    estimatedDelay: 0,
    deliveryRoute: [
      { stop: 1, location: "Warehouse", time: "4:15 PM", status: "completed" },
      { stop: 2, location: "Sorting Center", time: "5:00 PM", status: "current" },
      { stop: 3, location: "Delivery Hub", time: "5:50 PM", status: "pending" },
      { stop: 4, location: "Customer Location", time: "6:30 PM", status: "pending" }
    ]
  },
  {
    id: "delivery_9",
    userId: "user_9",
    orderId: "ORD-9006",
    orderDate: "2025-11-06",
    productName: "Desk Lamp",
    status: "scheduled",
    currentLocation: "Warehouse",
    predictedTime: "7:30 PM",
    confidence: 87,
    trafficStatus: "medium",
    weatherStatus: "clear",
    distance: "4.8 km",
    estimatedDelay: 5,
    deliveryRoute: [
      { stop: 1, location: "Warehouse", time: "5:30 PM", status: "pending" },
      { stop: 2, location: "Sorting Center", time: "6:15 PM", status: "pending" },
      { stop: 3, location: "Delivery Hub", time: "6:50 PM", status: "pending" },
      { stop: 4, location: "Customer Location", time: "7:30 PM", status: "pending" }
    ]
  },
  {
    id: "delivery_10",
    userId: "user_10",
    orderId: "ORD-10007",
    orderDate: "2025-11-06",
    productName: "Water Bottle",
    status: "in_transit",
    currentLocation: "Delivery Hub - Rajajinagar",
    predictedTime: "5:30 PM",
    confidence: 96,
    trafficStatus: "low",
    weatherStatus: "clear",
    distance: "1.9 km",
    estimatedDelay: 0,
    deliveryRoute: [
      { stop: 1, location: "Warehouse", time: "3:45 PM", status: "completed" },
      { stop: 2, location: "Sorting Center", time: "4:30 PM", status: "completed" },
      { stop: 3, location: "Delivery Hub", time: "5:00 PM", status: "current" },
      { stop: 4, location: "Customer Location", time: "5:30 PM", status: "pending" }
    ]
  }
];

// Function to get delivery by user ID
export const getDeliveryByUserId = (userId) => {
  return currentDeliveries.find(delivery => delivery.userId === userId);
};

// Function to get all active deliveries
export const getAllActiveDeliveries = () => {
  return currentDeliveries.filter(delivery => 
    delivery.status === "in_transit" || delivery.status === "scheduled"
  );
};