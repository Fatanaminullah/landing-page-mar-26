import type { Meta, StoryObj } from "@storybook/nextjs"
import { data } from "./data"
import { AtomsBanners2 } from "./Banners2"

const meta = {
  title: "Sections/Atoms/Banners/2",
  component: AtomsBanners2,
  parameters: {
    // More on how to position stories at: https://storybook.js.org/docs/configure/story-layout
    layout: "fullscreen",
  },
} satisfies Meta<typeof AtomsBanners2>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    data,
  },
}
