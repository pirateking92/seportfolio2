import client from "../../../apollo-client";
import { GET_ABOUT_PAGE } from "../../lib/queries";
import AboutSection from "@/components/AboutSection";

async function getPageData() {
  const { data: aboutData } = await client.query({ query: GET_ABOUT_PAGE });

  const profilePicture = aboutData.page.profilePicture?.profilePicture
    ?.node || {
    sourceUrl: "",
    srcSet: "",
    altText: "",
    id: "",
  };

  return {
    title: aboutData.page.title,
    content: aboutData.page.content,
    profilePicture,
  };
}

export default async function AboutPage() {
  const { title, content, profilePicture } = await getPageData();

  return (
    <div className="mb-12 sm:mb-16 pt-24">
      <AboutSection
        profilePicture={profilePicture}
        title={title}
        content={content}
      />
    </div>
  );
}
