import { SentryError } from "./sentry"

interface ISentry {
  location?: string
  component?: string
  function?: string
  line?: string
}

interface IError {
  message: string
  ssr?: boolean
  code?: number
  sentry?: {
    location?: string
    component?: string
    functionName?: string
    line?: string
  } | null
}

export class CustomError extends Error {
  override message: string
  ssr: boolean
  code: number
  sentry: ISentry | null
  constructor(args: IError) {
    super(args.message)
    this.message = args.message
    this.ssr = args.ssr || false
    this.code = args.code || 0
    this.sentry = args.sentry || null
    Object.setPrototypeOf(this, CustomError.prototype)
  }
}

export const handlingError = (error: unknown, sentry: ISentry = {}) => {
  if (error instanceof CustomError) {
    if (error.sentry) {
      SentryError(error, { message: error.message, ...error.sentry })
    }
    console.log(`Error: ${error.message}`)
    return
  } else {
    const errorMessage =
      error instanceof Error ? error.message : "Unknown Error"
    console.log(`Error: ${errorMessage}`)
    return SentryError("Unexpected error", {
      ...sentry,
    })
  }
}

// SAMPLE USAGE
// import { CustomError, handlingError } from "../lib/error"
// try {
//   throw new CustomError({
//     message: "This is a sample error message",
//     ssr: false,
//     code: 500,
//     sentry: {
//       location: "src/lib/error.ts",
//       component: "error",
//       functionName: "CustomError",
//       line: "10",
//     },
//   })
// } catch (error) {
//   handlingError(error, {
//     location: "src/lib/error.ts",
//     component: "error",
//     function: "handlingError",
//     line: "40",
//   })
// }
