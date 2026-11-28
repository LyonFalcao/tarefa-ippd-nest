const API_URL = 'http://localhost:3000';

// Função central para realizar requisições HTTP
async function request(endpoint, method = 'GET', data = null) {
    const options = {
        method: method,
        headers: {
            'Content-Type': 'application/json'
        }
    };

    // Adiciona o corpo da requisição quando houver dados
    if (data !== null) {
        options.body = JSON.stringify(data);
    }

    const response = await fetch(`${API_URL}${endpoint}`, options);

    // Trata respostas sem conteúdo, como DELETE (204)
    if (response.status === 204) {
        return null;
    }

    // Converte a resposta para JSON
    const result = await response.json();

    // Trata erros HTTP
    if (!response.ok) {
        throw new Error(
            result.message || 'Erro ao realizar a requisição.'
        );
    }

    return result;
}

// Funções para operações CRUD
const api = {
    getAll: (resource) => request(`/${resource}`),

    getOne: (resource, id) => request(`/${resource}/${id}`),

    create: (resource, data) => request(`/${resource}`, 'POST', data),

    replace: (resource, id, data) =>
        request(`/${resource}/${id}`, 'PUT', data),

    update: (resource, id, data) =>
        request(`/${resource}/${id}`, 'PATCH', data),

    remove: (resource, id) =>
        request(`/${resource}/${id}`, 'DELETE')
};
