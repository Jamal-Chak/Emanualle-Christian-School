import Hero from "./components/Hero";
import Link from "next/link";
import { ChevronRight } from "lucide-react";

export default function Home() {
  return (
    <div className="space-y-20 pb-20">
      <Hero />

      {/* Why Choose Us */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-extrabold text-foreground sm:text-4xl">Why Choose Emmanuel Christian School?</h2>
          <p className="mt-4 text-xl text-slate-600">Established to provide quality education with a strong Christian foundation.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 transition-hover outline outline-transparent hover:outline-primary/10">
            <h3 className="text-xl font-bold mb-3 text-primary">Solid Foundation</h3>
            <p className="text-slate-600">We integrate Christian values into every aspect of our curriculum, helping children build a strong spiritual and moral character.</p>
          </div>
          <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 transition-hover outline outline-transparent hover:outline-primary/10">
            <h3 className="text-xl font-bold mb-3 text-primary">Individual Attention</h3>
            <p className="text-slate-600">Our small class sizes ensure that every child receives the personal attention and care they need to thrive academically and socially.</p>
          </div>
          <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 transition-hover outline outline-transparent hover:outline-primary/10">
            <h3 className="text-xl font-bold mb-3 text-primary">Safe Environment</h3>
            <p className="text-slate-600">Safety is our top priority. We provide a secure campus where children can play, learn, and grow without worry.</p>
          </div>
        </div>
      </section>

      {/* Programs Preview */}
      <section className="bg-slate-50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12">
            <div>
              <h2 className="text-3xl font-extrabold text-foreground sm:text-4xl">Our Programs</h2>
              <p className="mt-4 text-xl text-slate-600">Tailored learning for every stage of development.</p>
            </div>
            <Link href="/programs" className="mt-4 md:mt-0 text-primary font-semibold flex items-center hover:underline">
              View All Programs <ChevronRight className="ml-1 h-5 w-5" />
            </Link>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {["Babies", "Toddlers", "Preschool", "After Care"].map((program) => (
              <div key={program} className="group bg-white overflow-hidden rounded-2xl shadow-sm hover:shadow-md transition-all border border-slate-100">
                <div className="h-48 bg-blue-100 flex items-center justify-center group-hover:bg-blue-200 transition-colors">
                  <span className="text-blue-400 font-bold">{program} Photo Area</span>
                </div>
                <div className="p-6">
                  <h3 className="text-lg font-bold mb-2">{program}</h3>
                  <p className="text-slate-600 text-sm mb-4">Dedicated care and activities designed specifically for {program.toLowerCase()}.</p>
                  <Link href={`/programs#${program.toLowerCase().replace(" ", "-")}`} className="text-sm font-bold text-primary hover:text-blue-700">Learn More</Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-10">
        <div className="bg-primary rounded-3xl p-8 md:p-16 text-center text-white shadow-xl relative overflow-hidden">
          <div className="relative z-10 max-w-2xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-extrabold mb-6">Ready to Join Our Family?</h2>
            <p className="text-blue-100 text-lg mb-8">Scheduling a visit is the best way to experience our loving environment firsthand. We look forward to meeting you!</p>
            <Link
              href="/contact"
              className="inline-block bg-secondary text-foreground px-10 py-4 rounded-full font-bold text-lg hover:scale-105 transition-transform shadow-lg"
            >
              Contact Us Today
            </Link>
          </div>
          <div className="absolute top-0 right-0 -mr-20 -mt-20 w-64 h-64 bg-blue-400 rounded-full opacity-10"></div>
          <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-64 h-64 bg-blue-400 rounded-full opacity-10"></div>
        </div>
      </section>
    </div >
  );
}
