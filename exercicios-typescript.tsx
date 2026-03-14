import { useState } from 'react';
import { View, Text, TouchableOpacity } from 'react-native';

// Exercício 1: Calcular IMC
export function calcularIMC(peso: number, altura: number): number {
  return peso / (altura * altura);
}

// Exercício 2: Formatar Nome
export function formatarNome(nome: string, sobrenome?: string): string {
  if (sobrenome) {
    return `${nome} ${sobrenome}`;
  }
  return nome;
}

// Exercício 3: Verificar Maioridade
export function verificarMaioridade(idade: number): boolean {
  return idade >= 18;
}

// Exercício 4: Interface Produto
export interface Produto {
  id: number;
  nome: string;
  preco: number;
  descricao?: string;
}

export function formatarProduto(produto: Produto): string {
  let descricao = `Produto: ${produto.nome} - R$ ${produto.preco.toFixed(2)}`;
  if (produto.descricao) {
    descricao += ` (${produto.descricao})`;
  }
  return descricao;
}

// Exercício 5: Filtrar Números Pares
export function filtrarPares(numeros: number[]): number[] {
  return numeros.filter(numero => numero % 2 === 0);
}

// Exercício 6: Converter Temperatura
export type UnidadeTemperatura = "celsius" | "fahrenheit";

export function converterTemperatura(valor: number, unidade: UnidadeTemperatura): number {
  if (unidade === "celsius") {
    return (valor * 9/5) + 32; 
  } else {
    return (valor - 32) * 5/9; 
  }
}

// Exercício 7: Contar Ocorrências
export function contarOcorrencias<T>(array: T[], elemento: T): number {
  return array.filter(item => item === elemento).length;
}

// Exercício 8: Interface Aluno
export interface Aluno {
  nome: string;
  notas: number[];
  matricula: string;
}

export function calcularMedia(aluno: Aluno): number {
  if (aluno.notas.length === 0) return 0;
  const soma = aluno.notas.reduce((acc, nota) => acc + nota, 0);
  return soma / aluno.notas.length;
}

// Exercício 9: Tipo de Resposta de API
export type ApiResponse<T> = {
  sucesso: boolean;
  dados: T | null;
  erro: string | null;
};

export interface Usuario {
  id: number;
  nome: string;
  email: string;
}

export function buscarUsuarios(): ApiResponse<Usuario[]> {
  return {
    sucesso: true,
    dados: [
      { id: 1, nome: "João", email: "joao@email.com" },
      { id: 2, nome: "Maria", email: "maria@email.com" }
    ],
    erro: null
  };
}

// Exercício 10: Componente Tipado (Lista de Tarefas)
export interface Tarefa {
  id: number;
  titulo: string;
  concluida: boolean;
}

export interface ListaTarefasProps {
  tarefas: Tarefa[];
  onToggle: (id: number) => void;
}

export default function ListaTarefas({ tarefas, onToggle }: ListaTarefasProps) {
  const [filtro, setFiltro] = useState<"todas" | "pendentes" | "concluidas">("todas");

  const tarefasFiltradas = tarefas.filter(tarefa => {
    if (filtro === "pendentes") return !tarefa.concluida;
    if (filtro === "concluidas") return tarefa.concluida;
    return true;
  });

  return (
    <View style={{ padding: 20 }}>
      <View style={{ flexDirection: 'row', gap: 10, marginBottom: 20 }}>
        <TouchableOpacity onPress={() => setFiltro("todas")}>
          <Text style={{ fontWeight: filtro === "todas" ? "bold" : "normal" }}>Todas</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={() => setFiltro("pendentes")}>
          <Text style={{ fontWeight: filtro === "pendentes" ? "bold" : "normal" }}>Pendentes</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={() => setFiltro("concluidas")}>
          <Text style={{ fontWeight: filtro === "concluidas" ? "bold" : "normal" }}>Concluídas</Text>
        </TouchableOpacity>
      </View>

      {tarefasFiltradas.map(tarefa => (
        <TouchableOpacity key={tarefa.id} onPress={() => onToggle(tarefa.id)} style={{ paddingVertical: 5 }}>
          <Text style={{ textDecorationLine: tarefa.concluida ? 'line-through' : 'none' }}>
            {tarefa.titulo}
          </Text>
        </TouchableOpacity>
      ))}
    </View>
  );
}