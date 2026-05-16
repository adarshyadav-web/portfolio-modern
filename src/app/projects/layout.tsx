import type { Metadata } from "next";
import { pageMetadata } from "@/data/seo";

export const metadata: Metadata = {
    title: pageMetadata.projects.title,
    description: pageMetadata.projects.description,
};

export default function ProjectsLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return <>{children}</>;
}
