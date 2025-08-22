import axios from "axios";

const API = axios.create({
  baseURL: import.meta.env.VITE_API_BASE,
});

export const getProjects = async () => {
  const { data } = await API.get("/projects");
  return data as {
    id: number; title: string; description: string;
    techStack?: string; githubUrl?: string; liveUrl?: string; imageUrl?: string;
  }[];
};
