
function criarObjetoAjax() {
    let ajax;
    try {
        ajax = new XMLHttpRequest();
    } catch (e) {
        try {
            ajax = new ActiveXObject("Msxml2.XMLHTTP");
        } catch (e) {
            try {
                ajax = new ActiveXObject("Microsoft.XMLHTTP");
            } catch (e) {
                console.error("Erro: Seu navegador não suporta AJAX.");
                return null;
            }
        }
    }
    return ajax;
}

function carregarRelatorioVeiculos() {
    const ajax = criarObjetoAjax();
    if (!ajax) return; 

    const urlServidor = 'listar_veiculos.php'; 
    
    const bodyTabela = document.getElementById('tabela-veiculos-body');
    const tabela = document.getElementById('tabela-veiculos');
    const statusDiv = document.getElementById('status-message');

    ajax.onreadystatechange = function() {
        if (ajax.readyState === 4) { 
            
            if (ajax.status === 200) { 
                try {
                    const dadosVeiculos = JSON.parse(ajax.responseText);
                    if (Array.isArray(dadosVeiculos) && dadosVeiculos.length > 0) {
                        bodyTabela.innerHTML = ''; 
                        dadosVeiculos.forEach(veiculo => {
                            const linha = bodyTabela.insertRow();
                            linha.insertCell().textContent = veiculo.id;
                            linha.insertCell().textContent = veiculo.placa;
                            linha.insertCell().textContent = veiculo.marca;
                            linha.insertCell().textContent = veiculo.modelo;
                        });

                        tabela.classList.remove('hidden');
                        statusDiv.classList.add('hidden');
                        
                    } else {
                        statusDiv.textContent = 'Nenhum veículo cadastrado encontrado.';
                        statusDiv.classList.remove('hidden');
                    }

                } catch (e) {
                    console.error("Erro ao processar JSON:", e);
                    statusDiv.textContent = 'Erro de comunicação: O servidor retornou um formato de dados inválido.';
                    statusDiv.classList.remove('hidden');
                }
            
            } else {
                statusDiv.textContent = `Erro ${ajax.status}: Falha ao carregar dados.`;
                console.error(`Erro na requisição AJAX: Status ${ajax.status}`);
                statusDiv.classList.remove('hidden');
            }
        }
    };

    ajax.open('GET', urlServidor, true);
    ajax.send();

    statusDiv.textContent = 'Aguardando resposta do servidor...';
}

document.addEventListener('DOMContentLoaded', carregarRelatorioVeiculos);