import { create } from "zustand"

export type CursorProps = {
  isHovered: boolean
  setIsHovered: (isHovered: boolean) => void

  text: string
  setText: (text: string) => void
}

export const useCursorStore = create<CursorProps>((set) => ({
  isHovered: false,
  setIsHovered: (isHovered: boolean) => set(() => ({ isHovered })),

  text: "",
  setText: (text: string) => set(() => ({ text })),
}))
