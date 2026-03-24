import type { Meta, StoryObj } from "@storybook/nextjs"
import { AtomsBanners3 } from "../3/Banners3"
import { data } from "./data"

const meta = {
  title: "Sections/Atoms/Banners/3",
  component: AtomsBanners3,
  parameters: {
    // More on how to position stories at: https://storybook.js.org/docs/configure/story-layout
    layout: "fullscreen",
  },
} satisfies Meta<typeof AtomsBanners3>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    data,
  },
}
