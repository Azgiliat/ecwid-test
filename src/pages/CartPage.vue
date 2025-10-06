<template>
  <div class="cart">
    <h1>Shopping Cart</h1>

    <div v-if="cart.items.size === 0" class="empty-cart">
      <p>Your cart is empty</p>
      <BaseButton @click="continueShopping"> Continue Shopping </BaseButton>
    </div>

    <div v-else>
      <div class="cart-items">
        <div v-for="[id, entry] in cart.items" :key="id" class="cart-item">
          <img
            v-if="entry.data.imageUrl"
            :src="entry.data.imageUrl"
            :alt="entry.data.name"
            class="item-image"
          />
          <div class="item-info">
            <h3>{{ entry.data.name }}</h3>
            <p class="item-price">
              ${{ entry.data.price?.toFixed(2) || '0.00' }}
            </p>
            <div class="item-quantity">
              <label>Quantity:</label>
              <div class="quantity-controls">
                <button
                  class="btn btn-quantity"
                  @click="changeAmount(entry.data.id, entry.amount - 1)"
                >
                  -
                </button>
                <input
                  type="number"
                  :value="entry.amount"
                  min="0"
                  class="quantity-input"
                  @input="
                    changeAmount(
                      entry.data.id,
                      Number(($event.target as HTMLInputElement).value),
                    )
                  "
                />
                <button
                  class="btn btn-quantity"
                  @click="changeAmount(entry.data.id, entry.amount + 1)"
                >
                  +
                </button>
              </div>
            </div>
            <p class="item-subtotal">
              Subtotal: ${{ (entry.data.price * entry.amount).toFixed(2) }}
            </p>
          </div>
          <BaseButton variant="accent" @click="removeItem(entry.data.id)">
            Remove
          </BaseButton>
        </div>
      </div>

      <div class="cart-summary">
        <div class="summary-row">
          <span class="summary-label">Total Items:</span>
          <span class="summary-value">{{ cart.itemCount }}</span>
        </div>
        <div class="summary-row total">
          <span class="summary-label">Total:</span>
          <span class="summary-value">${{ cart.total.toFixed(2) }}</span>
        </div>
      </div>

      <div class="cart-actions">
        <BaseButton variant="secondary" @click="continueShopping">
          Continue Shopping
        </BaseButton>
        <BaseButton @click="placeOrder"> Place Order </BaseButton>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useRouter } from 'vue-router';

import BaseButton from '@/components/ui/BaseButton.vue';
import { useCartStore } from '@/stores/cart.ts';

const router = useRouter();
const cart = useCartStore();

function changeAmount(productId: number, amount: number) {
  cart.updateAmount(productId, amount);
}

function removeItem(productId: number) {
  cart.removeItem(productId);
}

function continueShopping() {
  router.push({
    name: 'home',
  });
}

function placeOrder() {
  cart.clear();
  router.push({
    name: 'home',
  });
}
</script>

<style scoped>
.cart {
  max-width: var(--sizing-12xl);
  margin: 0 auto;
  padding: var(--sizing-l);
}

h1 {
  margin-bottom: var(--sizing-2xl);
}

.empty-cart {
  padding: var(--sizing-5xl) var(--sizing-l);
  text-align: center;
}

.empty-cart p {
  margin-bottom: var(--sizing-l);
  color: var(--color-gray-darkest);
  font-size: var(--sizing-l);
}

.cart-items {
  margin-bottom: var(--sizing-2xl);
}

.cart-item {
  display: flex;
  gap: var(--sizing-l);
  align-items: center;
  margin-bottom: var(--sizing-s);
  padding: var(--sizing-l);
  background: var(--color-white);
  border: 1px solid var(--color-border);
  border-radius: 8px;
}

.item-image {
  width: var(--sizing-6xl);
  height: var(--sizing-6xl);
  object-fit: cover;
  border-radius: 4px;
}

.item-info {
  flex: 1;
}

.item-info h3 {
  margin: 0 0 var(--sizing-2xs);
  color: var(--color-gray-dark);
}

.item-price {
  margin: var(--sizing-3xs) 0;
  color: var(--color-green-primary);
  font-weight: bold;
  font-size: var(--sizing-xl);
}

.item-quantity {
  margin: var(--sizing-2xs) 0;
}

.item-quantity label {
  display: block;
  margin-bottom: var(--sizing-3xs);
  color: var(--color-gray-darkest);
}

.quantity-controls {
  display: flex;
  gap: var(--sizing-2xs);
  align-items: center;
}

.btn-quantity {
  min-width: var(--sizing-3xl);
  padding: var(--sizing-3xs) var(--sizing-xs);
  color: var(--color-gray-dark);
  font-size: var(--sizing-m);
  background-color: var(--color-gray-light);
  border: 1px solid var(--color-border);
}

.btn-quantity:hover {
  background-color: var(--color-gray-lightest);
}

.quantity-input {
  width: var(--sizing-5xl);
  padding: var(--sizing-3xs) var(--sizing-2xs);
  font-size: var(--sizing-m);
  text-align: center;
  border: 1px solid var(--color-border);
  border-radius: 4px;
}

.quantity-input:focus {
  border-color: var(--color-blue-primary);
  outline: none;
}

.item-subtotal {
  margin: var(--sizing-3xs) 0;
  color: var(--color-gray-dark);
  font-weight: 600;
}

.cart-summary {
  margin-bottom: var(--sizing-l);
  padding: var(--sizing-l);
  background: var(--color-gray-light);
  border-radius: 8px;
}

.summary-row {
  display: flex;
  justify-content: space-between;
  padding: var(--sizing-2xs) 0;
  font-size: var(--sizing-m);
}

.summary-row.total {
  margin-top: var(--sizing-2xs);
  padding-top: var(--sizing-s);
  font-weight: bold;
  font-size: var(--sizing-l);
  border-top: 2px solid var(--color-border);
}

.cart-actions {
  display: flex;
  gap: var(--sizing-s);
  justify-content: flex-end;
}

.btn {
  padding: var(--sizing-xs) var(--sizing-2xl);
  font-weight: 500;
  font-size: var(--sizing-m);
  border: none;
  border-radius: 4px;
  cursor: pointer;
  transition: background-color 0.2s;
}
</style>
