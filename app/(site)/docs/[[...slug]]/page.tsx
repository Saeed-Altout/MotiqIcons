import { readFile } from "fs/promises"
import path from "path"
import { notFound, redirect } from "next/navigation"
import { MDXRemote } from "next-mdx-remote/rsc"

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

export default async function DocPage({ params }: Props) {
  const { slug } = await params

  if (!slug || slug.length === 0) {
    redirect("/docs/introduction")
  }

  const source = await getDocContent(slug)
  if (!source) notFound()

  return (
    <article className="prose prose-neutral dark:prose-invert max-w-none">
      <MDXRemote source={source} />
    </article>
  )
}

export async function generateStaticParams() {
  return [
    { slug: ["introduction"] },
    { slug: ["installation"] },
    { slug: ["quick-start"] },
  ]
}

export const revalidate = 3600
