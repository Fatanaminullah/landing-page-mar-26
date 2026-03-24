import { icMouse } from "@/assets/icons"
import Image from "next/image"

export default function ScrollHintMouse() {
  return (
    <div className="mb-6 flex items-center gap-1">
      <div className="relative">
        <Image src={icMouse} alt="mouse-hint" width={30} height={30} />

        <div className="absolute left-1/2 top-[10px] -translate-x-1/2">
          <div className="h-[10px] w-[1.25px]">
            <div className="relative h-full bg-white/50">
              <div className="h-full origin-bottom animate-kf_loading_line">
                <div className="absolute h-full w-full origin-top animate-kf_loading_line_inner--1 bg-white opacity-0"></div>
                <div className="absolute h-full w-full origin-top animate-kf_loading_line_inner--2 bg-white opacity-100"></div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <span className="text-sm">Scroll Down</span>
    </div>
  )
}
