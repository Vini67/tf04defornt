


// Aguarda o carregamento completo do DOM antes de executar o código
document.addEventListener("DOMContentLoaded", async (event) => {

    /** CODAR */
// Estado inicial
let currentPage = 1;
const pageSize = 10;

// Dados fictícios para teste
const fakeUsers = [];
for (let i = 1; i <= 50; i++) {
  fakeUsers.push({
    name: `Usuário ${i}`,
    email: `usuario${i}@email.com`
  });
}

// Função para buscar usuários (simulando API)
async function fetchUsers(page = 1, limit = 10) {
  const offset = (page - 1) * limit;
  const users = fakeUsers.slice(offset, offset + limit);
  return {
    users,
    total: fakeUsers.length
  };
}

// Renderizar usuários
function renderUsers(users) {
  const usersContainer = document.getElementById("users");
  usersContainer.innerHTML = ""; // limpar

  users.forEach(user => {
    const userDiv = document.createElement("div");
    userDiv.className = "card mb-2 p-2"; // Bootstrap
    userDiv.textContent = `${user.name} - ${user.email}`;
    usersContainer.appendChild(userDiv);
  });
}

// Renderizar paginação
function renderPagination(totalUsers, currentPage) {
  const paginationContainer = document.getElementById("pagination");
  paginationContainer.innerHTML = ""; // limpar

  const totalPages = Math.ceil(totalUsers / pageSize);

  for (let i = 1; i <= totalPages; i++) {
    const li = document.createElement("li");
    li.className = "page-item" + (i === currentPage ? " active" : "");

    const btn = document.createElement("button");
    btn.className = "page-link";
    btn.textContent = i;

    btn.addEventListener("click", () => {
      loadPage(i);
    });

    li.appendChild(btn);
    paginationContainer.appendChild(li);
  }
}

// Função para carregar a página
async function loadPage(page) {
  const data = await fetchUsers(page, pageSize);
  currentPage = page;
  renderUsers(data.users);
  renderPagination(data.total, currentPage);
}

// Inicializar primeira página
loadPage(currentPage);

});
