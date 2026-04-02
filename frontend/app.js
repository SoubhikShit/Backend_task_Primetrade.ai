let token = sessionStorage.getItem("jwtToken") || "";

const output = document.getElementById("output");

const read = (id) => document.getElementById(id).value.trim();

const getApiBase = () => read("apiBase") || "http://localhost:5000/api/v1";

const show = (payload) => {
  output.textContent = JSON.stringify(payload, null, 2);
};

const request = async (path, options = {}) => {
  const headers = {
    "Content-Type": "application/json",
    ...(options.headers || {})
  };

  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  const response = await fetch(`${getApiBase()}${path}`, {
    ...options,
    headers
  });

  const data = await response.json().catch(() => ({}));
  show({ status: response.status, ...data });

  return { response, data };
};

document.getElementById("registerBtn").addEventListener("click", async () => {
  const { data } = await request("/auth/register", {
    method: "POST",
    body: JSON.stringify({
      name: read("name"),
      email: read("email"),
      password: read("password")
    })
  });

  if (data?.data?.token) {
    token = data.data.token;
    sessionStorage.setItem("jwtToken", token);
  }
});

document.getElementById("loginBtn").addEventListener("click", async () => {
  const { data } = await request("/auth/login", {
    method: "POST",
    body: JSON.stringify({
      email: read("email"),
      password: read("password")
    })
  });

  if (data?.data?.token) {
    token = data.data.token;
    sessionStorage.setItem("jwtToken", token);
  }
});

document.getElementById("meBtn").addEventListener("click", () => request("/auth/me"));
document.getElementById("adminBtn").addEventListener("click", () => request("/auth/admin/ping"));

document.getElementById("logoutBtn").addEventListener("click", () => {
  token = "";
  sessionStorage.removeItem("jwtToken");
  show({ success: true, message: "Logged out" });
});

document.getElementById("createTaskBtn").addEventListener("click", () =>
  request("/tasks", {
    method: "POST",
    body: JSON.stringify({
      title: read("taskTitle"),
      description: read("taskDescription"),
      status: read("taskStatus")
    })
  })
);

document.getElementById("listTaskBtn").addEventListener("click", () => request("/tasks"));

document.getElementById("getTaskBtn").addEventListener("click", () => request(`/tasks/${read("taskId")}`));

document.getElementById("updateTaskBtn").addEventListener("click", () =>
  request(`/tasks/${read("taskId")}`, {
    method: "PUT",
    body: JSON.stringify({
      title: read("taskTitle"),
      description: read("taskDescription"),
      status: read("taskStatus")
    })
  })
);

document.getElementById("deleteTaskBtn").addEventListener("click", () =>
  request(`/tasks/${read("taskId")}`, { method: "DELETE" })
);
