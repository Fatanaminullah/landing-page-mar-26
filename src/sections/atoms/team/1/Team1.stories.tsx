import type { Meta, StoryObj } from "@storybook/nextjs"
import { AtomsTeam1 } from "./Team1"
import { data } from "./data"

const meta = {
  title: "Sections/Atoms/Team/1",
  component: AtomsTeam1,
  parameters: {
    // More on how to position stories at: https://storybook.js.org/docs/configure/story-layout
    layout: "fullscreen",
  },
} satisfies Meta<typeof AtomsTeam1>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    data,
  },
}
