import React, { ReactNode } from "react"
import { cn } from "@/lib/utils"

type TimelineContentProps = {
  children: ReactNode
}

const TimelineContent: React.FC<TimelineContentProps> = ({ children }) => (
  <div className={cn("ml-4")}>{children}</div>
)
TimelineContent.displayName = "TimelineContent"

const TimelineDot: React.FC = () => (
  <div className={cn("relative h-3 w-3 rounded-full bg-gray-700")}></div>
)
TimelineDot.displayName = "TimelineDot"

type TimelineItemProps = {
  children: React.ReactNode
  className?: string
  index?: number
  length?: number
}

const TimelineItem: React.FC<TimelineItemProps> = ({
  children,
  className,
  index,
  length,
}) => {
  return (
    <div
      className={cn("relative flex items-center overflow-hidden", className)}
    >
      <div
        className={cn(
          "absolute top-1/2 ml-[5px] h-full w-[2px] bg-gray-400",
          index === length! - 1 && `hidden`
        )}
      ></div>
      <div
        className={cn(
          "absolute bottom-1/2 ml-[5px] h-full w-[2px] bg-gray-400",
          index === 0 && `hidden`
        )}
      ></div>
      <TimelineDot />
      <TimelineContent>{children}</TimelineContent>
    </div>
  )
}
TimelineItem.displayName = "TimelineItem"

type TimelineProps = {
  children: React.ReactNode
}

const Timeline: React.FC<TimelineProps> = ({ children }) => {
  const timelineItems = React.Children.toArray(children)

  return (
    <div className={cn("group flex flex-col items-start")}>
      {timelineItems.map((child, index) => (
        <React.Fragment key={index}>
          {index > 0 && (
            <div
              className={cn(
                "relative ml-[5px] h-16 w-[2px] self-stretch bg-gray-400"
              )}
            >
              <div className="absolute left-0 top-full h-full w-full bg-gray-400"></div>
            </div>
          )}

          {React.cloneElement(child as React.ReactElement<TimelineItemProps>, {
            index,
            length: timelineItems.length,
          })}
        </React.Fragment>
      ))}
    </div>
  )
}
Timeline.displayName = "Timeline"

export { Timeline, TimelineItem }
