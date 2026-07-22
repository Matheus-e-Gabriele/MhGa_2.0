// Banco de dados nutricional por 100g
// Valores aproximados para uso educacional.

(function () {
    const clamp = (value) => Number(Math.max(0, value).toFixed(2));

    const preparoMultiplicadores = {
        cru: { carboidratos: 1.0, proteinas: 1.0, lipidios: 1.0, sufixo: 'Cru' },
        cozido: { carboidratos: 0.72, proteinas: 0.95, lipidios: 0.92, sufixo: 'Cozido' },
        assado: { carboidratos: 0.96, proteinas: 1.08, lipidios: 1.06, sufixo: 'Assado' },
        grelhado: { carboidratos: 0.95, proteinas: 1.1, lipidios: 1.05, sufixo: 'Grelhado' },
        frito: { carboidratos: 1.02, proteinas: 1.0, lipidios: 1.45, sufixo: 'Frito' },
        refogado: { carboidratos: 0.88, proteinas: 0.96, lipidios: 1.28, sufixo: 'Refogado' },
        inNatura: { carboidratos: 1.0, proteinas: 1.0, lipidios: 1.0, sufixo: 'In Natura' },
        desidratado: { carboidratos: 2.6, proteinas: 2.1, lipidios: 1.7, sufixo: 'Desidratado' },
        torrada: { carboidratos: 0.98, proteinas: 1.05, lipidios: 1.07, sufixo: 'Torrado' },
        natural: { carboidratos: 1.0, proteinas: 1.0, lipidios: 1.0, sufixo: 'Natural' }
    };

    const gerarVariacoes = (alimentosBase) => {
        const resultado = [];

        alimentosBase.forEach((item) => {
            item.preparos.forEach((preparoId) => {
                const prep = preparoMultiplicadores[preparoId];
                if (!prep) {
                    return;
                }

                resultado.push({
                    nome: `${item.nome} ${prep.sufixo}`,
                    carboidratos: clamp(item.carboidratos * prep.carboidratos),
                    proteinas: clamp(item.proteinas * prep.proteinas),
                    lipidios: clamp(item.lipidios * prep.lipidios),
                    grupo: item.grupo
                });
            });
        });

        return resultado;
    };

    const alimentosBase = [
        // Grãos e cereais
        { nome: 'Arroz Branco', carboidratos: 78.8, proteinas: 7.2, lipidios: 0.5, preparos: ['cru', 'cozido', 'frito'], grupo: 'vegetal' },
        { nome: 'Arroz Integral', carboidratos: 76.1, proteinas: 7.5, lipidios: 2.6, preparos: ['cru', 'cozido', 'frito'], grupo: 'vegetal' },
        { nome: 'Arroz Parboilizado', carboidratos: 78.3, proteinas: 7.1, lipidios: 0.4, preparos: ['cru', 'cozido', 'frito'], grupo: 'vegetal' },
        { nome: 'Aveia em Flocos', carboidratos: 66.6, proteinas: 13.9, lipidios: 8.5, preparos: ['cru', 'cozido', 'torrada'], grupo: 'vegetal' },
        { nome: 'Quinoa', carboidratos: 64.2, proteinas: 14.1, lipidios: 6.1, preparos: ['cru', 'cozido', 'refogado'], grupo: 'vegetal' },
        { nome: 'Cevada', carboidratos: 73.5, proteinas: 9.9, lipidios: 1.2, preparos: ['cru', 'cozido', 'refogado'], grupo: 'vegetal' },
        { nome: 'Milho Verde', carboidratos: 28.6, proteinas: 3.3, lipidios: 2.1, preparos: ['cru', 'cozido', 'refogado'], grupo: 'vegetal' },
        { nome: 'Canjica de Milho', carboidratos: 79.1, proteinas: 7.2, lipidios: 1.4, preparos: ['cru', 'cozido', 'refogado'], grupo: 'vegetal' },
        { nome: 'Fubá de Milho', carboidratos: 79.9, proteinas: 7.1, lipidios: 1.9, preparos: ['cru', 'cozido', 'torrada'], grupo: 'vegetal' },
        { nome: 'Cuscuz de Milho', carboidratos: 75.3, proteinas: 6.2, lipidios: 1.7, preparos: ['cru', 'cozido', 'refogado'], grupo: 'vegetal' },
        { nome: 'Amaranto', carboidratos: 65.3, proteinas: 13.6, lipidios: 7.0, preparos: ['cru', 'cozido', 'torrada'], grupo: 'vegetal' },
        { nome: 'Trigo em Grão', carboidratos: 71.2, proteinas: 12.8, lipidios: 2.1, preparos: ['cru', 'cozido', 'torrada'], grupo: 'vegetal' },
        { nome: 'Macarrão de Trigo', carboidratos: 74.7, proteinas: 12.0, lipidios: 1.6, preparos: ['cru', 'cozido', 'frito'], grupo: 'vegetal' },
        { nome: 'Macarrão Integral', carboidratos: 68.2, proteinas: 13.1, lipidios: 2.4, preparos: ['cru', 'cozido', 'frito'], grupo: 'vegetal' },
        { nome: 'Polenta', carboidratos: 19.5, proteinas: 1.9, lipidios: 0.4, preparos: ['cozido', 'assado', 'frito'], grupo: 'vegetal' },
        { nome: 'Pipoca sem Óleo', carboidratos: 78.0, proteinas: 10.3, lipidios: 4.2, preparos: ['natural', 'torrada', 'frito'], grupo: 'vegetal' },
        { nome: 'Pão de Forma Branco', carboidratos: 49.8, proteinas: 8.0, lipidios: 3.3, preparos: ['natural', 'torrada', 'assado'], grupo: 'vegetal' },
        { nome: 'Pão Integral', carboidratos: 43.3, proteinas: 9.5, lipidios: 3.7, preparos: ['natural', 'torrada', 'assado'], grupo: 'vegetal' },
        { nome: 'Farinha de Mandioca', carboidratos: 84.1, proteinas: 1.6, lipidios: 0.3, preparos: ['natural', 'torrada', 'frito'], grupo: 'vegetal' },
        { nome: 'Tapioca', carboidratos: 87.0, proteinas: 0.2, lipidios: 0.1, preparos: ['natural', 'cozido', 'assado'], grupo: 'vegetal' },

        // Leguminosas
        { nome: 'Feijão Carioca', carboidratos: 61.2, proteinas: 20.0, lipidios: 1.3, preparos: ['cru', 'cozido', 'refogado'], grupo: 'vegetal' },
        { nome: 'Feijão Preto', carboidratos: 63.9, proteinas: 21.3, lipidios: 1.2, preparos: ['cru', 'cozido', 'refogado'], grupo: 'vegetal' },
        { nome: 'Feijão Branco', carboidratos: 60.3, proteinas: 20.2, lipidios: 1.3, preparos: ['cru', 'cozido', 'refogado'], grupo: 'vegetal' },
        { nome: 'Feijão Fradinho', carboidratos: 61.0, proteinas: 21.1, lipidios: 1.6, preparos: ['cru', 'cozido', 'refogado'], grupo: 'vegetal' },
        { nome: 'Feijão Vermelho', carboidratos: 62.8, proteinas: 22.0, lipidios: 1.4, preparos: ['cru', 'cozido', 'refogado'], grupo: 'vegetal' },
        { nome: 'Lentilha', carboidratos: 60.1, proteinas: 24.6, lipidios: 1.4, preparos: ['cru', 'cozido', 'refogado'], grupo: 'vegetal' },
        { nome: 'Grão-de-Bico', carboidratos: 61.0, proteinas: 20.5, lipidios: 5.0, preparos: ['cru', 'cozido', 'refogado'], grupo: 'vegetal' },
        { nome: 'Ervilha Seca', carboidratos: 62.6, proteinas: 23.1, lipidios: 1.0, preparos: ['cru', 'cozido', 'refogado'], grupo: 'vegetal' },
        { nome: 'Soja em Grão', carboidratos: 30.2, proteinas: 36.5, lipidios: 20.2, preparos: ['cru', 'cozido', 'refogado'], grupo: 'vegetal' },
        { nome: 'Edamame', carboidratos: 8.9, proteinas: 11.9, lipidios: 5.2, preparos: ['cru', 'cozido', 'refogado'], grupo: 'vegetal' },

        // Frutas
        { nome: 'Banana Prata', carboidratos: 25.4, proteinas: 1.3, lipidios: 0.1, preparos: ['inNatura', 'assado', 'desidratado'], grupo: 'vegetal' },
        { nome: 'Banana Nanica', carboidratos: 23.9, proteinas: 1.4, lipidios: 0.2, preparos: ['inNatura', 'assado', 'desidratado'], grupo: 'vegetal' },
        { nome: 'Maçã', carboidratos: 13.8, proteinas: 0.2, lipidios: 0.2, preparos: ['inNatura', 'assado', 'desidratado'], grupo: 'vegetal' },
        { nome: 'Pêra', carboidratos: 15.2, proteinas: 0.4, lipidios: 0.1, preparos: ['inNatura', 'assado', 'desidratado'], grupo: 'vegetal' },
        { nome: 'Mamão', carboidratos: 10.4, proteinas: 0.5, lipidios: 0.1, preparos: ['inNatura', 'cozido', 'desidratado'], grupo: 'vegetal' },
        { nome: 'Manga', carboidratos: 15.0, proteinas: 0.8, lipidios: 0.2, preparos: ['inNatura', 'cozido', 'desidratado'], grupo: 'vegetal' },
        { nome: 'Abacaxi', carboidratos: 13.0, proteinas: 0.9, lipidios: 0.1, preparos: ['inNatura', 'cozido', 'desidratado'], grupo: 'vegetal' },
        { nome: 'Melancia', carboidratos: 8.0, proteinas: 0.6, lipidios: 0.1, preparos: ['inNatura', 'cozido', 'desidratado'], grupo: 'vegetal' },
        { nome: 'Melão', carboidratos: 8.2, proteinas: 0.7, lipidios: 0.1, preparos: ['inNatura', 'cozido', 'desidratado'], grupo: 'vegetal' },
        { nome: 'Morango', carboidratos: 7.7, proteinas: 0.8, lipidios: 0.4, preparos: ['inNatura', 'cozido', 'desidratado'], grupo: 'vegetal' },
        { nome: 'Uva', carboidratos: 17.2, proteinas: 0.6, lipidios: 0.2, preparos: ['inNatura', 'cozido', 'desidratado'], grupo: 'vegetal' },
        { nome: 'Laranja Pêra', carboidratos: 11.8, proteinas: 1.0, lipidios: 0.2, preparos: ['inNatura', 'cozido', 'desidratado'], grupo: 'vegetal' },
        { nome: 'Tangerina', carboidratos: 12.8, proteinas: 0.9, lipidios: 0.2, preparos: ['inNatura', 'cozido', 'desidratado'], grupo: 'vegetal' },
        { nome: 'Kiwi', carboidratos: 14.7, proteinas: 1.1, lipidios: 0.5, preparos: ['inNatura', 'cozido', 'desidratado'], grupo: 'vegetal' },
        { nome: 'Abacate', carboidratos: 8.5, proteinas: 2.0, lipidios: 14.7, preparos: ['inNatura', 'assado', 'desidratado'], grupo: 'vegetal' },
        { nome: 'Goiaba', carboidratos: 14.3, proteinas: 1.1, lipidios: 0.4, preparos: ['inNatura', 'cozido', 'desidratado'], grupo: 'vegetal' },
        { nome: 'Acerola', carboidratos: 7.5, proteinas: 0.9, lipidios: 0.2, preparos: ['inNatura', 'cozido', 'desidratado'], grupo: 'vegetal' },
        { nome: 'Caju', carboidratos: 10.3, proteinas: 0.9, lipidios: 0.2, preparos: ['inNatura', 'cozido', 'desidratado'], grupo: 'vegetal' },
        { nome: 'Coco', carboidratos: 15.2, proteinas: 3.3, lipidios: 33.5, preparos: ['inNatura', 'assado', 'desidratado'], grupo: 'vegetal' },
        { nome: 'Figo', carboidratos: 19.0, proteinas: 0.8, lipidios: 0.3, preparos: ['inNatura', 'cozido', 'desidratado'], grupo: 'vegetal' },

        // Hortaliças e verduras
        { nome: 'Batata Inglesa', carboidratos: 17.6, proteinas: 2.0, lipidios: 0.1, preparos: ['cru', 'cozido', 'frito'], grupo: 'vegetal' },
        { nome: 'Batata-Doce', carboidratos: 20.1, proteinas: 1.6, lipidios: 0.1, preparos: ['cru', 'cozido', 'assado'], grupo: 'vegetal' },
        { nome: 'Mandioca', carboidratos: 38.1, proteinas: 1.4, lipidios: 0.3, preparos: ['cru', 'cozido', 'frito'], grupo: 'vegetal' },
        { nome: 'Inhame', carboidratos: 27.9, proteinas: 2.1, lipidios: 0.2, preparos: ['cru', 'cozido', 'assado'], grupo: 'vegetal' },
        { nome: 'Cenoura', carboidratos: 9.6, proteinas: 1.3, lipidios: 0.2, preparos: ['cru', 'cozido', 'refogado'], grupo: 'vegetal' },
        { nome: 'Beterraba', carboidratos: 9.5, proteinas: 1.6, lipidios: 0.1, preparos: ['cru', 'cozido', 'refogado'], grupo: 'vegetal' },
        { nome: 'Abobrinha', carboidratos: 3.1, proteinas: 1.2, lipidios: 0.3, preparos: ['cru', 'cozido', 'refogado'], grupo: 'vegetal' },
        { nome: 'Berinjela', carboidratos: 6.0, proteinas: 1.0, lipidios: 0.2, preparos: ['cru', 'cozido', 'refogado'], grupo: 'vegetal' },
        { nome: 'Chuchu', carboidratos: 4.8, proteinas: 0.7, lipidios: 0.1, preparos: ['cru', 'cozido', 'refogado'], grupo: 'vegetal' },
        { nome: 'Quiabo', carboidratos: 7.5, proteinas: 1.9, lipidios: 0.2, preparos: ['cru', 'cozido', 'refogado'], grupo: 'vegetal' },
        { nome: 'Vagem', carboidratos: 7.0, proteinas: 1.8, lipidios: 0.2, preparos: ['cru', 'cozido', 'refogado'], grupo: 'vegetal' },
        { nome: 'Brócolis', carboidratos: 6.6, proteinas: 2.8, lipidios: 0.4, preparos: ['cru', 'cozido', 'refogado'], grupo: 'vegetal' },
        { nome: 'Couve-Flor', carboidratos: 5.0, proteinas: 1.9, lipidios: 0.3, preparos: ['cru', 'cozido', 'refogado'], grupo: 'vegetal' },
        { nome: 'Couve', carboidratos: 8.7, proteinas: 2.9, lipidios: 0.5, preparos: ['cru', 'cozido', 'refogado'], grupo: 'vegetal' },
        { nome: 'Espinafre', carboidratos: 3.6, proteinas: 2.9, lipidios: 0.4, preparos: ['cru', 'cozido', 'refogado'], grupo: 'vegetal' },
        { nome: 'Alface', carboidratos: 3.3, proteinas: 1.4, lipidios: 0.2, preparos: ['cru', 'cozido', 'refogado'], grupo: 'vegetal' },
        { nome: 'Repolho', carboidratos: 5.8, proteinas: 1.3, lipidios: 0.2, preparos: ['cru', 'cozido', 'refogado'], grupo: 'vegetal' },
        { nome: 'Tomate', carboidratos: 3.9, proteinas: 0.9, lipidios: 0.2, preparos: ['cru', 'cozido', 'refogado'], grupo: 'vegetal' },
        { nome: 'Pimentão', carboidratos: 6.0, proteinas: 1.0, lipidios: 0.3, preparos: ['cru', 'cozido', 'refogado'], grupo: 'vegetal' },
        { nome: 'Cebola', carboidratos: 9.3, proteinas: 1.1, lipidios: 0.1, preparos: ['cru', 'cozido', 'refogado'], grupo: 'vegetal' },

        // Castanhas e nozes
        { nome: 'Castanha-do-Pará', carboidratos: 12.3, proteinas: 14.3, lipidios: 67.1, preparos: ['natural', 'torrada'], grupo: 'oleaginosa' },
        { nome: 'Castanha de Caju', carboidratos: 30.2, proteinas: 18.2, lipidios: 43.8, preparos: ['natural', 'torrada'], grupo: 'oleaginosa' },
        { nome: 'Noz', carboidratos: 13.7, proteinas: 15.2, lipidios: 65.2, preparos: ['natural', 'torrada'], grupo: 'oleaginosa' },
        { nome: 'Amêndoa', carboidratos: 21.7, proteinas: 21.2, lipidios: 49.9, preparos: ['natural', 'torrada'], grupo: 'oleaginosa' },
        { nome: 'Avelã', carboidratos: 16.7, proteinas: 14.9, lipidios: 60.8, preparos: ['natural', 'torrada'], grupo: 'oleaginosa' },
        { nome: 'Pistache', carboidratos: 27.2, proteinas: 20.3, lipidios: 45.4, preparos: ['natural', 'torrada'], grupo: 'oleaginosa' },
        { nome: 'Amendoim', carboidratos: 16.1, proteinas: 25.8, lipidios: 49.2, preparos: ['natural', 'torrada'], grupo: 'oleaginosa' },
        { nome: 'Macadâmia', carboidratos: 13.8, proteinas: 7.9, lipidios: 75.8, preparos: ['natural', 'torrada'], grupo: 'oleaginosa' },
        { nome: 'Pecan', carboidratos: 13.9, proteinas: 9.2, lipidios: 72.0, preparos: ['natural', 'torrada'], grupo: 'oleaginosa' },
        { nome: 'Pinhão', carboidratos: 43.9, proteinas: 3.0, lipidios: 1.0, preparos: ['cru', 'cozido', 'torrada'], grupo: 'vegetal' },

        // Carnes bovinas (mais cortes)
        { nome: 'Carne Bovina Acém', carboidratos: 0.0, proteinas: 20.8, lipidios: 12.0, preparos: ['cru', 'cozido', 'assado', 'grelhado', 'frito'], grupo: 'animal' },
        { nome: 'Carne Bovina Alcatra', carboidratos: 0.0, proteinas: 21.6, lipidios: 9.0, preparos: ['cru', 'cozido', 'assado', 'grelhado', 'frito'], grupo: 'animal' },
        { nome: 'Carne Bovina Contra-filé', carboidratos: 0.0, proteinas: 21.7, lipidios: 11.6, preparos: ['cru', 'cozido', 'assado', 'grelhado', 'frito'], grupo: 'animal' },
        { nome: 'Carne Bovina Patinho', carboidratos: 0.0, proteinas: 21.4, lipidios: 7.7, preparos: ['cru', 'cozido', 'assado', 'grelhado', 'frito'], grupo: 'animal' },
        { nome: 'Carne Bovina Coxão Mole', carboidratos: 0.0, proteinas: 21.2, lipidios: 8.8, preparos: ['cru', 'cozido', 'assado', 'grelhado', 'frito'], grupo: 'animal' },
        { nome: 'Carne Bovina Coxão Duro', carboidratos: 0.0, proteinas: 21.0, lipidios: 7.9, preparos: ['cru', 'cozido', 'assado', 'grelhado', 'frito'], grupo: 'animal' },
        { nome: 'Carne Bovina Maminha', carboidratos: 0.0, proteinas: 20.5, lipidios: 10.1, preparos: ['cru', 'cozido', 'assado', 'grelhado', 'frito'], grupo: 'animal' },
        { nome: 'Carne Bovina Fraldinha', carboidratos: 0.0, proteinas: 19.8, lipidios: 15.4, preparos: ['cru', 'cozido', 'assado', 'grelhado', 'frito'], grupo: 'animal' },
        { nome: 'Carne Bovina Picanha', carboidratos: 0.0, proteinas: 18.6, lipidios: 20.1, preparos: ['cru', 'cozido', 'assado', 'grelhado', 'frito'], grupo: 'animal' },
        { nome: 'Carne Bovina Músculo', carboidratos: 0.0, proteinas: 21.0, lipidios: 7.2, preparos: ['cru', 'cozido', 'assado', 'grelhado', 'frito'], grupo: 'animal' },
        { nome: 'Carne Bovina Filé Mignon', carboidratos: 0.0, proteinas: 22.5, lipidios: 6.2, preparos: ['cru', 'cozido', 'assado', 'grelhado', 'frito'], grupo: 'animal' },
        { nome: 'Carne Bovina Cupim', carboidratos: 0.0, proteinas: 19.4, lipidios: 21.3, preparos: ['cru', 'cozido', 'assado', 'grelhado', 'frito'], grupo: 'animal' },
        { nome: 'Carne Bovina Costela', carboidratos: 0.0, proteinas: 18.9, lipidios: 24.4, preparos: ['cru', 'cozido', 'assado', 'grelhado', 'frito'], grupo: 'animal' },
        { nome: 'Carne Bovina Lagarto', carboidratos: 0.0, proteinas: 21.7, lipidios: 6.3, preparos: ['cru', 'cozido', 'assado', 'grelhado', 'frito'], grupo: 'animal' },
        { nome: 'Carne Bovina Paleta', carboidratos: 0.0, proteinas: 20.9, lipidios: 9.6, preparos: ['cru', 'cozido', 'assado', 'grelhado', 'frito'], grupo: 'animal' },

        // Carnes suínas (mais cortes)
        { nome: 'Carne Suína Lombo', carboidratos: 0.0, proteinas: 21.1, lipidios: 8.6, preparos: ['cru', 'cozido', 'assado', 'grelhado', 'frito'], grupo: 'animal' },
        { nome: 'Carne Suína Pernil', carboidratos: 0.0, proteinas: 20.7, lipidios: 9.9, preparos: ['cru', 'cozido', 'assado', 'grelhado', 'frito'], grupo: 'animal' },
        { nome: 'Carne Suína Costela', carboidratos: 0.0, proteinas: 18.1, lipidios: 24.0, preparos: ['cru', 'cozido', 'assado', 'grelhado', 'frito'], grupo: 'animal' },
        { nome: 'Carne Suína Bisteca', carboidratos: 0.0, proteinas: 19.8, lipidios: 15.7, preparos: ['cru', 'cozido', 'assado', 'grelhado', 'frito'], grupo: 'animal' },
        { nome: 'Carne Suína Copa Lombo', carboidratos: 0.0, proteinas: 19.7, lipidios: 18.8, preparos: ['cru', 'cozido', 'assado', 'grelhado', 'frito'], grupo: 'animal' },
        { nome: 'Carne Suína Paleta', carboidratos: 0.0, proteinas: 20.2, lipidios: 13.4, preparos: ['cru', 'cozido', 'assado', 'grelhado', 'frito'], grupo: 'animal' },
        { nome: 'Carne Suína Ponta de Agulha', carboidratos: 0.0, proteinas: 17.9, lipidios: 26.0, preparos: ['cru', 'cozido', 'assado', 'grelhado', 'frito'], grupo: 'animal' },
        { nome: 'Carne Suína Filé Mignon', carboidratos: 0.0, proteinas: 21.5, lipidios: 5.8, preparos: ['cru', 'cozido', 'assado', 'grelhado', 'frito'], grupo: 'animal' },
        { nome: 'Carne Suína Barriga', carboidratos: 0.0, proteinas: 9.3, lipidios: 53.0, preparos: ['cru', 'cozido', 'assado', 'grelhado', 'frito'], grupo: 'animal' },
        { nome: 'Carne Suína Joelho', carboidratos: 0.0, proteinas: 18.8, lipidios: 16.5, preparos: ['cru', 'cozido', 'assado', 'grelhado', 'frito'], grupo: 'animal' },

        // Aves (mais cortes)
        { nome: 'Frango Peito sem Pele', carboidratos: 0.0, proteinas: 23.6, lipidios: 1.9, preparos: ['cru', 'cozido', 'assado', 'grelhado', 'frito'], grupo: 'animal' },
        { nome: 'Frango Peito com Pele', carboidratos: 0.0, proteinas: 21.5, lipidios: 7.0, preparos: ['cru', 'cozido', 'assado', 'grelhado', 'frito'], grupo: 'animal' },
        { nome: 'Frango Sobrecoxa sem Pele', carboidratos: 0.0, proteinas: 20.1, lipidios: 7.7, preparos: ['cru', 'cozido', 'assado', 'grelhado', 'frito'], grupo: 'animal' },
        { nome: 'Frango Sobrecoxa com Pele', carboidratos: 0.0, proteinas: 18.2, lipidios: 12.4, preparos: ['cru', 'cozido', 'assado', 'grelhado', 'frito'], grupo: 'animal' },
        { nome: 'Frango Coxa sem Pele', carboidratos: 0.0, proteinas: 19.6, lipidios: 8.4, preparos: ['cru', 'cozido', 'assado', 'grelhado', 'frito'], grupo: 'animal' },
        { nome: 'Frango Coxa com Pele', carboidratos: 0.0, proteinas: 17.9, lipidios: 13.2, preparos: ['cru', 'cozido', 'assado', 'grelhado', 'frito'], grupo: 'animal' },
        { nome: 'Frango Asa', carboidratos: 0.0, proteinas: 18.4, lipidios: 12.1, preparos: ['cru', 'cozido', 'assado', 'grelhado', 'frito'], grupo: 'animal' },
        { nome: 'Frango Drumette', carboidratos: 0.0, proteinas: 18.7, lipidios: 11.8, preparos: ['cru', 'cozido', 'assado', 'grelhado', 'frito'], grupo: 'animal' },
        { nome: 'Frango Moela', carboidratos: 0.6, proteinas: 18.2, lipidios: 2.1, preparos: ['cru', 'cozido', 'assado', 'refogado', 'frito'], grupo: 'animal' },
        { nome: 'Frango Fígado', carboidratos: 1.0, proteinas: 20.4, lipidios: 4.8, preparos: ['cru', 'cozido', 'assado', 'refogado', 'frito'], grupo: 'animal' },
        { nome: 'Peru Peito', carboidratos: 0.0, proteinas: 24.0, lipidios: 2.0, preparos: ['cru', 'cozido', 'assado', 'grelhado', 'frito'], grupo: 'animal' },
        { nome: 'Pato Peito', carboidratos: 0.0, proteinas: 19.1, lipidios: 11.2, preparos: ['cru', 'cozido', 'assado', 'grelhado', 'frito'], grupo: 'animal' },

        // Peixes e frutos do mar (expandido)
        { nome: 'Salmão', carboidratos: 0.0, proteinas: 20.4, lipidios: 13.4, preparos: ['cru', 'cozido', 'assado', 'grelhado', 'frito'], grupo: 'animal' },
        { nome: 'Tilápia', carboidratos: 0.0, proteinas: 20.1, lipidios: 2.8, preparos: ['cru', 'cozido', 'assado', 'grelhado', 'frito'], grupo: 'animal' },
        { nome: 'Atum', carboidratos: 0.0, proteinas: 23.4, lipidios: 1.0, preparos: ['cru', 'cozido', 'assado', 'grelhado', 'frito'], grupo: 'animal' },
        { nome: 'Sardinha', carboidratos: 0.0, proteinas: 21.1, lipidios: 10.5, preparos: ['cru', 'cozido', 'assado', 'grelhado', 'frito'], grupo: 'animal' },
        { nome: 'Merluza', carboidratos: 0.0, proteinas: 17.6, lipidios: 2.4, preparos: ['cru', 'cozido', 'assado', 'grelhado', 'frito'], grupo: 'animal' },
        { nome: 'Bacalhau', carboidratos: 0.0, proteinas: 29.0, lipidios: 1.3, preparos: ['cru', 'cozido', 'assado', 'grelhado', 'frito'], grupo: 'animal' },
        { nome: 'Corvina', carboidratos: 0.0, proteinas: 19.1, lipidios: 1.5, preparos: ['cru', 'cozido', 'assado', 'grelhado', 'frito'], grupo: 'animal' },
        { nome: 'Lambari', carboidratos: 0.0, proteinas: 16.8, lipidios: 6.2, preparos: ['cru', 'cozido', 'assado', 'grelhado', 'frito'], grupo: 'animal' },
        { nome: 'Pescada', carboidratos: 0.0, proteinas: 16.7, lipidios: 2.7, preparos: ['cru', 'cozido', 'assado', 'grelhado', 'frito'], grupo: 'animal' },
        { nome: 'Pescada Branca', carboidratos: 0.0, proteinas: 17.0, lipidios: 2.8, preparos: ['cru', 'cozido', 'assado', 'grelhado', 'frito'], grupo: 'animal' },
        { nome: 'Pescada Amarela', carboidratos: 0.0, proteinas: 18.9, lipidios: 3.0, preparos: ['cru', 'cozido', 'assado', 'grelhado', 'frito'], grupo: 'animal' },
        { nome: 'Pintado', carboidratos: 0.0, proteinas: 18.5, lipidios: 2.4, preparos: ['cru', 'cozido', 'assado', 'grelhado', 'frito'], grupo: 'animal' },
        { nome: 'Tambaqui', carboidratos: 0.0, proteinas: 18.7, lipidios: 9.0, preparos: ['cru', 'cozido', 'assado', 'grelhado', 'frito'], grupo: 'animal' },
        { nome: 'Tambacu', carboidratos: 0.0, proteinas: 19.0, lipidios: 8.4, preparos: ['cru', 'cozido', 'assado', 'grelhado', 'frito'], grupo: 'animal' },
        { nome: 'Dourado', carboidratos: 0.0, proteinas: 19.6, lipidios: 3.3, preparos: ['cru', 'cozido', 'assado', 'grelhado', 'frito'], grupo: 'animal' },
        { nome: 'Robalo', carboidratos: 0.0, proteinas: 19.8, lipidios: 2.1, preparos: ['cru', 'cozido', 'assado', 'grelhado', 'frito'], grupo: 'animal' },
        { nome: 'Namorado', carboidratos: 0.0, proteinas: 18.3, lipidios: 1.6, preparos: ['cru', 'cozido', 'assado', 'grelhado', 'frito'], grupo: 'animal' },
        { nome: 'Anchova', carboidratos: 0.0, proteinas: 19.3, lipidios: 5.8, preparos: ['cru', 'cozido', 'assado', 'grelhado', 'frito'], grupo: 'animal' },
        { nome: 'Cação', carboidratos: 0.0, proteinas: 20.2, lipidios: 1.4, preparos: ['cru', 'cozido', 'assado', 'grelhado', 'frito'], grupo: 'animal' },
        { nome: 'Linguado', carboidratos: 0.0, proteinas: 16.9, lipidios: 1.7, preparos: ['cru', 'cozido', 'assado', 'grelhado', 'frito'], grupo: 'animal' },
        { nome: 'Truta', carboidratos: 0.0, proteinas: 20.5, lipidios: 6.2, preparos: ['cru', 'cozido', 'assado', 'grelhado', 'frito'], grupo: 'animal' },
        { nome: 'Cavalinha', carboidratos: 0.0, proteinas: 19.4, lipidios: 13.8, preparos: ['cru', 'cozido', 'assado', 'grelhado', 'frito'], grupo: 'animal' },
        { nome: 'Manjuba', carboidratos: 0.0, proteinas: 19.0, lipidios: 5.2, preparos: ['cru', 'cozido', 'assado', 'grelhado', 'frito'], grupo: 'animal' },
        { nome: 'Pirarucu', carboidratos: 0.0, proteinas: 19.5, lipidios: 3.0, preparos: ['cru', 'cozido', 'assado', 'grelhado', 'frito'], grupo: 'animal' },
        { nome: 'Piau', carboidratos: 0.0, proteinas: 18.1, lipidios: 4.6, preparos: ['cru', 'cozido', 'assado', 'grelhado', 'frito'], grupo: 'animal' },
        { nome: 'Curimbatá', carboidratos: 0.0, proteinas: 18.8, lipidios: 5.1, preparos: ['cru', 'cozido', 'assado', 'grelhado', 'frito'], grupo: 'animal' },
        { nome: 'Pacu', carboidratos: 0.0, proteinas: 18.4, lipidios: 11.1, preparos: ['cru', 'cozido', 'assado', 'grelhado', 'frito'], grupo: 'animal' },
        { nome: 'Camarão', carboidratos: 0.2, proteinas: 20.3, lipidios: 1.7, preparos: ['cru', 'cozido', 'assado', 'grelhado', 'frito'], grupo: 'animal' },
        { nome: 'Lula', carboidratos: 3.1, proteinas: 15.6, lipidios: 1.4, preparos: ['cru', 'cozido', 'assado', 'grelhado', 'frito'], grupo: 'animal' },
        { nome: 'Polvo', carboidratos: 2.2, proteinas: 14.9, lipidios: 1.0, preparos: ['cru', 'cozido', 'assado', 'grelhado', 'frito'], grupo: 'animal' }
    ];

    const chocolates = [
        { nome: 'Chocolate ao Leite', carboidratos: 59.4, proteinas: 7.2, lipidios: 30.9, grupo: 'misto' },
        { nome: 'Chocolate Branco', carboidratos: 59.2, proteinas: 6.0, lipidios: 32.4, grupo: 'misto' },
        { nome: 'Chocolate 40% Cacau', carboidratos: 51.2, proteinas: 7.8, lipidios: 36.1, grupo: 'misto' },
        { nome: 'Chocolate 50% Cacau', carboidratos: 47.8, proteinas: 8.4, lipidios: 38.6, grupo: 'misto' },
        { nome: 'Chocolate 60% Cacau', carboidratos: 43.5, proteinas: 9.1, lipidios: 41.2, grupo: 'misto' },
        { nome: 'Chocolate 70% Cacau', carboidratos: 38.2, proteinas: 9.6, lipidios: 44.1, grupo: 'misto' },
        { nome: 'Chocolate 80% Cacau', carboidratos: 32.9, proteinas: 10.1, lipidios: 47.6, grupo: 'misto' },
        { nome: 'Chocolate 85% Cacau', carboidratos: 29.7, proteinas: 10.5, lipidios: 49.9, grupo: 'misto' },
        { nome: 'Chocolate 90% Cacau', carboidratos: 24.3, proteinas: 10.9, lipidios: 52.1, grupo: 'misto' },
        { nome: 'Cacau em Pó 100%', carboidratos: 57.9, proteinas: 19.6, lipidios: 13.7, grupo: 'vegetal' }
    ];

    const iogurtesELaticinios = [
        { nome: 'Leite Integral', carboidratos: 4.8, proteinas: 3.2, lipidios: 3.3, preparos: ['natural', 'cozido'], grupo: 'animal' },
        { nome: 'Leite Desnatado', carboidratos: 4.9, proteinas: 3.3, lipidios: 0.2, preparos: ['natural', 'cozido'], grupo: 'animal' },
        { nome: 'Iogurte Natural Integral', carboidratos: 4.7, proteinas: 3.5, lipidios: 3.3, preparos: ['natural'], grupo: 'animal' },
        { nome: 'Iogurte Grego', carboidratos: 6.8, proteinas: 9.0, lipidios: 5.0, preparos: ['natural'], grupo: 'animal' },
        { nome: 'Queijo Minas Frescal', carboidratos: 3.2, proteinas: 17.4, lipidios: 20.2, preparos: ['natural', 'assado'], grupo: 'animal' },
        { nome: 'Queijo Muçarela', carboidratos: 2.2, proteinas: 22.6, lipidios: 22.3, preparos: ['natural', 'assado'], grupo: 'animal' },
        { nome: 'Ricota', carboidratos: 3.8, proteinas: 11.3, lipidios: 8.1, preparos: ['natural', 'assado'], grupo: 'animal' },
        { nome: 'Cottage', carboidratos: 3.4, proteinas: 11.1, lipidios: 4.3, preparos: ['natural'], grupo: 'animal' }
    ];

    const oleosEGorduras = [
        { nome: 'Azeite de Oliva', carboidratos: 0.0, proteinas: 0.0, lipidios: 100.0, grupo: 'vegetal' },
        { nome: 'Óleo de Soja', carboidratos: 0.0, proteinas: 0.0, lipidios: 100.0, grupo: 'vegetal' },
        { nome: 'Manteiga', carboidratos: 0.1, proteinas: 0.9, lipidios: 81.1, grupo: 'animal' },
        { nome: 'Margarina', carboidratos: 0.7, proteinas: 0.2, lipidios: 80.0, grupo: 'vegetal' },
        { nome: 'Banha de Porco', carboidratos: 0.0, proteinas: 0.0, lipidios: 100.0, grupo: 'animal' }
    ];

    const baseGerada = gerarVariacoes(alimentosBase)
        .concat(gerarVariacoes(iogurtesELaticinios))
        .concat(chocolates)
        .concat(oleosEGorduras);

    const mapa = new Map();
    baseGerada.forEach((item) => {
        mapa.set(item.nome.toLowerCase(), item);
    });

    const alimentosDatabase = Array.from(mapa.values()).sort((a, b) =>
        a.nome.localeCompare(b.nome, 'pt-BR')
    );

    window.alimentosDatabase = alimentosDatabase;
})();
