import { content } from "@/lib/site";
import { makeMetadata, Shell } from "@/lib/layout";

export const metadata = makeMetadata(content.fa);

export default function FaLayout({ children }: { children: React.ReactNode }) {
  return <Shell t={content.fa}>{children}</Shell>;
}
