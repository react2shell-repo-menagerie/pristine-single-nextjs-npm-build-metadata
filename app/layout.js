import './globals.css'

export const metadata = {
  title: 'CVE-2025-66478 Test App (Build Metadata)',
  description: 'Test application for SemVer build metadata parsing',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
