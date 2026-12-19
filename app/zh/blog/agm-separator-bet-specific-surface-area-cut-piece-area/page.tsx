import { BlogArticlePage } from "../../../BlogArticlePage";
import {
  AgmSeparatorBetSurfaceAreaStructuredData,
  buildAgmSeparatorBetSurfaceAreaMetadata
} from "../../../seo";

export const metadata = buildAgmSeparatorBetSurfaceAreaMetadata("zh");

export default function Page() {
  return (
    <>
      <AgmSeparatorBetSurfaceAreaStructuredData lang="zh" />
      <BlogArticlePage lang="zh" page="agmSeparatorBetSurfaceArea" />
    </>
  );
}
