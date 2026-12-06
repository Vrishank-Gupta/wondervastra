import { AudiencePage, audienceMetadata } from "@/components/store/audience-page";

export const generateMetadata = () => audienceMetadata("kids");
export default function Page({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  return <AudiencePage who="kids" searchParams={searchParams} />;
}
