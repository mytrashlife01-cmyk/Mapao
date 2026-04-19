import '../styles/globals.css'

export const metadata = {
  title: 'Frontend Next.js',
  description: 'A Next.js frontend replacement for your app',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
