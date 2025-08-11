const mongoose = require('mongoose');
const connectToDatabase = async () => {
    try {
        await mongoose.connect(`mongodb+srv://${process.env.MONGODB_USERNAME}:${process.env.MONGODB_PASSWORD}@cursonodejsdicasparadev.2gvz5wr.mongodb.net/?retryWrites=true&w=majority&appName=CursoNodeJSDicasparadevs`);
        console.log('✅ Conectado ao banco de dados com sucesso!');
    } catch (error) {
        console.error('❌ Erro ao conectar ao banco de dados:', error);
        process.exit(1); // encerra o app se não conseguir conectar
    }
}

module.exports = connectToDatabase;