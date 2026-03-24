import type { Meta, StoryObj } from "@storybook/nextjs"
import { data } from "./data"
import { AtomsBanners1 } from "./Banners1"

const meta = {
  title: "Sections/Atoms/Banners/1",
  component: AtomsBanners1,
  parameters: {
    // More on how to position stories at: https://storybook.js.org/docs/configure/story-layout
    layout: "fullscreen",
  },
} satisfies Meta<typeof AtomsBanners1>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    data,
  },
}
