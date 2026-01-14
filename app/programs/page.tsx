import { Baby, Users, GraduationCap, Home } from "lucide-react";
import Link from "next/link";

const ProgramCard = ({ title, age, description, features, icon: Icon, id }: any) => (
    <div id={id} className="bg-white rounded-3xl p-8 shadow-sm border border-slate-100 hover:shadow-md transition-shadow">
        <div className="flex items-center mb-6">
            <div className="bg-primary/10 p-4 rounded-2xl mr-4">
                <Icon className="h-8 w-8 text-primary" />
            </div>
            <div>
                <h3 className="text-2xl font-bold text-foreground">{title}</h3>
                <p className="text-primary font-semibold text-sm uppercase tracking-wide">{age}</p>
            </div>
        </div>
        <p className="text-slate-600 mb-6 leading-relaxed">
            {description}
        </p>
        <ul className="space-y-3">
            {features.map((feature: string, idx: number) => (
                <li key={idx} className="flex items-start text-sm text-slate-700">
                    <span className="text-secondary font-bold mr-2">●</span>
                    {feature}
                </li>
            ))}
        </ul>
        <div className="mt-8">
            <Link
                href="/contact"
                className="text-primary font-bold hover:text-blue-700 inline-flex items-center"
            >
                Inquire Today <span className="ml-2">→</span>
            </Link>
        </div>
    </div>
);

export default function ProgramsPage() {
    const programs = [
        {
            id: "babies",
            title: "Babies",
            age: "0–2 Years",
            icon: Baby,
            description: "Our nursery provides a safe, soothing environment where babies receive personalized care and attention. We focus on sensory exploration and gentle stimulation.",
            features: [
                "Low caregiver-to-baby ratio",
                "Sensory play and stimulation",
                "Feeding and sleeping schedules respected",
                "Daily feedback reports for parents"
            ]
        },
        {
            id: "toddlers",
            title: "Toddlers",
            age: "3–4 Years",
            icon: Users,
            description: "As children become more mobile, we encourage exploration and social interaction. Our toddler program focuses on language development and basic independence.",
            features: [
                "Potty training support",
                "Early language and social skills",
                "Creative arts and music",
                "Safe indoor and outdoor play areas"
            ]
        },
        {
            id: "preschool",
            title: "Preschool",
            age: "5–6 Years",
            icon: GraduationCap,
            description: "Preparing our students for formal schooling with a God-centered curriculum. We focus on foundational literacy, numeracy, and character building.",
            features: [
                "School readiness program",
                "Basic literacy and numeracy",
                "Christian character development",
                "Critical thinking through play"
            ]
        },
        {
            id: "after-care",
            title: "After Care",
            age: "School Age",
            icon: Home,
            description: "A safe and productive space for primary school students after school hours. We provide homework support and balanced recreational activities.",
            features: [
                "Homework assistance",
                "Safe environment until 6 PM",
                "Nutritious afternoon snacks",
                "Supervised recreation and rest"
            ]
        }
    ];

    return (
        <div className="pb-20">
            {/* Header Section */}
            <section className="bg-primary py-16 md:py-24 text-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <h1 className="text-4xl md:text-5xl font-extrabold mb-6">Our Educational Programs</h1>
                    <p className="text-xl text-blue-100 max-w-3xl mx-auto leading-relaxed">
                        From the first steps to primary school readiness, we provide a consistent, loving path of growth for your child in a safe, Christian environment.
                    </p>
                </div>
            </section>

            {/* Programs Grid */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
                <div className="grid md:grid-cols-2 gap-8">
                    {programs.map((program) => (
                        <ProgramCard key={program.id} {...program} />
                    ))}
                </div>
            </section>

            {/* Schedule Overview */}
            <section className="bg-slate-50 py-20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="bg-white rounded-3xl p-8 md:p-12 shadow-sm border border-slate-100 overflow-hidden relative">
                        <div className="relative z-10">
                            <h2 className="text-3xl font-bold mb-8">Daily Schedule Overview</h2>
                            <div className="grid md:grid-cols-2 gap-12">
                                <div>
                                    <h3 className="text-xl font-bold text-primary mb-4">Morning Routine</h3>
                                    <ul className="space-y-4 text-slate-700">
                                        <li className="flex justify-between border-b border-slate-100 pb-2">
                                            <span className="font-semibold">06:30 - 08:00</span>
                                            <span>Arrival & Breakfast</span>
                                        </li>
                                        <li className="flex justify-between border-b border-slate-100 pb-2">
                                            <span className="font-semibold">08:00 - 08:30</span>
                                            <span>Morning Prayer & Circle Time</span>
                                        </li>
                                        <li className="flex justify-between border-b border-slate-100 pb-2">
                                            <span className="font-semibold">08:30 - 10:30</span>
                                            <span>Educational Activities / Lessons</span>
                                        </li>
                                        <li className="flex justify-between border-b border-slate-100 pb-2">
                                            <span className="font-semibold">10:30 - 11:00</span>
                                            <span>Snack & Supervised Play</span>
                                        </li>
                                    </ul>
                                </div>
                                <div>
                                    <h3 className="text-xl font-bold text-primary mb-4">Afternoon Routine</h3>
                                    <ul className="space-y-4 text-slate-700">
                                        <li className="flex justify-between border-b border-slate-100 pb-2">
                                            <span className="font-semibold">12:00 - 14:00</span>
                                            <span>Lunch & Nap Time</span>
                                        </li>
                                        <li className="flex justify-between border-b border-slate-100 pb-2">
                                            <span className="font-semibold">14:00 - 15:30</span>
                                            <span>Afternoon Play / Creative Arts</span>
                                        </li>
                                        <li className="flex justify-between border-b border-slate-100 pb-2">
                                            <span className="font-semibold">15:30 - 18:00</span>
                                            <span>After Care & Late Pickup</span>
                                        </li>
                                    </ul>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Call to Action */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
                <div className="max-w-2xl mx-auto">
                    <h2 className="text-3xl font-bold mb-6">Want to see our classes in action?</h2>
                    <p className="text-slate-600 mb-8">Schedule a personal tour of our facilities and meet our passionate educators.</p>
                    <Link
                        href="/contact"
                        className="inline-block bg-secondary text-foreground px-8 py-3 rounded-full font-bold hover:scale-105 transition-transform"
                    >
                        Request a Visit
                    </Link>
                </div>
            </section>
        </div>
    );
}
