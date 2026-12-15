
import React from "react";
import { Link } from "react-router-dom";

const Home = () => {
  return (
    <div className="min-h-screen bg-white text-slate-700">

      {/* Hero Section */}
      <section className="flex min-h-[75vh] flex-col items-center justify-center px-6 text-center">

        <span className="mb-6 rounded-full bg-blue-50 px-5 py-2 text-sm font-semibold text-blue-600">
          Smart Recruitment Management Platform
        </span>

        <h1 className="max-w-4xl text-4xl font-extrabold leading-tight text-slate-800 md:text-6xl">
          Simplify Your Hiring Process
          <span className="mt-3 block text-blue-600">
            Discover the Right Talent
          </span>
        </h1>

        <p className="mt-7 max-w-2xl text-base leading-8 text-slate-500 md:text-lg">
          Manage job openings, connect with talented candidates, and
          streamline your recruitment journey through one centralized
          Applicant Tracking System.
        </p>

        <div className="mt-10 flex flex-wrap justify-center gap-5">
          <Link
            to="/user/register"
            className="rounded-lg bg-blue-600 px-8 py-3.5 font-semibold text-white shadow-md shadow-blue-200 transition hover:-translate-y-1 hover:bg-blue-700"
          >
            Get Started →
          </Link>

          <Link
            to="/user/login"
            className="rounded-lg border border-blue-200 bg-white px-8 py-3.5 font-semibold text-blue-600 transition hover:bg-blue-50"
          >
            Sign In
          </Link>
        </div>
      </section>

      {/* Features */}
      <section className="mx-auto max-w-6xl px-6 pb-20">

        <div className="mb-12 text-center">
          <h2 className="text-3xl font-bold text-slate-800 md:text-4xl">
            Powerful Recruitment Solutions
          </h2>
          <p className="mt-4 text-slate-500">
            Everything you need to make hiring simple and effective.
          </p>
        </div>

        <div className="grid gap-7 md:grid-cols-3">

          {/* Job Management */}
          <div className="rounded-2xl border border-blue-100 bg-blue-50/50 p-8 shadow-sm transition hover:-translate-y-2 hover:shadow-lg">
            <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-xl bg-blue-100 text-3xl">
              💼
            </div>
            <h3 className="text-xl font-bold text-blue-700">
              Job Management
            </h3>
            <p className="mt-4 leading-7 text-slate-600">
              Create, publish, update, and manage job openings
              through an organized recruitment dashboard.
            </p>
          </div>

          {/* Candidate Management */}
          <div className="rounded-2xl border border-purple-100 bg-purple-50/50 p-8 shadow-sm transition hover:-translate-y-2 hover:shadow-lg">
            <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-xl bg-purple-100 text-3xl">
              👥
            </div>
            <h3 className="text-xl font-bold text-purple-700">
              Candidate Management
            </h3>
            <p className="mt-4 leading-7 text-slate-600">
              Manage candidate profiles, maintain records, and
              connect recruiters with potential employees.
            </p>
          </div>

          {/* Application Tracking */}
          <div className="rounded-2xl border border-emerald-100 bg-emerald-50/50 p-8 shadow-sm transition hover:-translate-y-2 hover:shadow-lg">
            <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-xl bg-emerald-100 text-3xl">
              📋
            </div>
            <h3 className="text-xl font-bold text-emerald-700">
              Application Tracking
            </h3>
            <p className="mt-4 leading-7 text-slate-600">
              Track application status, monitor hiring progress,
              and organize every recruitment stage.
            </p>
          </div>

        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-100 bg-slate-50 py-6 text-center text-sm text-slate-500">
        © 2026 Recruitment & Applicant Tracking System.
        <span className="font-semibold text-blue-600">
          {" "}Built with React + Spring Boot + MySQL.
        </span>
      </footer>

    </div>
  );
};

export default Home;
