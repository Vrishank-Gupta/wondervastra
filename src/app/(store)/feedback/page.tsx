import type { Metadata } from "next";
import { StoryForm } from "@/components/store/story-form";
import { getAllCards } from "@/lib/catalog";

export const metadata: Metadata = {
  title: "Share your experience",
  description: "Bought from WonderVastra, online or at our shop? Tell us how it was.",
  alternates: { canonical: "/feedback" },
};

/** Anyone can share feedback here, order or no order: the link and QR code at the shop counter point here. */
export default async function ShareFeedback() {
  const products = (await getAllCards()).filter((c) => !c.comingSoon).map((c) => ({ id: c.id, name: c.name }));
  return (
    <div className="container-x flex justify-center py-10 sm:py-14">
      <div className="w-full max-w-xl">
        <h1 className="text-4xl text-maroon sm:text-5xl">Share your experience</h1>
        <p className="mt-2 mb-6 text-ink-soft">Bought from us online or at our shop? Tell us how it was. It takes a minute, and it helps other families choose.</p>
        <StoryForm products={products} />
      </div>
    </div>
  );
}
