import Image from "next/image";
import Header from "@/components/Header";

export default function Home() {
  return (
    <div className="min-h-screen bg-white text-slate-800">
      <Header />

      <main className="max-w-6xl mx-auto px-6">
        <section className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center py-16">
          <div>
            <h1 className="text-4xl md:text-5xl font-extrabold leading-tight">Beautiful, fast websites for South African businesses</h1>
            <p className="mt-4 text-lg text-slate-600">Sytlink builds responsive, conversion-focused sites tailored for local brands. Clean design, fast performance, and easy maintenance.</p>
            <div className="mt-8 flex gap-4">
              <a href="#pricing" className="inline-block rounded-md bg-sky-600 text-white px-5 py-3">See pricing</a>
              <a href="#contact" className="inline-block rounded-md border border-slate-200 px-5 py-3">Contact us</a>
            </div>
            <div className="mt-6 text-sm text-slate-500">Prices in ZAR, billed annually. Hosting and add-ons available.</div>
          </div>
          <div className="rounded-xl bg-gradient-to-br from-slate-50 to-white p-6 shadow-lg">
            <Image src="/hero-placeholder.png" alt="Website preview" width={640} height={400} className="w-full h-auto rounded" />
          </div>
        </section>

        <section id="features" className="py-12">
          <h2 className="text-2xl font-semibold">What we offer</h2>
          <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-6">
            <div className="p-6 border rounded-lg">
              <h3 className="font-semibold">Design</h3>
              <p className="mt-2 text-sm text-slate-600">Modern layouts, brand-aligned visuals and UX-first approach.</p>
            </div>
            <div className="p-6 border rounded-lg">
              <h3 className="font-semibold">Performance</h3>
              <p className="mt-2 text-sm text-slate-600">Optimized images, fast loading and SEO best practices.</p>
            </div>
            <div className="p-6 border rounded-lg">
              <h3 className="font-semibold">Support</h3>
              <p className="mt-2 text-sm text-slate-600">Annual maintenance, updates and quick turnaround for changes.</p>
            </div>
          </div>
        </section>

        <section id="pricing" className="py-12">
          <h2 className="text-2xl font-semibold">Pricing plans</h2>
          <p className="mt-2 text-slate-600">Simple annual plans for small businesses.</p>

          <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-6">
            <div className="p-6 border rounded-lg text-center">
              <h3 className="text-lg font-semibold">Starter</h3>
              <div className="mt-4 text-3xl font-extrabold">R399<span className="text-base font-medium">/ year</span></div>
              <ul className="mt-4 text-sm text-slate-600 space-y-2">
                <li>Up to 5 pages</li>
                <li>Basic SEO</li>
                <li>Email support</li>
              </ul>
              <a className="mt-6 inline-block rounded-md bg-slate-900 text-white px-5 py-2" href="#contact">Choose</a>
            </div>

            <div className="p-6 border-2 border-sky-600 rounded-lg text-center shadow-md">
              <h3 className="text-lg font-semibold">Growth</h3>
              <div className="mt-4 text-3xl font-extrabold">R449<span className="text-base font-medium">/ year</span></div>
              <ul className="mt-4 text-sm text-slate-600 space-y-2">
                <li>Up to 10 pages</li>
                <li>Advanced SEO</li>
                <li>Priority support</li>
              </ul>
              <a className="mt-6 inline-block rounded-md bg-sky-600 text-white px-5 py-2" href="#contact">Choose</a>
            </div>

            <div className="p-6 border rounded-lg text-center">
              <h3 className="text-lg font-semibold">Venture</h3>
              <div className="mt-4 text-3xl font-extrabold">R499<span className="text-base font-medium">/ year</span></div>
              <ul className="mt-4 text-sm text-slate-600 space-y-2">
                <li>Unlimited pages</li>
                <li>Custom integrations</li>
                <li>Dedicated support</li>
              </ul>
              <a className="mt-6 inline-block rounded-md border border-slate-900 px-5 py-2" href="#contact">Choose</a>
            </div>
          </div>
        </section>

        <section id="contact" className="py-12">
          <h2 className="text-2xl font-semibold">Get in touch</h2>
          <p className="mt-2 text-slate-600">Send a message and we’ll reply within one business day.</p>
          <form className="mt-6 max-w-xl">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <input className="p-3 border rounded" placeholder="Name" />
              <input className="p-3 border rounded" placeholder="Email" />
            </div>
            <textarea className="mt-4 p-3 border rounded w-full" rows={4} placeholder="Message"></textarea>
            <div className="mt-4">
              <button className="rounded-md bg-sky-600 text-white px-5 py-3">Send message</button>
            </div>
          </form>
        </section>
      </main>

      <footer className="border-t mt-12 py-6">
        <div className="max-w-6xl mx-auto px-6 text-sm text-slate-500">© {new Date().getFullYear()} Sytlink — Built with care in South Africa.</div>
      </footer>
    </div>
  );
}


