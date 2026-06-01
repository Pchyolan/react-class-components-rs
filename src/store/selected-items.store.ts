import { create } from 'zustand';

export interface SelectedItem {
  id: number;
  name: string;
  description?: string;
  image?: string;
}

interface SelectedItemsStore {
  selectedItems: SelectedItem[];

  toggleItem: (item: SelectedItem) => void;

  unselectAll: () => void;

  isSelected: (id: number) => boolean;
}

export const useSelectedItemsStore = create<SelectedItemsStore>(
  (set, get) => ({
    selectedItems: [],

    toggleItem: (item) => {
      const exists = get().selectedItems.some(
        (selected) => selected.id === item.id,
      );

      if (exists) {
        set({
          selectedItems: get().selectedItems.filter(
            (selected) => selected.id !== item.id,
          ),
        });

        return;
      }

      set({
        selectedItems: [...get().selectedItems, item],
      });
    },

    unselectAll: () => {
      set({ selectedItems: [] });
    },

    isSelected: (id) => {
      return get().selectedItems.some(
        (selected) => selected.id === id,
      );
    },
  }),
);