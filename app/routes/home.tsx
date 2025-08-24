import type { Route } from "./+types/home";
import Navbar from "~/components/Navbar";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Resumind" },
    { name: "description", content: "Smart Feedback for your dream job" },
  ];
}

export default function Home() {
  return <main className="bg-[url('/images/bg-main.svg')] bg-cover">
      <Navbar />

<section className="main-section">
    <div className="page-heading">
        <h1>Track Your Application and resume Ratings</h1>
        <h2>Review Your Submissions and Check AI-Powered Feedback</h2>

    </div>

</section>
  </main>
}
