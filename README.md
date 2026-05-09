# App Login - Exercício de Validação de Credenciais

## Descrição do Projeto

Este é um exercício prático de **Programação para Automação de Testes** do módulo de Pós-Graduação em Automação de Testes (PGATS). O objetivo é implementar uma função de validação de login que processa credenciais de usuários contra uma base de dados pré-definida.

## Objetivo do Exercício

Criar uma função capaz de:
- Receber duas entradas: **Login** e **Senha**
- Navegar em uma lista pré-existente com 3 usuários
- Retornar uma mensagem de sucesso ou erro conforme a validação

### Critérios de Aceitação

✅ **Sucesso:** Retornar `"Logado com sucesso."` quando encontrar um usuário com login e senha correspondentes

❌ **Falha:** Retornar `"Usuário não encontrado."` quando não existir um usuário com as credenciais informadas

## Estrutura do Projeto

```
app-login/
├── package.json                 # Configuração do projeto e dependências
├── README.md                    # Este arquivo
├── src/
│   └── gestaoUsuario.js        # Implementação da função fazerLogin()
├── test/
│   └── gestaoUsuario.test.js   # Testes unitários com Mocha
└── mochawesome-report/         # Relatórios de testes gerados
    ├── mochawesome.html
    ├── mochawesome.json
    └── assets/
```

## Usuários Disponíveis

A função valida contra os seguintes usuários:

| Nome  | Login           | Senha  |
|-------|-----------------|--------|
| Julio | julio.lima      | 123456 |
| Maria | maria.santos    | 654321 |
| José  | jose.silva      | 987654 |

## Como Executar

### Instalar Dependências
```bash
npm install
```

### Rodar os Testes
```bash
npm test
```

Ou diretamente com Mocha:
```bash
npx mocha
```

### Gerar Relatório com Mochawesome
Os testes rodam com o reporter `mochawesome` por padrão, gerando um relatório HTML em:
```
mochawesome-report/mochawesome.html
```

## Testes Implementados

A suite de testes valida os seguintes cenários:

1. **Login e Senha Válidos** - Deve retornar sucesso
2. **Login e Senha Inválidos** - Deve retornar usuário não encontrado
3. **Login Válido + Senha Inválida** - Deve retornar usuário não encontrado
4. **Login Inválido + Senha Válida** - Deve retornar usuário não encontrado

## Implementação

A função `fazerLogin()` utiliza um loop `for...of` para iterar sobre a lista de usuários e validar as credenciais:

```javascript
export function fazerLogin(loginEsperado, senhaEsperada) {
    for (let usuario of usuarios) {
        if (usuario.login == loginEsperado && usuario.senha == senhaEsperada) {
            return 'Logado com sucesso.';
        }
    }
    return 'Usuário não encontrado.';
}
```

### Por que usar `let` no loop?

Como este projeto utiliza **módulos ES6** (`type: "module"` no package.json), o código executa automaticamente em **modo estrito**. No modo estrito, é obrigatório declarar variáveis com `let`, `const` ou `var`. Sem a declaração, a variável não é criada e gera um `ReferenceError`.

## Stack Tecnológico

- **Linguagem:** JavaScript (ES6+)
- **Framework de Testes:** Mocha
- **Reporter de Testes:** Mochawesome
- **Tipo de Módulo:** ES6 Modules
- **Node.js:** Versão recomendada LTS

## Notas Importantes

- O código utiliza comparação com `==` (igualdade ampla) ao invés de `===` (igualdade estrita)
- A implementação atual usa `for...of` em vez do método `forEach()` comentado no código
- Os testes são totalmente independentes e podem rodar em qualquer ordem

## Autor

Exercício do módulo de Programação para Automação de Testes - PGATS
