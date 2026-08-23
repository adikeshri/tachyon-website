import { DocsLayout } from "fumadocs-ui/layouts/docs";
import { blogSource } from "@/lib/source.blog";
import { baseOptions } from "@/lib/layout.shared";

export default function Layout({ children }: LayoutProps<"/blog">) {
  return (
    <DocsLayout tree={blogSource.getPageTree()} {...baseOptions()}>
      {children}
    </DocsLayout>
  );
}
