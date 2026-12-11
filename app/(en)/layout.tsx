import { content } from "@/lib/site";
import { makeMetadata, Shell } from "@/lib/layout";

export const metadata = makeMetadata(content.en);

export default function EnLayout({ children }: { children: React.ReactNode }) {
  return <Shell t={content.en}>{children}</Shell>;
}
