import type { Meta, StoryObj } from "@storybook/nextjs"
import { AtomsGeneral9 } from "./General9"
import { data } from "./data"

const meta = {
  title: "Sections/Atoms/General/9",
  component: AtomsGeneral9,
  parameters: {
    // More on how to position stories at: https://storybook.js.org/docs/configure/story-layout
    layout: "fullscreen",
  },
} satisfies Meta<typeof AtomsGeneral9>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    data,
  },
}
