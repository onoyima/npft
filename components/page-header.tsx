interface PageHeaderProps {
  title: string
  breadcrumb: string
}

export function PageHeader({ title, breadcrumb }: PageHeaderProps) {
  return (
    <section className="bg-[#1a5632] py-16 md:py-24">
      <div className="container mx-auto px-4 text-center">
        <h1 className="text-3xl md:text-5xl font-bold text-white mb-4">{title}</h1>
        <div className="text-green-200">
          <span>Home</span>
          <span className="mx-2">/</span>
          <span className="text-[#c9a227]">{breadcrumb}</span>
        </div>
      </div>
    </section>
  )
}
