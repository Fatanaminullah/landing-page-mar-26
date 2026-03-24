import type { Meta, StoryObj } from "@storybook/nextjs"
import { AtomsGeneral3 } from "./General3"
import { data } from "./data"

const meta = {
  title: "Sections/Atoms/General/3",
  component: AtomsGeneral3,
  parameters: {
    // More on how to position stories at: https://storybook.js.org/docs/configure/story-layout
    layout: "fullscreen",
  },
} satisfies Meta<typeof AtomsGeneral3>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    data,
  },
}
