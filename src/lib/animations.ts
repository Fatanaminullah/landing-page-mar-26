export type AnimationType =
  // Fade animations
  | "fadeIn"
  | "fadeInUp"
  | "fadeInDown"
  | "fadeInLeft"
  | "fadeInRight"
  // Slide animations
  | "slideInUp"
  | "slideInDown"
  | "slideInLeft"
  | "slideInRight"
  // Zoom animations
  | "zoomIn"
  | "zoomInUp"
  | "zoomInDown"
  | "zoomInLeft"
  | "zoomInRight"
  | "zoomInSm"
  // Bounce animations
  | "bounceIn"
  | "bounceInUp"
  | "bounceInDown"
  | "bounceInLeft"
  | "bounceInRight"
  // Rotate animations
  | "rotateIn"
  | "rotateInDownLeft"
  | "rotateInDownRight"
  | "rotateInUpLeft"
  | "rotateInUpRight"
  // Flip animations
  | "flipInX"
  | "flipInY"
  // Light speed
  | "lightSpeedIn"
  // Pulse animations
  | "pulse"
  | "heartBeat"
  // Special animations
  | "jackInTheBox"
  | "rollIn"
  | "swing"
  | "wobble"
  | "jello"

export interface AnimationConfig {
  initialState: gsap.TweenVars
  animationState: gsap.TweenVars
  ease?: string
  needsOverflowHidden?: boolean
  customTimeline?: (
    element: HTMLElement,
    duration: number,
    tl: gsap.core.Timeline
  ) => void
}

