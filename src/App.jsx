import { useState } from 'react';

function Navbar({ currentPage, setCurrentPage }) {
  const links = [
    { id: 'home', label: 'Forside' },
    { id: 'products', label: 'Produkter' },
    { id: 'hours', label: 'Åpningstider' },
    { id: 'contact', label: 'Kontakt' }
  ];

  return (
    <nav className="bg-yellow-100 shadow-md">
      <div className="max-w-6xl mx-auto px-4">
        <ul className="flex justify-center gap-8 py-4">
          {links.map(({ id, label }) => (
            <li key={id}>
              <button
                onClick={() => setCurrentPage(id)}
                className={`font-semibold text-lg hover:text-yellow-700 focus:outline-yellow-400 transition-colors ${currentPage === id ? 'text-yellow-800 underline' : 'text-yellow-600'}`}
                aria-current={currentPage === id ? 'page' : undefined}
                type="button"
              >
                {label}
              </button>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}

function Home() {
  return (
    <section className="text-center max-w-4xl mx-auto px-4 py-12">
      <h1 className="text-4xl font-bold mb-4 text-yellow-800">Velkommen til Fruen Bakeri</h1>
      <p className="text-yellow-700 text-lg sm:text-xl">
        Ditt lokale bakeri hvor vi lager ferske, hjemmelagde brød, kaker og bakervarer av høy kvalitet.
      </p>
      <img
        src="https://images.unsplash.com/photo-1525755662778-989d0524087e?auto=format&fit=crop&w=800&q=80"
        alt="Nydelige bakervarer"
        className="mx-auto mt-8 rounded-lg shadow-lg max-w-full h-auto"
      />
    </section>
  );
}

function Products() {
  const products = [
    { id: 1, name: 'Surdeigsbrød', description: 'Rustikt og smakfullt surdeigsbrød laget med naturlig gjær.', price: '45,-' },
    { id: 2, name: 'Kanelbolle', description: 'Myke boller med kanel og sukker, toppet med melisglasur.', price: '30,-' },
    { id: 3, name: 'Sjokoladekake', description: 'Saftig sjokoladekake med rik glasur.', price: '45,- per stykke' },
    { id: 4, name: 'Croissant', description: 'Smørfylt og sprø croissant, perfekt til frokost.', price: '35,-' }
  ];

  return (
    <section className="max-w-4xl mx-auto px-4 py-12">
      <h2 className="text-3xl font-bold mb-6 text-yellow-800">Våre Produkter</h2>
      <ul className="grid gap-8 sm:grid-cols-2">
        {products.map(({ id, name, description, price }) => (
          <li key={id} className="border rounded-lg p-6 shadow-sm bg-yellow-50 hover:shadow-md transition-shadow">
            <h3 className="text-xl font-semibold text-yellow-700 mb-2">{name}</h3>
            <p className="text-yellow-700 mb-4">{description}</p>
            <p className="font-semibold text-yellow-900">Pris: {price}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}

function OpeningHours() {
  const hours = [
    { day: 'Mandag - Fredag', time: '07:00 - 18:00' },
    { day: 'Lørdag', time: '08:00 - 15:00' },
    { day: 'Søndag', time: 'Stengt' }
  ];

  return (
    <section className="max-w-md mx-auto px-4 py-12 text-yellow-800">
      <h2 className="text-3xl font-bold mb-6 text-yellow-800 text-center">Åpningstider</h2>
      <table className="w-full border-collapse">
        <tbody>
          {hours.map(({ day, time }) => (
            <tr key={day} className="border-b border-yellow-300">
              <td className="py-2 font-semibold">{day}</td>
              <td className="py-2 text-right">{time}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}

function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Her kan man senere legge til backend-integrasjon for innsendelse
    setSubmitted(true);
    setFormData({ name: '', email: '', message: '' });
  };

  return (
    <section className="max-w-lg mx-auto px-4 py-12 text-yellow-900">
      <h2 className="text-3xl font-bold mb-6 text-yellow-800 text-center">Kontakt oss</h2>
      {submitted ? (
        <p className="text-green-700 font-semibold text-center">Takk for meldingen! Vi tar kontakt så snart vi kan.</p>
      ) : (
        <form onSubmit={handleSubmit} className="flex flex-col gap-6">
          <label className="flex flex-col">
            Navn
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
              className="mt-1 p-2 border border-yellow-400 rounded focus:outline-yellow-500"
              aria-label="Navn"
            />
          </label>
          <label className="flex flex-col">
            E-post
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
              className="mt-1 p-2 border border-yellow-400 rounded focus:outline-yellow-500"
              aria-label="E-post"
            />
          </label>
          <label className="flex flex-col">
            Melding
            <textarea
              name="message"
              value={formData.message}
              onChange={handleChange}
              rows={5}
              required
              className="mt-1 p-2 border border-yellow-400 rounded resize-y focus:outline-yellow-500"
              aria-label="Melding"
            />
          </label>
          <button
            type="submit"
            className="bg-yellow-600 hover:bg-yellow-700 text-white font-semibold py-2 rounded transition-colors"
          >
            Send melding
          </button>
        </form>
      )}
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-yellow-100 text-yellow-700 py-6 mt-12 text-center text-sm">
      © 2024 Fruen Bakeri. Alle rettigheter reservert.
    </footer>
  );
}

function App() {
  const [currentPage, setCurrentPage] = useState('home');

  let mainContent;
  switch (currentPage) {
    case 'products':
      mainContent = <Products />;
      break;
    case 'hours':
      mainContent = <OpeningHours />;
      break;
    case 'contact':
      mainContent = <Contact />;
      break;
    case 'home':
    default:
      mainContent = <Home />;
      break;
  }

  return (
    <div className="min-h-screen flex flex-col bg-yellow-50 text-yellow-900">
      <Navbar currentPage={currentPage} setCurrentPage={setCurrentPage} />
      <main className="flex-grow px-4 py-8"> {mainContent} </main>
      <Footer />
    </div>
  );
}

export default App;
