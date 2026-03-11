import axios from 'axios';

// Mock data
const mockProducts = [
  { id: 1, name: 'Logitech G502 Hero', price: 49.99, image: 'https://m.media-amazon.com/images/I/61mpMH5TzkL._AC_SL1500_.jpg' },
  { id: 2, name: 'SteelSeries Apex Pro', price: 199.99, image: 'https://m.media-amazon.com/images/I/81yOuAUQAiL._AC_SL1500_.jpg' },
  { id: 3, name: 'Razer Naga Trinity', price: 79.99, image: 'https://m.media-amazon.com/images/I/81fH+16cIyL._AC_SL1500_.jpg' },
];

const mockUsers = [
  { id: 1, name: 'Admin User', role: 'admin' },
  { id: 2, name: 'Member User', role: 'member' },
];

const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

const api = {
  getProducts: async () => {
    await delay(500);
    return [...mockProducts];
  },
  getUsers: async () => {
    await delay(500);
    return [...mockUsers];
  },
  addProduct: async (product) => {
    await delay(500);
    const newProduct = { ...product, id: Date.now() };
    mockProducts.push(newProduct);
    return newProduct;
  },
  deleteProduct: async (id) => {
    await delay(500);
    const index = mockProducts.findIndex(p => p.id === id);
    if (index !== -1) mockProducts.splice(index, 1);
    return id;
  },
  updateProduct: async (id, updatedProduct) => {
    await delay(500);
    const index = mockProducts.findIndex(p => p.id === id);
    if (index !== -1) {
      mockProducts[index] = { ...mockProducts[index], ...updatedProduct };
      return mockProducts[index];
    }
    return null;
  },
  // Similarly for users
  addUser: async (user) => {
    await delay(500);
    const newUser = { ...user, id: Date.now() };
    mockUsers.push(newUser);
    return newUser;
  },
  deleteUser: async (id) => {
    await delay(500);
    const index = mockUsers.findIndex(u => u.id === id);
    if (index !== -1) mockUsers.splice(index, 1);
    return id;
  },
  updateUser: async (id, updatedUser) => {
    await delay(500);
    const index = mockUsers.findIndex(u => u.id === id);
    if (index !== -1) {
      mockUsers[index] = { ...mockUsers[index], ...updatedUser };
      return mockUsers[index];
    }
    return null;
  }
};

export default api;
