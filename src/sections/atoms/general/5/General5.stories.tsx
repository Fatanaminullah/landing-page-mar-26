import type { Meta, StoryObj } from "@storybook/nextjs"
import { AtomsGeneral5 } from "./General5"
import { data } from "./data"

const meta = {
  title: "Sections/Atoms/General/5",
  component: AtomsGeneral5,
  parameters: {
    // More on how to position stories at: https://storybook.js.org/docs/configure/story-layout
    layout: "fullscreen",
  },
} satisfies Meta<typeof AtomsGeneral5>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    data,
  },
}
