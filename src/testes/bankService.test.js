const bankService = require('../bankService');

describe('bankService.transfer - Testes Unitários', () => {

    beforeEach(() => {
        // Reset manual dos usuários porque está em memória
        bankService.__setUsers([
            { id: 1, name: 'Alice', balance: 1000 },
            { id: 2, name: 'Bob', balance: 500 }
        ]);
    });

    test('Deve realizar uma transferência válida (caminho feliz)', () => {
        const result = bankService.transfer(1, 2, 100);

        expect(result.success).toBe(true);
        expect(result.newSenderBalance).toBe(900);
        expect(bankService.getBalance(2)).toBe(600);
    });

    test('Deve impedir transferência com saldo insuficiente', () => {
        expect(() => {
            bankService.transfer(1, 2, 5000);
        }).toThrow('Saldo insuficiente');
    });

    test('Não deve permitir transferência com valor zero', () => {
        expect(() => {
            bankService.transfer(1, 2, 0);
        }).toThrow('Valor inválido');
    });

    test('Não deve permitir transferência com valor negativo', () => {
        expect(() => {
            bankService.transfer(1, 2, -10);
        }).toThrow('Valor inválido');
    });

    test('Deve retornar erro caso o usuário remetente não exista', () => {
        expect(() => {
            bankService.transfer(99, 2, 100);
        }).toThrow('Usuário não encontrado');
    });

    test('Deve retornar erro caso o usuário destinatário não exista', () => {
        expect(() => {
            bankService.transfer(1, 77, 100);
        }).toThrow('Usuário não encontrado');
    });

});
