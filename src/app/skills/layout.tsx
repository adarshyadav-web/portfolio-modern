import type { Metadata } from "next";
import { pageMetadata } from "@/data/seo";

export const metadata: Metadata = {
    title: pageMetadata.skills.title,
    description: pageMetadata.skills.description,
};

export default function SkillsLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return <>{children}</>;
}
