import Link from "next/link";
import { ArrowRight, ShieldCheck, Heart, GraduationCap } from "lucide-react";

export default function Hero() {
    return (
        <section className="relative bg-white overflow-hidden py-16 md:py-24">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="lg:grid lg:grid-cols-12 lg:gap-8">
                    <div className="sm:text-center md:max-w-2xl md:mx-auto lg:col-span-6 lg:text-left">
                        <h1>
                            <span className="block text-sm font-semibold uppercase tracking-wide text-primary">
                                Welcome to Emmanuel Christian School
                            </span>
                            <span className="mt-1 block text-4xl tracking-tight font-extrabold sm:text-5xl xl:text-6xl">
                                <span className="block text-foreground">Nurturing Minds,</span>
                                <span className="block text-primary">Building Faith</span>
                            </span>
                        </h1>
                        <p className="mt-3 text-base text-slate-600 sm:mt-5 sm:text-xl lg:text-lg xl:text-xl">
                            Providing a safe, loving, and Christ-centered environment where your children can grow, learn, and thrive. Located in the heart of Benoni.
                        </p>
                        <div className="mt-8 sm:max-w-lg sm:mx-auto sm:text-center lg:text-left lg:mx-0">
                            <div className="flex flex-col sm:flex-row gap-4">
                                <Link
                                    href="/contact"
                                    className="inline-flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium rounded-full text-white bg-primary hover:bg-blue-700 transition-all md:py-4 md:text-lg md:px-10 shadow-lg"
                                >
                                    Enroll Your Child
                                    <ArrowRight className="ml-2 h-5 w-5" />
                                </Link>
                                <Link
                                    href="/programs"
                                    className="inline-flex items-center justify-center px-8 py-3 border border-primary text-base font-medium rounded-full text-primary bg-white hover:bg-blue-50 transition-all md:py-4 md:text-lg md:px-10"
                                >
                                    Our Programs
                                </Link>
                            </div>
                        </div>
                    </div>

                    <div className="mt-12 relative sm:max-w-lg sm:mx-auto lg:mt-0 lg:max-w-none lg:mx-0 lg:col-span-6 lg:flex lg:items-center">
                        {/* Features/Values Grid */}
                        <div className="grid grid-cols-2 gap-4 w-full">
                            {[
                                { icon: ShieldCheck, title: "Safe & Secure", desc: "Monitored environment" },
                                { icon: Heart, title: "Christian Values", desc: "Faith-based learning" },
                                { icon: GraduationCap, title: "Qualified Staff", desc: "Expert educators" },
                                { icon: ArrowRight, title: "Holistic Care", desc: "Mind, body & soul" },
                            ].map((item, idx) => (
                                <div key={idx} className="bg-blue-50 p-6 rounded-2xl border border-blue-100 transition-hover hover:shadow-md">
                                    <item.icon className="h-8 w-8 text-primary mb-3" />
                                    <h3 className="text-lg font-bold text-foreground">{item.title}</h3>
                                    <p className="text-sm text-slate-600 mt-1">{item.desc}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
