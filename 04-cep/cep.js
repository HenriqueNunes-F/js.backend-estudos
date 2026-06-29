const buscarCep = async (cep) => {
    try {
        const resposta = await fetch(`https://viacep.com.br/ws/${cep}/json/`);
        const dados = await resposta.json();
        console.log(dados); // adiciona aqui para ver o que está vindo
        
        if (dados.erro) {
            console.log('CEP não encontrado');
            return
        }

        console.log(`CEP: ${dados.logradouro}`);
        console.log(`Bairro: ${dados.bairro}`);
        console.log(`Cidade: ${dados.localidade}`);
        console.log(`Estado: ${dados.uf}`);

    } catch (erro) {
        console.log('Erro ao buscar o CEP:', erro);
    }
};

buscarCep("81460225");