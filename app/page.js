import Link from "next/link";

export default function HomePage() {

  return (

    <div className="min-h-screen bg-gradient-to-r from-[#0f1f7a] via-[#243caa] to-[#3d5afe] text-white">

      {/* HERO SECTION */}

      <section className="flex flex-col md:flex-row items-center justify-between px-10 py-20 max-w-7xl mx-auto">

        {/* LEFT SIDE */}

        <div className="max-w-2xl">

          <h1 className="text-6xl md:text-7xl font-extrabold leading-tight">

            India's
            <span className="text-orange-400">
              {" "}Next-Gen
            </span>

            <br />

            <span className="text-cyan-500">
              Learning Revolution
            </span>

          </h1>

          <p className="mt-8 text-xl text-gray-200 leading-relaxed">

            AI, English, Finance & Health —
            all in one app.

            <br />

            Built to empower the next billion learners
            with real skills, not hype.

          </p>

          {/* BUTTONS */}

          <div className="mt-10 flex gap-5 flex-wrap">

            <a
              href="#early-access"
              className="bg-gradient-to-r from-yellow-400 to-orange-500 text-black font-bold px-8 py-4 rounded-2xl shadow-2xl hover:scale-105 transition inline-block"
            >

              🚀 Get Early Access

            </a>

            <Link href="/courses">

              <button className="border border-white/30 backdrop-blur-md px-8 py-4 rounded-2xl hover:bg-white/10 transition">

                ↓ Explore Courses

              </button>

            </Link>

          </div>

        </div>

        {/* RIGHT SIDE IMAGE */}

        <div className="mt-14 md:mt-0">

          <img
            src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3"
            alt="learning"
            className="w-[550px] rounded-3xl shadow-2xl border border-white/20"
          />

        </div>

      </section>

      {/* POPULAR COURSES */}

      <section className="bg-white text-black py-20">

        <div className="max-w-7xl mx-auto px-10">

          <h2 className="text-5xl font-bold text-center">

            Popular Courses

          </h2>

          <p className="text-center text-gray-600 mt-4 text-lg">

            Start learning from industry-ready courses

          </p>

          <div className="grid md:grid-cols-3 gap-10 mt-16">

            {/* CARD 1 */}

            <div className="bg-white rounded-[28px] overflow-hidden shadow-xl hover:-translate-y-2 transition duration-300">

              <img
                src="https://images.unsplash.com/photo-1498050108023-c5249f4df085"
                alt="web development"
                className="h-[240px] w-full object-cover"
              />

              <div className="p-8">

                <p className="text-cyan-500 font-bold uppercase tracking-[3px]">

                  Development

                </p>

                <h3 className="text-3xl font-extrabold mt-4">

                  Web Development

                </h3>

                <p className="text-gray-600 mt-4">

                  Learn HTML, CSS, JavaScript,
                  React.js and Next.js with projects.

                </p>

                <div className="flex justify-between mt-6 text-gray-600">

                  <span>
                    👨‍🎓 12,500+
                  </span>

                  <span>
                    ⏳ 6 Months
                  </span>

                </div>

                <h2 className="text-4xl font-extrabold text-blue-600 mt-8">

                  ₹4,999

                </h2>

                <Link href="/courses/1">

                  <button className="w-full mt-8 bg-gradient-to-r from-cyan-400 to-blue-500 text-white py-4 rounded-2xl text-xl font-bold shadow-xl hover:scale-105 transition duration-300">

                    Learn More 🚀

                  </button>

                </Link>

              </div>

            </div>

            {/* CARD 2 */}

            <div className="bg-white rounded-[28px] overflow-hidden shadow-xl hover:-translate-y-2 transition duration-300">

              <img
                src="https://images.unsplash.com/photo-1677442136019-21780ecad995"
                alt="ai"
                className="h-[240px] w-full object-cover"
              />

              <div className="p-8">

                <p className="text-cyan-500 font-bold uppercase tracking-[3px]">

                  AI & ML

                </p>

                <h3 className="text-3xl font-extrabold mt-4">

                  Artificial Intelligence

                </h3>

                <p className="text-gray-600 mt-4">

                  Master AI, Machine Learning
                  and modern AI tools.

                </p>

                <div className="flex justify-between mt-6 text-gray-600">

                  <span>
                    👨‍🎓 15,000+
                  </span>

                  <span>
                    ⏳ 8 Months
                  </span>

                </div>

                <h2 className="text-4xl font-extrabold text-blue-600 mt-8">

                  ₹6,999

                </h2>

                <Link href="/courses/3">

                  <button className="w-full mt-8 bg-gradient-to-r from-cyan-400 to-blue-500 text-white py-4 rounded-2xl text-xl font-bold shadow-xl hover:scale-105 transition duration-300">

                    Learn More 🚀

                  </button>

                </Link>

              </div>

            </div>

            {/* CARD 3 */}

            <div className="bg-white rounded-[28px] overflow-hidden shadow-xl hover:-translate-y-2 transition duration-300">

              <img
                src="https://images.unsplash.com/photo-1526379095098-d400fd0bf935"
                alt="python"
                className="h-[240px] w-full object-cover"
              />

              <div className="p-8">

                <p className="text-cyan-500 font-bold uppercase tracking-[3px]">

                  Programming

                </p>

                <h3 className="text-3xl font-extrabold mt-4">

                  Python Programming

                </h3>

                <p className="text-gray-600 mt-4">

                  Learn Python from beginner
                  to advanced with real projects.

                </p>

                <div className="flex justify-between mt-6 text-gray-600">

                  <span>
                    👨‍🎓 9,800+
                  </span>

                  <span>
                    ⏳ 4 Months
                  </span>

                </div>

                <h2 className="text-4xl font-extrabold text-blue-600 mt-8">

                  ₹3,999

                </h2>

                <Link href="/courses/2">

                  <button className="w-full mt-8 bg-gradient-to-r from-cyan-400 to-blue-500 text-white py-4 rounded-2xl text-xl font-bold shadow-xl hover:scale-105 transition duration-300">

                    Learn More 🚀

                  </button>

                </Link>

              </div>

            </div>

          </div>

        </div>

      </section>

      {/* WHY CHOOSE US */}

      <section className="max-w-7xl mx-auto px-10 py-20">

        <h2 className="text-5xl font-bold text-center">

          Why Choose Moneza

        </h2>

        <p className="text-center text-gray-300 mt-4 text-lg">

          Learn smarter with modern technology and real projects

        </p>

        <div className="grid md:grid-cols-3 gap-6 mt-16">

          {/* CARD 1 */}

          <Link href="/industry-skills">

            <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 text-center shadow-xl hover:scale-105 transition duration-300 cursor-pointer">

              <div className="text-5xl">
                🚀
              </div>

              <h3 className="text-xl font-bold mt-4">

                Industry Skills

              </h3>

              <p className="text-gray-300 mt-3 text-sm leading-relaxed">

                Learn practical skills that companies actually need.

              </p>

              <button className="mt-6 bg-white text-black px-5 py-2 rounded-xl font-semibold">

                View Details

              </button>

            </div>

          </Link>

          {/* CARD 2 */}

          <Link href="/ai-learning">

            <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 text-center shadow-xl hover:scale-105 transition duration-300 cursor-pointer">

              <div className="text-5xl">
                🤖
              </div>

              <h3 className="text-xl font-bold mt-4">

                AI Powered Learning

              </h3>

              <p className="text-gray-300 mt-3 text-sm leading-relaxed">

                Modern AI tools and smart learning methods included.

              </p>

              <button className="mt-6 bg-white text-black px-5 py-2 rounded-xl font-semibold">

                Explore AI

              </button>

            </div>

          </Link>

          {/* CARD 3 */}

          <Link href="/career-growth">

            <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 text-center shadow-xl hover:scale-105 transition duration-300 cursor-pointer">

              <div className="text-5xl">
                🏆
              </div>

              <h3 className="text-xl font-bold mt-4">

                Career Growth

              </h3>

              <p className="text-gray-300 mt-3 text-sm leading-relaxed">

                Build projects, certificates and job-ready experience.

              </p>

              <button className="mt-6 bg-white text-black px-5 py-2 rounded-xl font-semibold">

                Start Career

              </button>

            </div>

          </Link>

        </div>

      </section>

      {/* EARLY ACCESS */}

      <section
        id="early-access"
        className="bg-white text-black py-24 px-6"
      >

        <div className="max-w-3xl mx-auto text-center">

          <h2 className="text-5xl font-extrabold">

            Join Early Access 🚀

          </h2>

          <p className="mt-6 text-gray-600 text-xl">

            Get early access to AI learning,
            premium courses and future updates.

          </p>

          <div className="mt-12 space-y-5">

            <input
              type="text"
              placeholder="Enter your name"
              className="w-full border border-gray-300 rounded-2xl px-6 py-4 text-lg outline-none"
            />

            <input
              type="email"
              placeholder="Enter your email"
              className="w-full border border-gray-300 rounded-2xl px-6 py-4 text-lg outline-none"
            />

            <button className="w-full bg-gradient-to-r from-cyan-400 to-blue-500 text-white py-4 rounded-2xl text-xl font-bold hover:scale-105 transition">

              Join Waitlist

            </button>

          </div>

        </div>

      </section>

    </div>
  );
}