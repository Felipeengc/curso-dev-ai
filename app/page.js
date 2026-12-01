import ConfettiCelebration from "./confetti-celebration";
import { Suspense } from "react";

export const dynamic = "force-dynamic";

async function getTotal() {
  try {
    const response = await fetch(
      "https://www.tabnews.com.br/api/v1/contents?strategy=new&page=1&per_page=1",
      { cache: "no-store", signal: AbortSignal.timeout(5000) },
    );
    if (!response.ok) return null;
    const total = response.headers.get("x-pagination-total-rows");
    return total && /^\d+$/.test(total) ? Number(total) : null;
  } catch {
    return null;
  }
}

async function Total() {
  const total = await getTotal();
  return total !== null ? (
    <>
      <strong>{total.toLocaleString("pt-BR")}</strong>
      <span>conteúdos publicados no TabNews</span>
    </>
  ) : (
    <span>Não foi possível carregar o total de conteúdos agora.</span>
  );
}

export default function Home() {
  return (
    <main className="page">
      <ConfettiCelebration />
      <div className="container">
        <div className="brand">
          <span className="brand-mark">T</span> TabNews{" "}
          <span className="brand-dot">.</span>
        </div>
        <section className="hero">
          <div className="eyebrow">
            <span /> UMA NOVA VERSÃO ESTÁ A CAMINHO
          </div>
          <h1>
            Em construção<span>.</span>
          </h1>
          <p className="description">
            Estamos neste exato momento reconstruindo o TabNews, um lugar na
            internet para quem trabalha com tecnologia e precisa consumir
            conteúdos com valor concreto.
          </p>
          <div className="divider" />
          <div className="bottom">
            <div className="stat">
              <span className="stat-label">CONHECIMENTO QUE NÃO PARA</span>
              <Suspense
                fallback={<span>Carregando total de conteúdos...</span>}
              >
                <Total />
              </Suspense>
            </div>
            <a className="link" href="https://www.tabnews.com.br/">
              Acessar o TabNews <span aria-hidden="true">↗</span>
            </a>
          </div>
        </section>
        <footer>
          FEITO PARA QUEM COMPARTILHA CONHECIMENTO <span>✳</span>
        </footer>
      </div>
    </main>
  );
}
