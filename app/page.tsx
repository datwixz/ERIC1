// Șterge "user client" de aici, nu ai nevoie de el în această pagină
// deoarece nu folosești useState sau butoane cu click-uri complexe aici.

export default function HomePage() {
  return (
    <div className="flex flex-col items-center">
      {/* Secțiunea Hero */}
      <section className="w-full py-20 md:py-32 px-4 bg-white">
        <div className="max-w-5xl mx-auto text-center">
          <h1 className="text-5xl md:text-7xl font-extrabold text-gray-900 tracking-tight mb-6">
            Construiește ceva <br /> 
            <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
              cu adevărat fain.
            </span>
          </h1>
    
          <p className="max-w-2xl mx-auto text-lg md:text-xl text-gray-600 mb-10 leading-relaxed">
            Aceasta este pagina ta principală. Am configurat totul cu Next.js 15 și Turbopack. 
            Acum poți începe să adaugi conținutul tău original aici.
          </p>

          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <button className="px-8 py-4 bg-blue-600 text-white rounded-full font-bold text-lg hover:bg-blue-700 transition-all shadow-lg hover:shadow-blue-200 active:scale-95">
              Lansează Proiectul
            </button>
            <button className="px-8 py-4 bg-white text-gray-700 border border-gray-200 rounded-full font-bold text-lg hover:bg-gray-50 transition-all active:scale-95">
              Află Mai Multe
            </button>
          </div>
        </div>
      </section>

      {/* Secțiune de Content */}
      <section className="w-full py-20 bg-gray-50 border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-12">
          {[
            { title: "Rapiditate", desc: "Optimizat cu Turbopack pentru o viteză de dezvoltare incredibilă." },
            { title: "Responsive", desc: "Arată impecabil pe orice dispozitiv, de la telefon la desktop." },
            { title: "Modern", desc: "Folosește cele mai noi standarde din ecosistemul React și Next.js." }
          ].map((feature, i) => (
            <div key={i} className="group p-8 bg-white rounded-3xl border border-gray-200 hover:border-blue-500 transition-all hover:shadow-2xl">
              <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-2xl flex items-center justify-center mb-6 font-bold text-xl group-hover:bg-blue-600 group-hover:text-white transition-colors">
                {i + 1}
              </div>
              <h3 className="text-2xl font-bold mb-4 text-gray-900">{feature.title}</h3>
              <p className="text-gray-600 leading-relaxed">
                {feature.desc}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
