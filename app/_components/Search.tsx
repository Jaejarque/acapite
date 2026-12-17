import { Search as SearchIcon } from "lucide-react";

export function Search() {
  return (
    <search className="mt-6 max-w-2xl">
      <form className="relative">
        <label htmlFor="busqueda" className="sr-only">
          Buscar en Acápite
        </label>
        <SearchIcon
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 left-4 h-5 w-5 -translate-y-1/2 text-[#22344f]/50"
        />
        <input
          id="busqueda"
          name="q"
          type="search"
          placeholder="Busca tu libro, biblioteca, colección, historieta..."
          className="w-full rounded-xl border border-[#cfd8e5] bg-white py-3.5 pr-4 pl-12 text-sm text-[#22344f] shadow-xs transition-colors placeholder:text-[#22344f]/45 hover:border-[#22344f] focus:ring-[#22344f] focus:border-[#22344f] focus:outline-0 focus:ring-1"
        />
      </form>
    </search>
  );
}
