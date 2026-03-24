import type { Meta, StoryObj } from "@storybook/nextjs"
import { AtomsGeneral4 } from "./General4"
import { data } from "./data"

const meta = {
  title: "Sections/Atoms/General/4",
  component: AtomsGeneral4,
  parameters: {
    // More on how to position stories at: https://storybook.js.org/docs/configure/story-layout
    layout: "fullscreen",
  },
} satisfies Meta<typeof AtomsGeneral4>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    data,
  },
}
