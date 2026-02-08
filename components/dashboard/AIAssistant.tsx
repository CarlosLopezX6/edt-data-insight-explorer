import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { AILoadingState } from "./AILoadingState";
import { Lightbulb, Sparkles } from "lucide-react"
import { cn } from "@/lib/utils";


interface AIAssistantProps {
    insights: string[];
    isLoading: boolean;
};
export const AIAssistant = ({ insights, isLoading }: AIAssistantProps) => {
    return (
        <Card className="border-primary/20 bg-card">
        
            <CardHeader className="pb-3">
                <div className="flex items-center justify-between">

                    <div className="flex items-center gap-3">
                        <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10">
                            <Sparkles className="h-5 w-5 text-primary" />
                        </div>
                        <div>
                            <CardTitle className="text-base font-semibold text-foreground">
                                Asistente IA
                            </CardTitle>
                            <p className="text-xs text-muted-foreground">
                                Insights generados automaticamente
                            </p>
                        </div>
                    </div>

                    <Badge
                        variant="outline"
                        className={cn(
                            "text-xs",
                            isLoading
                                ? "border-primary/30 bg-primary/10 text-primary"
                                : "border-emerald-500/30 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400"
                        )}
                    >
                        { isLoading ? <span className="animate-pulse">Procesando...</span> : `${insights.length} insights` }
                    </Badge>

                </div>
            </CardHeader>

            <CardContent className="pt-0">
                { isLoading ? (
                    <AILoadingState />
                ) : (
                    <div className="grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-3 animate-fadeInUp">
                        {insights.map((insight, index) => (
                            <div
                                key={`insight-${index}`}
                                className="flex gap-3 rounded-lg border border-border bg-secondary/50 p-3"
                            >
                                <div className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary/10">
                                    <Lightbulb className="h-3.5 w-3.5 text-primary" />
                                </div>
                                <p className="text-sm leading-relaxed text-secondary-foreground">
                                    {insight}
                                </p>
                            </div>
                        ))}
                    </div>
                )}
            </CardContent>

        </Card>
    )
}