export const ANIMATION_CONFIGS: Record<AnimationType, AnimationConfig> = {
  // Fade animations
  fadeIn: {
    initialState: { opacity: 0 },
    animationState: { opacity: 1 },
  },

  fadeInUp: {
    initialState: { opacity: 0, y: 30 },
    animationState: { opacity: 1, y: 0 },
  },

  fadeInDown: {
    initialState: { opacity: 0, y: -30 },
    animationState: { opacity: 1, y: 0 },
  },

  fadeInLeft: {
    initialState: { opacity: 0, x: -30 },
    animationState: { opacity: 1, x: 0 },
  },

  fadeInRight: {
    initialState: { opacity: 0, x: 30 },
    animationState: { opacity: 1, x: 0 },
  },

  // Slide animations
  slideInUp: {
    initialState: { y: "100%" },
    animationState: { y: 0 },
    needsOverflowHidden: true,
  },

  slideInDown: {
    initialState: { y: "-100%" },
    animationState: { y: 0 },
    needsOverflowHidden: true,
  },

  slideInLeft: {
    initialState: { x: "-100%" },
    animationState: { x: 0 },
    needsOverflowHidden: true,
  },

  slideInRight: {
    initialState: { x: "100%" },
    animationState: { x: 0 },
    needsOverflowHidden: true,
  },

  // Zoom animations
  zoomIn: {
    initialState: { opacity: 0, scale: 0.3 },
    animationState: { opacity: 1, scale: 1 },
    needsOverflowHidden: true,
  },

  zoomInUp: {
    initialState: { opacity: 0, scale: 0.1, y: 1000 },
    animationState: { opacity: 1, scale: 1, y: 0 },
    needsOverflowHidden: true,
  },

  zoomInDown: {
    initialState: { opacity: 0, scale: 0.1, y: -1000 },
    animationState: { opacity: 1, scale: 1, y: 0 },
    needsOverflowHidden: true,
  },

  zoomInLeft: {
    initialState: { opacity: 0, scale: 0.1, x: -1000 },
    animationState: { opacity: 1, scale: 1, x: 0 },
    needsOverflowHidden: true,
  },

  zoomInRight: {
    initialState: { opacity: 0, scale: 0.1, x: 1000 },
    animationState: { opacity: 1, scale: 1, x: 0 },
    needsOverflowHidden: true,
  },

  zoomInSm: {
    initialState: { opacity: 0, scale: 1.25 },
    animationState: { opacity: 1, scale: 1 },
    needsOverflowHidden: true,
  },

  // Bounce animations
  bounceIn: {
    initialState: { opacity: 0, scale: 0.3 },
    animationState: { opacity: 1, scale: 1 },
    ease: "elastic.out(1, 0.3)",
    needsOverflowHidden: true,
  },

  bounceInUp: {
    initialState: { opacity: 0, scale: 0.3, y: 1000 },
    animationState: { opacity: 1, scale: 1, y: 0 },
    ease: "elastic.out(1, 0.3)",
    needsOverflowHidden: true,
  },

  bounceInDown: {
    initialState: { opacity: 0, scale: 0.3, y: -1000 },
    animationState: { opacity: 1, scale: 1, y: 0 },
    ease: "elastic.out(1, 0.3)",
    needsOverflowHidden: true,
  },

  bounceInLeft: {
    initialState: { opacity: 0, scale: 0.3, x: -1000 },
    animationState: { opacity: 1, scale: 1, x: 0 },
    ease: "elastic.out(1, 0.3)",
    needsOverflowHidden: true,
  },

  bounceInRight: {
    initialState: { opacity: 0, scale: 0.3, x: 1000 },
    animationState: { opacity: 1, scale: 1, x: 0 },
    ease: "elastic.out(1, 0.3)",
    needsOverflowHidden: true,
  },

  // Rotate animations
  rotateIn: {
    initialState: { opacity: 0, rotation: -200 },
    animationState: { opacity: 1, rotation: 0 },
  },

  rotateInDownLeft: {
    initialState: { opacity: 0, rotation: -45, transformOrigin: "left bottom" },
    animationState: { opacity: 1, rotation: 0 },
  },

  rotateInDownRight: {
    initialState: { opacity: 0, rotation: 45, transformOrigin: "right bottom" },
    animationState: { opacity: 1, rotation: 0 },
  },

  rotateInUpLeft: {
    initialState: { opacity: 0, rotation: 45, transformOrigin: "left bottom" },
    animationState: { opacity: 1, rotation: 0 },
  },

  rotateInUpRight: {
    initialState: {
      opacity: 0,
      rotation: -90,
      transformOrigin: "right bottom",
    },
    animationState: { opacity: 1, rotation: 0 },
  },

  // Flip animations
  flipInX: {
    initialState: { opacity: 0, rotationX: -90 },
    animationState: { opacity: 1, rotationX: 0 },
  },

  flipInY: {
    initialState: { opacity: 0, rotationY: -90 },
    animationState: { opacity: 1, rotationY: 0 },
  },

  // Light speed
  lightSpeedIn: {
    initialState: { opacity: 0, x: 100, skewX: -30 },
    animationState: { opacity: 1, x: 0, skewX: 0 },
    ease: "power4.out",
    needsOverflowHidden: true,
  },

  // Pulse animations
  pulse: {
    initialState: { scale: 1 },
    animationState: { scale: 1.05 },
    customTimeline: (element, duration, tl) => {
      tl.to(element, {
        scale: 1.05,
        duration: duration * 0.5,
        ease: "power2.inOut",
      }).to(element, {
        scale: 1,
        duration: duration * 0.5,
        ease: "power2.inOut",
      })
    },
  },

  heartBeat: {
    initialState: { scale: 1 },
    animationState: { scale: 1.3 },
    customTimeline: (element, duration, tl) => {
      tl.to(element, {
        scale: 1.3,
        duration: duration * 0.25,
        ease: "power2.out",
      })
        .to(element, { scale: 1, duration: duration * 0.25, ease: "power2.in" })
        .to(element, {
          scale: 1.3,
          duration: duration * 0.25,
          ease: "power2.out",
        })
        .to(element, { scale: 1, duration: duration * 0.25, ease: "power2.in" })
    },
  },

  // Special animations
  jackInTheBox: {
    initialState: {
      opacity: 0,
      scale: 0.1,
      rotation: 30,
      transformOrigin: "center bottom",
    },
    animationState: { opacity: 1, scale: 1, rotation: 0 },
  },

  rollIn: {
    initialState: { opacity: 0, x: "-100%", rotation: -120 },
    animationState: { opacity: 1, x: 0, rotation: 0 },
    needsOverflowHidden: true,
  },

  swing: {
    initialState: { rotation: 15 },
    animationState: { rotation: 0 },
    ease: "power2.inOut",
  },

  wobble: {
    initialState: { rotation: 0 },
    animationState: { rotation: 0 },
    customTimeline: (element, duration, tl) => {
      tl.to(element, {
        rotation: 15,
        duration: duration * 0.2,
        ease: "power2.inOut",
      })
        .to(element, {
          rotation: -10,
          duration: duration * 0.2,
          ease: "power2.inOut",
        })
        .to(element, {
          rotation: 5,
          duration: duration * 0.2,
          ease: "power2.inOut",
        })
        .to(element, {
          rotation: -2,
          duration: duration * 0.2,
          ease: "power2.inOut",
        })
        .to(element, {
          rotation: 0,
          duration: duration * 0.2,
          ease: "power2.inOut",
        })
    },
  },

  jello: {
    initialState: { skewX: 0, skewY: 0 },
    animationState: { skewX: 0, skewY: 0 },
    customTimeline: (element, duration, tl) => {
      tl.to(element, {
        skewX: 12.5,
        skewY: 12.5,
        duration: duration * 0.25,
        ease: "power2.inOut",
      })
        .to(element, {
          skewX: -6.25,
          skewY: -6.25,
          duration: duration * 0.25,
          ease: "power2.inOut",
        })
        .to(element, {
          skewX: 3.125,
          skewY: 3.125,
          duration: duration * 0.25,
          ease: "power2.inOut",
        })
        .to(element, {
          skewX: 0,
          skewY: 0,
          duration: duration * 0.25,
          ease: "power2.inOut",
        })
    },
  },
}
