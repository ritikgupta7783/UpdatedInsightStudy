import React from "react";
import { Link } from "react-router-dom";
import { useNoIndex } from "../components/useNoIndex.js";

export default function NotFound() {
  useNoIndex();
  return (
    <main className="min-h-[60vh] flex flex-col items-center justify-center px-4 py-16 text-center">
      <p className="text-sm font-semibold text-primary">404</p>
      <h1 className="mt-3 text-3xl font-bold text-text">Page not found</h1>
      <p className="mt-3 max-w-md text-muted">The page you are looking for does not exist or may have moved.</p>
      <Link to="/" className="mt-6 rounded-lg bg-primary px-5 py-3 font-semibold text-white hover:bg-primary-hover">Back to home</Link>
    </main>
  );
}
