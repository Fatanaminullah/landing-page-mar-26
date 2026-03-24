import type { Meta, StoryObj } from "@storybook/nextjs"
import { AtomsStats6 } from "./Stats6"
import { data } from "./data"

const meta = {
  title: "Sections/Atoms/Stats/6",
  component: AtomsStats6,
  parameters: {
    // More on how to position stories at: https://storybook.js.org/docs/configure/story-layout
    layout: "fullscreen",
  },
} satisfies Meta<typeof AtomsStats6>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    data,
  },
}
