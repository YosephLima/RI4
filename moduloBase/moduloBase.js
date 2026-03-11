// - Parte 1

class Cliente {
    #cpf
    constructor(nome, cpf, endereco) {
        this.nome = nome
        this.endereco = endereco
        this.telefones = new Set()
        this.#cpf = cpf
    }

    get pegarCpf() {
        return this.#cpf
    }

    // upper & lower Nome
    getNomeMaiusculo() {
        return this.nome.toUpperCase();
    }

    getNomeMinusculo() {
        return this.nome.toLowerCase();
    }

    // upper & lower Endereco
    getEnderecoMaiusculo() {
        return this.endereco.toUpperCase();
    }

    getEnderecoMinusculo() {
        return this.endereco.toLowerCase();
    }
}

class Telefone {
    constructor(ddd, numero) {
        this.ddd = ddd
        this.numero = numero
    }
}

class Endereco {
    constructor(estado, cidade, rua, numero) {
        this.estado = estado
        this.cidade = cidade
        this.rua = rua
        this.numero = numero
    }

    // upper & lower Estado
    getEstadoMaiusculo() {
        return this.estado.toUpperCase();
    }

    getEstadoMinusculo() {
        return this.estado.toLowerCase();
    }

    // upper & lower Cidade
    getCidadeMaiusculo() {
        return this.cidade.toUpperCase();
    }

    getCidadeMinusculo() {
        return this.cidade.toLowerCase();
    }
}

class Empresa {
    #cnpj
    constructor(razaoSocial, nomeFantasia, cnpj, endereco) {
        this.endereco = endereco
        this.nomeFantasia = nomeFantasia
        this.razaoSocial = razaoSocial
        this.#cnpj = cnpj
        this.clientes = new Set()
        this.telefones = new Set()
    }

    detalhe() {
        let descricao = `Razão Social: ${this.razaoSocial}\nNome fantasia: ${this.nomeFantasia}\n--------------------------------\n`;

        // Iterando no set clientes
        this.clientes.forEach(cliente => {
            descricao += `Nome: ${cliente.nome}\n`;
            descricao += `Estado: ${cliente.endereco.estado} cidade: ${cliente.endereco.cidade} rua: ${cliente.endereco.rua} numero: ${cliente.endereco.numero}\n`;

            cliente.telefones.forEach(tel => {
                descricao += `ddd: ${tel.ddd} numero: ${tel.numero}\n`;
            });

            descricao += `\n`;
        });

        return descricao;
    }

    get pegarCnpj() {
        return this.#cnpj
    }

    // upper & lower NomeFantasia
    getNomeFantasiaMaiusculo() {
        return this.nomeFantasia.toUpperCase();
    }

    getNomeFantasiaMinusculo() {
        return this.nomeFantasia.toLowerCase();
    }

    // upper & lower RazaoSocial
    getRazaoSocialMaiusculo() {
        return this.razaoSocial.toUpperCase();
    }

    getRazaoSocialMinusculo() {
        return this.razaoSocial.toLowerCase();
    }
}

export { Cliente, Telefone, Endereco, Empresa }