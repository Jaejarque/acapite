import { Search } from "./_components/Search";

export default function Home() {
  return (
    <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-12 sm:px-6">
      <h1 className="font-serif text-4xl font-semibold tracking-tight text-black sm:text-5xl">
        Acápite
      </h1>
      <p className="mt-2 text-sm text-[#22344f]/65 sm:text-base">
        3 bibliotecas, 12 libros
      </p>

      <Search />
    </main>
  );
}
