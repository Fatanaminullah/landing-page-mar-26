import type { Meta, StoryObj } from "@storybook/nextjs"
import { SectionIntro6 } from ".."

const meta = {
  title: "Sections/Squarespace/Intro/Intro6",
  component: SectionIntro6,
  parameters: {
    // More on how to position stories at: https://storybook.js.org/docs/configure/story-layout
    layout: "fullscreen",
  },
} satisfies Meta<typeof SectionIntro6>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
