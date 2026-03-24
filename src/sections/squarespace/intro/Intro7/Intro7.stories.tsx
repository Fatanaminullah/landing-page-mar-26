import type { Meta, StoryObj } from "@storybook/nextjs"
import { SectionIntro7 } from ".."

const meta = {
  title: "Sections/Squarespace/Intro/Intro7",
  component: SectionIntro7,
  parameters: {
    // More on how to position stories at: https://storybook.js.org/docs/configure/story-layout
    layout: "fullscreen",
  },
} satisfies Meta<typeof SectionIntro7>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
