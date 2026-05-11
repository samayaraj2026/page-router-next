import { create } from "zustand";
import { persist } from "zustand/middleware";

const useCartStore = create(
    persist(
        (set) => ({
            cart: [],

            addItem: (product) => set((state) => {
                const existing = state.cart.find((item) => item.id === product.id)

                if (existing) {
                    return {
                        cart: state.cart.map((item) =>
                            item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
                        )
                    }
                }

                return { cart: [...state.cart, { ...product, quantity: 1 }] }
            }),

            removeItem: (productId) => set((state) => ({
                cart: state.cart.filter((item) => item.id !== productId)
            })),


            decreaseItem: (productId) => {
                set((state) => ({
                    cart: Array.isArray(state.cart)
                        ? state.cart
                            .map((item) =>
                                item.id === productId
                                    ? { ...item, quantity: Math.max(0, item.quantity - 1) }
                                    : item
                            )
                            .filter((item) => item.quantity > 0)
                        : [],
                }));
            },

            clearItem: () => set({ cart: [] }),

        }),

        {
            name: 'cart-storage'
        }
    )
)

export default useCartStore;