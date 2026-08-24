import { profile } from '../data/profile'

export function DreamPage() {
  return (
    <section aria-labelledby="dream-title" className="max-w-3xl">
      <h1
        id="dream-title"
        className="max-w-3xl text-balance text-4xl font-black tracking-[-0.03em] sm:text-6xl"
      >
        Menjadi software engineer di OpenAI.
      </h1>
      <p className="mt-8 max-w-[65ch] text-lg leading-8 text-[#34415f]">
        {profile.dream}
      </p>

      <div className="mt-12 border-y border-[#c9cfdb] py-7">
        <p className="max-w-[65ch] text-xl font-semibold leading-8 text-[#0b1938]">
          {profile.dreamMotivation}
        </p>
      </div>
    </section>
  )
}
