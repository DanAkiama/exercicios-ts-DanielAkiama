# Lista de Exercícios - TypeScript + React Native

Este repositório reúne 10 exercícios de **TypeScript** em um único arquivo (`exercicios-typescript.tsx`), incluindo um componente React Native com tipagem completa.

## O que está no projeto

- Funções com tipagem de parâmetros e retorno
- Interfaces e tipo aliases (`interface`, `type`)
- Uso de generics (`<T>`) em funções
- Tipagem de hooks (`useState`) em componente React Native
- Um componente que filtra e exibe uma lista de tarefas

## Preparando o ambiente (do zero)

1. Instale o Node.js (recomendado >= 18):
   - https://nodejs.org/

2. No diretório do projeto, instale dependências:
   ```bash
   npm install
   ```

### (Opcional) Se quiser rodar o app em React Native / Expo

Este repositório não inclui configuração de projeto React Native pronta; ele foca no TypeScript.

Se quiser testar o componente no Expo:

1. Crie um novo projeto Expo (por exemplo):
   ```bash
   npx create-expo-app meu-app
   ```
2. Copie `exercicios-typescript.tsx` para dentro de `meu-app` e importe/use o componente.
3. Rode o Expo:
   ```bash
   npm start
   ```

## Como verificar a tipagem

O TypeScript está configurado para compilar sem erros.

1. Execute:
   ```bash
   npx tsc --noEmit
   ```

Se o comando rodar sem erro, o código está tipado corretamente.
