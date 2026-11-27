"use client";

import { useState } from "react";
import LivreCard from "@/components/LivreCard";

export default function LivreList({ livres }) {
  const [recherche, setRecherche] = useState("");
  const [categorie, setCategorie] = useState("Toutes");
  const [dispoSeulement, setDispoSeulement] = useState(false);

  const categories = [
    "Toutes",
    ...new Set(livres.map((livre) => livre.categorie)),
  ];

  const livresAffiches = livres.filter((livre) => {
    const texte = recherche.toLowerCase();
    const matchRecherche =
      livre.titre.toLowerCase().includes(texte) ||
      livre.auteur.toLowerCase().includes(texte);

    const matchCategorie =
      categorie === "Toutes" || livre.categorie === categorie;

    const matchDispo = !dispoSeulement || livre.disponible;

    return matchRecherche && matchCategorie && matchDispo;
  });

  return (
    <>
      <div className="row g-3 mb-4">
        <div className="col-md-6">
          <input
            type="search"
            className="form-control"
            placeholder="Rechercher par titre ou auteur..."
            value={recherche}
            onChange={(e) => setRecherche(e.target.value)}
          />
        </div>
        <div className="col-md-4">
          <select
            className="form-select"
            value={categorie}
            onChange={(e) => setCategorie(e.target.value)}
          >
            {categories.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>
        <div className="col-md-2 d-flex align-items-center">
          <div className="form-check">
            <input
              type="checkbox"
              className="form-check-input"
              id="dispoCheck"
              checked={dispoSeulement}
              onChange={(e) => setDispoSeulement(e.target.checked)}
            />
            <label className="form-check-label" htmlFor="dispoCheck">
              Disponibles
            </label>
          </div>
        </div>
      </div>

      <p className="text-body-secondary mb-3">
        {livresAffiches.length} livre(s)
      </p>

      {livresAffiches.length === 0 ? (
        <div className="alert alert-info">
          Aucun livre ne correspond à vos critères de recherche.
        </div>
      ) : (
        <div className="row row-cols-1 row-cols-md-2 row-cols-lg-4 g-4">
          {livresAffiches.map((livre) => (
            <LivreCard key={livre.id} livre={livre} />
          ))}
        </div>
      )}
    </>
  );
}