export default function Home() {
  return (
    <div className="min-h-screen bg-white text-slate-800">
      <header className="max-w-6xl mx-auto px-6 py-6 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 rounded-lg bg-sky-600 flex items-center justify-center text-white font-bold">S</div>
          <span className="font-semibold text-lg">Sytlink</span>
        </div>
        <nav className="hidden md:flex gap-6 items-center text-sm">
          <a className="hover:underline" href="#features">Services</a>
          <a className="hover:underline" href="#pricing">Pricing</a>
          <a className="hover:underline" href="#contact">Contact</a>
          <a className="rounded-md px-4 py-2 bg-sky-600 text-white text-sm" href="#contact">Get started</a>
        </nav>
        <div className="md:hidden">{/* mobile menu placeholder */}</div>
      </header>

      <main className="max-w-6xl mx-auto px-6">
        <section className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center py-16">
          <div>
            <h1 className="text-4xl md:text-5xl font-extrabold leading-tight">Beautiful, fast websites for South African businesses</h1>
            <p className="mt-4 text-lg text-slate-600">Sytlink builds responsive, conversion-focused sites tailored for local brands. Clean design, fast performance, and easy maintenance.</p>
            <div className="mt-8 flex gap-4">
              <a href="#pricing" className="inline-block rounded-md bg-sky-600 text-white px-5 py-3">See pricing</a>
              <a href="#contact" className="inline-block rounded-md border border-slate-200 px-5 py-3">Contact us</a>
            </div>
            <div className="mt-6 text-sm text-slate-500">Prices in ZAR, billed annually. Hosting and add-ons available.</div>
          </div>
          <div className="rounded-xl bg-gradient-to-br from-slate-50 to-white p-6 shadow-lg">
            <Image src="/hero-placeholder.png" alt="Website preview" width={640} height={400} className="w-full h-auto rounded" />
          </div>
        </section>

        <section id="features" className="py-12">
          <h2 className="text-2xl font-semibold">What we offer</h2>
          <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-6">
            <div className="p-6 border rounded-lg">
              <h3 className="font-semibold">Design</h3>
              <p className="mt-2 text-sm text-slate-600">Modern layouts, brand-aligned visuals and UX-first approach.</p>
            </div>
            <div className="p-6 border rounded-lg">
              <h3 className="font-semibold">Performance</h3>
              <p className="mt-2 text-sm text-slate-600">Optimized images, fast loading and SEO best practices.</p>
            </div>
            <div className="p-6 border rounded-lg">
              <h3 className="font-semibold">Support</h3>
              <p className="mt-2 text-sm text-slate-600">Annual maintenance, updates and quick turnaround for changes.</p>
            </div>
          </div>
        </section>

        <section id="pricing" className="py-12">
          <h2 className="text-2xl font-semibold">Pricing plans</h2>
          <p className="mt-2 text-slate-600">Simple annual plans for small businesses.</p>

          <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-6">
            <div className="p-6 border rounded-lg text-center">
              <h3 className="text-lg font-semibold">Starter</h3>
              <div className="mt-4 text-3xl font-extrabold">R399<span className="text-base font-medium">/ year</span></div>
              <ul className="mt-4 text-sm text-slate-600 space-y-2">
                <li>Up to 5 pages</li>
                <li>Basic SEO</li>
                <li>Email support</li>
              </ul>
              <a className="mt-6 inline-block rounded-md bg-slate-900 text-white px-5 py-2" href="#contact">Choose</a>
            </div>

            <div className="p-6 border-2 border-sky-600 rounded-lg text-center shadow-md">
              <h3 className="text-lg font-semibold">Growth</h3>
              <div className="mt-4 text-3xl font-extrabold">R449<span className="text-base font-medium">/ year</span></div>
              <ul className="mt-4 text-sm text-slate-600 space-y-2">
                <li>Up to 10 pages</li>
                <li>Advanced SEO</li>
                <li>Priority support</li>
              </ul>
              <a className="mt-6 inline-block rounded-md bg-sky-600 text-white px-5 py-2" href="#contact">Choose</a>
            </div>

            <div className="p-6 border rounded-lg text-center">
              <h3 className="text-lg font-semibold">Venture</h3>
              <div className="mt-4 text-3xl font-extrabold">R499<span className="text-base font-medium">/ year</span></div>
              <ul className="mt-4 text-sm text-slate-600 space-y-2">
                <li>Unlimited pages</li>
                <li>Custom integrations</li>
                <li>Dedicated support</li>
              </ul>
              <a className="mt-6 inline-block rounded-md border border-slate-900 px-5 py-2" href="#contact">Choose</a>
            </div>
          </div>
        </section>

        <section id="contact" className="py-12">
          <h2 className="text-2xl font-semibold">Get in touch</h2>
          <p className="mt-2 text-slate-600">Send a message and we’ll reply within one business day.</p>
          <form className="mt-6 max-w-xl">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <input className="p-3 border rounded" placeholder="Name" />
              <input className="p-3 border rounded" placeholder="Email" />
            </div>
            <textarea className="mt-4 p-3 border rounded w-full" rows={4} placeholder="Message"></textarea>
            <div className="mt-4">
              <button className="rounded-md bg-sky-600 text-white px-5 py-3">Send message</button>
            </div>
          </form>
        </section>
      </main>

      <footer className="border-t mt-12 py-6">
        <div className="max-w-6xl mx-auto px-6 text-sm text-slate-500">© {new Date().getFullYear()} Sytlink — Built with care in South Africa.</div>
      </footer>
    </div>
  );
}
