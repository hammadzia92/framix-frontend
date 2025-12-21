import Header from '@/components/Header'
import Footer from '@/components/Footer'

export default function ComponentsPage() {
  return (
    <>
      <main className="min-h-screen bg-white">
        <Header />
        <div className="container mx-auto px-6 lg:px-12 py-12 lg:py-16">
          <h1 className="text-4xl font-bold text-black mb-8">Components</h1>
          <p className="text-gray-600 text-lg">Browse our collection of premium UI components.</p>
        </div>
      </main>
      <Footer />
    </>
  )
}

