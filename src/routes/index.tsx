import { createFileRoute } from "@tanstack/react-router";

const sourceSite = "https://monjaroxo-ao.lovable.app";
const description =
  "Responda a avaliação de 1 minuto e receba a receita personalizada do Mounjaro Roxo Japonês.";
const coverImage =
  "https://monjaroxo-ao.lovable.app/site-assets/mounjaro-roxo-japones-capa.webp";

export const Route = createFileRoute("/")({
  loader: ({ location }) => ({ search: location.searchStr, hash: location.hash }),
  head: () => ({
    meta: [
      { title: "Avaliação de 1 Minuto - Mounjaro Roxo Japonês" },
      { name: "description", content: description },
      { property: "og:title", content: "Avaliação de 1 Minuto - Mounjaro Roxo Japonês" },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:image", content: coverImage },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: coverImage },
    ],
  }),
  component: Index,
});

function Index() {
  const { search, hash } = Route.useLoaderData();

  return (
    <main aria-label="Avaliação de 1 Minuto - Mounjaro Roxo Japonês">
      <iframe
        title="Avaliação de 1 Minuto - Mounjaro Roxo Japonês"
        src={`${sourceSite}${search}${hash}`}
        allow="autoplay; fullscreen; picture-in-picture"
        style={{
          position: "fixed",
          inset: 0,
          display: "block",
          width: "100%",
          height: "100dvh",
          border: 0,
          backgroundColor: "#ffffff",
        }}
      />
    </main>
  );
}
