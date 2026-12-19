import { BlogArticlePage } from "../../BlogArticlePage";
import {
  AgmSeparatorBetSurfaceAreaStructuredData,
  buildAgmSeparatorBetSurfaceAreaMetadata
} from "../../seo";

export const metadata = buildAgmSeparatorBetSurfaceAreaMetadata("en");

export default function Page() {
  return (
    <>
      <AgmSeparatorBetSurfaceAreaStructuredData lang="en" />
      <BlogArticlePage lang="en" page="agmSeparatorBetSurfaceArea" />
    </>
  );
}
