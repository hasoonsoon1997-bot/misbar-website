interface SectionHeadingProps {
  id: string
  eyebrow: string
  title: string
  description: string
  tone?: 'light' | 'dark'
}

export function SectionHeading({ id, eyebrow, title, description, tone = 'light' }: SectionHeadingProps) {
  const isDark = tone === 'dark'
  return (
    <div className="mx-auto max-w-2xl text-center">
      <p className={`text-sm font-semibold uppercase tracking-wider ${isDark ? 'text-emerald-300' : 'text-[#1F7A5E]'}`}>{eyebrow}</p>
      <h2
        id={id}
        className={`mt-3 text-balance text-3xl font-bold leading-tight md:text-4xl ${isDark ? 'text-white' : 'text-[#0F4C3A]'}`}
      >
        {title}
      </h2>
      <p className={`mt-4 text-pretty leading-relaxed ${isDark ? 'text-white/70' : 'text-[#4A5550]'}`}>
        {description}
      </p>
    </div>
  )
}
