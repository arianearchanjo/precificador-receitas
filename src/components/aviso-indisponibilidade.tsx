"use client";

export function AvisoIndisponibilidade() {
  return (
    <div
      className="fixed inset-0 z-[9999] flex items-center justify-center overflow-y-auto bg-[#f6f6ed] px-4 py-8 text-ink"
    >
      <section
        role="alertdialog"
        aria-modal="true"
        aria-labelledby="aviso-indisponibilidade-titulo"
        aria-describedby="aviso-indisponibilidade-descricao aviso-indisponibilidade-contato"
        className="w-full max-w-lg rounded-2xl border border-line bg-white p-6 shadow-xl sm:p-8"
      >
        <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-full bg-amber-100 text-amber-800">
          <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className="h-6 w-6">
            <path
              d="M12 8v4m0 4h.01M10.3 3.9 2.5 17.4A1.8 1.8 0 0 0 4 20.1h16a1.8 1.8 0 0 0 1.5-2.7L13.7 3.9a2 2 0 0 0-3.4 0Z"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
        <h1 id="aviso-indisponibilidade-titulo" className="font-display text-3xl font-semibold">
          Sistema temporariamente indisponível
        </h1>
        <p id="aviso-indisponibilidade-descricao" className="mt-4 text-sm leading-relaxed">
          O acesso a este sistema foi suspenso devido ao encerramento da disponibilização do
          serviço.
        </p>
        <p id="aviso-indisponibilidade-contato" className="mt-3 text-sm leading-relaxed">
          Para informações sobre a continuidade do sistema, entre em contato com o responsável pelo
          desenvolvimento.
        </p>
      </section>
    </div>
  );
}
