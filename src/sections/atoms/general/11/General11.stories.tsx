import type { Meta, StoryObj } from "@storybook/nextjs"
import { AtomsGeneral11 } from "./General11"
import { data } from "./data"

const meta = {
  title: "Sections/Atoms/General/11",
  component: AtomsGeneral11,
  parameters: {
    // More on how to position stories at: https://storybook.js.org/docs/configure/story-layout
    layout: "fullscreen",
  },
} satisfies Meta<typeof AtomsGeneral11>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    data,
  },
}
