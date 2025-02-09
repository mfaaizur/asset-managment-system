"use client";
import { RootState } from '@/store'

export const selectActiveModal = (state: RootState) => state.modal.activeModal
export const selectModalData = (state: RootState) => state.modal.modalData