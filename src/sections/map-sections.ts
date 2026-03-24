import { AtomsBanners1Props } from "./atoms/banners/1/Banners1"
import { AtomsBanners2Props } from "./atoms/banners/2/Banners2"
import { AtomsBanners3Props } from "./atoms/banners/3/Banners3"
import { AtomsBanners4Props } from "./atoms/banners/4/Banners4"
import { AtomsBlog1Props } from "./atoms/blog/1/Blog1"
import { AtomsBlog2Props } from "./atoms/blog/2/Blog2"
import { AtomsBlog3Props } from "./atoms/blog/3/Blog3"
import { AtomsBlog4Props } from "./atoms/blog/4/Blog4"
import { AtomsBlog5Props } from "./atoms/blog/5/Blog5"
import { AtomsBlog6Props } from "./atoms/blog/6/Blog6"
import { AtomsBlog7Props } from "./atoms/blog/7/Blog7"
import { AtomsBlog8Props } from "./atoms/blog/8/Blog8"
import { AtomsContact1Props } from "./atoms/contact/1/Contact1"
import { AtomsContact2Props } from "./atoms/contact/2/Contact2"
import { AtomsFooter1Props } from "./atoms/footer/1/Footer1"
import { AtomsGeneral2Props } from "./atoms/general/2/General2"
import { AtomsGeneral3Props } from "./atoms/general/3/General3"
import { AtomsGeneral4Props } from "./atoms/general/4/General4"
import { AtomsGeneral5Props } from "./atoms/general/5/General5"
import { AtomsGeneral8Props } from "./atoms/general/8/General8"
import { AtomsGeneral9Props } from "./atoms/general/9/General9"
import { AtomsGeneral10Props } from "./atoms/general/10/General10"
import { AtomsGeneral11Props } from "./atoms/general/11/General11"
import { AtomsGeneral12Props } from "./atoms/general/12/General12"
import { AtomsGeneral14Props } from "./atoms/general/14/General14"
import { AtomsGeneral15Props } from "./atoms/general/15/General15"
import { AtomsThumbnails2Props } from "./atoms/thumbnails/2/Thumbnails2"
import { AtomsThumbnails5Props } from "./atoms/thumbnails/5/Thumbnails5"

export type SectionsName =
  | "AtomsBanners1"
  | "AtomsBanners2"
  | "AtomsBanners3"
  | "AtomsBanners4"
  | "AtomsBlog1"
  | "AtomsBlog2"
  | "AtomsBlog3"
  | "AtomsBlog4"
  | "AtomsBlog5"
  | "AtomsBlog6"
  | "AtomsBlog7"
  | "AtomsBlog8"
  | "AtomsContact1"
  | "AtomsContact2"
  | "AtomsFooter1"
  | "AtomsGeneral2"
  | "AtomsGeneral3"
  | "AtomsGeneral4"
  | "AtomsGeneral5"
  | "AtomsGeneral8"
  | "AtomsGeneral9"
  | "AtomsGeneral10"
  | "AtomsGeneral11"
  | "AtomsGeneral12"
  | "AtomsGeneral13"
  | "AtomsGeneral14"
  | "AtomsGeneral15"
  | "AtomsThumbnails2"
  | "AtomsThumbnails5"

export type SectionsMappingProps = {
  sort: number
} & (
  | {
      section_name: "AtomsBanners1"
      key: "banners1"
      details: AtomsBanners1Props
    }
  | {
      section_name: "AtomsBanners2"
      key: "banners2"
      details: AtomsBanners2Props
    }
  | {
      section_name: "AtomsBanners3"
      key: "banners3"
      details: AtomsBanners3Props
    }
  | {
      section_name: "AtomsBanners4"
      key: "banners4"
      details: AtomsBanners4Props
    }
  | {
      section_name: "AtomsBlog1"
      key: "blog1"
      details: AtomsBlog1Props
    }
  | {
      section_name: "AtomsBlog2"
      key: "blog2"
      details: AtomsBlog2Props
    }
  | {
      section_name: "AtomsBlog3"
      key: "blog3"
      details: AtomsBlog3Props
    }
  | {
      section_name: "AtomsBlog4"
      key: "blog4"
      details: AtomsBlog4Props
    }
  | {
      section_name: "AtomsBlog5"
      key: "blog5"
      details: AtomsBlog5Props
    }
  | {
      section_name: "AtomsBlog6"
      key: "blog6"
      details: AtomsBlog6Props
    }
  | {
      section_name: "AtomsBlog7"
      key: "blog7"
      details: AtomsBlog7Props
    }
  | {
      section_name: "AtomsBlog8"
      key: "blog8"
      details: AtomsBlog8Props
    }
  | {
      section_name: "AtomsContact1"
      key: "contact1"
      details: AtomsContact1Props
    }
  | {
      section_name: "AtomsContact2"
      key: "contact2"
      details: AtomsContact2Props
    }
  | {
      section_name: "AtomsFooter1"
      key: "footer1"
      details: AtomsFooter1Props
    }
  | {
      section_name: "AtomsGeneral2"
      key: "general2"
      details: AtomsGeneral2Props
    }
  | {
      section_name: "AtomsGeneral3"
      key: "general3"
      details: AtomsGeneral3Props
    }
  | {
      section_name: "AtomsGeneral4"
      key: "general4"
      details: AtomsGeneral4Props
    }
  | {
      section_name: "AtomsGeneral5"
      key: "general5"
      details: AtomsGeneral5Props
    }
  | {
      section_name: "AtomsGeneral8"
      key: "general8"
      details: AtomsGeneral8Props
    }
  | {
      section_name: "AtomsGeneral9"
      key: "general9"
      details: AtomsGeneral9Props
    }
  | {
      section_name: "AtomsGeneral10"
      key: "general10"
      details: AtomsGeneral10Props
    }
  | {
      section_name: "AtomsGeneral11"
      key: "general11"
      details: AtomsGeneral11Props
    }
  | {
      section_name: "AtomsGeneral12"
      key: "general12"
      details: AtomsGeneral12Props
    }
  | {
      section_name: "AtomsGeneral13"
      key: "general13"
      details: Record<string, unknown>
    }
  | {
      section_name: "AtomsGeneral14"
      key: "general14"
      details: AtomsGeneral14Props
    }
  | {
      section_name: "AtomsGeneral15"
      key: "general15"
      details: AtomsGeneral15Props
    }
  | {
      section_name: "AtomsThumbnails2"
      key: "thumbnails2"
      details: AtomsThumbnails2Props
    }
  | {
      section_name: "AtomsThumbnails5"
      key: "thumbnails5"
      details: AtomsThumbnails5Props
    }
  | {
      section_name: "FlexibleSection"
      key: "flexible"
      details: Record<string, unknown> // This can be any type for flexible sections
    }
)[]
