
const usuarios = [
  {
    nome: 'Julio',
    login: 'julio.lima',
    senha: '123456'
  },
  {
    nome: 'Maria',
    login: 'maria.santos',
    senha: '654321'
  },
  {
    nome: 'José',
    login: 'jose.silva',
    senha: '987654'
  }

];

/*
export function fazerLogin(loginEsperado, senhaEsperada) {]
    // Laço utilizando forEach
    let resultado = 'Usuário não encontrado.';
    
    usuarios.forEach(function(usuario) {
      if(usuario.login == loginEsperado && usuario.senha == senhaEsperada) {
        resultado = 'Logado com sucesso.';
      }
    });
    
    return resultado;
}
*/

export function fazerLogin(loginEsperado, senhaEsperada) {
    // Laço utilizando for of
    for (let usuario of usuarios) {
        if (usuario.login == loginEsperado && usuario.senha == senhaEsperada) {
            return 'Logado com sucesso.';
        }
    }

    return 'Usuário não encontrado.';
}