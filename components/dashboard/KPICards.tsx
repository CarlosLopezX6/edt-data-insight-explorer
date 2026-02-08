import { Card, CardContent } from "@/components/ui/card"
import { DollarSign, RefreshCw, Package, TrendingUp, TrendingDown } from "lucide-react"
import { formatCurrency } from "@/utils/formatCurrency";
import type { KPISummary } from "@/mock/data"


interface KPICardData {
    title: string;
    value: string;
    trend: number;
    icon: React.ReactNode;
    description: string;
}

interface KPICardsProps {
    summary: KPISummary;
}
export const KPICards = ({ summary }: KPICardsProps) => {

    const cards: KPICardData[] = [
        {
            title: "Ventas Totales",
            value: formatCurrency(summary.totalSales),
            trend: summary.salesTrend,
            icon: <DollarSign className="h-5 w-5" />,
            description: "Valor monetario vendido",
        },
        {
            title: "Rotacion de Inventario",
            value: `${summary.avgRotation}x`,
            trend: summary.rotationTrend,
            icon: <RefreshCw className="h-5 w-5" />,
            description: "Indice de desplazamiento",
        },
        {
            title: "Inventario Disponible",
            value: `${summary.currentInventory.toLocaleString()} uds`,
            trend: summary.inventoryTrend,
            icon: <Package className="h-5 w-5" />,
            description: "Stock actual en almacen",
        },
    ]

    
    return (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {cards.map((card) => (

                <Card
                    key={card.title}
                    className="border-border bg-card transition-colors hover:border-primary/30"
                >
                    <CardContent className="px-6 py-2">

                        <div className="flex items-center justify-between">
                            <p className="text-sm font-medium text-muted-foreground">
                                {card.title}
                            </p>
                            <div className="rounded-lg bg-primary/10 p-2 text-primary">
                                {card.icon}
                            </div>
                        </div>

                        <div className="mt-2">
                            <p className="text-3xl font-bold tracking-tight text-foreground">
                                {card.value}
                            </p>
                        </div>

                        <div className="mt-3 flex items-center gap-2">

                            {card.trend >= 0 ? (
                                <span className="flex items-center gap-1 rounded-full bg-emerald-500/10 px-2 py-0.5 text-xs font-medium text-emerald-600 dark:text-emerald-400">
                                    <TrendingUp className="h-3 w-3" />
                                    +{card.trend}%
                                </span>
                            ) : (
                                <span className="flex items-center gap-1 rounded-full bg-destructive/10 px-2 py-0.5 text-xs font-medium text-destructive">
                                    <TrendingDown className="h-3 w-3" />
                                    {card.trend}%
                                </span>
                            )}

                            <span className="text-xs text-muted-foreground">
                                {card.description}
                            </span>
                            
                        </div>

                    </CardContent>
                </Card>
            ))}
        </div>
    )
}