"use client"

import { useState, useRef, useCallback, useEffect } from "react"
import { useQueryStates } from "nuqs"
import type { FilterState } from "@/mock/data"
import {
    categoryParser,
    zoneParser,
    periodParser,
} from "@/lib/queryFilters"


export const useFilters = () => {

    const [filters, setFilters] = useQueryStates(
        {
            category: categoryParser.withDefault("all"),
            zone: zoneParser.withDefault("all"),
            period: periodParser.withDefault("7d"),
        },
        { shallow: false }
    )

    const [isLoading, setIsLoading] = useState(false);
    const timeoutRef = useRef<NodeJS.Timeout | null>(null);


    const updateFilters = useCallback((newFilters: FilterState) => {
        setFilters(newFilters);
        setIsLoading(true);

        if (timeoutRef.current) {
            clearTimeout(timeoutRef.current);
        }

        const delay = 1500 + Math.random() * 1000;

        timeoutRef.current = setTimeout(() => {
            setIsLoading(false);
        }, delay);
    }, [setFilters]);


    useEffect(() => {
        return () => {
            if (timeoutRef.current) {
                clearTimeout(timeoutRef.current);
            }
        }
    }, [])

    
    return {
        filters,
        isLoading,
        setFilters: updateFilters,
    }
}

