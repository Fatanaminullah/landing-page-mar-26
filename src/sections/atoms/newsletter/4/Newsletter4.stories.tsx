import type { Meta, StoryObj } from "@storybook/nextjs"
import { AtomsNewsletter4 } from "./Newsletter4"
import { data } from "./data"

const meta = {
  title: "Sections/Atoms/Newsletter/4",
  component: AtomsNewsletter4,
  parameters: {
    // More on how to position stories at: https://storybook.js.org/docs/configure/story-layout
    layout: "fullscreen",
  },
} satisfies Meta<typeof AtomsNewsletter4>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    data,
  },
}
