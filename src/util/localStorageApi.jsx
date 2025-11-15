// Mock API functions that use localStorage
const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

// Helper functions for localStorage operations
const getData = (key) => {
  const data = localStorage.getItem(key);
  return data ? JSON.parse(data) : [];
};

const setData = (key, data) => {
  localStorage.setItem(key, JSON.stringify(data));
};

// Initialize with sample data if empty
export const initializeData = () => {
 const defaultData = {
  posts: [
    {
      "id": "1",
      "title": "Full Stack Development",
      "body": "Exploring learning in web technologies."
    },
    {
      "id": "2",
      "title": "Machine Learning Basics",
      "body": "Understanding the fundamentals of machine learning."
    },
    {
      "id": "3",
      "title": "Introduction to Python",
      "body": "Getting started with Python programming."
    },
    {
      "id": "4",
      "title": "JavaScript for Beginners",
      "body": "A guide to learning JavaScript from scratch."
    },
    {
      "id": "5",
      "title": "Building REST APIs",
      "body": "Creating RESTful services with Node.js."
    },
    {
      "id": "6",
      "title": "Responsive Web Design",
      "body": "Techniques for designing mobile-friendly websites."
    },
    {
      "id": "7",
      "title": "Data Structures and Algorithms",
      "body": "An overview of essential data structures."
    },
    {
      "id": "8",
      "title": "Cloud Computing Essentials",
      "body": "Understanding the basics of cloud services."
    },
    {
      "id": "9",
      "title": "Cybersecurity Fundamentals",
      "body": "Introduction to protecting systems and networks."
    },
    {
      "id": "10",
      "title": "DevOps Practices",
      "body": "Integrating development and operations for better efficiency."
    },
    {
      "id": "11",
      "title": "React Hooks in Depth",
      "body": "Mastering useState, useEffect, and custom hooks in React."
    },
    {
      "id": "12",
      "title": "Docker for Developers",
      "body": "Containerizing applications for consistent environments."
    },
    {
      "id": "13",
      "title": "GraphQL vs REST",
      "body": "Comparing two popular API design paradigms."
    },
    {
      "id": "14",
      "title": "TypeScript Best Practices",
      "body": "Writing scalable and maintainable code with TypeScript."
    },
    {
      "id": "15",
      "title": "Microservices Architecture",
      "body": "Breaking down monoliths into scalable services."
    },
    {
      "id": "16",
      "title": "CI/CD Pipelines with GitHub Actions",
      "body": "Automating testing and deployment workflows."
    },
    {
      "id": "17",
      "title": "Web Performance Optimization",
      "body": "Techniques to make websites faster and smoother."
    },
    {
      "id": "18",
      "title": "Serverless Computing with AWS Lambda",
      "body": "Building scalable apps without managing servers."
    },
    {
      "id": "19",
      "title": "Testing in JavaScript",
      "body": "Unit, integration, and end-to-end testing with Jest and Cypress."
    },
    {
      "id": "20",
      "title": "Blockchain Basics",
      "body": "Understanding decentralized systems and smart contracts."
    }
  ],
  items: [
    {
      "id": "1",
      "name": "Apple",
      "color": "Red",
      "vitamin": "Vitamin A"
    },
    {
      "id": "2",
      "name": "Banana",
      "color": "Yellow",
      "vitamin": "Vitamin B6"
    },
    {
      "id": "3",
      "name": "Carrot",
      "color": "Orange",
      "vitamin": "Vitamin A"
    },
    {
      "id": "4",
      "name": "Spinach",
      "color": "Green",
      "vitamin": "Vitamin K"
    },
    {
      "id": "5",
      "name": "Blueberry",
      "color": "Blue",
      "vitamin": "Vitamin C"
    },
    {
      "id": "6",
      "name": "Grapes",
      "color": "Purple",
      "vitamin": "Vitamin K"
    },
    {
      "id": "7",
      "name": "Orange",
      "color": "Orange",
      "vitamin": "Vitamin C"
    },
    {
      "id": "8",
      "name": "Strawberry",
      "color": "Red",
      "vitamin": "Vitamin C"
    },
    {
      "id": "9",
      "name": "Kiwi",
      "color": "Brown",
      "vitamin": "Vitamin C"
    },
    {
      "id": "10",
      "name": "Mango",
      "color": "Yellow",
      "vitamin": "Vitamin A"
    },
    {
      "id": "11",
      "name": "Pineapple",
      "color": "Yellow",
      "vitamin": "Vitamin C"
    },
    {
      "id": "12",
      "name": "Peach",
      "color": "Pink",
      "vitamin": "Vitamin A"
    },
    {
      "id": "13",
      "name": "Watermelon",
      "color": "Green",
      "vitamin": "Vitamin C"
    },
    {
      "id": "14",
      "name": "Tomato",
      "color": "Red",
      "vitamin": "Vitamin C"
    },
    {
      "id": "15",
      "name": "Cucumber",
      "color": "Green",
      "vitamin": "Vitamin K"
    },
    {
      "id": "16",
      "name": "Bell Pepper",
      "color": "Red",
      "vitamin": "Vitamin C"
    },
    {
      "id": "17",
      "name": "Avocado",
      "color": "Green",
      "vitamin": "Vitamin E"
    },
    {
      "id": "18",
      "name": "Raspberry",
      "color": "Red",
      "vitamin": "Vitamin C"
    },
    {
      "id": "19",
      "name": "Blackberry",
      "color": "Black",
      "vitamin": "Vitamin C"
    },
    {
      "id": "20",
      "name": "Lemon",
      "color": "Yellow",
      "vitamin": "Vitamin C"
    },
    {
      "id": "21",
      "name": "Papaya",
      "color": "Orange",
      "vitamin": "Vitamin C"
    },
    {
      "id": "22",
      "name": "Pomegranate",
      "color": "Red",
      "vitamin": "Vitamin C"
    },
    {
      "id": "23",
      "name": "Broccoli",
      "color": "Green",
      "vitamin": "Vitamin K"
    },
    {
      "id": "24",
      "name": "Sweet Potato",
      "color": "Orange",
      "vitamin": "Vitamin A"
    },
    {
      "id": "25",
      "name": "Cantaloupe",
      "color": "Orange",
      "vitamin": "Vitamin A"
    },
    {
      "id": "26",
      "name": "Guava",
      "color": "Green",
      "vitamin": "Vitamin C"
    },
    {
      "id": "27",
      "name": "Cherry",
      "color": "Red",
      "vitamin": "Vitamin C"
    },
    {
      "id": "28",
      "name": "Apricot",
      "color": "Orange",
      "vitamin": "Vitamin A"
    },
    {
      "id": "29",
      "name": "Lime",
      "color": "Green",
      "vitamin": "Vitamin C"
    },
    {
      "id": "30",
      "name": "Coconut",
      "color": "Brown",
      "vitamin": "Vitamin B"
    },
    {
      "id": "31",
      "name": "Dragon Fruit",
      "color": "Pink",
      "vitamin": "Vitamin C"
    },
    {
      "id": "32",
      "name": "Fig",
      "color": "Purple",
      "vitamin": "Vitamin K"
    },
    {
      "id": "33",
      "name": "Kale",
      "color": "Green",
      "vitamin": "Vitamin K"
    },
    {
      "id": "34",
      "name": "Passion Fruit",
      "color": "Yellow",
      "vitamin": "Vitamin A"
    },
    {
      "id": "35",
      "name": "Plum",
      "color": "Purple",
      "vitamin": "Vitamin C"
    },
    {
      "id": "36",
      "name": "Beetroot",
      "color": "Red",
      "vitamin": "Folate"
    },
    {
      "id": "37",
      "name": "Cauliflower",
      "color": "White",
      "vitamin": "Vitamin C"
    },
    {
      "id": "38",
      "name": "Lychee",
      "color": "Pink",
      "vitamin": "Vitamin C"
    },
    {
      "id": "39",
      "name": "Jackfruit",
      "color": "Yellow",
      "vitamin": "Vitamin A"
    },
    {
      "id": "40",
      "name": "Starfruit",
      "color": "Yellow",
      "vitamin": "Vitamin C"
    }
  ],
  users: [
    {
      "id": "1",
      "name": "John Doe",
      "age": 28,
      "country": "USA"
    },
    {
      "id": "2",
      "name": "Jane Smith",
      "age": 32,
      "country": "Canada"
    }
  ]
};

  Object.keys(defaultData).forEach(key => {
    if (!localStorage.getItem(key)) {
      setData(key, defaultData[key]);
    }
  });
};

