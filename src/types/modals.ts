export type ModalType<T extends string = string> = T;
export interface ModalState {
  activeModal?: ModalType | null;
  modalData: any | null;
}