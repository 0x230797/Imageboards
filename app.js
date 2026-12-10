const projectList = document.querySelector("#project-list");
const searchInput = document.querySelector("#search");
const typeFilter = document.querySelector("#type-filter");
const languageFilter = document.querySelector("#language-filter");
const yearFilter = document.querySelector("#year-filter");
const statusFilter = document.querySelector("#status-filter");
const sortFilter = document.querySelector("#sort-filter");
const resultsLine = document.querySelector("#results-line");
const emptyState = document.querySelector("#empty-state");
const loadError = document.querySelector("#load-error");

let projects = [];

function addOptions(select, values) {
  for (const value of [...new Set(values)].sort()) {
    const option = document.createElement("option");
    option.value = value;
    option.textContent = value;
    select.append(option);
  }
}

function getStatus(project) {
  const status = String(project.status || "").trim().toLocaleLowerCase();
  if (["mantenimiento", "maintained", "maintenance"].includes(status)) return "Mantenimiento";
  if (["descontinuado", "discontinued"].includes(status)) return "Descontinuado";
  return "Sin verificar";
}

function getStatusClass(status) {
  if (status === "Mantenimiento") return "status-maintenance";
  if (status === "Descontinuado") return "status-discontinued";
  return "status-unverified";
}

function getProjectId(name) {
  return String(name || "proyecto")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLocaleLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "") || "proyecto";
}

function scrollToProjectHash() {
  const projectId = window.location.hash.slice(1);
  const project = projectId ? document.getElementById(projectId) : null;
  if (project) project.scrollIntoView();
}

function getDemos(project) {
  const demos = [];
  const developerDemo = project.developerDemo && typeof project.developerDemo === "object"
    ? project.developerDemo
    : {};
  const developerUrl = developerDemo.url;

  if (developerUrl) {
    demos.push({
      name: developerDemo.name || "Demo del desarrollador",
      url: developerUrl,
      tipo: developerDemo.tipo || "Desarrollador",
      responsable: developerDemo.responsable || project.author || "",
      lastChecked: developerDemo.lastChecked || ""
    });
  }

  const otherDemos = Array.isArray(project.demos) ? project.demos : [];
  for (const demo of otherDemos) {
    if (demo && demo.url && !demos.some((existing) => existing.url === demo.url)) {
      demos.push(demo);
    }
  }

  return demos;
}

function addMetadata(container, label, value, className = "") {
  const item = document.createElement("span");
  item.className = className;
  const heading = document.createElement("strong");
  heading.textContent = `${label}: `;
  item.append(heading, document.createTextNode(value || "—"));
  container.append(item);
  return item;
}

