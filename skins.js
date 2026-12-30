// Skins que a Loja do jogo vende. Para mudar um preço ou um prazo, é só trocar aqui.
// "reais" é em centavos. "fim" é a hora em que sai da Loja: passou dela, a página esconde a skin sozinha.
// "depois" é o preço que passa a valer na hora marcada. "comeca" é a hora em que entra, e "antes" é o texto até lá. As horas estão em UTC (Brasília + 3).
// "cl" quer dizer que existe um vídeo para cada classe: video/NOME-guerreiro.mp4, video/NOME-mago.mp4 e assim por diante.
{
const NATAL = '2027-01-01T03:00:00Z', ALEM = '2027-01-02T03:00:00Z', MOEDAS = '2027-01-01T21:00:00Z', JANEIRO = '2027-02-01T03:00:00Z';
window.SKINS = {
  capa: ['mont-onca', 'Onça-Pintada'], // o vídeo que aparece ao lado do título
  visto: '30 de dezembro de 2026',
  grupos: [
    { id: 'roupas', n: 'Roupas', col: 3, chave: true, txt: 'Ficam na Loja, em Aparência.', itens: [
      { id: 'guardiao-da-bruma', v: 'roupa-bruma', n: 'Guardião da Bruma', moedas: 600 },
      { id: 'armadura-infernal', v: 'roupa-infernal', n: 'Armadura Infernal', moedas: 600 },
      { id: 'serpente-venenosa', v: 'roupa-serpente', n: 'Serpente Venenosa', moedas: 600 },
      { id: 'inverno-eterno', v: 'roupa-inverno', n: 'Inverno Eterno', moedas: 600 },
      { id: 'coroa-do-sol', v: 'roupa-sol', n: 'Coroa do Sol', moedas: 900 },
    ] },
    { id: 'auras', n: 'Auras', col: 4, txt: 'Ficam na Loja, em Aparência. A aura brilha em volta de você.', itens: [
      { id: 'aura-de-geada', v: 'aura-gelo', n: 'Aura de Geada', moedas: 300 },
      { id: 'aura-da-mata', v: 'aura-folha', n: 'Aura da Mata', moedas: 300 },
      { id: 'aura-de-rubi', v: 'aura-rubi', n: 'Aura de Rubi', moedas: 450 },
      { id: 'aura-do-sol', v: 'aura-sol', n: 'Aura do Sol', moedas: 700 },
    ] },
    { id: 'mascote', n: 'Mascote e montarias', col: 4, txt: 'Ficam na Loja, em Aparência. O mascote da Loja é só enfeite e não dá atributo. A skin de montaria troca o desenho de quem já tem montaria, e a montaria vem de uma missão da [[npc-odila]], perto do nível 15.', itens: [
      { id: 'raposa', v: 'pet-raposa', n: 'Raposa', tipo: 'Mascote', moedas: 250 },
      { id: 'onca-pintada', v: 'mont-onca', n: 'Onça-Pintada', tipo: 'Montaria', moedas: 700 },
      { id: 'cervo-galhudo', v: 'mont-cervo', n: 'Cervo Galhudo', tipo: 'Montaria', moedas: 700 },
      { id: 'mula-sem-cabeca', v: 'mont-mula', n: 'Mula sem Cabeça', tipo: 'Montaria', moedas: 900 },
    ] },
    { id: 'alem', cl: 1, n: 'Pacote do Além', col: 1, larga: true, txt: 'Fica na Loja, em Moedas. É um por conta e a cor se escolhe antes de comprar.', itens: [
      { id: 'pacote-do-alem', v: 'alem-azul', cl: 1, n: 'Pacote do Além', tipo: 'Pacote', cores: [['Azul', 'alem-azul', '#4aa8ff'], ['Roxo', 'alem-roxo', '#a25bff'], ['Vermelho', 'alem-vermelho', '#ff5340']], reais: 18990, ate: '01/01, às 23h59', depois: { em: ALEM, reais: 23990 },
        traz: [['Traje do Além', 'roupa', 'Caveira com coroa de fogo e capa de fantasma.'], ['Almas Penadas', 'aura', 'Fantasmas voando em volta de você.'], ['Ceifadorzinho', 'mascote', 'Anda atrás de você com uma foice.'], ['Corcel do Além', 'montaria', 'Cavalo com crina e cascos de fogo.']], junto: '5.000 moedas, 60 dias de VIP+ e o passe de batalha' },
    ] },
    { id: 'efeitos', cl: 1, n: 'Armas e habilidades', col: 2, larga: true, txt: 'Ficam na Loja, em Efeitos, um de cada por conta. A arma ganha outro desenho, que se mexe, e as habilidades ganham outra animação. O dano e o alcance continuam iguais.', itens: [
      { id: 'boitata', v: 'tema-boitata', cl: 1, n: 'Boitatá', tipo: 'Fogo e uma cobra de brasa', precos: [['Só a arma', 2490], ['Arma e habilidades', 4490]] },
      { id: 'onca-celeste', v: 'tema-onca', cl: 1, n: 'Onça Celeste', tipo: 'Estrelas e garras roxas', precos: [['Só a arma', 2490], ['Arma e habilidades', 4490]] },
      { id: 'carcara', v: 'tema-carcara', cl: 1, n: 'Carcará', tipo: 'Raio e trovão', precos: [['Só a arma', 2490], ['Arma e habilidades', 4490]] },
      { id: 'ipe', v: 'tema-ipe', cl: 1, n: 'Ipê', tipo: 'Flores e beija-flor', precos: [['Só a arma', 2490], ['Arma e habilidades', 4490]] },
    ] },
    { id: 'natal', cl: 1, n: 'Pacotes de Natal', col: 3, larga: true, txt: 'Ficam na Loja, em Moedas, um de cada por conta. Saem em 31/12, às 23h59.', itens: [
      { id: 'natal-meia', v: 'natal-meia', n: 'Meia', reais: 3990, ate: '31/12, às 23h59', fim: NATAL, traz: [['Luzes de Natal', 'aura']], junto: '600 moedas e 10 dias de VIP+', obs: 'A aura é igual em todas as classes.' },
      { id: 'natal-presente', v: 'natal-presente', cl: 1, n: 'Presente', reais: 7990, ate: '31/12, às 23h59', fim: NATAL, traz: [['Luzes de Natal', 'aura'], ['Galhada Real', 'roupa']], junto: '1.400 moedas e 20 dias de VIP+' },
      { id: 'natal-treno', v: 'natal-treno', cl: 1, n: 'Trenó', reais: 14990, ate: '31/12, às 23h59', fim: NATAL, traz: [['Luzes de Natal', 'aura'], ['Guirlanda da Estrela', 'roupa'], ['Rena da Neve', 'mascote']], junto: '3.000 moedas e 60 dias de VIP+' },
    ] },
    { id: 'passe', cl: 1, n: 'Passe de batalha', col: 2, larga: true, txt: 'Fica na Loja, em Passe. Você libera com moedas, e cada skin sai quando chega ao nível dela.', itens: [
      { id: 'passe-de-dezembro', v: 'passe-dezembro', cl: 1, n: 'Passe de dezembro', tipo: 'Acaba em 31/12, às 23h59', moedas: 600, fim: NATAL, traz: [['Corvo', 'mascote, nível 5'], ['Aura de Brasa', 'aura, nível 10'], ['Corte Carmesim', 'roupa, nível 20']], obs: 'Como acaba logo, só compensa para quem já chegou ao nível da skin.' },
      { id: 'passe-de-janeiro', v: 'passe-janeiro', cl: 1, n: 'Passe de janeiro', comeca: NATAL, antes: 'Touro Encantado. Começa em 01/01', tipo: 'Touro Encantado. Acaba em 31/01, às 23h59', moedas: 600, fim: JANEIRO, traz: [['Bezerro Estrelado', 'mascote, nível 5'], ['Areia de Estrelas', 'aura, nível 15'], ['Bezerro Malhado', 'mascote, nível 25, sai de graça'], ['Touro Encantado', 'montaria, nível 35'], ['Realeza Encantada', 'roupa, nível 50']] },
    ] },
    { id: 'moedas', n: 'Pacotes de moedas', col: 4, tabela: true, txt: 'Ficam na Loja, em Moedas. Dois dos quatro pacotes trazem uma skin de brinde.', itens: [
      { id: 'aura-estelar', v: 'aura-estelar', n: 'Aura Estelar', tipo: 'Aura', reais: 7990, ate: '01/01, às 18h', depois: { em: MOEDAS, reais: 9990 }, junto: '2.400 moedas' },
      { id: 'raposa-lunar', v: 'pet-lunar', n: 'Raposa Lunar', tipo: 'Mascote', reais: 15190, ate: '01/01, às 18h', depois: { em: MOEDAS, reais: 18990 }, junto: '5.200 moedas' },
    ] },
  ],
  // As que não se compram direto. "selo" é o que vai escrito na etiqueta.
  outras: { capa: ['aura-flagelo', 'Fúria do Flagelo'], grupos: [
    { id: 'roleta', n: 'Roleta', col: 3, txt: 'Fica na Loja, em Roletas, e só maiores de 18 anos podem girar. Cada giro gasta 1 ticket: 1 custa 50 moedas e 10 custam 450, até 30 por dia. Em até 40 giros vem um prêmio bom, que pode ser uma destas skins ou um equipamento épico.', itens: [
      { id: 'sombra-da-cripta', v: 'roupa-sombra', n: 'Sombra da Cripta', tipo: 'Roupa', selo: ['0,2%', 'por giro'], obs: 'Em média, sai 1 vez a cada 500 giros.' },
      { id: 'aura-do-luar', v: 'aura-luar', n: 'Aura do Luar', tipo: 'Aura', selo: ['0,5%', 'por giro'], obs: 'Em média, sai 1 vez a cada 200 giros.' },
      { id: 'dragaozinho', v: 'pet-dragao', n: 'Dragãozinho', tipo: 'Mascote', selo: ['0,5%', 'por giro'], obs: 'Em média, sai 1 vez a cada 200 giros.' },
    ] },
    { id: 'guilda', n: 'Guilda dos Aventureiros', col: 3, txt: 'Não custam moeda. Vêm quando você sobe de patente na guilda, ao lado da praça de Pedraclara. Como juntar pontos está no guia [[guia-contratos]].', itens: [
      { id: 'capa-da-guilda', v: 'roupa-guilda', n: 'Capa da Guilda', tipo: 'Roupa', selo: ['B', 'patente'], obs: 'Pede 15.000 pontos, 35 contratos e 80 pedras.' },
      { id: 'corcel-da-guilda', v: 'mont-guilda', n: 'Corcel da Guilda', tipo: 'Montaria', selo: ['A', 'patente'], obs: 'Pede 35.000 pontos, 70 contratos e 150 pedras.' },
      { id: 'manto-dos-aventureiros', v: 'roupa-manto', n: 'Manto dos Aventureiros', tipo: 'Roupa', selo: ['S', 'patente'], obs: 'Pede 80.000 pontos, 120 contratos e 300 pedras.' },
    ] },
    { id: 'conquista', n: 'Arena, PvP e eventos', col: 3, chave: true, txt: 'Também não custam moeda. Cada uma tem o seu jeito de conseguir.', itens: [
      { id: 'aura-da-sorte', v: 'aura-sorte', n: 'Aura da Sorte', tipo: 'Aura', selo: ['25', 'acertos'], obs: 'Dê palpite de graça nas lutas da arena. Com 25 acertos, ela é sua.' },
      { id: 'furia-do-flagelo', v: 'aura-flagelo', n: 'Fúria do Flagelo', tipo: 'Aura', selo: ['1º', 'do PvP'], obs: 'É de uma pessoa só: quem mais derruba gente no canal PvP. Quem passar na frente leva na hora.' },
      { id: 'traje-de-natal', v: 'roupa-natal', n: 'Traje de Natal da Bruma', tipo: 'Roupa', selo: ['5', 'retalhos'], obs: 'No evento Natal na Bruma, junte 5 Retalhos de Natal e costure. Eles podem sair dos Presentes da Bruma.' },
      { id: 'armadura-da-lenda', v: 'roupa-lenda', n: 'Armadura da Lenda', tipo: 'Roupa, com a Aura da Lenda', selo: ['100', 'de nível'], obs: 'As duas são da primeira pessoa que chegar ao nível 100. Só uma ganha.' },
      { id: 'onca-preta', v: 'mont-preta', n: 'Onça-Preta', tipo: 'Montaria', selo: ['Raríssima', ''], obs: 'O jogo só conta que é raríssima e que vem de monstros do seu nível.' },
    ] },
    { id: 'acabaram', n: 'Já acabaram', col: 2, larga: true, txt: 'Eram dos pacotes de Fundador e do beta. Não dá mais para conseguir.', itens: [
      { id: 'pacote-lanterna', v: 'fundador-lanterna', n: 'Pacote Lanterna', traz: [['Vigia da Lanterna', 'roupa'], ['Aura da Vigília', 'aura'], ['Ouriço do Sereno', 'mascote']] },
      { id: 'pacote-muralha', v: 'fundador-muralha', n: 'Pacote Muralha', traz: [['Sentinela da Muralha', 'roupa'], ['Aura da Muralha', 'aura'], ['Cervo da Neblina', 'mascote']] },
      { id: 'pacote-alvorada', v: 'fundador-alvorada', n: 'Pacote Alvorada', traz: [['Traje da Alvorada', 'roupa'], ['Aura da Alvorada', 'aura'], ['Grifo da Alvorada', 'mascote']] },
      { id: 'fundadores-e-beta', v: 'fundador-beta', n: 'Fundadores e beta', traz: [['Vaga-lume da Torre', 'mascote dos Fundadores'], ['Aura do Pioneiro', 'aura de quem chegou ao nível 25 no beta']] },
    ] },
  ] },
  // Quantas moedas, preço de agora, preço depois de 01/01 às 18h, skin de brinde.
  moedas: { em: MOEDAS, ate: '01/01, às 18h', pacotes: [[200, 790, 990], [1100, 3990, 4990], [2400, 7990, 9990, 'aura-estelar'], [5200, 15190, 18990, 'raposa-lunar']] },
};
}
