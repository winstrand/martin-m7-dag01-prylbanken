// Steg 4 · En komponent som använder en annan funktion (formatPris från steg 1).
// UPPGIFT: Bygg ett kort med <article className="kort"> som innehåller:
//   - <div className="kort__bild" aria-hidden="true"> med emojin 🔧
//   - <h3> med texten Borrmaskin
//   - <p className="kort__kategori"> med texten Verktyg
//   - <p className="kort__pris"> som visar priset: anropa formatPris(40) inom { } och skriv " per dag" efter
// Glöm inte att importera formatPris:
// import { formatPris } from "../utils/format.ts";

import { formatPris } from '../utils/format'

export default function PrylKort() {
  const categori: string = 'Verktyg'
  const pris: number = 40
  const titel: string = 'Borrmaskin'

  return (
    <article className="kort">
      <div className="kort__bild" aria-hidden="true">
        🔧
      </div>
      <h3>{titel}</h3>
      <p className="kort__kategori">{categori}</p>
      <p className="kort__pris">{formatPris(pris)} per dag</p>
    </article>
  )
}
