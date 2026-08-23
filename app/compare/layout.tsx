import { DocsLayout } from "fumadocs-ui/layouts/docs";
import { compareSource } from "@/lib/source.compare";
import { baseOptions } from "@/lib/layout.shared";

export default function Layout({ children }: LayoutProps<"/compare">) {
  return (
    <DocsLayout tree={compareSource.getPageTree()} {...baseOptions()}>
      {children}
    </DocsLayout>
  );
}
