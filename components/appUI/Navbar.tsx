import { BarChart3 } from "lucide-react"
import { ThemeToggle } from "./ThemeToggle"


export const Navbar = () => {
    return (
        <header className="border-b border-border bg-card/50 backdrop-blur-sm">
            <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">

                <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                        <BarChart3 className="h-5 w-5" />
                    </div>
                    <div>
                        <h1 className="text-lg font-bold tracking-tight text-foreground sm:text-xl">
                            EDT - Panel de Control
                        </h1>
                        <p className="hidden text-sm text-muted-foreground sm:block">
                            Data Insight Explorer
                        </p>
                    </div>
                </div>

                <div className="flex items-center gap-3">
                    <div className="flex items-center gap-2">
                        <span className="relative flex size-2">
                            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-75"></span>
                            <span className="relative inline-flex size-2 rounded-full bg-green-500"></span>
                        </span>
                        <span className="text-xs text-muted-foreground">En vivo</span>
                    </div>
                    <div className="h-5 w-px bg-border" />
                    <ThemeToggle />
                </div>

            </div>
        </header>
    )
}
