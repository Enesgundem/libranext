import Link from "next/link";

export default function LivreCard({ livre }) {
  return (
    <div className="col">
      <div className="card h-100 shadow-sm">
        <div className="card-body">
          <span className="badge text-bg-secondary mb-2">
            {livre.categorie}
          </span>
          <h2 className="card-title h5">{livre.titre}</h2>
          <p className="card-subtitle text-body-secondary">
            {livre.auteur} ({livre.annee})
          </p>
        </div>
        <div className="card-footer d-flex justify-content-between align-items-center">
          {livre.disponible ? (
            <span className="badge text-bg-success">Disponible</span>
          ) : (
            <span className="badge text-bg-danger">Emprunté</span>
          )}
          <Link
            href={`/livres/${livre.id}`}
            className="btn btn-sm btn-primary"
          >
            Détails
          </Link>
        </div>
      </div>
    </div>
  );
}