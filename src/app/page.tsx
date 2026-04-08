import Nav from "@/components/Nav";
import Footer from "@/components/Footer";

export default function HomePage() {
  return (
    <main className="py-8 px-4 flex flex-col items-center">
      <Nav />

      <div className="space-y-12 w-full max-w-2xl text-black">
        <section>
          <h1 className="text-sm font-bold uppercase tracking-wider mb-4">Introduction</h1>
          <p className="text-base leading-relaxed text-left">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.
          </p>
        </section>

        <section>
          <h2 className="text-sm font-bold uppercase tracking-wider mb-4 text-left">Employer Benefits</h2>
          <div className="grid grid-cols-2 gap-12">
            <div>
              <p className="text-sm leading-relaxed text-left font-normal">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Pellentesque eu pretium ante, sit amet fringilla enim. Mauris nec lacus varius, egestas tellus convallis, tristique magna.
              </p>
            </div>
            <div>
              <p className="text-sm leading-relaxed text-left font-normal">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Pellentesque eu pretium ante, sit amet fringilla enim. Mauris nec lacus varius, egestas tellus convallis, tristique magna.
              </p>
            </div>
          </div>
        </section>
      </div>

      <div className="w-full">
        <Footer />
      </div>
    </main>
  );
}
