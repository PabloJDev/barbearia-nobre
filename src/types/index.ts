export interface Servico {
    id: number;
    numero: string;
    nome: string;
    descricao: string;
    preco: number;
    image: string;
    destaque?: boolean;
}

export interface Depoimento {
    id: number;
    nome: string;
    iniciais: string;
    texto: string;
    tempoCliente: string;
}