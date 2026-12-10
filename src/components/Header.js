"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = Header;
// Steg 2 · Din första komponent: en funktion som returnerar JSX.
// Namnet MÅSTE börja med stor bokstav (Header), annars tror React att det är en vanlig HTML-tagg.
// UPPGIFT: Bygg en header som visar:
//   - en <header className="header"> som yttersta element
//   - en <h1> med texten Prylbanken
//   - ett <p className="header__slogan"> med texten Låna prylar av dina grannar
//   - en <nav aria-label="Huvudmeny"> med tre länkar: Start (#start), Prylar (#prylar), Om oss (#om-oss)
// Kom ihåg: className (inte class), och bara ETT rotelement.
function Header() {
    return (React.createElement("header", { className: "header" },
        React.createElement("h1", null, "Prylbanken"),
        React.createElement("p", { className: "header__slogan" }, "L\u00E5na prylar av dina grannar"),
        React.createElement("nav", { "aria-label": "Huvudmeny" },
            React.createElement("ul", null,
                React.createElement("li", null,
                    React.createElement("a", { href: "#start" }, "Start")),
                React.createElement("li", null,
                    React.createElement("a", { href: "#prylar" }, "Prylar")),
                React.createElement("li", null,
                    React.createElement("a", { href: "#om-oss" }, "Om oss"))))));
}
