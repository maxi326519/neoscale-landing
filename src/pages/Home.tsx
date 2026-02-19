// src/App.tsx

function Home() {
  return (
    <div className="font-sans text-gray-800">
      {/* Header */}
      <header className="bg-primary text-white px-8 py-4 flex justify-between items-center">
        <h1 className="text-2xl font-bold">NeoScale</h1>
        <nav className="space-x-6 hidden md:flex">
          <a href="#inicio" className="hover:text-secondary">
            Inicio
          </a>
          <a href="#nosotros" className="hover:text-secondary">
            Nosotros
          </a>
          <a href="#servicios" className="hover:text-secondary">
            Servicios
          </a>
          <a href="#contacto" className="hover:text-secondary">
            Contacto
          </a>
          <a href="#faq" className="hover:text-secondary">
            Preguntas frecuentes
          </a>
        </nav>
      </header>

      {/* Hero */}
      <section
        id="inicio"
        className="bg-light px-8 py-20 text-center md:text-left md:flex items-center justify-between"
      >
        <div className="max-w-lg mx-auto md:mx-0">
          <h2 className="text-4xl font-bold mb-4 text-primary">
            Soluciones Digitales a Medida tu Empresa
          </h2>
          <p className="text-gray-600 mb-6">
            Desarrollamos software, apps y sistemas personalizados con el poder
            de la Inteligencia Artificial.
          </p>
          <button className="bg-secondary text-white px-6 py-3 rounded-lg shadow hover:opacity-90 transition">
            Solicitar Consulta Gratuita
          </button>
        </div>
        <div className="mt-8 md:mt-0 md:w-1/2">
          <img src="" alt="Hero" className="mx-auto" />
        </div>
      </section>

      {/* ¿Quiénes somos? */}
      <section id="nosotros" className="px-8 py-20 bg-white text-center">
        <h3 className="text-3xl font-bold text-primary mb-12">
          ¿Quiénes Somos?
        </h3>
        <div className="max-w-4xl mx-auto">
          <p className="mb-8">
            Somos una Software Factory especializada en crear soluciones
            digitales a medida que se adaptan a tus procesos y visión.
          </p>
          <div className="flex flex-col md:flex-row justify-around items-center gap-6">
            <div className="p-6 bg-light rounded-xl shadow w-full md:w-1/3">
              <h4 className="font-semibold text-lg mb-2">NeoScale</h4>
              <p>
                Innovación y estrategia con Inteligencia Artificial como ventaja
                competitiva.
              </p>
            </div>
            <div className="p-6 bg-light rounded-xl shadow w-full md:w-1/3">
              <h4 className="font-semibold text-lg mb-2">Objetivo</h4>
              <p>Mejorar los procesos de trabajo en tu Pyme o Empresa.</p>
            </div>
          </div>
        </div>
      </section>

      {/* ¿Por qué elegirnos? */}
      <section className="bg-light px-8 py-20 text-center">
        <h3 className="text-3xl font-bold text-primary mb-12">
          ¿Por Qué Elegirnos?
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 max-w-5xl mx-auto">
          {[
            "Sistemas Web y Portales Empresariales",
            "Implementación rápida y acompañamiento",
            "Inteligencia artificial como plus competitivo",
            "Experiencia personalizada en cada proyecto",
          ].map((text, i) => (
            <div
              key={i}
              className="p-6 bg-white rounded-xl shadow hover:shadow-lg transition"
            >
              <p>{text}</p>
            </div>
          ))}
        </div>
        <div className="mt-8">
          <button className="bg-secondary text-white px-6 py-3 rounded-lg shadow hover:opacity-90 transition">
            Solicitar Tu Consulta Gratuita
          </button>
        </div>
      </section>

      {/* Clientes */}
      <section className="px-8 py-16 bg-dark text-white text-center">
        <h3 className="text-2xl font-bold mb-8">
          Clientes que confiaron en nosotros
        </h3>
        <div className="flex flex-wrap justify-center items-center gap-8">
          {[...Array(6)].map((_, i) => (
            <img key={i} src="" alt={`Cliente ${i + 1}`} className="h-12" />
          ))}
        </div>
      </section>

      {/* ¿Qué hacemos? */}
      <section id="servicios" className="px-8 py-20 bg-white text-center">
        <h3 className="text-3xl font-bold text-primary mb-12">¿Qué Hacemos?</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-5xl mx-auto">
          <div>
            <img src="" alt="Servicio 1" className="mx-auto mb-4" />
            <h4 className="font-semibold text-lg mb-2">
              Sistemas Web y Portales
            </h4>
            <p className="mb-4">
              Creamos soluciones digitales a medida para tu negocio.
            </p>
            <button className="bg-secondary text-white px-4 py-2 rounded-lg shadow">
              Ver más
            </button>
          </div>
          <div>
            <img src="" alt="Servicio 2" className="mx-auto mb-4" />
            <h4 className="font-semibold text-lg mb-2">Apps Móviles y PWAs</h4>
            <p className="mb-4">
              Aplicaciones modernas para potenciar tu empresa.
            </p>
            <button className="bg-secondary text-white px-4 py-2 rounded-lg shadow">
              Ver más
            </button>
          </div>
        </div>
      </section>

      {/* CTA Final */}
      <section className="bg-light px-8 py-20 text-center">
        <h3 className="text-2xl font-bold text-primary mb-6">
          ¿Listo para optimizar tu empresa con soluciones digitales a medida?
        </h3>
        <button className="bg-secondary text-white px-6 py-3 rounded-lg shadow hover:opacity-90 transition">
          Agendar una Reunión Gratuita
        </button>
      </section>

      {/* Footer */}
      <footer className="bg-dark text-white px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 max-w-6xl mx-auto">
          <div>
            <h4 className="text-lg font-bold mb-4">NeoScale</h4>
            <p>
              Lorem ipsum is simply dummy text of the printing and typesetting
              industry.
            </p>
          </div>
          {[...Array(3)].map((_, i) => (
            <ul key={i}>
              <h5 className="font-semibold mb-2">Información</h5>
              {[...Array(5)].map((__, j) => (
                <li key={j} className="hover:text-secondary cursor-pointer">
                  Item {j + 1}
                </li>
              ))}
            </ul>
          ))}
        </div>
      </footer>
    </div>
  );
}

export default Home;
