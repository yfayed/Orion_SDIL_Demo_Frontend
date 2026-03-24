async function getGreeting(): Promise<string> {
  try {
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8000"}/`, {
      cache: "no-store",
    });
    if (!res.ok) throw new Error("Network response was not ok");
    const data = (await res.json()) as { message: string };
    return data.message;
  } catch {
    return "Could not reach backend";
  }
}

export default async function Home() {
  const greeting = await getGreeting();

  return (
    <div className="flex flex-1 flex-col items-center justify-center bg-zinc-50 dark:bg-zinc-950">
      <main className="flex flex-col items-center gap-8 text-center px-6">
        <h1 className="text-5xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
          Hello, World!
        </h1>

        <div className="flex flex-col items-center gap-2">
          <p className="text-sm font-medium uppercase tracking-widest text-zinc-400 dark:text-zinc-500">
            Backend says
          </p>
          <p className="rounded-xl border border-zinc-200 bg-white px-6 py-3 font-mono text-lg text-zinc-700 shadow-sm dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300">
            {greeting}
          </p>
        </div>

        <div className="mt-4 flex gap-3 text-sm text-zinc-500 dark:text-zinc-400">
          <span className="rounded-full bg-zinc-100 px-3 py-1 dark:bg-zinc-800">
            Next.js&nbsp;frontend
          </span>
          <span className="rounded-full bg-zinc-100 px-3 py-1 dark:bg-zinc-800">
            FastAPI&nbsp;backend
          </span>
        </div>
      </main>
    </div>
  );
}
