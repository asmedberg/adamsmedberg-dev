import homePage from "./singletons/homePage";
import work from "./documents/work";
import { type SchemaTypeDefinition } from "sanity";

export const schema: { types: SchemaTypeDefinition[] } = {
  types: [homePage, work]
};
