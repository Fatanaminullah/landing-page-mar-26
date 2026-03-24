export default function ScrollHintGeneral() {
  return (
    <>
      <div className="flex h-[170px] w-[1px] rotate-90 transform items-center whitespace-nowrap text-xs text-white">
        DIVE DEEPER
      </div>
      <div className="h-[80px] w-[1px]">
        <div className="relative h-full bg-white/50">
          <div className="h-full origin-bottom animate-kf_loading_line">
            <div className="absolute h-full w-full origin-top animate-kf_loading_line_inner--1 bg-white opacity-0"></div>
            <div className="absolute h-full w-full origin-top animate-kf_loading_line_inner--2 bg-white opacity-100"></div>
          </div>
        </div>
      </div>
    </>
  )
}
