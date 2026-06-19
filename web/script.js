const API = 'http://localhost:3000';
let professorLogado = JSON.parse(localStorage.getItem('professor'));
let turmaAtual = JSON.parse(localStorage.getItem('turmaAtual'));

if (document.getElementById('formLogin')) {
    document.getElementById('formLogin').addEventListener('submit', async (e) => {
        e.preventDefault();
        const email = document.getElementById('email').value;
        const senha = document.getElementById('senha').value;

        try {
            const res = await fetch(`${API}/professores/listar`);
            const professores = await res.json();
            const prof = professores.find(p => p.email === email && p.senha === senha);
            
            if (prof) {
                localStorage.setItem('professor', JSON.stringify(prof));
                window.location.href = 'home.html';
            } else {
                mostrarAlerta('alertLogin', 'Email ou senha inválidos', 'erro');
            }
        } catch (e) {
            mostrarAlerta('alertLogin', 'Erro ao conectar com o servidor', 'erro');
        }
    });
}

if (document.getElementById('formCadastro')) {
    document.getElementById('formCadastro').addEventListener('submit', async (e) => {
        e.preventDefault();
        const data = {
            nome: document.getElementById('nome').value,
            email: document.getElementById('emailCad').value,
            senha: document.getElementById('senhaCad').value
        };

        try {
            const res = await fetch(`${API}/professores/cadastrar`, {
                method: 'POST',
                headers: {'Content-Type': 'application/json'},
                body: JSON.stringify(data)
            });
            
            if (res.ok) {
                mostrarAlerta('alertCadastro', 'Cadastro realizado! Faça login.', 'sucesso');
                setTimeout(() => window.location.href = 'index.html', 1500);
            } else {
                mostrarAlerta('alertCadastro', 'Email já cadastrado', 'erro');
            }
        } catch (e) {
            mostrarAlerta('alertCadastro', 'Erro ao cadastrar', 'erro');
        }
    });
}

if (document.getElementById('listaTurmas')) {
    if (!professorLogado) window.location.href = 'index.html';
    
    document.getElementById('nomeProfessor').textContent = professorLogado.nome;
    carregarTurmas();
    document.getElementById('formTurma').addEventListener('submit', async (e) => {
        e.preventDefault();
        const data = {
            nome: document.getElementById('nomeTurma').value,
            professorId: professorLogado.id
        };

        try {
            const res = await fetch(`${API}/turmas/cadastrar`, {
                method: 'POST',
                headers: {'Content-Type': 'application/json'},
                body: JSON.stringify(data)
            });
            
            if (res.ok) {
                alert('Turma cadastrada com sucesso!');
                document.getElementById('modalTurma').classList.add('oculto');
                document.getElementById('formTurma').reset();
                carregarTurmas();
            }
        } catch (e) {
            alert('Erro ao cadastrar turma');
        }
    });
}

async function carregarTurmas() {
    try {
        const res = await fetch(`${API}/turmas/listar`);
        const turmas = await res.json();
        
        const minhasTurmas = turmas.filter(t => t.professorId === professorLogado.id);
        listarTurmas(minhasTurmas);
    } catch (e) {
        alert('Erro ao carregar turmas');
    }
}

function listarTurmas(turmas) {
    const container = document.getElementById('listaTurmas');
    container.innerHTML = '';

    if (turmas.length === 0) {
        container.innerHTML = '<p>Nenhuma turma cadastrada ainda.</p>';
        return;
    }

    turmas.forEach(turma => {
        const card = document.createElement('div');
        card.classList.add('card');
        card.innerHTML = `
            <h3>${turma.nome}</h3>
            <p>ID: ${turma.id}</p>
            <div class="card-actions">
                <button onclick="verAtividades(${turma.id}, '${turma.nome}')">Visualizar</button>
                <button class="secondary" onclick="excluirTurma(${turma.id})">Excluir</button>
            </div>
        `;
        container.appendChild(card);
    });
}

function verAtividades(id, nome) {
    localStorage.setItem('turmaAtual', JSON.stringify({id, nome}));
    window.location.href = 'atividades.html';
}

async function excluirTurma(id) {
    if (!confirm('Tem certeza que deseja excluir esta turma?')) return;
    
    try {
        const res = await fetch(`${API}/turmas/excluir/${id}`, {method: 'DELETE'});
        const data = await res.json();
        
        if (!res.ok) {
            alert(data.erro || 'Erro ao excluir');
        } else {
            alert('Turma excluída!');
            carregarTurmas();
        }
    } catch (e) {
        alert('Erro ao excluir turma');
    }
}

if (document.getElementById('listaAtividades')) {
    if (!professorLogado || !turmaAtual) window.location.href = 'home.html';
    
    document.getElementById('nomeProfessor').textContent = professorLogado.nome;
    document.getElementById('nomeTurma').textContent = turmaAtual.nome;
    carregarAtividades();

    document.getElementById('formAtividade').addEventListener('submit', async (e) => {
        e.preventDefault();
        const data = {
            descricao: document.getElementById('descAtividade').value,
            turmaId: turmaAtual.id
        };

        try {
            const res = await fetch(`${API}/atividades/cadastrar`, {
                method: 'POST',
                headers: {'Content-Type': 'application/json'},
                body: JSON.stringify(data)
            });
            
            if (res.ok) {
                alert('Atividade cadastrada com sucesso!');
                document.getElementById('modalAtividade').classList.add('oculto');
                document.getElementById('formAtividade').reset();
                carregarAtividades();
            }
        } catch (e) {
            alert('Erro ao cadastrar atividade');
        }
    });
}

async function carregarAtividades() {
    try {
        const res = await fetch(`${API}/atividades/listar`);
        const atividades = await res.json();
        
        const atividadesTurma = atividades.filter(a => a.turmaId === turmaAtual.id);
        listarAtividades(atividadesTurma);
    } catch (e) {
        alert('Erro ao carregar atividades');
    }
}

function listarAtividades(atividades) {
    const container = document.getElementById('listaAtividades');
    container.innerHTML = '';

    if (atividades.length === 0) {
        container.innerHTML = '<p>Nenhuma atividade cadastrada ainda.</p>';
        return;
    }

    atividades.forEach(atividade => {
        const card = document.createElement('div');
        card.classList.add('card');
        card.innerHTML = `
            <h3>Atividade ${atividade.id}</h3>
            <p>${atividade.descricao}</p>
        `;
        container.appendChild(card);
    });
}

function logout() {
    localStorage.clear();
    window.location.href = 'index.html';
}

function mostrarAlerta(id, msg, tipo) {
    const alert = document.getElementById(id);
    alert.textContent = msg;
    alert.className = `alert ${tipo}`;
}