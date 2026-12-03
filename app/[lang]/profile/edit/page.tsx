import type { Metadata } from "next";
import ProfileEditPage from "../../../profile/edit/page";

export async function generateMetadata({
  params,
}: {
  params: { lang: string };
}): Promise<Metadata> {
  return {
    title: "Edit Profile | GitaTalk",
    description:
      "Edit your GitaTalk profile — name, birth details and avatar.",
    alternates: {
      canonical: `https://www.gitatalk.in/${params.lang}/profile/edit`,
    },
    openGraph: {
      title: "Edit Profile | GitaTalk",
      description:
        "Edit your GitaTalk profile — name, birth details and avatar.",
      url: `https://www.gitatalk.in/${params.lang}/profile/edit`,
      siteName: "GitaTalk",
      type: "website",
    },
  };
}

export default function ProfileEditLangPage() {
  return <ProfileEditPage />;
}
