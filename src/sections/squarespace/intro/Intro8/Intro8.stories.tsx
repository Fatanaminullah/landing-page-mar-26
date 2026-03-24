import type { Meta, StoryObj } from "@storybook/nextjs"
import { SectionIntro8 } from ".."

const meta = {
  title: "Sections/Squarespace/Intro/Intro8",
  component: SectionIntro8,
  parameters: {
    // More on how to position stories at: https://storybook.js.org/docs/configure/story-layout
    layout: "fullscreen",
  },
} satisfies Meta<typeof SectionIntro8>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
