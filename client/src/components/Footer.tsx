import { Rocket } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-300 py-12 border-t border-slate-800">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex flex-col items-center md:items-start gap-4">
            <div className="flex items-center gap-2">
              <div className="bg-primary text-primary-foreground p-1.5 rounded-md">
                <Rocket className="w-4 h-4" />
              </div>
              <span className="font-display font-bold text-lg tracking-tight text-white">
                RapidWeb<span className="text-primary">.io</span>
              </span>
            </div>
            <p className="text-sm max-w-xs text-center md:text-left text-slate-400">
              Professional business websites delivered in 72 hours. 
              Simple, affordable, and hassle-free.
            </p>
          </div>
          
          <div className="text-sm text-slate-500 text-center md:text-right">
            <p>&copy; {new Date().getFullYear()} RapidWeb. All rights reserved.</p>
            <p className="mt-1">Designed for small businesses.</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
