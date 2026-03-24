import type { Meta, StoryObj } from "@storybook/nextjs"
import { SectionIntro3 } from ".."

const meta = {
  title: "Sections/Squarespace/Intro/Intro3",
  component: SectionIntro3,
  parameters: {
    // More on how to position stories at: https://storybook.js.org/docs/configure/story-layout
    layout: "fullscreen",
  },
} satisfies Meta<typeof SectionIntro3>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
