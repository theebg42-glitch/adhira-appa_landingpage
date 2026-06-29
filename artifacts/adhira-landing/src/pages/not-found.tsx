import { Link } from "wouter";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-[#1E2339] flex items-center justify-center px-6">
      <div className="text-center">
        <p className="text-[#FF5100] text-xs font-semibold tracking-widest uppercase mb-4">404</p>
        <h1 className="font-recoleta text-5xl text-white mb-4">Page Not Found</h1>
        <p className="text-white/50 text-lg mb-8">The page you're looking for doesn't exist.</p>
        <Link href="/" className="btn-primary px-8 py-4 inline-flex">
          Back to Home
        </Link>
      </div>
    </div>
  );
}
