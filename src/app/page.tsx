import { redirect } from "next/navigation";
import { DEFAULT_LANG } from "@/lib/siteConfig";

export default function RootPage() {
  redirect(`/${DEFAULT_LANG}`);
}
