import React, { useState } from 'react';

/*
  Aplikacja: Kategorie zdjęć
  Jeden komponent zgodnie z wymaganiami INF.04
*/

const poczatkoweZdjecia = [
  {id: 0, alt: "Mak", filename: "obraz1.jpg", category: 1, downloads: 35},
  {id: 1, alt: "Bukiet", filename: "obraz2.jpg", category: 1, downloads: 43},
  {id: 2, alt: "Dalmatyńczyk", filename: "obraz3.jpg", category: 2, downloads: 2},
  {id: 3, alt: "Świnka morska", filename: "obraz4.jpg", category: 2, downloads: 53},
  {id: 4, alt: "Rotwailer", filename: "obraz5.jpg", category: 2, downloads: 43},
  {id: 5, alt: "Audi", filename: "obraz6.jpg", category: 3, downloads: 11},
  {id: 6, alt: "kotki", filename: "obraz7.jpg", category: 2, downloads: 22},
  {id: 7, alt: "Róża", filename: "obraz8.jpg", category: 1, downloads: 33},
  {id: 8, alt: "Świnka morska", filename: "obraz9.jpg", category: 2, downloads: 123},
  {id: 9, alt: "Foksterier", filename: "obraz10.jpg", category: 2, downloads: 22},
  {id: 10, alt: "Szczeniaki", filename: "obraz11.jpg", category: 2, downloads: 12},
  {id: 11, alt: "Garbus", filename: "obraz12.jpg", category: 3, downloads: 321}
];

function App() {
  const [zdjecia, setZdjecia] = useState(poczatkoweZdjecia);
  // trzy przełączniki: 1=kwiaty, 2=zwierzeta, 3=samochody
  const [pokazKwiaty, setPokazKwiaty] = useState(true);
  const [pokazZwierzeta, setPokazZwierzeta] = useState(true);
  const [pokazSamochody, setPokazSamochody] = useState(true);

  const kategoriaWlaczona = (kategoria) => {
    if (kategoria === 1) return pokazKwiaty;
    if (kategoria === 2) return pokazZwierzeta;
    if (kategoria === 3) return pokazSamochody;
    return false;
  };

  const pobierz = (id) => {
    // aktualizujemy lokalnie tablicę zdjęć
    setZdjecia(prev => prev.map(z => z.id === id ? {...z, downloads: z.downloads + 1} : z));
  };

  // filtrujemy zdjęcia wg włączonych kategorii
  const widoczneZdjecia = zdjecia.filter(z => kategoriaWlaczona(z.category));

  return (
    <div className="container py-4">
      <h1 className="mb-4">Kategorie zdjęć</h1>

      <div className="mb-3 d-flex align-items-center">
        <div className="form-check form-switch me-3">
          <input className="form-check-input" type="checkbox" id="kwiatySwitch" checked={pokazKwiaty} onChange={() => setPokazKwiaty(!pokazKwiaty)} />
          <label className="form-check-label" htmlFor="kwiatySwitch">Kwiaty</label>
        </div>

        <div className="form-check form-switch me-3">
          <input className="form-check-input" type="checkbox" id="zwierzetaSwitch" checked={pokazZwierzeta} onChange={() => setPokazZwierzeta(!pokazZwierzeta)} />
          <label className="form-check-label" htmlFor="zwierzetaSwitch">Zwierzęta</label>
        </div>

        <div className="form-check form-switch me-3">
          <input className="form-check-input" type="checkbox" id="samochodySwitch" checked={pokazSamochody} onChange={() => setPokazSamochody(!pokazSamochody)} />
          <label className="form-check-label" htmlFor="samochodySwitch">Samochody</label>
        </div>
      </div>

      <div className="row">
        {widoczneZdjecia.map(z => (
          <div key={z.id} className="col-6 col-sm-4 col-md-3 mb-4">
            <div className="card card-block p-2 h-100 text-center">
              <img
                src={process.env.PUBLIC_URL + '/assets/' + z.filename}
                alt={z.alt}
                className="img-fluid rounded obrazek"
              />
              <h4 className="mt-2">Pobrań: {z.downloads}</h4>
              <button className="btn btn-success" onClick={() => pobierz(z.id)}>Pobierz</button>
            </div>
          </div>
        ))}
        {widoczneZdjecia.length === 0 && (
          <div className="col-12">
            <p className="text-muted">Brak zdjęć dla wybranych kategorii.</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
