import { DocsLayout } from "fumadocs-ui/layouts/docs";
import { alternativesSource } from "@/lib/source.alternatives";
import { baseOptions } from "@/lib/layout.shared";

export default function Layout({ children }: LayoutProps<"/alternatives">) {
  return (
    <DocsLayout tree={alternativesSource.getPageTree()} {...baseOptions()}>
      {children}
    </DocsLayout>
  );
}
