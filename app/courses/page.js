import Link from "next/link";

const courses = [

  {

    id: 1,

    title: "Web Development",

    category: "Development",

    image:
      "https://images.unsplash.com/photo-1498050108023-c5249f4df085",

    description:
      "Master full-stack web development with modern technologies.",

    students: "12,500+",

    duration: "6 Months",

    price: "₹4,999",

  },

  {

    id: 2,

    title: "Python Programming",

    category: "Programming",

    image:
      "https://images.unsplash.com/photo-1526379095098-d400fd0bf935",

    description:
      "Learn Python from beginner to advanced with projects.",

    students: "9,800+",

    duration: "4 Months",

    price: "₹3,999",

  },

  {

    id: 3,

    title: "Artificial Intelligence",

    category: "AI & ML",

    image:
      "https://images.unsplash.com/photo-1677442136019-21780ecad995",

    description:
      "Learn AI and Machine Learning with industry projects.",

    students: "15,000+",

    duration: "8 Months",

    price: "₹6,999",

  },

];

export default function CoursesPage() {

  return (

    <div className="min-h-screen bg-white py-20 px-6">

      {/* HEADER */}

      <div className="text-center">

        <p className="uppercase tracking-[5px] text-cyan-500 font-semibold">

          Explore Courses

        </p>

        <h1 className="text-6xl font-extrabold text-gray-800 mt-5">

          Learn Skills for Your Future 🚀

        </h1>

        <p className="mt-6 text-gray-600 text-xl max-w-3xl mx-auto">

          Professional industry-ready courses with real projects.

        </p>

      </div>

      {/* COURSES */}

      <div className="grid md:grid-cols-3 gap-10 max-w-7xl mx-auto mt-20">

        {courses.map((course) => (

          <div
            key={course.id}
            className="bg-white rounded-[35px] overflow-hidden shadow-2xl border hover:-translate-y-3 transition duration-300"
          >

            {/* IMAGE */}

            <img
              src={course.image}
              alt={course.title}
              className="w-full h-64 object-cover"
            />

            {/* CONTENT */}

            <div className="p-8">

              <p className="text-cyan-500 font-bold uppercase tracking-[3px]">

                {course.category}

              </p>

              <h2 className="text-3xl font-extrabold text-gray-800 mt-4">

                {course.title}

              </h2>

              <p className="mt-4 text-gray-600">

                {course.description}

              </p>

              {/* INFO */}

              <div className="flex justify-between mt-6 text-gray-600">

                <span>

                  👨‍🎓 {course.students}

                </span>

                <span>

                  ⏳ {course.duration}

                </span>

              </div>

              {/* PRICE */}

              <div className="mt-8 flex items-center justify-between">

                <h3 className="text-4xl font-extrabold text-blue-600">

                  {course.price}

                </h3>

              </div>

              {/* BUTTON */}

              <Link
                href={`/courses/${course.id}`}
              >

                <button className="w-full mt-8 bg-gradient-to-r from-cyan-400 to-blue-500 text-white py-4 rounded-2xl text-xl font-bold shadow-xl hover:scale-105 transition duration-300">

                  Learn More 🚀

                </button>

              </Link>

            </div>

          </div>
        ))}

      </div>

    </div>
  );
}