"use client"

import { useMemo} from "react"
import { FiltersBar } from "./FiltersBar";
import { KPICards } from "./KPICards";
import { AIAssistant } from "./AIAssistant";
import { TrendCharts } from "./TrendCharts";
import {
    getFilteredData,
    getKPISummary,
    getAIInsights,
} from "@/mock/data"
import { useFilters } from "@/hooks/useFilters";


export const Dashboard = () => {

    const { filters, isLoading, setFilters } = useFilters();

    const data = useMemo(() => getFilteredData(filters), [filters]);
    const summary = useMemo(() => getKPISummary(data), [data]);
    const insights = useMemo(() => getAIInsights(filters, summary), [filters, summary]);


    return (
        <div className="min-h-screen bg-background">
            <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
                <div className="space-y-6">
                    <FiltersBar filters={filters} onFiltersChange={setFilters} />

                    <KPICards summary={summary} />

                    <AIAssistant insights={insights} isLoading={isLoading} />

                    <TrendCharts data={data} />
                </div>
            </div>
        </div>
    )
}