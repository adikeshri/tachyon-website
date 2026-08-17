import { DocsLayout } from "fumadocs-ui/layouts/docs";
import { apiSource } from "@/lib/source.api";
import { baseOptions } from "@/lib/layout.shared";

export default function Layout({ children }: LayoutProps<"/api">) {
  return (
    <DocsLayout tree={apiSource.getPageTree()} {...baseOptions()}>
      {children}
    </DocsLayout>
  );
}
