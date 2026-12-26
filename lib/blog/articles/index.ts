import type { SeedPost } from "../types"
import { privateChefGuide } from "./private-chef-guide"

/*
  Articles published from the repository: they appear on the blog as soon as
  they are deployed, alongside the posts managed in Sanity. If a post with the
  same slug is later created in Sanity, that version replaces this one.
*/
export const articles: SeedPost[] = [privateChefGuide]
