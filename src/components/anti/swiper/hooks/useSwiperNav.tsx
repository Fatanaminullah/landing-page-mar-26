"use client"
import { useRef, useState } from "react"
import { SwiperRef } from "swiper/react"

export const useSwiperNav = () => {
  const swiperRef = useRef<SwiperRef>(null)
  const [index, setIndex] = useState<number | undefined>(undefined)

  const handlePrev = () => {
    if (!swiperRef.current) return

    swiperRef.current.swiper.slidePrev()
    setIndex(swiperRef?.current?.swiper?.realIndex)
  }

  const handleNext = () => {
    if (!swiperRef.current) return
    swiperRef.current.swiper.slideNext()
    setIndex(swiperRef?.current?.swiper?.realIndex)
  }

  return { swiperRef, handlePrev, handleNext, index: index || 0, setIndex }
}
