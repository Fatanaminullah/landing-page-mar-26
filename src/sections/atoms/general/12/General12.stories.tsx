import type { Meta, StoryObj } from "@storybook/nextjs"
import { AtomsGeneral12 } from "./General12"
import { data } from "./data"

const meta = {
  title: "Sections/Atoms/General/12",
  component: AtomsGeneral12,
  parameters: {
    // More on how to position stories at: https://storybook.js.org/docs/configure/story-layout
    layout: "fullscreen",
  },
} satisfies Meta<typeof AtomsGeneral12>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    data,
  },
}
