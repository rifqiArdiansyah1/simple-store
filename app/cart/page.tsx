import { create } from 'zustand'

export const useCart = create((set) => ({
  items: [],
  addItem: (product: any) => set((state: { items: any }) => ({ items: [...state.items, product] })),
  removeItem: (id: any) => set((state: { items: any[] }) => ({ items: state.items.filter(p => p.id !== id) })),
  clearCart: () => set({ items: [] })
}))
