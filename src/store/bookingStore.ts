import { create } from 'zustand'

interface BookingState {
  /** Servicio elegido desde una tarjeta o desde el formulario de contacto. */
  serviceId: string
  setServiceId: (serviceId: string) => void
}

export const useBookingStore = create<BookingState>()((set) => ({
  serviceId: '',
  setServiceId: (serviceId) => set({ serviceId }),
}))
