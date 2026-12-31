import type { Metadata } from 'next'

// Blog（一覧・各記事）は検索結果に出さない。
// robots.txt でクロールを禁止すると noindex を読んでもらえず、
// URL だけが検索結果に残ることがあるため、robots.txt では禁止しない。
export const metadata: Metadata = {
  robots: { index: false, follow: true },
}

export default function BlogLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return children
}