function render() {
  const query = searchInput.value.trim().toLocaleLowerCase();
  const filtered = projects.filter((project) => {
    const text = [
      project.name,
      project.author,
      project.type,
      project.language,
      project.created,
      getStatus(project),
      project.description,
      project.requirements,
      ...getDemos(project).flatMap((demo) => [demo.name, demo.tipo, demo.responsable])
    ].join(" ").toLocaleLowerCase();

    return text.includes(query)
      && (!typeFilter.value || project.type === typeFilter.value)
      && (!languageFilter.value || project.language === languageFilter.value)
      && (!yearFilter.value || String(project.created || "") === yearFilter.value)
      && (!statusFilter.value || getStatus(project) === statusFilter.value);
  });

  filtered.sort((a, b) => {
    const descending = sortFilter.value.endsWith("-desc");
    if (sortFilter.value.startsWith("created-")) {
      const yearA = Number.parseInt(a.created, 10);
      const yearB = Number.parseInt(b.created, 10);
      if (Number.isNaN(yearA)) return Number.isNaN(yearB) ? a.name.localeCompare(b.name, "es") : 1;
      if (Number.isNaN(yearB)) return -1;
      const yearOrder = yearA - yearB;
      if (yearOrder !== 0) return descending ? -yearOrder : yearOrder;
      return a.name.localeCompare(b.name, "es");
    }
    const nameOrder = a.name.localeCompare(b.name, "es");
    return descending ? -nameOrder : nameOrder;
  });

  const entries = filtered.map((project) => {
    const entry = document.createElement("article");
    entry.className = "project-entry";
    entry.id = getProjectId(project.name);

    if (project.thumbnail && project.screenshot) {
      const previewLink = document.createElement("a");
      previewLink.className = "project-preview";
      previewLink.href = project.screenshot;
      previewLink.target = "_blank";
      previewLink.rel = "noopener noreferrer";
      previewLink.setAttribute("aria-label", `Abrir captura de ${project.name} en tamaño completo`);

      const previewImage = document.createElement("img");
      previewImage.src = project.thumbnail;
      previewImage.alt = `Vista previa de ${project.name}`;
      previewImage.loading = "lazy";
      previewImage.addEventListener("error", () => {
        const fallback = document.createElement("div");
        fallback.className = "project-preview preview-missing";
        fallback.textContent = "Sin vista previa";
        previewLink.replaceWith(fallback);
      }, { once: true });

      previewLink.append(previewImage);
      entry.append(previewLink);
    } else {
      const fallback = document.createElement("div");
      fallback.className = "project-preview preview-missing";
      fallback.textContent = "Sin vista previa";
      entry.append(fallback);
    }

    const details = document.createElement("div");
    details.className = "project-details";

    const heading = document.createElement("div");
    heading.className = "project-heading";

    const titleGroup = document.createElement("div");
    const title = document.createElement("h2");
    title.className = "project-name";
    title.append(document.createTextNode(project.name));
    const version = typeof project.version === "string" ? project.version.trim() : "";
    if (version) {
      title.append(document.createTextNode(" ("));
      const downloadFile = typeof project.downloadFile === "string" ? project.downloadFile.trim() : "";
      if (downloadFile) {
        const versionLink = document.createElement("a");
        versionLink.href = `down.html#${encodeURIComponent(downloadFile)}`;
        versionLink.textContent = version;
        title.append(versionLink);
      } else {
        title.append(document.createTextNode(version));
      }
      title.append(document.createTextNode(")"));
    }
    titleGroup.append(title);

    const authorLine = document.createElement("p");
    authorLine.className = "project-author";
    authorLine.append(document.createTextNode("por "));
    if (project.authorUrl) {
      const authorLink = document.createElement("a");
      authorLink.href = project.authorUrl;
      authorLink.target = "_blank";
      authorLink.rel = "noreferrer";
      authorLink.textContent = project.author || "Desconocido";
      authorLine.append(authorLink);
    } else {
      authorLine.append(document.createTextNode(project.author || "Desconocido"));
    }
    titleGroup.append(authorLine);
    heading.append(titleGroup);

    const projectLink = document.createElement("a");
    projectLink.className = "project-link";
    projectLink.href = project.url;
    projectLink.target = "_blank";
    projectLink.rel = "noreferrer";
    projectLink.textContent = "Ver proyecto";
    heading.append(projectLink);
    details.append(heading);

    const metadata = document.createElement("div");
    metadata.className = "project-metadata";
    addMetadata(metadata, "Tipo", project.type);
    addMetadata(metadata, "Lenguaje", project.language);
    addMetadata(metadata, "Creado", project.created);
    const status = getStatus(project);
    addMetadata(metadata, "Estado", status, getStatusClass(status));
    addMetadata(metadata, "Última revisión", project.lastReviewed || "Sin verificar");
    addMetadata(metadata, "Requisitos", project.requirements || "Por verificar");
    details.append(metadata);

    const description = document.createElement("p");
    description.className = "project-description";
    description.textContent = project.description || "Sin descripción.";
    details.append(description);

    const resources = document.createElement("div");
    resources.className = "project-resources";
    const documentation = document.createElement("span");
    if (project.documentationUrl) {
      const link = document.createElement("a");
      link.href = project.documentationUrl;
      link.target = "_blank";
      link.rel = "noreferrer";
      link.textContent = "Documentación";
      documentation.append(link);
    } else {
      documentation.textContent = "Documentación pendiente";
    }
    resources.append(documentation);

    const demosGroup = document.createElement("div");
    demosGroup.className = "demo-list";

    const demos = getDemos(project);
    if (demos.length === 0) {
      const note = document.createElement("span");
      note.textContent = "No hay instancias registradas";
      demosGroup.append(note);
    } else {
      for (const demo of demos) {
        const demoItem = document.createElement("span");
        demoItem.className = "demo-item";

        const link = document.createElement("a");
        link.href = demo.url;
        link.target = "_blank";
        link.rel = "noreferrer";
        link.textContent = demo.name || "Ver instancia";
        demoItem.append(link);

        const note = document.createElement("small");
        note.textContent = demo.lastChecked ? `Revisado ${demo.lastChecked}` : "Revisión pendiente";
        demoItem.append(note);
        demosGroup.append(demoItem);
      }
    }
    resources.append(demosGroup);
    details.append(resources);

    entry.append(details);
    return entry;
  });

  projectList.replaceChildren(...entries);

  resultsLine.textContent = `${filtered.length} de ${projects.length} proyectos`;
  emptyState.hidden = filtered.length !== 0;
}

async function loadProjects() {
  try {
    const response = await fetch("./data/projects.json");
    if (!response.ok) throw new Error(`Error HTTP ${response.status}`);
    const data = await response.json();
    if (!Array.isArray(data)) throw new Error("El catálogo debe ser una lista.");

    projects = data;
    addOptions(typeFilter, projects.map((project) => project.type).filter(Boolean));
    addOptions(languageFilter, projects.map((project) => project.language).filter(Boolean));
    addOptions(yearFilter, projects.map((project) => String(project.created || "")).filter(Boolean));
    addOptions(statusFilter, projects.map(getStatus));
    render();
    requestAnimationFrame(scrollToProjectHash);
  } catch (error) {
    console.error("No se pudo cargar data/projects.json:", error);
    resultsLine.hidden = true;
    loadError.hidden = false;
  }
}

searchInput.addEventListener("input", render);
typeFilter.addEventListener("change", render);
languageFilter.addEventListener("change", render);
yearFilter.addEventListener("change", render);
statusFilter.addEventListener("change", render);
sortFilter.addEventListener("change", render);

loadProjects();
