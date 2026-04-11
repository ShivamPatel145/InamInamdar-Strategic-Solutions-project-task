import { redirect } from "next/navigation";

// The real homepage lives at app/page.tsx (root level, outside this group)
export default function MarketingIndexRedirect() {
  redirect("/");
}

