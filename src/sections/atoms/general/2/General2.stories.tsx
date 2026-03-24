import type { Meta, StoryObj } from "@storybook/nextjs"
import { data } from "./data"
import { AtomsGeneral2 } from "./General2"

const meta = {
  title: "Sections/Atoms/General/2",
  component: AtomsGeneral2,
  parameters: {
    // More on how to position stories at: https://storybook.js.org/docs/configure/story-layout
    layout: "fullscreen",
  },
} satisfies Meta<typeof AtomsGeneral2>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    data,
  },
}
