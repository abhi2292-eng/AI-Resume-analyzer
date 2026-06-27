import type { Route } from "./+types/home";
import { Welcome } from "../welcome/welcome";
import Navbar from "../../components/Navbar"
import ResumeCard from "../../components/ResumeCard"
import { usePuterStore } from "../../lib/puter";
import { resumes } from "../../CONSTANTS";
import { useEffect } from "react";
import { useNavigate } from "react-router";


export function meta({ }: Route.MetaArgs) {
  return [
    { title: "Resumind" },
    { name: "description", content: "Use AI for your resume" },
  ];
}

export default function Home() {
  const { auth } = usePuterStore();

  const navigate = useNavigate();
  useEffect(() => {
    if (!auth.isAuthenticated) navigate("/auth?next=/");

  }, [auth.isAuthenticated])

  return <main className="bg-[url('/images/bg-main.svg')] bg-cover">
    <Navbar />
    <section className="main-section">
      <div className="page-heading">
        <h1>Track your Application and resume rating </h1>
        <h3>Review your submission and check AI powered feedback</h3>
      </div>

      {resumes.length > 0 && (

        <div className="resumes-section">
          {resumes.map((resume) => (

            <ResumeCard key={resume.id} resume={resume} />
          ))}

        </div>
      )}
    </section>
  </main>
}
