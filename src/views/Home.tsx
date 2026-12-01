import { Layout } from "./Layout.tsx";

/** The landing page. A placeholder until the add-link and queue views land (NZDL-7, NZDL-11). */
export function HomePage() {
  return (
    <Layout title="nzdl">
      <main class="mx-auto max-w-2xl px-6 py-16">
        <h1 class="text-3xl font-bold tracking-tight">nzdl</h1>
        <p class="mt-2 text-sm text-neutral-400">MEGA downloader — paste a public link, it downloads to the server.</p>
      </main>
    </Layout>
  );
}
