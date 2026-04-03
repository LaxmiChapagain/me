const skills = [
  'React',
  'Tailwind CSS',
  'Python',
  'Antenna design',
  'Channel characterization',
  'Channel modeling',
  'Wireless communication research',
]

function App() {
  return (
    <main className="min-h-screen bg-slate-50 px-4 py-8 text-slate-800 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-4xl space-y-6">
        <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-sky-700">
            Portfolio
          </p>
          <h1 className="mt-3 text-3xl font-bold text-slate-900 sm:text-4xl">
            Laxmi Chapagain
          </h1>
          <p className="mt-4 text-base leading-7 text-slate-700">
            I am a PhD student at the University of Nebraska-Lincoln majoring in
            Computer Engineering. My research focuses on wireless
            communication, and I enjoy learning how theory and practical system
            design come together to solve real problems.
          </p>
        </section>

        <section className="grid gap-6 md:grid-cols-2">
          <article className="lift-card rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="text-2xl font-semibold text-slate-900">About Me</h2>
            <p className="mt-4 leading-7 text-slate-700">
              I am currently pursuing my PhD in Computer Engineering at the
              University of Nebraska-Lincoln. My academic work centers on
              wireless communication, where I am especially interested in how
              communication channels behave, how they can be characterized, and
              how accurate models can support better system design.
            </p>
          </article>

          <article className="lift-card rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="text-2xl font-semibold text-slate-900">Research</h2>
            <p className="mt-4 leading-7 text-slate-700">
              My research focuses on wireless communication. I work on topics
              related to antenna design, channel characterization, and channel
              modeling. These areas help build a stronger understanding of
              signal propagation and support the development of efficient and
              reliable communication systems.
            </p>
          </article>
        </section>

        <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
          <h2 className="text-2xl font-semibold text-slate-900">Skills</h2>
          <div className="mt-5 flex flex-wrap gap-3">
            {skills.map((skill) => (
              <span
                key={skill}
                className="lift-card rounded-full border border-slate-200 bg-slate-50 px-4 py-2 text-sm text-slate-700"
              >
                {skill}
              </span>
            ))}
          </div>
        </section>

        <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
          <h2 className="text-2xl font-semibold text-slate-900">Interests</h2>
          <p className="mt-4 leading-7 text-slate-700">
            Outside research, I love writing poems, sharing stories, and
            talking with people from diverse backgrounds. I enjoy learning about
            their lives, experiences, and perspectives, because those
            conversations often inspire both my personal growth and my creative
            side.
          </p>
        </section>

        <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
          <h2 className="text-2xl font-semibold text-slate-900">Contact</h2>
          <div className="mt-4 space-y-3 text-slate-700">
            <p>
              Phone:{' '}
              <a className="text-sky-700 hover:underline" href="tel:+14024176949">
                +402-417-6949
              </a>
            </p>
            <p>
              Email:{' '}
              <a
                className="text-sky-700 hover:underline"
                href="mailto:lchapagain2@huskers.unl.edu"
              >
                lchapagain2@huskers.unl.edu
              </a>
            </p>
          </div>
        </section>
      </div>
    </main>
  )
}

export default App
