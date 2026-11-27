"use client";

export default function Error({ error, reset }) {
  return (
    <div className="container py-4">
      <div className="alert alert-danger" role="alert">
        <h2 className="h5">Une erreur est survenue</h2>
        <p>{error.message}</p>
        <button onClick={() => reset()} className="btn btn-danger btn-sm">
          Réessayer
        </button>
      </div>
    </div>
  );
}