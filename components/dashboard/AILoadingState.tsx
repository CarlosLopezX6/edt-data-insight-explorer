import { Loader2, Sparkles } from "lucide-react"


const loadingMessages = [
    "Calculando métricas...",
    "Analizando tendencias...",
    "Generando insights...",
];


export const AILoadingState = () => {
    return (
        <div className="flex flex-col items-center justify-center gap-4 pb-8 animate-fadeInUp">
            <div className="relative flex h-12 w-12 items-center justify-center">
                <Loader2 className="h-8 w-8 animate-spin text-primary" />
                <Sparkles className="absolute h-4 w-4 text-primary animate-pulse" />
            </div>
            <div className="flex flex-col items-center gap-2">
                {loadingMessages.map((msg, i) => (
                    <p
                        key={msg}
                        className="text-sm text-muted-foreground animate-pulse"
                        style={{ animationDelay: `${i * 400}ms` }}
                    >
                        {msg}
                    </p>
                ))}
            </div>
        </div>
    )
}
