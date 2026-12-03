const API_URL = import.meta.env.VITE_API_URL || "http://localhost:3000/api";

async function request(endpoint, options = {}) {
  const url = `${API_URL}${endpoint}`;
  const isFormData = options.body instanceof FormData;

  const headers = isFormData
    ? { ...options.headers }
    : {
        "Content-Type": "application/json",
        ...options.headers,
      };

  const res = await fetch(url, { ...options, headers });
  const data = await res.json().catch(() => ({}));

  if (!res.ok) {
    throw new Error(data.message || data.error || "Server bilan xatolik yuz berdi");
  }

  return data;
}

export const api = {
  getDestinations: () => request("/destinations?all=true"),
  getDestinationById: (id) => request(`/destinations/${id}`),

  getTours: (params = {}) => {
    const query = new URLSearchParams();
    if (params.page) query.set("page", params.page);
    if (params.limit) query.set("limit", params.limit);
    if (params.destinationId) query.set("destinationId", params.destinationId);
    if (params.search) query.set("search", params.search);
    if (params.sort) query.set("sort", params.sort);
    if (params.isFeatured !== undefined && params.isFeatured !== null) {
      query.set("isFeatured", String(params.isFeatured));
    }
    if (params.hasTicket !== undefined && params.hasTicket !== null) {
      query.set("hasTicket", String(params.hasTicket));
    }
    if (params.isUzTour !== undefined && params.isUzTour !== null) {
      query.set("isUzTour", String(params.isUzTour));
    }
    const qs = query.toString();
    return request(`/tours${qs ? `?${qs}` : ""}`);
  },
  getUzTours: (limit = 20) => request(`/uztours?limit=${limit}`),
  getTourById: (id) => request(`/tours/${id}`),

  getHotels: () => request("/hotels?all=true"),
  getTeam: () => request("/team?all=true"),
  getPartners: () => request("/partners?all=true"),
  getTestimonials: () => request("/testimonials?all=true"),
  getNews: (page = 1, limit = 12) => request(`/news?page=${page}&limit=${limit}`),
  getGallery: (all = true) => request(`/gallery?all=${all}`),
  getSettings: () => request("/settings"),

  createBooking: (payload) =>
    request("/booking", {
      method: "POST",
      body: JSON.stringify(payload),
    }),

  createContact: (payload) =>
    request("/contact", {
      method: "POST",
      body: JSON.stringify(payload),
    }),

  uploadDocument: (file) => {
    const fd = new FormData();
    fd.append("file", file);
    return request("/upload/document", {
      method: "POST",
      body: fd,
    });
  },

  createVacancy: (payload) =>
    request("/vacancy", {
      method: "POST",
      body: JSON.stringify(payload),
    }),
};
