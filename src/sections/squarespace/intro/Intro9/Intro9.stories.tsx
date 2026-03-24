import type { Meta, StoryObj } from "@storybook/nextjs"
import { SectionIntro9 } from ".."

const meta = {
  title: "Sections/Squarespace/Intro/Intro9",
  component: SectionIntro9,
  parameters: {
    // More on how to position stories at: https://storybook.js.org/docs/configure/story-layout
    layout: "fullscreen",
  },
} satisfies Meta<typeof SectionIntro9>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
