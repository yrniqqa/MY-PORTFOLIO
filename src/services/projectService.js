import api from "./api";

export const getProjects = () => api.get("/projects");
export const getProject  = (id) => api.get(`/projects/${id}`);
