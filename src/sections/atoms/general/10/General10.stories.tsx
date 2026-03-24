import type { Meta, StoryObj } from "@storybook/nextjs"
import { AtomsGeneral10 } from "./General10"
import { data } from "./data"

const meta = {
  title: "Sections/Atoms/General/10",
  component: AtomsGeneral10,
  parameters: {
    // More on how to position stories at: https://storybook.js.org/docs/configure/story-layout
    layout: "fullscreen",
  },
} satisfies Meta<typeof AtomsGeneral10>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    data,
  },
}
