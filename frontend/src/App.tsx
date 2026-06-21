import { useState } from "react";
import { SearchBar } from "@/components/SearchBar";
import { SearchResult } from "@/components/SearchResult";
import { TrendingSearches } from "@/components/TrendingSearches";
import { StatsPanel } from "@/components/StatsPanel";
import { CacheDebugPanel } from "@/components/CacheDebugPanel";
import { ThemeToggle } from "@/components/ThemeToggle";
import { Sparkles } from "lucide-react";

export function App() {
  const [searchResult, setSearchResult] = useState<{
    message: string;
    query: string;
    latencyMs?: number;
  } | null>(null);

  const [activePrefix, setActivePrefix] = useState("");

  return (
    <div className="min-h-svh app-bg">
      <div className="absolute top-4 right-4 z-10">
        <ThemeToggle />
      </div>

      {/* Header */}
      <div className="flex flex-col items-center justify-center pt-20 pb-10 px-4">
        <div className="flex items-center gap-3 mb-3">
          <div className="rounded-2xl bg-primary/15 p-3 ring-1 ring-primary/20 shadow-lg shadow-primary/10">
            <Sparkles className="h-7 w-7 text-primary" />
          </div>
          <h1 className="text-4xl font-bold tracking-tight bg-gradient-to-r from-foreground via-primary to-foreground bg-clip-text text-transparent">
            Typeahead
          </h1>
        </div>
        <p className="text-sm text-muted-foreground max-w-md text-center">
          Real-time search suggestions powered by distributed caching
        </p>
      </div>

      {/* Search area */}
      <div className="max-w-2xl mx-auto px-4 space-y-5">
        <SearchBar
          onSearchResult={(message, query, latencyMs) =>
            setSearchResult({ message, query, latencyMs })
          }
          onPrefixChange={setActivePrefix}
        />

        {searchResult && (
          <SearchResult
            message={searchResult.message}
            query={searchResult.query}
            latencyMs={searchResult.latencyMs}
          />
        )}

        <CacheDebugPanel prefix={activePrefix} />

        <TrendingSearches />
      </div>

      {/* Stats */}
      <div className="max-w-5xl mx-auto px-4 mt-20 pb-16">
        <h2 className="text-sm font-semibold uppercase tracking-wider text-primary/80 mb-4">
          System Metrics
        </h2>
        <StatsPanel />
      </div>
    </div>
  );
}

export default App;
