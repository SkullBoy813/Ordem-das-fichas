import mongoose from "mongoose";

const fichaschema = new mongoose.Schema ({
    nome: {
        type:String,
        required:true,
    },
    jogador: {
        type:String,
        required:true,
    },
    trilha: {
        type:String,
        required:true,
    },
    origem: {
        type:String,
        required:true,
    },
    classe: {
        type:String,
        required:true,
    },
    patente: {
        type:String,
        required:true,
    },

    atributos: {
        forca: Number,
        agilidade: Number,
        intelecto: Number,
        presenca: Number,
        vigor: Number,
    },

    usuario: {
        type:mongoose.Schema.Types.ObjectId,
        ref: "Usuario",
        required: true
    }
}, { timestamps: true});

export const Ficha = mongoose.model("Ficha", fichaschema);