"use client";

import { useMemo } from "react";
import type { Builder, FounderDrop, Story } from "@/types";
import type { StoryStartup } from "@/data/startupsStoryData";
import {
  searchDiscovery,
  type DiscoveryState,
} from "@/components/discovery/index/model/searchDiscovery";
import useDiscoveryQuery from "@/components/discovery/index/model/useDiscoveryQuery";
import DiscoveryFilterBar from "@/components/discovery/index/filters/DiscoveryFilterBar";
import DiscoveryResults from "@/components/discovery/index/results/DiscoveryResults";
import DiscoverySpotlight from "@/components/discovery/sections/spotlight/DiscoverySpotlight";
import BrowseIndex from "@/components/discovery/sections/browse/BrowseIndex";
import UnderTheLens from "@/components/discovery/sections/under-the-lens/UnderTheLens";
import StartupsToExplore from "@/components/discovery/sections/startups/StartupsToExplore";
import FounderDrops from "@/components/discovery/sections/founder-drops/FounderDrops";
import FromTheLens from "@/components/discovery/sections/stories/FromTheLens";

interface DiscoveryIndexProps {
  builders: Builder[];
  startups: StoryStartup[];
  stories: Story[];
  drops: FounderDrop[];
  initialState: DiscoveryState;
}

export default function DiscoveryIndex({
  builders,
  startups,
  stories,
  drops,
  initialState,
}: DiscoveryIndexProps) {
  const {
    query,
    setQuery,
    focus,
    setFocus,
    isFiltering,
    reset,
  } = useDiscoveryQuery(initialState);

  const results = useMemo(
    () =>
      searchDiscovery(
        { builders, startups, stories },
        { query, focus }
      ),
    [builders, startups, stories, query, focus]
  );

  const totalCount = builders.length + startups.length + stories.length;
  const resultsKey = `${query.trim().toLowerCase()}|${focus}`;

  return (
    <>
      <section
        id="index"
        className="relative scroll-mt-24 pb-10 pt-8 sm:pt-10"
      >
        <div className="mx-auto w-full max-w-container px-6 sm:px-10 lg:px-16 xl:px-20">
          <DiscoveryFilterBar
            query={query}
            onQueryChange={setQuery}
            focus={focus}
            onFocusChange={setFocus}
            resultCount={results.total}
            totalCount={totalCount}
            isFiltering={isFiltering}
            onReset={reset}
          />
        </div>
      </section>

      {isFiltering ? (
        <section className="pb-24 sm:pb-32">
          <div className="mx-auto w-full max-w-container px-6 sm:px-10 lg:px-16 xl:px-20">
            <DiscoveryResults
              key={resultsKey}
              query={query}
              focus={focus}
              results={results}
              onReset={reset}
              onSuggest={(term) => {
                setQuery(term);
                setFocus("all");
              }}
            />
          </div>
        </section>
      ) : (
        <>
          <DiscoverySpotlight
            builders={builders}
            startups={startups}
            stories={stories}
          />
          <BrowseIndex builders={builders} startups={startups} />
          <UnderTheLens builders={builders} />
          <StartupsToExplore startups={startups} />
          <FounderDrops drops={drops} />
          <FromTheLens stories={stories} />
        </>
      )}
    </>
  );
}
