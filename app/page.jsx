import Image from 'next/image';

export default function Page() {
    const courses = [
        {
            name: 'Project 45',
            href: 'https://deltastudy.site/study-v2/batches/67be1ea9e92878bc16923fe8?name=Class%2010th%20PROJECT%2045'
        },
        { name: 'Udaan 2027', href: null },
        { name: 'Coming soon', href: null },
        { name: 'Coming soon', href: null },
        { name: 'Coming soon', href: null }
    ];

    return (
        <div className="flex flex-col gap-10">
            <section className="text-center">
                <p className="text-sm uppercase tracking-[0.35em] text-amber-700">PW - courses</p>
                <h1 className="mt-3">PW - courses</h1>
                <p className="mt-3 text-lg text-slate-600">Choose courses</p>
            </section>

            <section className="grid gap-8">
                {courses.map((course, index) => (
                    <div
                        key={`${course.name}-${index}`}
                        className="flex flex-col items-center gap-4 p-6 bg-white border border-amber-100 shadow-sm rounded-2xl"
                    >
                        <Image
                            src="/images/pw-logo.jpg"
                            alt="Course logo"
                            width={240}
                            height={240}
                            className="object-contain w-40 h-40"
                        />
                        {course.href ? (
                            <a
                                className="btn btn-lg w-full sm:w-64"
                                href={course.href}
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                {course.name}
                            </a>
                        ) : (
                            <button className="btn btn-lg w-full sm:w-64" type="button" disabled>
                                {course.name}
                            </button>
                        )}
                    </div>
                ))}
            </section>
        </div>
    );
}
