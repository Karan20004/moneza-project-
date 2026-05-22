"use client";

import {

  useEffect,
  useState,

} from "react";

export default function DashboardPage() {

  const [user, setUser] =
    useState(null);

  const [courses, setCourses] =
    useState([]);

  // FETCH PROFILE

  useEffect(() => {

    fetchProfile();

    fetchCourses();

  }, []);

  // PROFILE

  const fetchProfile =
    async () => {

      try {

        const res = await fetch(

          "/api/auth/profile",

          {

            credentials: "include",

          }
        );

        const data =
          await res.json();

        if (data.success) {

          setUser(data.user);

        }

      } catch (error) {

        console.log(error);

      }
    };

  // FETCH COURSES

  const fetchCourses =
    async () => {

      try {

        const res = await fetch(

          "/api/auth/my-courses",

          {

            credentials: "include",

          }
        );

        const data =
          await res.json();

        if (data.success) {

          setCourses(data.courses);

        }

      } catch (error) {

        console.log(error);

      }
    };

  // LOGOUT

  const handleLogout =
    async () => {

      document.cookie =
        "token=; Max-Age=0; path=/";

      window.location.href =
        "/login";
    };

  return (

    <div className="min-h-screen bg-white px-6 py-20">

      {/* TOP */}

      <div className="max-w-6xl mx-auto">

        <h1 className="text-5xl font-extrabold text-gray-800">

          Dashboard 🚀

        </h1>

        <p className="mt-4 text-gray-600 text-lg">

          Welcome back,
          {" "}
          {user?.name}

        </p>

      </div>

      {/* PROFILE */}

      <div className="max-w-6xl mx-auto mt-16">

        <div className="bg-white shadow-2xl border rounded-3xl p-10">

          <h2 className="text-3xl font-bold text-gray-800">

            User Profile

          </h2>

          <div className="mt-8 space-y-5">

            <p className="text-lg text-gray-700">

              <span className="font-bold">

                Name:

              </span>

              {" "}
              {user?.name}

            </p>

            <p className="text-lg text-gray-700">

              <span className="font-bold">

                Email:

              </span>

              {" "}
              {user?.email}

            </p>

          </div>

        </div>

      </div>

      {/* MY COURSES */}

      <div className="max-w-6xl mx-auto mt-20">

        <h2 className="text-4xl font-extrabold text-gray-800">

          My Courses 📚

        </h2>

        <div className="grid md:grid-cols-2 gap-8 mt-10">

          {courses.map((course, index) => (

            <div
              key={index}
              className="bg-white border shadow-xl rounded-3xl p-8"
            >

              <h3 className="text-3xl font-bold text-gray-800">

                {course.title}

              </h3>

              <p className="mt-4 text-gray-600 text-lg">

                Duration:
                {" "}
                {course.duration}

              </p>

              <p className="mt-2 text-blue-600 text-2xl font-bold">

                {course.price}

              </p>

              <div className="mt-6 inline-block bg-green-100 text-green-700 px-5 py-2 rounded-full font-bold">

                ✅ Enrolled

              </div>

            </div>
          ))}

        </div>

      </div>

      {/* STATS */}

      <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto mt-20">

        <div className="bg-cyan-50 rounded-3xl p-8 shadow-xl">

          <h3 className="text-2xl font-bold text-gray-800">

            Courses

          </h3>

          <p className="mt-5 text-5xl font-extrabold text-cyan-500">

            {courses.length}

          </p>

        </div>

        <div className="bg-blue-50 rounded-3xl p-8 shadow-xl">

          <h3 className="text-2xl font-bold text-gray-800">

            Progress

          </h3>

          <p className="mt-5 text-5xl font-extrabold text-blue-500">

            75%

          </p>

        </div>

        <div className="bg-purple-50 rounded-3xl p-8 shadow-xl">

          <h3 className="text-2xl font-bold text-gray-800">

            Certificates

          </h3>

          <p className="mt-5 text-5xl font-extrabold text-purple-500">

            02

          </p>

        </div>

      </div>

      {/* LOGOUT */}

      <div className="max-w-6xl mx-auto mt-20">

        <button
          onClick={handleLogout}
          className="bg-red-500 hover:bg-red-600 text-white px-10 py-4 rounded-2xl font-bold text-lg transition"
        >

          Logout

        </button>

      </div>

    </div>
  );
}