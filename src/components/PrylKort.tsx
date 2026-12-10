// Steg 4 · En komponent som använder en annan funktion (formatPris från steg 1).
// UPPGIFT: Bygg ett kort med <article className="kort"> som innehåller:
//   - <div className="kort__bild" aria-hidden="true"> med emojin 🔧
//   - <h3> med texten Borrmaskin
//   - <p className="kort__kategori"> med texten Verktyg
//   - <p className="kort__pris"> som visar priset: anropa formatPris(40) inom { } och skriv " per dag" efter
// Glöm inte att importera formatPris:
// import { formatPris } from "../utils/format.ts";

import { formatPris } from '../utils/format'

type PrylProps = {
  kategori?: string
  pris?: number
  namn?: string
}

export default function PrylKort({
  kategori = 'Verktyg',
  pris = 40,
  namn = 'Borrmaskin'
}: PrylProps) {
  return (
    <article className="kort">
      <div className="kort__bild" aria-hidden="true">
        🔧
      </div>
      <h3>{namn}</h3>
      <p className="kort__kategori">{kategori}</p>
      <p className="kort__pris">{formatPris(pris)} per dag</p>
    </article>
  )
}
