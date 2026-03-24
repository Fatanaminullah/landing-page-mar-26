import type { Meta, StoryObj } from "@storybook/nextjs"
import { SectionIntro2 } from ".."

const meta = {
  title: "Sections/Squarespace/Intro/Intro2",
  component: SectionIntro2,
  parameters: {
    // More on how to position stories at: https://storybook.js.org/docs/configure/story-layout
    layout: "fullscreen",
  },
} satisfies Meta<typeof SectionIntro2>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
