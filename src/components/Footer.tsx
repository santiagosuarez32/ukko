import Link from "next/link";

export default function Footer() {
  return (
    <footer className="py-16 px-6 md:px-10 bg-carbon text-white">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-[minmax(0,1.15fr)_repeat(3,minmax(0,1fr))] gap-x-10 gap-y-10 mb-14">
          <div className="w-full max-w-xs">
            <div className="relative h-16 w-44 mb-5">
              <img
                src="/logo.webp"
                alt="Logo de Ukko Energy"
                width={176}
                height={64}
                className="h-full w-full object-contain object-left"
              />
            </div>
            <p className="max-w-[280px] text-white/60 !leading-[1.06] font-medium">
              Liderando la transición global hacia las energías renovables con tecnología de vanguardia y prácticas sostenibles.
            </p>
          </div>
          <div className="flex min-w-0 flex-col gap-3 text-sm sm:text-base">
            <div className="font-bold text-emerald mb-2 text-sm">Navegación</div>
            <Link href="/sobre-nosotros" className="text-white/60 hover:text-white transition-colors font-medium">Nosotros</Link>
            <Link href="/#unidades" className="text-white/60 hover:text-white transition-colors font-medium">Unidades de Negocio</Link>
            <Link href="/#metodologia" className="text-white/60 hover:text-white transition-colors font-medium">Metodología</Link>
            <Link href="/#clientes" className="text-white/60 hover:text-white transition-colors font-medium">Clientes</Link>
          </div>
          <div className="flex min-w-0 flex-col gap-3 text-sm sm:text-base">
            <div className="font-bold text-emerald mb-2 text-sm">Contacto</div>
            <a href="mailto:contacto@ukkoenergy.com" className="text-white/60 hover:text-white transition-colors font-medium">contacto@ukkoenergy.com</a>
            <p className="text-white/50 text-sm !leading-[1.06] mt-2">
              Buenos Aires, Argentina<br />
              UKKO ENERGY SOLUTIONS
            </p>
          </div>
          <div className="flex min-w-0 flex-col gap-3 text-sm sm:text-base">
            <div className="font-bold text-emerald mb-2 text-sm">Redes Sociales</div>
            <a
              href="https://www.linkedin.com/company/ukko-energy-solutions"
              target="_blank"
              rel="noopener noreferrer"
              className="text-white/60 hover:text-white transition-colors font-medium flex items-center gap-2"
            >
              LinkedIn
            </a>
            <a
              href="https://www.youtube.com/@ukkoenergy"
              target="_blank"
              rel="noopener noreferrer"
              className="text-white/60 hover:text-white transition-colors font-medium flex items-center gap-2"
            >
              YouTube
            </a>
          </div>
        </div>
        <div className="pt-12 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="text-white/40 text-xs font-medium">© 2026 Ukko Energy Solutions. Todos los derechos reservados.</div>
        </div>
      </div>
    </footer>
  );
}
