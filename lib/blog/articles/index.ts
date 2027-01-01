import type { SeedPost } from "../types"
import { argentinaOneWeek } from "./argentina-one-week"
import { flightsArgentinaCartagena } from "./flights-argentina-cartagena"
import { flightsUsCartagena } from "./flights-us-cartagena"
import { incentiveTravelGuide } from "./incentive-travel-guide"
import { privateChefGuide } from "./private-chef-guide"
import { privateIslandDayOrStay } from "./private-island-day-or-stay"

/*
  Articles published from the repository: they appear on the blog as soon as
  they are deployed, alongside the posts managed in Sanity. If a post with the
  same slug is later created in Sanity, that version replaces this one.
*/
export const articles: SeedPost[] = [
  privateIslandDayOrStay,
  argentinaOneWeek,
  incentiveTravelGuide,
  flightsUsCartagena,
  flightsArgentinaCartagena,
  privateChefGuide,
]
