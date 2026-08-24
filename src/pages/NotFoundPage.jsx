import { Link } from 'react-router-dom'

export function NotFoundPage() {
  return (
    <section aria-labelledby="not-found-title" className="max-w-2xl">
      <p className="text-sm font-bold uppercase tracking-[0.12em] text-[#1746d1]">
        404
      </p>
      <h1
        id="not-found-title"
        className="mt-4 text-balance text-4xl font-black tracking-[-0.03em] sm:text-6xl"
      >
        Halaman tidak ditemukan.
      </h1>
      <p className="mt-6 text-lg leading-8 text-[#34415f]">
        Alamat yang kamu buka tidak tersedia.
      </p>
      <Link
        className="mt-9 inline-flex min-h-11 items-center rounded-full bg-[#1746d1] px-6 font-bold text-white hover:bg-[#1039ad] focus-visible:outline-3 focus-visible:outline-offset-4 focus-visible:outline-[#1746d1]"
        to="/"
      >
        Kembali ke menu
      </Link>
    </section>
  )
}
