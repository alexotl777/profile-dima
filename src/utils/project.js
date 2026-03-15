const ensureArray = (value) => {
  if (Array.isArray(value)) return value;
  if (value == null) return [];
  return [value];
};

export const normalizeProject = (project) => {
  if (!project) return project;

  return {
    ...project,
    Title: project.Title ?? project.title ?? "",
    Description: project.Description ?? project.description ?? "",
    Img: project.Img ?? project.img ?? "",
    Link: project.Link ?? project.link ?? "",
    Github: project.Github ?? project.github ?? "",
    Features: ensureArray(project.Features ?? project.features),
    TechStack: ensureArray(project.TechStack ?? project.tech_stack),
  };
};

export const normalizeProjects = (projects = []) =>
  projects.map((project) => normalizeProject(project));

export const projectFormToDb = (form, imgUrl) => ({
  title: form.Title,
  description: form.Description,
  img: imgUrl,
  tech_stack: form.TechStack.split(",")
    .map((item) => item.trim())
    .filter(Boolean),
  features: form.Features.split(",")
    .map((item) => item.trim())
    .filter(Boolean),
  link: form.Link,
  github: form.Github,
});
