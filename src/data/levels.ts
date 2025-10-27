export interface Level {
  title: string;
  words: string[];
  message: string;
}

export const LEVELS: Level[] = [
  { title: "Frutas", words: ["MAÇÃ", "BANANA", "UVA", "PERA", "MANGA", "KIWI"], message: "As frutas dão energia e ajudam o corpo a crescer forte!" },
  { title: "Legumes", words: ["CENOURA", "BETERRABA", "BATATA", "PEPINO", "MILHO", "ERVILHA"], message: "Os legumes são ricos em fibras e vitaminas!" },
  { title: "Verduras", words: ["ALFACE", "COUVE", "ESPINAFRE", "RÚCULA", "REPOLHO", "ACELGA"], message: "Verduras mantêm nosso corpo saudável!" },
  { title: "Proteínas", words: ["CARNE", "OVO", "FRANGO", "PEIXE", "FEIJÃO", "LENTILHA"], message: "As proteínas ajudam na construção dos músculos!" },
  { title: "Carboidratos", words: ["ARROZ", "MASSA", "PÃO", "BATATA", "AVEIA", "MANDIOCA"], message: "Carboidratos são fontes de energia!" },
  { title: "Vitaminas", words: ["VITAMINA A", "VITAMINA C", "VITAMINA D", "VITAMINA E", "VITAMINA K"], message: "As vitaminas protegem o corpo de doenças!" },
  { title: "Minerais", words: ["FERRO", "CÁLCIO", "POTÁSSIO", "ZINCO", "MAGNÉSIO"], message: "Os minerais fortalecem ossos e sangue!" },
  { title: "Bebidas", words: ["ÁGUA", "LEITE", "SUCO", "VITAMINA", "CHÁ"], message: "A água é essencial para o corpo!" },
  { title: "Lanches", words: ["IOGURTE", "FRUTA", "CASTANHA", "BARRA", "SANDUÍCHE"], message: "Lanches saudáveis dão energia entre as refeições!" },
  { title: "Café da Manhã", words: ["PÃO", "LEITE", "FRUTA", "SUCO", "CEREAL", "QUEIJO"], message: "Um bom café da manhã ajuda a estudar melhor!" },
  { title: "Fibras", words: ["AVEIA", "GRANOLA", "BANANA", "MAÇÃ", "LINHAÇA", "CHIA"], message: "Fibras ajudam o intestino a funcionar bem!" },
  { title: "Doces com Moderação", words: ["AÇÚCAR", "BALAS", "BOLO", "REFRI", "DOCES"], message: "Podemos comer doces, mas com moderação!" },
  { title: "Prato Colorido", words: ["VERDE", "AMARELO", "VERMELHO", "LARANJA", "ROXO"], message: "Um prato colorido é um prato saudável!" },
  { title: "Hidratação", words: ["ÁGUA", "COPO", "SEDE", "SUOR", "SAÚDE"], message: "Beber água é importante todos os dias!" },
  { title: "Ossos Fortes", words: ["LEITE", "QUEIJO", "IOGURTE", "OSSO", "CÁLCIO"], message: "O cálcio deixa nossos ossos fortes!" },
  { title: "Prato Equilibrado", words: ["ARROZ", "FEIJÃO", "CARNE", "VERDURA", "FRUTA"], message: "Equilíbrio é o segredo da boa alimentação!" },
  { title: "Evite Ultraprocessados", words: ["SALGADINHO", "REFRI", "FASTFOOD", "BISCOITO", "FRITURA"], message: "Evite alimentos ultraprocessados!" },
  { title: "Mastigação", words: ["COMER", "DEVAGAR", "MASTIGAR", "BEM", "SABOR"], message: "Comer devagar faz bem pra digestão!" },
  { title: "Natureza e Alimento", words: ["NATUREZA", "PLANTAR", "CUIDAR", "RECICLAR", "COMPOSTO"], message: "Cuidar da natureza é cuidar da alimentação!" },
  { title: "Superalimentos", words: ["LINHAÇA", "CHIA", "QUINOA", "CASTANHA", "AVEIA", "MEL"], message: "Superalimentos são cheios de nutrientes!" }
];
