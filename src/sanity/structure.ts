import type { StructureResolver } from "sanity/structure";
import { HomeIcon } from "@sanity/icons/Home";

// https://www.sanity.io/docs/structure-builder-cheat-sheet
export const structure: StructureResolver = S =>
  S.list()
    .title("Content")
    .items([
      S.listItem()
        .title("Home Page")
        .id("homePage")
        .icon(HomeIcon)
        .child(S.document().schemaType("homePage").documentId("homePage")),
      S.divider(),
      ...S.documentTypeListItems().filter(listItem => {
        return !["homePage"].includes(listItem.getId() as string);
      })
    ]);
