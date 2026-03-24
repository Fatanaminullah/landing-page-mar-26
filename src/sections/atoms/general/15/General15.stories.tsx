import type { Meta, StoryObj } from "@storybook/nextjs"
import { AtomsGeneral15 } from "./General15"
import { data } from "./data"

const meta = {
  title: "Sections/Atoms/General/15",
  component: AtomsGeneral15,
  parameters: {
    // More on how to position stories at: https://storybook.js.org/docs/configure/story-layout
    layout: "fullscreen",
  },
} satisfies Meta<typeof AtomsGeneral15>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    data,
  },
}
