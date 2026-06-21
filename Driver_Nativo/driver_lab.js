import { MongoClient } from 'mongodb';

const url = 'mongodb://127.0.0.1:27017/?directConnection=true&serverSelectionTimeoutMS=2000&appName=mongosh+2.8.2'; // String de conexión local (sin autenticación)
const client = new MongoClient(url);
const dbName = 'laboratorio'; // Nombre de la base de datos

async function main() {
	await client.connect();
	console.log('Conexión exitosa al servidor MongoDB');
	const db = client.db(dbName); // Con el mismo cliente podría acceder a múltiples bases de datos pasando otros valores a este método
	const collection = db.collection('inventario');

	const insertResult = await collection.insertMany([{ nombre: "Sensor de humerdad" },
                                                    { nombre: "Servo Motor" },
                                                    { nombre: "LED RGB" }]);
	console.log('Documentos insertados =>', insertResult);

	return 'Completado.';
}

try {
	const result = await main();
	console.log(result);
} catch (error) {
	console.error('Error en la conexión con MongoDB:', error);
} finally {
	await client.close();
}