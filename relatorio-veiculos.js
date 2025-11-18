function carregarRelatorioVeiculos() {
    
    let ajax = new XMLHttpRequest(); 

    
    const urlServidor = 'listar_veiculos.php'; 
    
    
    const bodyTabela = document.getElementById('tabela-veiculos-body');
    const tabela = document.getElementById('tabela-veiculos');
    const statusDiv = document.getElementById('status-message');

    
    if (tabela) tabela.classList.add('hidden');
    if (statusDiv) statusDiv.classList.add('hidden');


    
    ajax.onload = function() {
        
       
        if (ajax.status === 200) { 
            try {
                
                const dadosVeiculos = JSON.parse(ajax.responseText);
                
                if (Array.isArray(dadosVeiculos) && dadosVeiculos.length > 0) {
                    bodyTabela.innerHTML = ''; // Limpa o corpo da tabela

                    
                    dadosVeiculos.forEach(veiculo => {
                        const linha = bodyTabela.insertRow();
                        
                        
                        linha.insertCell().textContent = veiculo.id;
                        linha.insertCell().textContent = veiculo.marca;
                        linha.insertCell().textContent = veiculo.modelo;
                        linha.insertCell().textContent = veiculo.placa;
                    });

                    
                    if (tabela) tabela.classList.remove('hidden');
                    if (statusDiv) statusDiv.classList.add('hidden');
                    
                } else {
                    
                    if (statusDiv) {
                        statusDiv.textContent = 'Nenhum veículo cadastrado encontrado.';
                        statusDiv.classList.remove('hidden');
                    }
                    if (tabela) tabela.classList.add('hidden');
                }

            } catch (e) {
                
                console.error("Erro ao processar JSON:", e);
                console.error("Resposta bruta do servidor:", ajax.responseText);
                if (statusDiv) {
                    statusDiv.textContent = 'Erro: O servidor retornou um formato de dados inválido. (Verifique o PHP!)';
                    statusDiv.classList.remove('hidden');
                }
                if (tabela) tabela.classList.add('hidden');
            }
        
        } else {
            
            if (statusDiv) {
                statusDiv.textContent = `Erro ${ajax.status}: Falha ao carregar dados do servidor.`;
                statusDiv.classList.remove('hidden');
            }
            if (tabela) tabela.classList.add('hidden');
        }
    };


    ajax.open('GET', urlServidor, true);
    ajax.send();
}


window.addEventListener('load', carregarRelatorioVeiculos);