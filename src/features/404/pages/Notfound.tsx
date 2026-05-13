import { Link } from "react-router-dom";

export default function Notfound() {
  return (
    <div className="w-full h-screen flex flex-col items-center justify-center gap-4 bg-(--text-bg) text-(--text-base)">
      <h1 className="text-7xl font-bold">404</h1>
      <p className="text-lg opacity-70">Sahifa topilmadi</p>
      <Link
        to="/"
        className="px-5 py-2 rounded-lg bg-blue-500 hover:bg-blue-600 text-white transition"
      >
        Bosh sahifaga qaytish
      </Link>
    </div>
  );
}
