"use client"
import { Cover } from "."
import { bgDefault2 } from "@/assets"
import { Button } from "@/components/ui/button"
import { Link } from "../link"

export default function CoverDemo() {
  return (
    <>
      <Cover className="aspect-square lg:aspect-[6/2.5]">
        <Cover.Image bg={bgDefault2} />

        <Cover.Wrapper>
          <Cover.Content
            title="Antikode"
            text="We are a digital experience design & development agency."
            label="Welcome to"
          >
            <Button>
              <Link href={"#"}>Get Started</Link>
            </Button>
          </Cover.Content>
        </Cover.Wrapper>
      </Cover>
    </>
  )
}
