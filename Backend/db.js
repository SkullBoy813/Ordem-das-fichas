import mongoose from "mongoose";

export const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log("✅ Banco de dados conectado com sucesso!");
    } catch (err) {
        console.error("❌ Erro ao conectar com o banco:", err.message);
        process.exit(1);
    }
};