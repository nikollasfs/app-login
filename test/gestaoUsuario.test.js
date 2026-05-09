import { fazerLogin } from '../src/gestaoUsuario.js';   
import assert from 'node:assert';

describe('Testando Funções de Gestão de Usuario', () => {
    it('Deve retornar "Logado com sucesso." para um login e senha válidos', () => {
        // Arrange
        const login = 'julio.lima';
        const senha = '123456';

        // Act
        const resultado = fazerLogin(login, senha);

        // Assert
        assert.equal(resultado, 'Logado com sucesso.');
    });

    it('Deve retornar "Usuário não encontrado." para um login e senha inválidos', () => {
        // Arrange
        const login = 'usuario.inexistente';
        const senha = 'senha.invalida';

        // Act
        const resultado = fazerLogin(login, senha);

        // Assert
        assert.equal(resultado, 'Usuário não encontrado.');
    });
    
    it('Deve retornar "Usuário não encontrado." para um login válido e senha inválida', () => {
        // Arrange
        const login = 'julio.lima';
        const senha = 'senha.invalida';

        // Act
        const resultado = fazerLogin(login, senha);

        // Assert
        assert.equal(resultado, 'Usuário não encontrado.');
    });

    it('Deve retornar "Usuário não encontrado." para um login inválido e senha válida', () => {
        // Arrange
        const login = 'usuario.inexistente';
        const senha = '123456';
        // Act
        const resultado = fazerLogin(login, senha);

        // Assert
        assert.equal(resultado, 'Usuário não encontrado.');
    });
});
