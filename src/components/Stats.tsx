// src/components/Stats.tsx
import { stats } from '@/data/content'

// sub-componente interno — só existe dentro desse arquivo
interface StatItemProps {
  numero: string
  label: string
}

function StatItem({ numero, label }: StatItemProps) {
  return (
    <div className="flex flex-col items-center justify-center py-6 px-4">
      <span className="text-ouro text-2xl md:text-3xl font-bold font-serif">
        {numero}
      </span>
      <span className="text-muted text-[8px] md:text-[9px] tracking-[1.5px] mt-2 text-center">
        {label.toUpperCase()}
      </span>
    </div>
  )
}

export default function Stats() {
  return (
    <section className="bg-carvao-escuro border-y border-ouro/20">
      <div className="grid grid-cols-2 md:grid-cols-4 divide-x divide-y md:divide-y-0 divide-ouro/10">
        {stats.map((stat) => (
          <div key={stat.label} className="flex flex-col items-center justify-center py-7">
            <span className="text-ouro text-2xl md:text-3xl font-bold font-serif">
              {stat.numero}
            </span>
            <span className="text-muted text-[8px] tracking-[1.5px] mt-2 uppercase text-center">
              {stat.label}
            </span>
          </div>
        ))}
      </div>
    </section>
  )
}