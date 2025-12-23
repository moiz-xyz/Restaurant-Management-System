// Simulated in-memory database
export const DB = {
  admins: [
    { id: '1', email: 'admin@restaurant.com', password: 'admin123', name: 'Admin User' }
  ],
  categories: [
    { id: '1', name: 'Burgers', description: 'Delicious burgers' },
    { id: '2', name: 'Drinks', description: 'Refreshing beverages' },
    { id: '3', name: 'Desserts', description: 'Sweet treats' }
  ],
  menuItems: [
    { id: '1', name: 'Classic Burger', price: 8.99, description: 'Beef patty with lettuce and tomato', categoryId: '1', isAvailable: true, image: '' },
    { id: '2', name: 'Cheese Burger', price: 9.99, description: 'With melted cheddar', categoryId: '1', isAvailable: true, image: '' },
    { id: '3', name: 'Coke', price: 2.99, description: 'Cold Coca-Cola', categoryId: '2', isAvailable: true, image: '' },
    { id: '4', name: 'Ice Cream', price: 4.99, description: 'Vanilla ice cream', categoryId: '3', isAvailable: true, image: '' }
  ],
  tables: [
    { id: '1', tableNumber: '1', qrCode: 'TABLE-1-QR', isOccupied: false },
    { id: '2', tableNumber: '2', qrCode: 'TABLE-2-QR', isOccupied: false },
    { id: '3', tableNumber: '3', qrCode: 'TABLE-3-QR', isOccupied: false }
  ],
  orders: []
};


export const forceUpdate = { trigger: 0 };