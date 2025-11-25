import {Ficha} from "../models/Ficha.js";

export const criarFicha = async (req, res) => {
    try {
        const novaFicha = new Ficha ({
            ...req.body,
            usuario: req.usuarioId
        });

        await novaFicha.save();
        res.status(201).json(novaFicha);
    } catch (erro) {
        res.status(201).json ({erro: "Erro ao criar a ficha"});
    }
}

export const listarFicha = async (res,req) => {
    try{
        const fichas = await Ficha.find({ usuario: req.usuarioId });
        res.json(fichas);
    } catch (erro) {
        res.status(500).json({erro: "Erro ao buscar a ficha"});
    }
};

export const atualizarFicha = async (res,req) => {
    try{
        const fichaAtualizada = await Ficha.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true}
        );
        res.json(fichaAtualizada);
    } catch (erro) {
        res.status(500).json ({erro: "Erro ao atualizar a ficha"});
    }
};

export const deletarFicha = async (res,req) => {
    try{
        await Ficha.findByIdAndDelete(req.params.id);
        res.json({msg: "Ficha deletada com sucesso" });
    } catch (erro) {
        res.status(500).json({erro: "Erro ao deletar a ficha"});
    }
};