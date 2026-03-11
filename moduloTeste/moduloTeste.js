// - Importar Classes do Modulo base

import { Cliente, Telefone, Endereco, Empresa } from 'modulobase'

// - Testes do uso das Classes

const endereco1 = new Endereco('SP', 'São José dos Campos', 'Av. São João', '10')
const empresa = new Empresa('ABC LTDA', 'Mercado Online', '999999999', endereco1)

const telefone1 = new Telefone('11', '123456789')
const telefone2 = new Telefone('11', '234567891')

empresa.telefones.add(telefone1)
empresa.telefones.add(telefone2)

// Cliente 1

const endereco2 = new Endereco('SP', 'São José dos Campos', 'Rua Machado de Assis', '92')

const cliente1 = new Cliente('Adalberto Pinheiro', '111111111', endereco2)

const telefone3 = new Telefone('11', '345678912')
const telefone4 = new Telefone('11', '456789123')

cliente1.telefones.add(telefone3)
cliente1.telefones.add(telefone4)

empresa.clientes.add(cliente1)

// Cliente 2

const endereco3 = new Endereco('RJ', 'Rio de Janeiro', 'Av. Atlântica', '150')

const cliente2 = new Cliente('Beatriz Souza', '222222222', endereco3)

const telefone5 = new Telefone('11', '567891234')
const telefone6 = new Telefone('11', '678912345')

cliente2.telefones.add(telefone5)
cliente2.telefones.add(telefone6)

empresa.clientes.add(cliente2)

// Cliente 3

const endereco4 = new Endereco('MG', 'Belo Horizonte', 'Rua da Bahia', '200')

const cliente3 = new Cliente('Carlos Ferreira', '333333333', endereco4)

const telefone7 = new Telefone('12', '789123456')
const telefone8 = new Telefone('12', '891234567')

cliente3.telefones.add(telefone7)
cliente3.telefones.add(telefone8)

empresa.clientes.add(cliente3)

// Cliente 4

const endereco5 = new Endereco('RS', 'Porto Alegre', 'Av. Ipiranga', '300')

const cliente4 = new Cliente('Daniela Costa', '444444444', endereco5)

const telefone9 = new Telefone('12', '912345678')
const telefone10 = new Telefone('12', '112345678')

cliente4.telefones.add(telefone9)
cliente4.telefones.add(telefone10)

empresa.clientes.add(cliente4)

// Cliente 5

const endereco6 = new Endereco('PR', 'Curitiba', 'Rua XV de Novembro', '450')

const cliente5 = new Cliente('Eduardo Lima', '555555555', endereco6)

const telefone11 = new Telefone('12', '123456781')
const telefone12 = new Telefone('12', '234567811')

cliente5.telefones.add(telefone11)
cliente5.telefones.add(telefone12)

empresa.clientes.add(cliente5)

// - Testar Saída

console.log(empresa.detalhe())