import type { Meta, StoryObj } from "@storybook/nextjs"
import { SectionIntro4 } from ".."

const meta = {
  title: "Sections/Squarespace/Intro/Intro4",
  component: SectionIntro4,
  parameters: {
    // More on how to position stories at: https://storybook.js.org/docs/configure/story-layout
    layout: "fullscreen",
  },
} satisfies Meta<typeof SectionIntro4>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
