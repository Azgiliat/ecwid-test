import { defineStore } from 'pinia';
import { computed, ref } from 'vue';

import type { ProductResponse } from '@/api/ProductsService';

const STORAGE_KEY = 'ecwid_cart';

export interface CartItem {
  id: number;
  name: string;
  price: number;
  imageUrl?: string;
}

export interface CartEntry {
  amount: number;
  data: CartItem;
}

type CartMap = Map<number, CartEntry>;

function loadCart(): CartMap {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (!saved) return new Map();

  const parsed = JSON.parse(saved);
  return new Map(
    Object.entries(parsed).map(([key, value]) => [
      Number(key),
      value as CartEntry,
    ]),
  );
}

function saveCart(items: CartMap): void {
  const obj = Object.fromEntries(items);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(obj));
}

export const useCartStore = defineStore('cart', () => {
  const items = ref<CartMap>(loadCart());

  const itemCount = computed(() => {
    let count = 0;
    for (const entry of items.value.values()) {
      count += entry.amount;
    }
    return count;
  });

  const total = computed(() => {
    let sum = 0;
    for (const entry of items.value.values()) {
      sum += entry.data.price * entry.amount;
    }
    return sum;
  });

  function addItem(product: ProductResponse): void {
    const existingEntry = items.value.get(product.id);
    if (existingEntry) {
      existingEntry.amount++;
    } else {
      items.value.set(product.id, {
        amount: 1,
        data: {
          id: product.id,
          name: product.name,
          price: product.price,
          imageUrl: product.imageUrl || product.thumbnailUrl,
        },
      });
    }
    saveCart(items.value);
  }

  function updateAmount(productId: number, amount: number): void {
    if (amount <= 0) {
      items.value.delete(productId);
    } else {
      const entry = items.value.get(productId);
      if (entry) {
        entry.amount = amount;
      }
    }
    saveCart(items.value);
  }

  function removeItem(productId: number): void {
    items.value.delete(productId);
    saveCart(items.value);
  }

  function clear(): void {
    items.value.clear();
    saveCart(items.value);
  }

  return {
    items,
    itemCount,
    total,
    addItem,
    updateAmount,
    removeItem,
    clear,
  };
});
