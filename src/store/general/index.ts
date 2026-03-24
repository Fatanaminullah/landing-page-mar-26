import { Loader } from "@/lib/types"
import { create } from "zustand"

type GeneralStoreProps = {
  loader: Loader
  setLoader: (loader: Loader) => void

  isMobileMenuOpen: boolean
  setIsMobileMenuOpen: (isMobileMenuOpen: boolean) => void
}

export const useGeneralStore = create<GeneralStoreProps>((set) => ({
  loader: "initial",
  setLoader: (loader: Loader) => set(() => ({ loader })),

  isMobileMenuOpen: false,
  setIsMobileMenuOpen: (isMobileMenuOpen: boolean) =>
    set(() => ({ isMobileMenuOpen })),
}))
