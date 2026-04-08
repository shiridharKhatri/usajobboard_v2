import Nav from "@/components/Nav";
import Footer from "@/components/Footer";

export default function SearchPage() {
  return (
    <main className="py-8 px-4 flex flex-col items-center">
      <Nav />

      <div className="w-full max-w-xl text-black">
        <h1 className="text-sm font-bold uppercase tracking-wider mb-6">Search Jobs</h1>

        <div className="space-y-6">
          <div>
            <label className="block text-xs uppercase tracking-widest text-black font-bold mb-1">State</label>
            <select className="w-full border-b border-black py-1 text-base outline-none focus:border-black transition-colors bg-white appearance-none">
              <option>Select State</option>
              <option>California</option>
              <option>New York</option>
              <option>Texas</option>
            </select>
          </div>

          <div>
            <label className="block text-xs uppercase tracking-widest text-black font-bold mb-1">Distance from ZIP code</label>
            <div className="flex gap-4">
              <input type="text" className="flex-1 border-b border-black py-1 text-base outline-none focus:border-black transition-colors placeholder:text-gray-300" placeholder="ZIP Code" />
              <select className="flex-1 border-b border-black py-1 text-base outline-none focus:border-black transition-colors bg-white appearance-none">
                <option>10 miles</option>
                <option>25 miles</option>
                <option>50 miles</option>
              </select>
            </div>
          </div>
        </div>

        <div className="mt-12">
          <p className="text-sm text-black italic font-medium">No search results yet. For future use only.</p>
        </div>
      </div>

      <div className="w-full">
        <Footer />
      </div>
    </main>
  );
}
