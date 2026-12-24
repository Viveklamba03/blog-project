export const API_URL = (
  process.env.NEXT_PUBLIC_API_URL ||
  (process.env.NODE_ENV === "development"
    ? "http://localhost:5000/api"
    : "https://sportsjira.org/api")
).replace(/\/+$/, "");


async function readAdminResponse(res, fallback) {
  const result = await res.json().catch(() => null);
  if (!res.ok) {
    throw new Error(result?.message || `${fallback} (${res.status})`);
  }
  return result;
}

export async function submitContact(contact) {
  const res = await fetch(`${API_URL}/contacts`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(contact),
  });
  const result = await res.json().catch(() => null);
  if (res.status !== 201) {
    throw new Error(result?.message || result?.error || `Unable to send your message (${res.status}).`);
  }
  return result;
}

export async function subscribeNewsletter({ email, source = "website" }) {
  const res = await fetch(`${API_URL}/subscribers`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, source }),
  });
  const result = await res.json().catch(() => null);
  if (!res.ok) {
    throw new Error(result?.message || `Unable to subscribe (${res.status}).`);
  }
  return result;
}

// Fetch published blogs.
// sort: "latest" (default) or "popular" (most viewed); q: free-text search on title/excerpt/tags.
export async function getBlogs({ category = "", subcategory = "", q = "", sort = "", page = 1, limit = 9 } = {}) {
  const params = new URLSearchParams({ page, limit });
  if (category) params.append("category", category);
  if (subcategory) params.append("subcategory", subcategory);
  if (q) params.append("q", q);
  if (sort) params.append("sort", sort);

  const res = await fetch(`${API_URL}/blogs?${params}`, {
    next: { revalidate: 60, tags: ["blogs"] },
  });

  if (!res.ok) throw new Error(`Failed to fetch blogs: ${res.status} ${res.statusText}`);
  return res.json();
}

// Fetch all blogs for the admin dashboard, including drafts when the backend supports it.
export async function getAdminBlogs({ page = 1, limit = 50 } = {}) {
 const res = await fetch(`/api/admin/blogs?limit=${limit}&page=${page}`, { cache: "no-store" });
 return readAdminResponse(res, "Failed to fetch blogs");
}

export async function getAdminContacts({ page = 1, limit = 20 } = {}) {
 const res = await fetch(`/api/admin/contacts/admin?page=${page}&limit=${limit}`, { cache: "no-store" });
 return readAdminResponse(res, "Failed to fetch contact submissions");
}

// Fetch a full blog by ID for the admin dashboard
export async function getAdminBlogById(id) {
 const res = await fetch(`/api/admin/blogs/${encodeURIComponent(id)}`, { cache: "no-store" });
 return readAdminResponse(res, "Failed to fetch blog");
}

export async function getCategories() {
 const res = await fetch(`${API_URL}/categories`, { next: { revalidate: 60, tags: ["categories"] } });
 if (!res.ok) throw new Error(`Failed to fetch categories: ${res.status} ${res.statusText}`);
 return res.json();
}

export async function getAdminCategories() {
 const res = await fetch("/api/admin/categories", { cache: "no-store" });
 return readAdminResponse(res, "Failed to fetch categories");
}

export async function createCategory(categoryData) {
 const res = await fetch("/api/admin/categories", {
   method: "POST",
   headers: { "Content-Type": "application/json" },
   body: JSON.stringify(categoryData),
 });
 return readAdminResponse(res, "Failed to create category");
}

export async function updateCategory(id, categoryData) {
 const res = await fetch(`/api/admin/categories/${encodeURIComponent(id)}`, {
   method: "PUT",
   headers: { "Content-Type": "application/json" },
   body: JSON.stringify(categoryData),
 });
 return readAdminResponse(res, "Failed to update category");
}

export async function deleteCategory(id) {
 const res = await fetch(`/api/admin/categories/${encodeURIComponent(id)}`, { method: "DELETE" });
 return readAdminResponse(res, "Failed to delete category");
}

export async function getAdminSession() {
 const res = await fetch("/api/admin/session", { cache: "no-store" });
 if (!res.ok) throw new Error("Could not verify admin session.");
 return res.json();
}

export async function loginAdmin(password) {
 const res = await fetch("/api/admin/login", {
   method: "POST",
   headers: { "Content-Type": "application/json" },
   body: JSON.stringify({ password }),
 });
 return readAdminResponse(res, "Failed to sign in");
}

export async function logoutAdmin() {
 const res = await fetch("/api/admin/logout", { method: "POST" });
 return readAdminResponse(res, "Failed to sign out");
}

// Record one reader view. A bodyless POST is a "simple" CORS request (no preflight),
// and keepalive lets it finish even if the reader navigates away immediately.
export async function recordBlogView(slug) {
  await fetch(`${API_URL}/blogs/${encodeURIComponent(slug)}/view`, {
    method: "POST",
    keepalive: true,
  });
}

// Fetch single blog by slug
export async function getBlogBySlug(slug) {
  const res = await fetch(`${API_URL}/blogs/${slug}`, {
    next: { revalidate: 60, tags: ["blogs", `blog-${slug}`] },
  });

  if (!res.ok) return null;
  return res.json();
}

// Create a new blog (admin)
export async function createBlog(blogData) {
  const res = await fetch("/api/admin/blogs", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(blogData),
  });

  return readAdminResponse(res, "Failed to create blog");
}

// Update an existing blog (admin)
export async function updateBlog(id, blogData) {
  const res = await fetch(`/api/admin/blogs/${encodeURIComponent(id)}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(blogData),
  });

  return readAdminResponse(res, "Failed to update blog");
}

// Delete a blog (admin)
export async function deleteBlog(id) {
  const res = await fetch(`/api/admin/blogs/${encodeURIComponent(id)}`, { method: "DELETE" });
  return readAdminResponse(res, "Failed to delete blog");
}