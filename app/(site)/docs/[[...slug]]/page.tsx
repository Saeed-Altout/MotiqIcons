import { readFile } from "fs/promises"
import path from "path"
import { notFound, redirect } from "next/navigation"
import { MDXRemote } from "next-mdx-remote/rsc"
import remarkGfm from "remark-gfm"

interface Props {
  params: Promise<{ slug?: string[] }>
}

async function getDocContent(slug: string[]): Promise<string | null> {
  const filePath = path.join(process.cwd(), "content", "docs", `${slug.join("/")}.mdx`)
  try {
    return await readFile(filePath, "utf8")
  } catch {
    return null
  }
}

const mdxComponents = {
  table: (props: React.HTMLAttributes<HTMLTableElement>) => (
    <div className="my-6 overflow-x-auto rounded-xl border border-border">
      <table className="w-full text-sm" {...props} />
    </div>
  ),
  thead: (props: React.HTMLAttributes<HTMLTableSectionElement>) => (
    <thead className="bg-muted/50 border-b border-border" {...props} />
  ),
  tbody: (props: React.HTMLAttributes<HTMLTableSectionElement>) => (
    <tbody className="divide-y divide-border" {...props} />
  ),
  tr: (props: React.HTMLAttributes<HTMLTableRowElement>) => (
    <tr className="transition-colors hover:bg-muted/20" {...props} />
  ),
  th: (props: React.ThHTMLAttributes<HTMLTableCellElement>) => (
    <th className="px-4 py-3 text-left font-semibold text-foreground whitespace-nowrap" {...props} />
  ),
  td: (props: React.TdHTMLAttributes<HTMLTableCellElement>) => (
    <td className="px-4 py-3 text-muted-foreground align-top" {...props} />
  ),
}

export default async function DocPage({ params }: Props) {
  const { slug } = await params

  if (!slug || slug.length === 0) {
    redirect("/docs/introduction")
  }

  const source = await getDocContent(slug)
  if (!source) notFound()

  return (
    <article className="prose max-w-2xl w-full">
      <MDXRemote
        source={source}
        options={{ mdxOptions: { remarkPlugins: [remarkGfm] } }}
        components={mdxComponents}
      />
    </article>
  )
}

export async function generateStaticParams() {
  return [
    { slug: ["introduction"] },
    { slug: ["installation"] },
    { slug: ["quick-start"] },
    { slug: ["props"] },
    { slug: ["animation-types"] },
    { slug: ["typescript"] },
    { slug: ["nextjs"] },
    { slug: ["changelog"] },
  ]
}

export const revalidate = 3600
