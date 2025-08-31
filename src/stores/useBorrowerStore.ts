import { create } from 'zustand';
import { Borrower } from '@/types';

interface BorrowerStore {
  activeBorrower: Borrower | null;
  setActiveBorrower: (borrower: Borrower | null) => void;
}

export const useBorrowerStore = create<BorrowerStore>((set) => ({
  activeBorrower: null,
  setActiveBorrower: (borrower) => set({ activeBorrower: borrower }),
}));