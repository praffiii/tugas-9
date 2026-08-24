import { profile } from '../data/profile'

export function HobbyPage() {
  return (
    <section aria-labelledby="hobby-title" className="max-w-3xl">
      <h1
        id="hobby-title"
        className="text-4xl font-black tracking-[-0.03em] text-balance sm:text-6xl"
      >
        Hobi yang membuat saya terus belajar.
      </h1>

      <ul className="mt-12 divide-y divide-[#c9cfdb] border-y border-[#c9cfdb]">
        {profile.hobbies.map((hobby, index) => (
          <li className="grid gap-4 py-7 sm:grid-cols-[4rem_1fr]" key={hobby.title}>
            <span
              aria-hidden="true"
              className="flex size-11 items-center justify-center rounded-full bg-[#1746d1] text-sm font-black text-white"
            >
              {String(index + 1).padStart(2, '0')}
            </span>
            <div>
              <h2 className="text-2xl font-bold tracking-[-0.02em]">
                {hobby.title}
              </h2>
              <p className="mt-3 max-w-[65ch] text-lg leading-8 text-[#34415f]">
                {hobby.description}
              </p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  )
}
