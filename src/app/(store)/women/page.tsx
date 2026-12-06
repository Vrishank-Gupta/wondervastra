import { AudiencePage, audienceMetadata } from "@/components/store/audience-page";

export const generateMetadata = () => audienceMetadata("women");
export default function Page({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  return <AudiencePage who="women" searchParams={searchParams} />;
}
