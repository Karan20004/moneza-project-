export default function AboutPage() {

  return (

    <div className="min-h-screen bg-white text-black">

      {/* HERO SECTION */}

      <section className="bg-gradient-to-r from-[#0f172a] via-[#1e3a8a] to-[#2563eb] text-white py-28 px-6">

        <div className="max-w-7xl mx-auto text-center">

          <p className="uppercase tracking-[6px] text-cyan-300 font-semibold">

            About Moneza

          </p>

          <h1 className="text-6xl md:text-7xl font-extrabold mt-8 leading-tight">

            Empowering The Next
            <br />

            Generation Of Learners 🚀

          </h1>

          <p className="mt-10 text-xl text-gray-200 leading-relaxed max-w-4xl mx-auto">

            Moneza is a modern learning platform focused on
            practical education, AI-powered learning and
            real-world career growth.

          </p>

        </div>

      </section>

      {/* STORY SECTION */}

      <section className="max-w-7xl mx-auto px-6 py-24">

        <div className="grid md:grid-cols-2 gap-16 items-center">

          {/* IMAGE */}

          <img
            src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f"
            alt="about"
            className="w-full h-[520px] object-cover rounded-[35px] shadow-2xl"
          />

          {/* CONTENT */}

          <div>

            <p className="uppercase tracking-[5px] text-blue-600 font-semibold">

              Our Mission

            </p>

            <h2 className="text-5xl font-extrabold mt-6 leading-tight">

              Learning Beyond
              <span className="text-blue-600">
                {" "}Traditional Education
              </span>

            </h2>

            <p className="mt-8 text-gray-600 text-xl leading-relaxed">

              Traditional education often focuses only on theory.
              Moneza was created to help students learn practical,
              job-ready and future-focused skills through modern learning experiences.

            </p>

            <p className="mt-6 text-gray-600 text-xl leading-relaxed">

              From Artificial Intelligence and Web Development
              to career growth and real projects,
              Moneza helps students become industry ready.

            </p>

          </div>

        </div>

      </section>

      {/* COMMUNITY SECTION */}

      <section className="py-24 px-6 bg-gray-50">

        <div className="max-w-7xl mx-auto">

          <div className="text-center">

            <p className="uppercase tracking-[5px] text-blue-600 font-semibold">

              Our Community

            </p>

            <h2 className="text-5xl font-extrabold mt-6">

              Built For Modern Students

            </h2>

            <p className="text-gray-600 text-xl mt-6 max-w-4xl mx-auto">

              Moneza creates an ecosystem where students
              learn, collaborate and grow together.

            </p>

          </div>

          <div className="grid md:grid-cols-3 gap-8 mt-16">

            {/* CARD 1 */}

            <div className="bg-white rounded-3xl p-10 shadow-xl hover:-translate-y-2 transition duration-300">

              <div className="text-5xl">
                👨‍💻
              </div>

              <h3 className="text-3xl font-bold mt-6">

                Project Based Learning

              </h3>

              <p className="mt-5 text-gray-600 leading-relaxed text-lg">

                Students work on real-world projects
                to gain practical development experience.

              </p>

            </div>

            {/* CARD 2 */}

            <div className="bg-white rounded-3xl p-10 shadow-xl hover:-translate-y-2 transition duration-300">

              <div className="text-5xl">
                🌍
              </div>

              <h3 className="text-3xl font-bold mt-6">

                Global Opportunities

              </h3>

              <p className="mt-5 text-gray-600 leading-relaxed text-lg">

                Learn technologies and skills that open
                opportunities across industries worldwide.

              </p>

            </div>

            {/* CARD 3 */}

            <div className="bg-white rounded-3xl p-10 shadow-xl hover:-translate-y-2 transition duration-300">

              <div className="text-5xl">
                📈
              </div>

              <h3 className="text-3xl font-bold mt-6">

                Continuous Growth

              </h3>

              <p className="mt-5 text-gray-600 leading-relaxed text-lg">

                Improve skills consistently with structured
                learning paths and guided practice.

              </p>

            </div>

          </div>

        </div>

      </section>


      {/* FOOTER SECTION */}

      <section className="bg-[#0a0f2c] text-white py-20 px-6">

        <div className="max-w-7xl mx-auto">

          <div className="grid md:grid-cols-4 gap-12">

            {/* LOGO */}

            <div>

              <h2 className="text-4xl font-extrabold text-cyan-400">

                Moneza

              </h2>

              <p className="mt-6 text-gray-300 leading-relaxed">

                Modern learning platform focused on
                AI, technology and future-ready education.

              </p>

            </div>

            {/* QUICK LINKS */}

            <div>

              <h3 className="text-2xl font-bold">

                Quick Links

              </h3>

              <ul className="mt-6 space-y-4 text-gray-300">

                <li>Home</li>

                <li>Courses</li>

                <li>About</li>

                <li>Dashboard</li>

              </ul>

            </div>

            {/* COURSES */}

            <div>

              <h3 className="text-2xl font-bold">

                Popular Courses

              </h3>

              <ul className="mt-6 space-y-4 text-gray-300">

                <li>Web Development</li>

                <li>Artificial Intelligence</li>

                <li>Python Programming</li>

                <li>Data Science</li>

              </ul>

            </div>

            {/* CONTACT */}

            <div>

              <h3 className="text-2xl font-bold">

                Contact

              </h3>

              <div className="mt-6 space-y-4 text-gray-300">

                <p>
                  📧 monezalearning@gmail.com
                </p>

                <p>
                  📍 Pune, Maharashtra, India
                </p>

                <p>
                  🌐 www.moneza.com
                </p>

              </div>

            </div>

          </div>

          {/* BOTTOM */}

          <div className="border-t border-white/10 mt-16 pt-8 text-center text-gray-400">

            © 2026 Moneza. All Rights Reserved.

          </div>

        </div>

      </section>

    </div>
  );
}