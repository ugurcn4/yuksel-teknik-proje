import type { Metadata } from "next";
import { BlogAdminClient } from "@/components/admin/BlogAdminClient";

export const metadata: Metadata = {
  title: "Blog Yönetimi",
  robots: { index: false, follow: false },
};

export default function AdminPage() {
  return <BlogAdminClient />;
}
