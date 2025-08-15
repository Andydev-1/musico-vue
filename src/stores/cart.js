import { reactive } from 'vue';

const STORAGE_KEY = 'cart.items.v1';

export const cartStore = reactive({
  items: [],

  loadFromStorage() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return;
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        this.items.splice(0, this.items.length, ...parsed);
      }
    } catch (_) {
      // ignore storage errors
    }
  },

  saveToStorage() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(this.items));
    } catch (_) {
      // ignore storage errors
    }
  },

  addToCart(product) {
    const existingItem = this.items.find(item => item.id === product.id);
    if (existingItem) {
      existingItem.quantity += 1;
    } else {
      this.items.push({
        ...product,
        quantity: 1,
        addedAt: new Date().toISOString(),
      });
    }
    this.saveToStorage();
  },

  decrementItem(productId) {
    const existingItem = this.items.find(item => item.id === productId);
    if (!existingItem) return;
    if (existingItem.quantity > 1) {
      existingItem.quantity -= 1;
    } else {
      this.removeFromCart(productId);
      return;
    }
    this.saveToStorage();
  },

  removeFromCart(productId) {
    const index = this.items.findIndex(item => item.id === productId);
    if (index > -1) {
      this.items.splice(index, 1);
      this.saveToStorage();
    }
  },

  isInCart(productId) {
    return this.items.some(item => item.id === productId);
  },

  get totalItems() {
    return this.items.reduce((acc, item) => acc + (item.quantity || 0), 0);
  },

  get totalPrice() {
    return this.items.reduce((total, item) => total + item.price * (item.quantity || 1), 0);
  },

  clearCart() {
    this.items.splice(0, this.items.length);
    this.saveToStorage();
  }
});

// initialize from localStorage on import in browser contexts
if (typeof window !== 'undefined') {
  cartStore.loadFromStorage();
}