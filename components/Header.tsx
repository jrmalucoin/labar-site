import ThemeToggle from "./ThemeToggle";

export default function Header() {
  return (
    <header className="sticky top-0 z-50 border-b backdrop-blur bg-white/80 dark:bg-slate-950/80 text-slate-900 dark:text-white">

      <div className="container-custom h-20 flex items-center justify-between">

          <h1 className="font-bold text-xl text-slate-900 dark:text-white">
            LABAR INFORMÁTICA
            Sucesso em Soluções
          </h1>

          <p className="text-xs text-white">
            Sucesso em Soluções
          </p>
        
        <nav className="hidden md:flex gap-8 text-slate-900 dark:text-white">
          <a href="#servicos">Serviços</a>
          <a href="#sobre">Sobre</a>
          <a href="#contato">Contato</a>
        </nav>

        <ThemeToggle />

      </div>

    </header>
  );
}