"use client"

import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select"
import {
    type Category,
    type Zone,
    type TimePeriod,
    type FilterState,
    categoryLabels,
    zoneLabels,
    periodLabels,
} from "@/mock/data"
import { SlidersHorizontal } from "lucide-react"


interface FilterBarProps {
    filters: FilterState;
    onFiltersChange: (filters: FilterState) => void;
}
export const FiltersBar = ({ filters, onFiltersChange }: FilterBarProps) => {
    return (
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">

            <div className="flex items-center gap-2">
                <SlidersHorizontal className="h-4 w-4 text-muted-foreground" />
                <span className="text-sm font-medium text-muted-foreground">
                    Filtros
                </span>
            </div>

            <div className="flex flex-wrap gap-3">

                <Select
                    value={filters.category}
                    onValueChange={(value: Category) =>
                        onFiltersChange({ ...filters, category: value })
                    }
                >
                    <SelectTrigger className="w-45 border-border bg-secondary text-secondary-foreground cursor-pointer">
                        <SelectValue placeholder="Categoria" />
                    </SelectTrigger>
                    <SelectContent>
                        {(Object.keys(categoryLabels) as Category[]).map((key) => (
                            <SelectItem key={key} value={key} className="cursor-pointer">
                                {categoryLabels[key]}
                            </SelectItem>
                        ))}
                    </SelectContent>
                </Select>

                <Select
                    value={filters.zone}
                    onValueChange={(value: Zone) =>
                        onFiltersChange({ ...filters, zone: value })
                    }
                >
                    <SelectTrigger className="w-40 border-border bg-secondary text-secondary-foreground cursor-pointer">
                        <SelectValue placeholder="Zona" />
                    </SelectTrigger>
                    <SelectContent>
                        {(Object.keys(zoneLabels) as Zone[]).map((key) => (
                            <SelectItem key={key} value={key} className="cursor-pointer">
                                {zoneLabels[key]}
                            </SelectItem>
                        ))}
                    </SelectContent>
                </Select>

                <Select
                    value={filters.period}
                    onValueChange={(value: TimePeriod) =>
                        onFiltersChange({ ...filters, period: value })
                    }
                >
                    <SelectTrigger className="w-32.5 border-border bg-secondary text-secondary-foreground cursor-pointer">
                        <SelectValue placeholder="Periodo" />
                    </SelectTrigger>
                    <SelectContent>
                        {(Object.keys(periodLabels) as TimePeriod[]).map((key) => (
                            <SelectItem key={key} value={key} className="cursor-pointer">
                                {periodLabels[key]}
                            </SelectItem>
                        ))}
                    </SelectContent>
                </Select>

            </div>

        </div>
    )
}