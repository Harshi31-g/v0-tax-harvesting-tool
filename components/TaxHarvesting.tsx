'use client';

import { useHarvesting } from '@/context/HarvestingContext';
import { PreHarvestingCard } from './PreHarvestingCard';
import { AfterHarvestingCard } from './AfterHarvestingCard';
import { HoldingsTable } from './HoldingsTable';
import { InfoBanner } from './InfoBanner';

export function TaxHarvesting() {
  const {
    preHarvesting,
    postHarvesting,
    holdings,
    selectedHoldings,
    savings,
    loading,
    error,
    toggleHolding,
    selectAllHoldings,
  } = useHarvesting();

  if (error) {
    return (
      <div className="min-h-screen bg-slate-950 text-white p-4 md:p-8">
        <div className="max-w-6xl mx-auto">
          <div className="bg-red-900/30 border border-red-700 rounded-lg p-4">
            <p className="text-red-300">{error}</p>
          </div>
        </div>
      </div>
    );
  }

  const showSavingsMessage =
    preHarvesting &&
    postHarvesting &&
    preHarvesting.realizedCapitalGains > postHarvesting.realizedCapitalGains;

  return (
    <div className="min-h-screen bg-slate-950 text-white p-4 md:p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl md:text-4xl font-bold mb-2">Tax Harvesting</h1>
          <a href="#" className="text-blue-400 text-sm hover:text-blue-300">
            How it works?
          </a>
        </div>

        {/* Info Banner */}
        <InfoBanner />

        {/* Cards Container */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          {/* Pre-Harvesting Card */}
          <div>
            {loading ? (
              <div className="bg-slate-900 rounded-lg p-6 h-96 flex items-center justify-center">
                <div className="text-center">
                  <div className="inline-block">
                    <svg
                      className="animate-spin h-8 w-8 text-blue-400"
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 24 24"
                    >
                      <circle
                        className="opacity-25"
                        cx="12"
                        cy="12"
                        r="10"
                        stroke="currentColor"
                        strokeWidth="4"
                      />
                      <path
                        className="opacity-75"
                        fill="currentColor"
                        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                      />
                    </svg>
                  </div>
                  <p className="text-gray-400 mt-3">Loading data...</p>
                </div>
              </div>
            ) : (
              <PreHarvestingCard gains={preHarvesting} />
            )}
          </div>

          {/* After-Harvesting Card */}
          <div>
            <AfterHarvestingCard
              gains={postHarvesting}
              savings={savings}
              showSavings={showSavingsMessage}
            />
          </div>
        </div>

        {/* Holdings Table */}
        {!loading && (
          <HoldingsTable
            holdings={holdings}
            selectedHoldings={selectedHoldings}
            onToggleHolding={toggleHolding}
            onSelectAll={selectAllHoldings}
          />
        )}
      </div>
    </div>
  );
}
