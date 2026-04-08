import Nav from "@/components/Nav";
import Footer from "@/components/Footer";

export default function PostPage() {
  return (
    <main className="py-8 px-4 flex flex-col items-center">
      <Nav />

      <div className="w-full max-w-xl text-black">
        <h1 className="text-sm font-bold uppercase tracking-wider mb-6">Post a Job</h1>
        <p className="text-base mb-8 text-left">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
        </p>

        <div className="space-y-6">
          <div>
            <label className="block text-xs uppercase tracking-widest text-black font-bold mb-1">Job Title</label>
            <input type="text" className="w-full border-b border-black py-1 text-base outline-none focus:border-black transition-colors placeholder:text-gray-300" placeholder="Job title..." />
          </div>
          <div>
            <label className="block text-xs uppercase tracking-widest text-black font-bold mb-1">Description</label>
            <textarea className="w-full border-b border-black py-1 text-base outline-none focus:border-black transition-colors min-h-[100px] placeholder:text-gray-300" placeholder="Lorem ipsum..."></textarea>
          </div>
        </div>
      </div>

      <div className="w-full">
        <Footer />
      </div>
    </main>
  );
}
