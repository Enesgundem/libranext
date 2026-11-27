import Link from "next/link";

export default function NotFound() {
  return (
    <main className="container py-5 text-center">
      <h1>Livre introuvable</h1>
      <p className="text-body-secondary">
        Désolé, le livre que vous recherchez n&apos;existe pas dans notre
        catalogue.
      </p>
      <Link href="/livres" className="btn btn-primary mt-2">
        Retour au catalogue
      </Link>
    </main>
  );
}