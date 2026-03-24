import type { Meta, StoryObj } from "@storybook/nextjs"
import { SectionIntro1 } from ".."

const meta = {
  title: "Sections/Squarespace/Intro/Intro1",
  component: SectionIntro1,
  parameters: {
    // More on how to position stories at: https://storybook.js.org/docs/configure/story-layout
    layout: "fullscreen",
  },
} satisfies Meta<typeof SectionIntro1>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
