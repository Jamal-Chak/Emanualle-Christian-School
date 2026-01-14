import Image from "next/image";

export default function GalleryPage() {
    const photos = [
        { src: "/images/classroom.png", alt: "Modern preschool classroom", category: "Classrooms" },
        { src: "/images/playground.png", alt: "Safe outdoor playground", category: "Play Areas" },
        { src: "/images/nursery.png", alt: "Peaceful baby nursery", category: "Nursery" },
        // Placeholders for more photos
        { src: "/images/classroom.png", alt: "Learning through play", category: "Classrooms" },
        { src: "/images/playground.png", alt: "Outdoor activity", category: "Play Areas" },
        { src: "/images/nursery.png", alt: "Care and rest", category: "Nursery" },
    ];

    return (
        <div className="pb-20">
            {/* Header Section */}
            <section className="bg-slate-50 py-16 md:py-24">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <h1 className="text-4xl md:text-5xl font-extrabold text-foreground mb-6">School Gallery</h1>
                    <p className="text-xl text-slate-600 max-w-3xl mx-auto">
                        Take a glimpse into the daily life at Emmanuel Christian School. Our facilities are designed to be safe, stimulating, and welcoming.
                    </p>
                </div>
            </section>

            {/* Gallery Grid */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                    {photos.map((photo, idx) => (
                        <div key={idx} className="group relative overflow-hidden rounded-3xl bg-slate-100 aspect-square shadow-sm hover:shadow-xl transition-all duration-300">
                            <Image
                                src={photo.src}
                                alt={photo.alt}
                                fill
                                className="object-cover transition-transform duration-500 group-hover:scale-110"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-8">
                                <div>
                                    <p className="text-white font-bold text-lg">{photo.alt}</p>
                                    <p className="text-blue-100 text-sm">{photo.category}</p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* Philosophy Section */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
                <div className="bg-secondary/10 border border-secondary/20 rounded-3xl p-8 md:p-12 text-center">
                    <h2 className="text-2xl font-bold text-foreground mb-4">Quality Facilities for Quality Education</h2>
                    <p className="text-slate-600 max-w-2xl mx-auto">
                        We continuously invest in our campus to ensure that our students have the best possible environment for learning, playing, and growing in their faith.
                    </p>
                </div>
            </section>
        </div>
    );
}
