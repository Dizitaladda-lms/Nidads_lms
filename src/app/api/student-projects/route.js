const GITHUB_API = "https://api.github.com";
const ROOT_IMAGE_NAMES = ["hero", "banner", "screenshot", "preview", "cover"];
const ROOT_IMAGE_EXTENSIONS = new Set(["png", "jpg", "jpeg", "webp", "gif", "svg"]);

function parseRepositoryUrl(value) {
  try {
    const url = new URL(value);
    if (url.hostname.toLowerCase() !== "github.com") return null;
    const [owner, repo] = url.pathname.split("/").filter(Boolean);
    if (!owner || !repo) return null;
    return { owner, repo: repo.replace(/\.git$/i, "") };
  } catch {
    return null;
  }
}

function cleanTitle(repo) {
  const acronyms = { ai: "AI", api: "API", bi: "BI", cli: "CLI", db: "DB", ml: "ML", nlp: "NLP", pdf: "PDF", sql: "SQL", ui: "UI" };
  return repo
    .replace(/[-_]+/g, " ")
    .split(/\s+/)
    .filter(Boolean)
    .map((word) => acronyms[word.toLowerCase()] || `${word[0].toUpperCase()}${word.slice(1)}`)
    .join(" ");
}

function getCategory(topics, language) {
  const terms = new Set([...topics, language || ""].map((term) => term.toLowerCase().replace(/\s+/g, "-")));
  if (["deep-learning", "tensorflow", "keras", "pytorch"].some((term) => terms.has(term))) return "Deep Learning";
  if (["machine-learning", "scikit-learn", "xgboost", "catboost"].some((term) => terms.has(term))) return "Machine Learning";
  if (["power-bi", "tableau", "sql", "excel"].some((term) => terms.has(term))) return "Data Analytics";
  return "Project";
}

function imageFromReadme(markdown, downloadUrl) {
  if (!markdown || !downloadUrl) return null;
  const markdownImage = markdown.match(/!\[[^\]]*\]\(\s*<?([^\s)>]+)>?/);
  const htmlImage = markdown.match(/<img\b[^>]*\bsrc=["']([^"']+)["']/i);
  const source = markdownImage?.[1] || htmlImage?.[1];
  if (!source || source.startsWith("data:")) return null;
  try {
    return new URL(source, downloadUrl).toString();
  } catch {
    return null;
  }
}

function githubHeaders() {
  const headers = {
    Accept: "application/vnd.github+json",
    "X-GitHub-Api-Version": "2022-11-28",
    "User-Agent": "NIDADS-Student-Projects",
  };
  if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  return headers;
}

async function githubJson(url) {
  const response = await fetch(url, { headers: githubHeaders(), next: { revalidate: 86400 } });
  if (!response.ok) throw new Error(`GitHub API ${response.status}`);
  return response.json();
}

async function optionalGithubJson(url) {
  try {
    return await githubJson(url);
  } catch {
    return null;
  }
}

async function getStudentName(owner, userCache) {
  if (!userCache.has(owner)) {
    userCache.set(owner, optionalGithubJson(`${GITHUB_API}/users/${encodeURIComponent(owner)}`));
  }
  const profile = await userCache.get(owner);
  return profile?.name?.trim() || owner;
}

async function getReadmeImage(owner, repo) {
  const readme = await optionalGithubJson(`${GITHUB_API}/repos/${encodeURIComponent(owner)}/${encodeURIComponent(repo)}/readme`);
  if (!readme?.content || !readme.download_url) return null;
  try {
    const markdown = Buffer.from(readme.content, "base64").toString("utf8");
    return imageFromReadme(markdown, readme.download_url);
  } catch {
    return null;
  }
}

async function getRootImages(owner, repo, branch) {
  const files = await optionalGithubJson(`${GITHUB_API}/repos/${encodeURIComponent(owner)}/${encodeURIComponent(repo)}/contents`);
  if (!Array.isArray(files)) return [];

  return ROOT_IMAGE_NAMES.flatMap((baseName) => {
    const match = files.find((file) => {
      if (file.type !== "file") return false;
      const dot = file.name.lastIndexOf(".");
      if (dot < 0) return false;
      const name = file.name.slice(0, dot).toLowerCase();
      const extension = file.name.slice(dot + 1).toLowerCase();
      return name === baseName && ROOT_IMAGE_EXTENSIONS.has(extension);
    });
    return match ? [`https://raw.githubusercontent.com/${encodeURIComponent(owner)}/${encodeURIComponent(repo)}/${encodeURIComponent(branch)}/${match.path.split("/").map(encodeURIComponent).join("/")}`] : [];
  });
}

async function buildProject(repository, userCache) {
  const { owner, repo } = repository;
  const repoUrl = `${GITHUB_API}/repos/${encodeURIComponent(owner)}/${encodeURIComponent(repo)}`;
  const metadata = await optionalGithubJson(repoUrl);
  const repoName = metadata?.name || repo;
  const branch = metadata?.default_branch || "main";
  const [studentName, readmeImage, rootImages] = await Promise.all([
    getStudentName(owner, userCache),
    metadata ? getReadmeImage(owner, repo) : null,
    metadata ? getRootImages(owner, repo, branch) : [],
  ]);
  const topics = Array.isArray(metadata?.topics) ? metadata.topics : [];
  const language = metadata?.language || "";
  const techTags = [...new Set([...topics, language].filter(Boolean))].slice(0, 4);
  const imageCandidates = [
    readmeImage,
    ...rootImages,
    `https://opengraph.githubassets.com/1/${encodeURIComponent(owner)}/${encodeURIComponent(repo)}`,
  ].filter(Boolean);

  return {
    owner,
    fullName: `${owner}/${repo}`,
    title: cleanTitle(repoName),
    description: metadata?.description || "",
    studentName,
    category: getCategory(topics, language),
    techTags,
    imageCandidates,
    githubUrl: `https://github.com/${encodeURIComponent(owner)}/${encodeURIComponent(repo)}`,
  };
}

export async function GET(request) {
  const requestedLinks = new URL(request.url).searchParams.getAll("repo").slice(0, 20);
  const repositories = requestedLinks.map(parseRepositoryUrl).filter(Boolean);
  const userCache = new Map();

  const projects = await Promise.all(repositories.map((repository) => buildProject(repository, userCache)));
  return Response.json({ projects }, { headers: { "Cache-Control": "public, s-maxage=86400, stale-while-revalidate=604800" } });
}
