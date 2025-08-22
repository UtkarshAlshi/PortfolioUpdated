import { useEffect, useState } from "react";
import { getProjects } from "./services/api";

type Project = Awaited<ReturnType<typeof getProjects>>[number];

export default function App() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getProjects().then(setProjects).finally(() => setLoading(false));
  }, []);

  if (loading) return <div className="p-6">Loading…</div>;

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="p-6 text-center">
        <h1 className="text-3xl font-bold">Utkarsh Alshi</h1>
        <p className="text-gray-600">Software Engineer • Portfolio</p>
      </header>

      <main className="max-w-5xl mx-auto p-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {projects.map(p => (
          <article key={p.id} className="bg-white rounded-2xl shadow p-4 flex flex-col">
            {p.imageUrl && <img src={p.imageUrl} alt={p.title} className="rounded-xl mb-3 object-cover h-40" />}
            <h2 className="text-xl font-semibold">{p.title}</h2>
            <p className="text-sm text-gray-600 mt-1 line-clamp-3">{p.description}</p>
            {p.techStack && <p className="text-xs mt-2 italic">{p.techStack}</p>}
            <div className="mt-auto flex gap-3 pt-3">
              {p.githubUrl && <a className="text-sm underline" href={p.githubUrl} target="_blank">GitHub</a>}
              {p.liveUrl && <a className="text-sm underline" href={p.liveUrl} target="_blank">Live</a>}
            </div>
          </article>
        ))}
      </main>
    </div>
  );
}