// Posts API
export const getPosts = async () => {
  await delay(500);
  return { data: getData('posts') };
};

export const getPost = async (id) => {
  await delay(300);
  const posts = getData('posts');
  const post = posts.find(p => p.id === id);
  if (!post) throw new Error('Post not found');
  return { data: post };
};

// Items API (for pagination and infinite scroll)
export const getItems = async (page = 1, limit = 5) => {
  await delay(500);
  const items = getData('items');
  const startIndex = (page - 1) * limit;
  const endIndex = startIndex + limit;
  const paginatedItems = items.slice(startIndex, endIndex);
  
  return {
    data: paginatedItems,
    hasMore: endIndex < items.length
  };
};

// Users API (for mutations)
export const getUsers = async () => {
  await delay(500);
  return { data: getData('users') };
};

export const createUser = async (user) => {
  await delay(500);
  const users = getData('users');
  const newUser = { ...user, id: Date.now().toString() };
  users.push(newUser);
  setData('users', users);
  return { data: newUser };
};

export const updateUser = async (id, user) => {
  await delay(500);
  const users = getData('users');
  const index = users.findIndex(u => u.id === id);
  if (index === -1) throw new Error('User not found');
  users[index] = { ...user, id };
  setData('users', users);
  return { data: users[index] };
};

export const deleteUser = async (id) => {
  await delay(500);
  const users = getData('users');
  const filteredUsers = users.filter(u => u.id !== id);
  setData('users', filteredUsers);
  return { data: { id } };
};