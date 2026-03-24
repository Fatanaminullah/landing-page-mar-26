import type { Meta, StoryObj } from "@storybook/nextjs"
import { SectionIntro5 } from ".."

const meta = {
  title: "Sections/Squarespace/Intro/Intro5",
  component: SectionIntro5,
  parameters: {
    // More on how to position stories at: https://storybook.js.org/docs/configure/story-layout
    layout: "fullscreen",
  },
} satisfies Meta<typeof SectionIntro5>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
