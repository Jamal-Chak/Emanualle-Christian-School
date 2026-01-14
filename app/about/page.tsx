import { Shield, Target, BookOpen, Heart } from "lucide-react";

export default function AboutPage() {
    return (
        <div className="pb-20">
            {/* Header Section */}
            <section className="bg-blue-50 py-16 md:py-24">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <h1 className="text-4xl md:text-5xl font-extrabold text-foreground mb-6">About Our School</h1>
                    <p className="text-xl text-slate-600 max-w-3xl mx-auto">
                        Founded on Christian principles, Emmanuel Christian School has been a cornerstone of the Benoni community, providing a nurturing environment where children grow in faith and knowledge.
                    </p>
                </div>
            </section>

            {/* Vision & Mission */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
                <div className="grid md:grid-cols-2 gap-12 items-center">
                    <div className="space-y-8">
                        <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100">
                            <div className="flex items-center mb-4">
                                <div className="bg-primary/10 p-3 rounded-full mr-4">
                                    <Target className="h-6 w-6 text-primary" />
                                </div>
                                <h2 className="text-2xl font-bold">Our Vision</h2>
                            </div>
                            <p className="text-slate-600 leading-relaxed">
                                To be a leading provider of early childhood education in Benoni, recognized for our commitment to excellence, Christian values, and the holistic development of every child.
                            </p>
                        </div>

                        <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100">
                            <div className="flex items-center mb-4">
                                <div className="bg-secondary/20 p-3 rounded-full mr-4">
                                    <Heart className="h-6 w-6 text-secondary-600" />
                                </div>
                                <h2 className="text-2xl font-bold">Our Mission</h2>
                            </div>
                            <p className="text-slate-600 leading-relaxed">
                                To nurture the spiritual, intellectual, social, and physical growth of children in a safe, Christ-centered environment, preparing them for a lifetime of learning and faith.
                            </p>
                        </div>
                    </div>

                    <div className="space-y-6">
                        <h2 className="text-3xl font-bold text-foreground">Our History</h2>
                        <p className="text-slate-600 leading-relaxed">
                            Emmanuel Christian School was established with a clear calling: to provide a sanctuary where children could receive high-quality education without compromising on Christian values.
                        </p>
                        <p className="text-slate-600 leading-relaxed">
                            What started as a small group has grown into a vibrant community of educators, parents, and students, all united by our love for God and our passion for children's development.
                        </p>
                        <div className="pt-4">
                            <div className="flex items-center text-primary font-bold">
                                <Shield className="h-5 w-5 mr-2" />
                                <span>Over 10 Years of Dedicated Care</span>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Core Values */}
            <section className="bg-slate-50 py-20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl font-extrabold text-foreground sm:text-4xl">Our Christian Values</h2>
                        <p className="mt-4 text-xl text-slate-600">The pillars that define our school culture.</p>
                    </div>

                    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
                        {[
                            { title: "Love", desc: "Modeling Christ's love in everything we do.", icon: Heart },
                            { title: "Integrity", desc: "Building character through honesty and truth.", icon: Shield },
                            { title: "Excellence", desc: "Striving for the best in teaching and care.", icon: BookOpen },
                            { title: "Community", desc: "Fostering a sense of belonging and family.", icon: Heart },
                        ].map((value, idx) => (
                            <div key={idx} className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 text-center">
                                <value.icon className="h-10 w-10 text-primary mx-auto mb-4" />
                                <h3 className="text-xl font-bold mb-2">{value.title}</h3>
                                <p className="text-slate-600 text-sm">{value.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Teaching Philosophy */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
                <div className="bg-primary text-white rounded-3xl p-8 md:p-16 overflow-hidden relative">
                    <div className="relative z-10 grid md:grid-cols-2 gap-12 items-center">
                        <div>
                            <h2 className="text-3xl font-bold mb-6">Our Teaching Philosophy</h2>
                            <p className="text-blue-100 text-lg mb-6 leading-relaxed">
                                We believe that every child is a unique gift from God. Our approach combines structured learning with play-based activities, ensuring that children develop naturally while meeting key milestones.
                            </p>
                            <ul className="space-y-4">
                                <li className="flex items-start">
                                    <span className="bg-secondary/20 p-1 rounded mr-3 mt-1 text-secondary">✓</span>
                                    <span>Christ-centered curriculum</span>
                                </li>
                                <li className="flex items-start">
                                    <span className="bg-secondary/20 p-1 rounded mr-3 mt-1 text-secondary">✓</span>
                                    <span>Small teacher-to-child ratios</span>
                                </li>
                                <li className="flex items-start">
                                    <span className="bg-secondary/20 p-1 rounded mr-3 mt-1 text-secondary">✓</span>
                                    <span>Safety-first environment</span>
                                </li>
                            </ul>
                        </div>
                        <div className="bg-white/10 backdrop-blur-sm p-8 rounded-2xl border border-white/20">
                            <h3 className="text-xl font-bold mb-4 text-secondary">A Message from our Founder</h3>
                            <p className="italic text-blue-50 leading-relaxed mb-6">
                                "Our goal is not just to teach, but to nurture a love for God and a curiosity for the world. At Emanuelle, your child is treated like family."
                            </p>
                            <div className="text-sm font-bold">- School Management</div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}
