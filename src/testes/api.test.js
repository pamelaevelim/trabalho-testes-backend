const request = require('supertest');
const app = require('../api');
const bankService = require('../bankService');

describe('API /transfer - Testes de Integração', () => {

    beforeEach(() => {
        bankService.__setUsers([
            { id: 1, name: 'Alice', balance: 1000 },
            { id: 2, name: 'Bob', balance: 500 }
        ]);
    });

    test('Deve retornar 200 em uma transferência válida', async () => {
        const response = await request(app)
            .post('/transfer')
            .send({ senderId: 1, receiverId: 2, amount: 100 });

        expect(response.status).toBe(200);
        expect(response.body.success).toBe(true);
        expect(response.body.newSenderBalance).toBe(900);
    });

    test('Deve retornar 400 caso falte amount', async () => {
        const response = await request(app)
            .post('/transfer')
            .send({ senderId: 1, receiverId: 2 });

        expect(response.status).toBe(400);
        expect(response.body.error).toBe("Dados incompletos");
    });

    test('Deve retornar erro se usuário não existir', async () => {
        const response = await request(app)
            .post('/transfer')
            .send({ senderId: 99, receiverId: 2, amount: 100 });

        expect(response.status).toBe(400);
        expect(response.body.error).toBe("Usuário não encontrado");
    });

});

