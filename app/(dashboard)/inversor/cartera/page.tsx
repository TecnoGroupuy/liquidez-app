'use client'

import Link from 'next/link'

export default function InversorCarteraPage() {
  return (
    <div className="min-h-screen bg-dark-900 p-6 lg:p-10">
      <div className="glass rounded-3xl p-6">
        <h1 className="text-2xl font-bold text-white">Cartera</h1>
        <p className="text-gray-400 mt-2">Placeholder (demo).</p>
        <div className="mt-4">
          <Link href="/inversor" className="text-green-400 hover:underline">
            Volver
          </Link>
        </div>
      </div>
    </div>
  )
}

