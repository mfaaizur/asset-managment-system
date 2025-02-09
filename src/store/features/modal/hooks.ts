"use client";
import { useAppDispatch, useAppSelector } from '@/store/hooks'
import { openModal, closeModal } from './modalSlice'
import { selectActiveModal, selectModalData } from './selectors'
import { ModalType } from '@/types/modals'

export const useModal = <T extends string>() => {
  const dispatch = useAppDispatch()
  const activeModal = useAppSelector(selectActiveModal)
  const modalData = useAppSelector(selectModalData)

  const handleOpenModal = (type: ModalType<T>, data?: any) => {
    dispatch(openModal({ type, data }))
  }

  const handleCloseModal = () => {
    dispatch(closeModal())
  }

  return {
    activeModal,
    modalData,
    openModal: handleOpenModal,
    closeModal: handleCloseModal
  }
}