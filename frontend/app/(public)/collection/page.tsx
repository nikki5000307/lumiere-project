import type { Metadata } from "next";
import { CollectionFilterProvider, FilterBar } from "@/components/collection/CollectionFilter";
import CollectionChapters from "@/components/sections/collection/CollectionChapters";
import CollectionHero from "@/components/sections/collection/CollectionHero";
import PartnerStandards from "@/components/sections/collection/PartnerStandards";

export const metadata: Metadata = { title: "Handmade Collection" };

export default function CollectionPage() {
  return (
    <div className="flex flex-col w-full">
      <CollectionFilterProvider>
        <CollectionHero />
        <FilterBar />
        <CollectionChapters />
        <PartnerStandards />
      </CollectionFilterProvider>
    </div>
  );
}
