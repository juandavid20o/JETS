import request from 'supertest';
import app from '../app.js';
import mongoose from 'mongoose';

describe('Pruebas del CRUD de Productos', () => {
    let productoId;
    // Generamos un código aleatorio para evitar el error de "unique: true" si corres el test varias veces
    const codigoUnico = Math.floor(Math.random() * 1000000);

    // 1. TEST POST (Crear)
    test('Debería crear un producto', async () => {
        const nuevo = { 
            codigo: codigoUnico,
            nombre: "Camisa Polo Test", 
            precio: 85000, 
            categoria: "Ropa" // Debe ser Ropa, Calzado o Electrodomestico
        };
        
        const res = await request(app).post('/api/productos').send(nuevo);
        
        // Verificamos que sea exitoso (200 o 201)
        expect([200, 201]).toContain(res.statusCode);
        expect(res.body).toHaveProperty('_id');
        
        productoId = res.body._id; // Guardamos el ID para PUT y DELETE
    });

    // 2. TEST GET (Listar)
    test('Debería obtener productos', async () => {
        const res = await request(app).get('/api/productos');
        expect(res.statusCode).toBe(200);
        expect(Array.isArray(res.body)).toBe(true);
    });

    // 3. TEST PUT (Actualizar)
    test('Debería actualizar un producto', async () => {
        const res = await request(app)
            .put(`/api/productos/${productoId}`)
            .send({ precio: 90000 });
            
        expect(res.statusCode).toBe(200);
    });

    // 4. TEST DELETE (Eliminar)
    test('Debería eliminar un producto', async () => {
    const res = await request(app).delete(`/api/productos/${productoId}`);
    expect(res.statusCode).toBe(200);
    });

    afterAll(async () => {
        await mongoose.connection.close();
    });
});