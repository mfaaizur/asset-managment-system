
"use client";
import { configureStore } from '@reduxjs/toolkit'
import modalReducer from '@/store/features/modal/modalSlice'

export const store = configureStore({
  reducer: {
    modal: modalReducer,
    // Add other reducers here
  }
})

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch