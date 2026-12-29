import { BlogArticlePage } from "../../BlogArticlePage";
import {
  AgmRollsOrSheetsStructuredData,
  buildAgmRollsOrSheetsMetadata
} from "../../seo";

export const metadata = buildAgmRollsOrSheetsMetadata("en");

export default function Page() {
  return (
    <>
      <AgmRollsOrSheetsStructuredData lang="en" />
      <BlogArticlePage lang="en" page="agmRollsOrSheets" />
    </>
  );
}
