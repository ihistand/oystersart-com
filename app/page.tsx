import Image from 'next/image'

export default function Home() {
  return (
    <main className="hero">
      <Image
        src="/hero.jpg"
        alt="Oysters Art"
        fill
        priority
        sizes="100vw"
        className="hero__img"
      />
      <div className="hero__scrim" />
      <div className="hero__content">
        <h1 className="hero__title">Oysters&nbsp;Art</h1>
        <p className="hero__tagline">Original works — site coming soon.</p>
      </div>
    </main>
  )
}
