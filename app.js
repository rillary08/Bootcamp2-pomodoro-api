const app = document.getElementById('app');

function renderBase(content) {
    app.innerHTML = `
    <div class="search-box">
        <input id="pomodoro-search" type="text"
        placeholder="Digite a quantidade de minutos/horas desejadas..."/>
        <button id="btn-search">Buscar</button>
        <button id="btn-list">Lista de minutos/horas estudadas na semana</button>
    </div>
    <div id="content">${content || '' }</div>
    <p> Dados da <strong>Pomodoro-API</strong>(pomodoroapi.com)</p>
    `;
        
}

document.getElementById('btn-search').addEventListener
('click', ( ) => {
    const term = document.getElementById('pomodoro-search').
    value.toLowerCase().trim();
    if(term){
        loadPomodoroByName(term);
    }
});
 

document.getElementById('btn-list').addEventListener
('click', () => {
    loadPomodoroList();
});

async function loadPomodoroList() {
    try {
        const res = wait fetch('https://pomodoroapi.com/list');
        if (!res.ok) {
            throw new Error('Erro na API');
            const data = await res.json();


            const listHTML = `
            <h2>Lista de Pokémon</h2>
            <div class="pomodoro-list">
                ${data.map(p, i) => 
                    <div class="pomodoro-card">
                        <span>${i + 1}.${p.name} </span>
                        <button data-name="${p.name}" class="btn-detail">Detalhes</button>
                    </div>   
                     `
                ).join('')}
            </div>
            `;
               
        }
    }
}
    