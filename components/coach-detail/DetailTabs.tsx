"use client";

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import OverviewTab from "./OverviewTab";
import LessonsTab from "./LessonsTab";
import AvailabilityTab from "./AvailabilityTab";
import ReviewsTab from "./ReviewsTab";
import PolicyTab from "./PolicyTab";
import { Coach } from "@/data/coaches";

interface DetailTabsProps {
  coach: Coach;
}

const tabs = [
  { value: "overview", label: "Overview" },
  { value: "lessons", label: "Sessions" },
  { value: "availability", label: "Availability" },
  { value: "reviews", label: "Reviews" },
  { value: "policy", label: "Policy" },
];

export default function DetailTabs({ coach }: DetailTabsProps) {
  return (
    <Tabs defaultValue="overview" className="w-full">
      <TabsList className="w-full justify-start gap-0 bg-transparent border-b border-gray-100 rounded-none h-auto p-0 overflow-x-auto">
        {tabs.map((tab) => (
          <TabsTrigger
            key={tab.value}
            value={tab.value}
            className="rounded-none border-b-2 border-transparent data-[state=active]:border-golf-gold data-[state=active]:text-golf-green data-[state=active]:bg-transparent text-gray-300 px-6 py-4 text-[11px] font-medium tracking-widest uppercase whitespace-nowrap"
          >
            {tab.label}
          </TabsTrigger>
        ))}
      </TabsList>

      <TabsContent value="overview" className="pt-10">
        <OverviewTab coach={coach} />
      </TabsContent>
      <TabsContent value="lessons" className="pt-10">
        <LessonsTab coach={coach} />
      </TabsContent>
      <TabsContent value="availability" className="pt-10">
        <AvailabilityTab coach={coach} />
      </TabsContent>
      <TabsContent value="reviews" className="pt-10">
        <ReviewsTab coach={coach} />
      </TabsContent>
      <TabsContent value="policy" className="pt-10">
        <PolicyTab coach={coach} />
      </TabsContent>
    </Tabs>
  );
}
