import { BlogArticlePage } from "../../../BlogArticlePage";
import {
  AgmRollsOrSheetsStructuredData,
  buildAgmRollsOrSheetsMetadata
} from "../../../seo";

export const metadata = buildAgmRollsOrSheetsMetadata("zh");

export default function Page() {
  return (
    <>
      <AgmRollsOrSheetsStructuredData lang="zh" />
      <BlogArticlePage lang="zh" page="agmRollsOrSheets" />
    </>
  );
}
