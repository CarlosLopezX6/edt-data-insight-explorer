
export type Category = "all" | "calzado" | "ropa" | "accesorios" | "electronica";
export type Zone = "all" | "norte" | "centro" | "sur" | "occidente";
export type TimePeriod = "7d" | "14d" | "30d" | "90d";

export interface DailyRecord {
    date: string;
    sales: number;
    inventoryRotation: number;
    availableInventory: number;
}

export interface FilterState {
    category: Category;
    zone: Zone;
    period: TimePeriod;
}

export const categoryLabels: Record<Category, string> = {
    all: "Todas las Categorías",
    calzado: "Calzado",
    ropa: "Ropa",
    accesorios: "Accesorios",
    electronica: "Electrónica",
}

export const zoneLabels: Record<Zone, string> = {
    all: "Todas las Zonas",
    norte: "Norte",
    centro: "Centro",
    sur: "Sur",
    occidente: "Occidente",
}

export const periodLabels: Record<TimePeriod, string> = {
    "7d": "7 días",
    "14d": "14 días",
    "30d": "30 días",
    "90d": "90 días",
}


function seededRandom(seed: number): number {
    const x = Math.sin(seed) * 10000;
    return x - Math.floor(x);
}

function generateDailyData(
    category: Category,
    zone: Zone,
    numDays: number
): DailyRecord[] {

    const records: DailyRecord[] = [];
    const catSeed = category === "all" ? 1 : category === "calzado" ? 2 : category === "ropa" ? 3 : category === "accesorios" ? 4 : 5;
    const zoneSeed = zone === "all" ? 10 : zone === "norte" ? 20 : zone === "centro" ? 30 : zone === "sur" ? 40 : 50;

    const baseSales = 8000 + catSeed * 1200 + zoneSeed * 300;
    const baseRotation = 2.5 + catSeed * 0.3 + zoneSeed * 0.05;
    const baseInventory = 1500 + catSeed * 200 + zoneSeed * 80;

    const today = new Date()

    for (let i = numDays - 1; i >= 0; i--) {

        const d = new Date(today);
        d.setDate(d.getDate() - i);
        const seed = catSeed * 1000 + zoneSeed * 100 + i;
        const r = seededRandom(seed);

        const dayOfWeek = d.getDay();
        const weekendFactor = dayOfWeek === 0 || dayOfWeek === 6 ? 1.25 : 1;
        const trendFactor = 1 + (numDays - i) * 0.002;

        records.push({
            date: d.toLocaleDateString("es-MX", { month: "short", day: "numeric" }),
            sales: Math.round(baseSales * weekendFactor * trendFactor * (0.85 + r * 0.3)),
            inventoryRotation: parseFloat(
                (baseRotation * (0.9 + r * 0.2) * trendFactor).toFixed(2)
            ),
            availableInventory: Math.round(baseInventory * (0.8 + r * 0.4)),
        });

    }

    return records
}

function periodToDays(period: TimePeriod): number {
    switch (period) {
        case "7d": return 7
        case "14d": return 14
        case "30d": return 30
        case "90d": return 90
    }
}

export function getFilteredData(filters: FilterState): DailyRecord[] {
    return generateDailyData(filters.category, filters.zone, periodToDays(filters.period));
}

export interface KPISummary {
    totalSales: number;
    avgRotation: number;
    currentInventory: number;
    salesTrend: number;
    rotationTrend: number;
    inventoryTrend: number;
}

export function getKPISummary(data: DailyRecord[]): KPISummary {

    if (data.length === 0) {
        return { totalSales: 0, avgRotation: 0, currentInventory: 0, salesTrend: 0, rotationTrend: 0, inventoryTrend: 0 };
    }

    const totalSales = data.reduce((acc, d) => acc + d.sales, 0);
    const avgRotation = data.reduce((acc, d) => acc + d.inventoryRotation, 0) / data.length;
    const currentInventory = data[data.length - 1].availableInventory;

    const mid = Math.floor(data.length / 2);
    const firstHalf = data.slice(0, mid);
    const secondHalf = data.slice(mid);

    const firstSales = firstHalf.reduce((a, d) => a + d.sales, 0) / firstHalf.length;
    const secondSales = secondHalf.reduce((a, d) => a + d.sales, 0) / secondHalf.length;
    const salesTrend = firstSales > 0 ? ((secondSales - firstSales) / firstSales) * 100 : 0;

    const firstRotation = firstHalf.reduce((a, d) => a + d.inventoryRotation, 0) / firstHalf.length;
    const secondRotation = secondHalf.reduce((a, d) => a + d.inventoryRotation, 0) / secondHalf.length;
    const rotationTrend = firstRotation > 0 ? ((secondRotation - firstRotation) / firstRotation) * 100 : 0;

    const firstInventory = firstHalf.reduce((a, d) => a + d.availableInventory, 0) / firstHalf.length;
    const secondInventory = secondHalf.reduce((a, d) => a + d.availableInventory, 0) / secondHalf.length;
    const inventoryTrend = firstInventory > 0 ? ((secondInventory - firstInventory) / firstInventory) * 100 : 0;


    return {
        totalSales,
        avgRotation: parseFloat(avgRotation.toFixed(2)),
        currentInventory,
        salesTrend: parseFloat(salesTrend.toFixed(1)),
        rotationTrend: parseFloat(rotationTrend.toFixed(1)),
        inventoryTrend: parseFloat(inventoryTrend.toFixed(1)),
    }
}

export function getAIInsights(filters: FilterState, summary: KPISummary): string[] {

    const insights: string[] = [];

    if (summary.salesTrend > 5) {
        insights.push(
            `Las ventas muestran una tendencia positiva de +${summary.salesTrend}% en el período seleccionado. 
            Se recomienda mantener el nivel de inventario para satisfacer la demanda creciente.`
        );
    } else if (summary.salesTrend < -5) {
        insights.push(
            `Se detecta una caída en ventas de ${summary.salesTrend}%. 
            Considere revisar la estrategia de precios o promociones para impulsar el volumen.`
        );
    } else {
        insights.push(
            `Las ventas se mantienen estables en el período actual. 
            Es un buen momento para optimizar márgenes y reducir costos operativos.`
        );
    }

    if (summary.avgRotation < 3) {
        const catLabel = filters.category !== "all" ? categoryLabels[filters.category] : "general";

        insights.push(
            `Se detecta baja rotación de inventario (${summary.avgRotation}x) en la categoría ${catLabel}. 
            Evaluar descuentos o estrategias de bundling para acelerar el desplazamiento de mercancía.`
        );
    } else {
        insights.push(
            `La rotación de inventario es saludable (${summary.avgRotation}x). 
            El stock se desplaza a un ritmo adecuado para mantener la liquidez.`
        );
    }

    if (summary.currentInventory > 2000) {
        insights.push(
            `El inventario disponible (${summary.currentInventory.toLocaleString()} unidades) está por encima del promedio. 
            Considere reducir pedidos a proveedores temporalmente.`
        );
    } else if (summary.currentInventory < 1200) {
        insights.push(
            `Alerta: inventario bajo (${summary.currentInventory.toLocaleString()} unidades). 
            Se recomienda reabastecer antes de que afecte la disponibilidad en tienda.`
        );
    }

    return insights;
}