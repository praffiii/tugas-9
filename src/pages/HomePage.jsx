import { profile } from '../data/profile'

export function HomePage() {
  return (
    <section aria-labelledby="home-title" className="max-w-3xl">
      <h1
        id="home-title"
        className="max-w-2xl text-4xl font-black tracking-[-0.03em] text-balance sm:text-6xl"
      >
        Halo, saya {profile.name}.
      </h1>
      <p className="mt-7 max-w-[65ch] text-lg leading-8 text-[#34415f]">
        {profile.introduction}
      </p>

      <dl className="mt-12 divide-y divide-[#c9cfdb] border-y border-[#c9cfdb]">
        <div className="grid gap-2 py-5 sm:grid-cols-[10rem_1fr] sm:items-baseline">
          <dt className="text-sm font-bold uppercase tracking-[0.12em] text-[#1746d1]">
            Nama
          </dt>
          <dd className="text-lg font-semibold">{profile.name}</dd>
        </div>
        <div className="grid gap-2 py-5 sm:grid-cols-[10rem_1fr] sm:items-baseline">
          <dt className="text-sm font-bold uppercase tracking-[0.12em] text-[#1746d1]">
            Jurusan
          </dt>
          <dd className="text-lg font-semibold">{profile.major}</dd>
        </div>
        <div className="grid gap-2 py-5 sm:grid-cols-[10rem_1fr] sm:items-baseline">
          <dt className="text-sm font-bold uppercase tracking-[0.12em] text-[#1746d1]">
            Kampus
          </dt>
          <dd className="text-lg font-semibold">{profile.university}</dd>
        </div>
      </dl>
    </section>
  )
}
