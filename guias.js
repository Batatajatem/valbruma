// Guias e eventos. Só entra o que o jogo mostra na tela ou o que dá para ver jogando.
//   ['h', título]  ['p', texto]  ['l', [itens]]  ['ol', [passos]]  ['t', [cabeçalho], [linhas]]  ['nota', texto]  ['mesa', nome da ferramenta]
window.GUIAS = {
comeco: { n: 'Começando do zero', ic: 'seta', r: 'O que fazer nas primeiras horas, na ordem.', b: [
  ['ol', [
    'Escolha a classe pelo jeito de lutar. As seis estão explicadas em [[guia-classes]]. A segunda classe só vem no nível 20.',
    'Pegue a primeira missão com a [[npc-odila]] e siga a história. As 49 missões estão em [[missoes|Missões]], com o passo a passo de cada uma.',
    'No quadro da praça de Pedraclara, pegue 3 contratos por dia. Eles correm junto com a missão e pagam Pedras de Bruma.',
    'Toda vez que passar por um obelisco, chegue perto para acender. Depois dá para viajar entre eles pagando ouro.',
    'Vista o que cair. Nos primeiros níveis, a peça de nível maior quase sempre passa a velha, mesmo melhorada.',
    'No nível 8, faça a primeira masmorra: as [[masmorra-cripta]]. São 3 entradas por dia, somando todas as masmorras.',
    'Entre na guilda, ao lado da praça, e fale com a [[npc-otilia]]. A patente dá pedras, desconto e mais opções no quadro.',
  ]],
  ['h', 'Bom saber'],
  ['l', [
    'Até o nível 30, cair não tira XP. Depois disso, cair para monstro custa um pedaço da barra.',
    'Fique fora do jogo um tempo e volte: parte da XP dos monstros vem em dobro até acabar o descanso.',
    'Derrotar 10 monstros seguidos sem parar dá 5% a mais de XP, e isso sobe até 25%.',
    'Monstro muito acima de você toma menos dano e bate mais. O aviso com a porcentagem aparece quando você clica nele.',
    'O cavalo vem na missão 13, [[missao-13]].',
  ]],
]},

nivel: { n: 'Onde subir de nível', ic: 'nivel', r: 'Diga o seu nível e veja onde caçar e qual masmorra fazer.', b: [
  ['mesa', 'nivel'],
  ['h', 'Como escolher'],
  ['l', [
    'A lista mostra os monstros até 5 níveis acima ou abaixo de você. Acima disso, o seu dano cai muito.',
    '“Rende” é a XP do monstro dividida por mil de vida dele. Quanto maior, mais rápido sobe com a mesma arma.',
    'Se dois rendem parecido, prefira o que solta equipamento do seu nível.',
  ]],
]},

classes: { n: 'Classes e segunda classe', ic: 'pvp', r: 'As seis classes, as armas de cada uma e as doze escolhas do nível 20.', b: [
  ['t', ['Classe', 'Arma', 'Outra mão', 'Jeito de lutar'], [
    ['Guerreiro', 'Espada ou montante', 'Escudo', 'De perto, com mais vida e defesa que todos.'],
    ['Arqueiro', 'Arco ou besta', 'Aljava', 'De longe, com o maior alcance. Anda rápido e acerta muito crítico.'],
    ['Mago', 'Cajado ou varinha', 'Orbe', 'De longe, com dano em área. É quem tem menos vida.'],
    ['Ladino', 'Adaga ou garra', 'Punhal', 'De perto e muito rápido. Vive de crítico e de sair da frente.'],
    ['Clérigo', 'Maça ou martelo', 'Relicário', 'De perto, com cura para o grupo.'],
    ['Mercador', 'Machado ou machadinhas', 'Bolsa', 'De perto. Consegue preço melhor na loja e faz chás e elixires.'],
  ]],
  ['h', 'Qual arma usar'],
  ['t', ['Arma', 'Mãos', 'Como é'], [
    ['Espada, arco, adaga, maça e machado', 'uma', 'Ritmo normal, e sobra uma mão para a peça da classe.'],
    ['Montante', 'duas', 'Lento e forte. O golpe também pega quem está ao lado do alvo.'],
    ['Besta', 'duas', 'Demora a recarregar, mas fura a defesa.'],
    ['Cajado', 'duas', 'Deixa a magia em área mais forte.'],
    ['Varinha', 'uma', 'Dispara rápido e deixa usar o orbe.'],
    ['Garra', 'duas', 'Todo golpe deixa o alvo sangrando.'],
    ['Martelo', 'duas', 'Forte, e às vezes deixa o alvo tonto.'],
    ['Machadinhas', 'duas', 'Às vezes as duas acertam no mesmo golpe.'],
  ]],
  ['h', 'Segunda classe, no nível 20'],
  ['t', ['Classe', 'Opção 1', 'Opção 2'], [
    ['Guerreiro', '**Guardião**: segura os monstros e protege o grupo.', '**Berserker**: fica mais forte com a vida baixa.'],
    ['Arqueiro', '**Caçador**: armadilhas, lobos e dano em chefe.', '**Sentinela**: atira de mais longe ainda.'],
    ['Mago', '**Elementalista**: dano em área maior.', '**Arcanista**: gasta menos mana e repete habilidade.'],
    ['Ladino', '**Assassino**: concentra tudo em um alvo.', '**Ilusionista**: esquiva e golpe que sai duas vezes.'],
    ['Clérigo', '**Sacerdote**: cura mais forte para o grupo.', '**Inquisidor**: ataque mais forte, com fogo no golpe.'],
    ['Mercador', '**Botânico**: cura o grupo e faz chás de vida, mana e movimento.', '**Alquimista**: dano em área e chás de ataque.'],
  ]],
]},

automatica: { n: 'Caça automática', ic: 'auto', r: 'Quanto ela rende, quando para e como montar.', b: [
  ['t', ['O que', 'Na mão', 'Na automática'], [
    ['XP, ouro e itens', '100%', '50%'],
    ['Ouro no mesmo dia', 'sempre igual', 'cheio até 4 horas, metade de 4 a 8 e um quarto depois'],
    ['Contrato do quadro', 'conta', 'conta'],
    ['Ranking, clã e patente', 'conta', 'não conta'],
    ['Item único', 'só assim', 'nunca achou um'],
  ]],
  ['h', 'Como montar'],
  ['ol', [
    'Vá até o meio da área do monstro antes de ligar.',
    'Em “Como caçar”, comece com um monstro por vez. Suba para dois ou mais só se a vida não cair da metade.',
    'Escolha com quanto de vida ela bebe poção e leve o dobro do que acha que vai gastar.',
    'Se quer mascote ou equipamento de linhagem, marque os monstros certos em vez de “qualquer um”.',
    'Olhe a opção dos Ancestrais e elites: ela começa deixando esses monstros para quem joga na mão.',
  ]],
  ['h', 'Quando ela para'],
  ['l', ['Perto de chefe de mundo, gigante, Ignavar e Krampus.', 'No canal PvP e na área do Baú da Bruma, onde não funciona.']],
  ['nota', 'Equipamento, runa e pedra também dependem do fôlego do dia. Veja [[guia-folego]].'],
]},

folego: { n: 'O limite de 5 horas de luta', ic: 'limite', r: 'Por que o drop cai pela metade no fim do dia.', b: [
  ['p', 'O Diário avisa: depois de **5 horas** de luta no dia, equipamento, runa e Pedra de Bruma caem pela metade até a meia-noite. A conta junta todas as suas contas no mesmo computador.'],
  ['p', 'O medidor aparece na aba do dia quando você já lutou um bom tempo.'],
  ['h', 'Como usar bem as 5 horas'],
  ['ol', [
    'Primeiro as 3 masmorras do dia e os contratos, que dão prêmio garantido.',
    'Depois a caça por equipamento e mascote, na mão.',
    'Deixe a automática por XP e material para o fim do dia.',
  ]],
]},

forja: { n: 'Melhorar equipamento na forja', ic: 'forja', r: 'Chance, pedras e minério de cada nível, do +1 ao +20.', b: [
  ['p', 'Até o +10 você gasta [[guia-pedras|Pedras de Bruma]]. Do +11 em diante, gasta minério. Cada falha soma 10 pontos na próxima chance.'],
  ['t', ['Para', 'Chance', 'Custo'], [
    ['+1', '100%', '1 pedra'], ['+2', '100%', '1 pedra'], ['+3', '100%', '2 pedras'], ['+4', '90%', '6 pedras'], ['+5', '75%', '8 pedras'],
    ['+6', '60%', '10 pedras'], ['+7', '50%', '12 pedras'], ['+8', '40%', '16 pedras'], ['+9', '30%', '20 pedras'], ['+10', '25%', '24 pedras'],
    ['+11', '70%', '1 minério'], ['+12', '65%', '1 minério'], ['+13', '60%', '1 minério'], ['+14', '55%', '2 minérios'], ['+15', '55%', '2 minérios'],
    ['+16', '50%', '2 minérios'], ['+17', '50%', '3 minérios'], ['+18', '45%', '3 minérios'], ['+19', '45%', '4 minérios'], ['+20', '40%', '5 minérios'],
  ]],
  ['l', [
    'Até o +10, falhar gasta o material e a peça fica como está.',
    'Depois do +11, falhar faz a peça voltar um nível. A [[item-bencao_bruma]] segura, e gasta uma por tentativa.',
    'O ouro sobe com o nível da peça e com o nível da melhoria.',
  ]],
  ['h', 'Qual minério serve'],
  ['t', ['Minério', 'Serve em peça', 'De onde vem'], [
    ['[[item-minerio_comum]]', 'até o nível 37', 'Baú do Difícil e do Pesado das três primeiras masmorras'],
    ['[[item-minerio_nobre]]', 'até o nível 68', 'Palácio da Iara, Redemoinho do Saci, Cacimba da Botija e Toca do Curupira'],
    ['[[item-minerio]]', 'até o nível 100', 'Salamanca, Forja do Sem-Pouso e Pedra da Alamoa'],
  ]],
  ['p', 'A [[guia-grupo|caça em grupo]] também solta minério e bênção, e tudo isso se compra no Mercado.'],
]},

pedras: { n: 'Pedras de Bruma', ic: 'unicos', r: 'Onde conseguir as pedras que a forja pede.', b: [
  ['t', ['De onde', 'Quantas'], [
    ['Contratos do quadro', '1, 2 ou 3 por contrato, e mais 4 ao fechar todos do dia'],
    ['Baú do fim da masmorra', '2 na profundidade 1, até 7 na 10, e mais 2 se terminar no tempo'],
    ['Patente da guilda', 'de 10 a 300, uma vez em cada patente'],
    ['[[guia-album|Álbum]]', 'cada marca paga mais que a anterior'],
    ['Missões da história', 'várias pagam pedra além do ouro'],
  ]],
  ['h', 'Também dão pedra'],
  ['l', ['[[evento-errante|Chefe errante]], [[evento-saqueador|Saqueador]] e [[evento-ancestral|Ancestral]].', '[[bicho-rei]], [[bicho-dragao]] e [[bicho-anhanga]].', '[[evento-gigante|Chefe gigante]] e [[evento-invasao|Invasão da Bruma]].', 'Desmanchar equipamento na forja.']],
]},

runas: { n: 'Runas e encantamento', ic: 'runas', r: 'O que cada runa faz e quantas precisa.', b: [
  ['p', 'Só a arma recebe runa. O encantamento vai do I ao V, nunca falha e a arma nunca quebra. A [[npc-ilma]] e a [[npc-taina]] fazem.'],
  ['t', ['Runa', 'O que faz', 'I', 'III', 'V'], [
    ['[[item-runa_fogo|Fogo]]', 'Queima por 3 segundos: parte do dano de novo a cada segundo', '6%', '10%', '15%'],
    ['[[item-runa_gelo|Gelo]]', 'Chance de deixar o inimigo lento por 2 segundos', '15%', '25%', '36%'],
    ['[[item-runa_raio|Raio]]', 'O golpe pula para até 2 inimigos perto, com parte do dano', '12%', '20%', '30%'],
    ['[[item-runa_veneno|Veneno]]', 'Por 5 segundos, e soma até 5 vezes: dano por segundo de cada dose', '1,6%', '2,6%', '3,8%'],
    ['[[item-runa_luz|Luz]]', 'Cura você com parte do dano que causa', '1,4%', '2,4%', '3,5%'],
    ['[[item-runa_sombra|Sombra]]', 'O golpe crítico causa mais dano', '20%', '40%', '65%'],
  ]],
  ['h', 'Quantas runas'],
  ['p', 'São 1, 2, 3, 5 e 8 runas do mesmo tipo: **19 para chegar ao V**. Trocar de tipo recomeça do I. Duas runas de um tipo viram uma de outro.'],
  ['h', 'De onde vêm'],
  ['l', [
    'Baú das masmorras: 1 a 4 runas, e mais 1 se terminar no tempo. Cada masmorra puxa dois tipos, com 30% de chance cada.',
    'Chefes fixos do mapa: 24,5%. Chefes errantes: 14%. Ancestrais: 2,8%.',
    'Missões da história: ao todo você ganha 21 runas.',
  ]],
  ['h', 'Qual escolher'],
  ['l', [
    '**Raio** para quem luta com vários ao mesmo tempo.',
    '**Veneno** e **Fogo** para chefe e bicho com muita vida.',
    '**Luz** para caçar sozinho sem gastar poção.',
    '**Sombra** para Ladino e Arqueiro, que acertam mais crítico.',
  ]],
]},

raridade: { n: 'Raridades e chances', ic: 'itens', r: 'A chance de cada cor, por lugar, como o Diário mostra.', b: [
  ['t', ['De onde', 'Comum', 'Incomum', 'Raro', 'Épico', 'Lendário'], [
    ['Monstro comum', '79%', '19,3%', '1,6%', '0,12%', 'não'],
    ['Ancestral, Saqueador e chefe errante', 'não', '97%', '2,8%', '0,25%', 'não'],
    ['Rei, Ignavar e Anhangá', 'não', '92,3%', '7%', '0,66%', '0,35%, só na primeira vez do dia'],
    ['Baú de masmorra', 'não', '90%', '8,8%', '0,65%', '0,5%'],
  ]],
  ['l', [
    'O mítico sai do baú de masmorra, com 0,05%.',
    'Terminar a masmorra dentro do tempo sobe o raro para 13,2% e o épico para 1,2%.',
    'Quanto mais fundo, mais lendário e mítico: na profundidade 10, o triplo.',
    'No Difícil e no Pesado as chances sobem. O portal mostra a tabela de cada um antes de entrar.',
    'No canal PvP nada cai comum, e raro, épico e lendário saem mais.',
  ]],
  ['nota', 'Luz dourada no chão é item lendário, não é único. Os [[unicos|únicos]] não saem de sorteio.'],
]},

linhagens: { n: 'Linhagens, elites e maré', ic: 'linhagem', r: 'As 15 linhagens e o que cada uma muda no monstro.', b: [
  ['p', 'Alguns monstros nascem com uma linhagem: ganham cor e um segundo nome, como Lobo Flamejante. Mais raro ainda é o **elite**, bem maior e com muito mais vida.'],
  ['l', [
    'Mascote só cai de monstro com linhagem. Veja as chances em [[mascotes]].',
    'O elite solta mais equipamento e mais filhotes.',
    'Clique no monstro: o poder da linhagem aparece embaixo do nome dele.',
  ]],
  ['h', 'Maré do dia'],
  ['p', 'Todo dia, à meia-noite, cada espécie muda as 3 linhagens que mais aparecem. Para ver a de hoje, abra o Diário, em Coleções, Álbum, e escolha o monstro.'],
  ['h', 'As 15 linhagens'],
  ['mesa', 'linhagens'],
]},

album: { n: 'Álbum e bestiário', ic: 'album', r: 'As recompensas por derrotar cada tipo de monstro.', b: [
  ['h', 'Bestiário'],
  ['p', 'Conta quantas vezes você derrotou cada espécie.'],
  ['t', ['Marca', 'Monstro comum', 'Chefe', 'O que dá'], [
    ['Primeira', '20', '1', 'Mostra o que ele solta'], ['Segunda', '150', '5', '5% mais dano nele'], ['Terceira', '600', '20', '12% mais dano nele e um título'],
  ]],
  ['h', 'Álbum'],
  ['p', 'Cada espécie tem 30 figurinhas: 15 linhagens, nas versões comum e elite. Basta derrotar uma vez. Os prêmios saem nestas quantidades:'],
  ['t', ['Figurinhas', 'Pedras de Bruma'], [['10', '3'], ['40', '5'], ['100', '10'], ['200', '16'], ['350', '24'], ['550', '35'], ['840', '60'], ['1.080', '75']]],
  ['h', 'Como encher mais rápido'],
  ['ol', [
    'Abra a maré do dia no Álbum e veja quais linhagens faltam no monstro que está em alta.',
    'Cace na mão as espécies que você derruba rápido e que têm muita gente nascendo, como [[bicho-lobo]], [[bicho-aranha]] e [[bicho-esqueleto]].',
    'Elite conta separado. Se você aguenta, não deixe a automática pular elites.',
  ]],
]},

fabricar: { n: 'Fabricar peças com troféus', ic: 'forja', r: 'Como fazer a peça de linhagem que você quer.', b: [
  ['p', 'Na forja, a aba de fabricar deixa escolher o tipo da peça, a linhagem e o nível. Ela pede três coisas além de ouro: material de [[evento-gigante|chefe gigante]], troféu de masmorra e Pedras de Bruma.'],
  ['mesa', 'fabricar'],
  ['h', 'Qual gigante serve para cada linhagem'],
  ['mesa', 'gigantes'],
  ['l', [
    'Troféu vem do baú do fim da masmorra e também se vende no Mercado.',
    'O [[npc-belmiro]] troca 10 troféus de uma masmorra por 3 da masmorra seguinte. Só para cima.',
    'Se usar troféu preso à conta, a peça também fica presa.',
  ]],
]},

chas: { n: 'Chás, elixires e Cantil', ic: 'chas', r: 'Receitas do Botânico e do Alquimista e o que cada um dá.', b: [
  ['p', 'O elixir é mais forte que o chá e dura metade do tempo. O mesmo efeito não soma. Quem faz é o Mercador: [[guia-classes|Botânico ou Alquimista]].'],
  ['mesa', 'receitas'],
  ['h', 'Destilados'],
  ['p', 'Recuperam um pouco mais que a poção comum. Cada leva rende 5.'],
  ['mesa', 'destilados'],
  ['h', 'Cantil sem Fim'],
  ['p', 'Libera no nível 60. Guarda até 3 efeitos, dura 15 minutos e, quando acaba, já pode ser usado de novo. Dá para ter 5, e eles valem para todos os personagens da conta.'],
  ['p', 'Cada um custa **40 Gotas sem Fim**, 40 de cada chá, 10 de cada troféu de masmorra, 3 mil Pedras de Bruma e 75 milhões de ouro. A gota sai uma vez por dia para quem cumpre todos os contratos e abre o baú das 3 masmorras.'],
]},

contratos: { n: 'Contratos, guilda e patente', ic: 'guilda', r: 'O quadro do dia e o que cada patente dá.', b: [
  ['h', 'Contratos'],
  ['l', [
    'O quadro fica na praça de Pedraclara. Também há um no Porto Âmbar.',
    'São 5 ofertas e você pega 3 por dia. Trocam à meia-noite. Com a patente C, o quadro mostra 6.',
    'Fácil paga 1 pedra, médio paga 2 e difícil paga 3. Fechar todos dá mais 4.',
    'Pode pedir para derrotar uma espécie, juntar material, vencer um Ancestral, ajudar em chefe errante, terminar uma masmorra ou usar a forja.',
    'A caça automática conta para os contratos.',
  ]],
  ['h', 'Patente'],
  ['p', 'A Guilda dos Aventureiros fica ao lado da praça de Pedraclara. Monstro do seu nível vale 1 ponto, chefe e Ancestral valem 25 e contrato vale 150. Entregar 10 materiais dá 15 pontos, até 150 por dia.'],
  ['t', ['Patente', 'Pontos', 'Contratos', 'Pedras', 'O que libera'], [
    ['E', '400', '1', '10', 'Moldura em volta do nome'], ['D', '2.000', '5', '20', '5% de desconto nas lojas'], ['C', '6.000', '15', '40', '6 ofertas no quadro e 10 espaços no armazém'],
    ['B', '15.000', '35', '80', 'Capa da guilda'], ['A', '35.000', '70', '150', 'Montaria da guilda'], ['S', '80.000', '120', '300', 'Manto e letra dourada no nome'],
  ]],
]},

grupo: { n: 'Caça em grupo', ic: 'grupo', r: 'Três lugares para 3 ou 4 pessoas, com minério, bênção e bolsa de ouro.', b: [
  ['p', 'Fica dentro de três portais de masmorra, na aba “Caça em grupo”. Os monstros acompanham o maior nível do grupo.'],
  ['mesa', 'grupo'],
  ['h', 'Regras'],
  ['l', ['São 3 ou 4 pessoas do grupo perto do portal.', 'O monstro só cai se todo mundo estiver batendo nele junto.', 'A caça automática não funciona lá dentro.', 'Cada monstro volta em 2 minutos e meio.']],
  ['h', 'O que cai'],
  ['t', ['Item', 'Chance por monstro'], [['Minério da masmorra', '1,5%'], ['[[item-bencao_bruma]]', '0,3%'], ['Bolsa de 10 mil de ouro', '1%'], ['Bolsa de 100 mil de ouro', '0,1%'], ['Bolsa de 500 mil de ouro', '0,01%']]],
  ['p', 'Quem leva é sorteado entre quem lutou. A bolsa pode ser aberta ou vendida no Mercado.'],
]},

pvp: { n: 'Canal PvP', ic: 'pvp', r: 'O que muda no canal em que uma pessoa pode atacar a outra.', b: [
  ['l', [
    'Nada cai comum, e raro, épico e lendário saem mais que nos outros canais.',
    'Fora da cidade, qualquer pessoa pode atacar você.',
    'Cair para outra pessoa não tira nada. Cair para monstro tira XP, como sempre.',
    'Quem começa uma briga só entra na cidade depois de 5 segundos sem bater.',
    'Na briga, poção cura menos e não dá para montar.',
    'A caça automática não funciona.',
  ]],
  ['p', 'O [[evento-boi]] só aparece aqui.'],
]},

ascensao: { n: 'Ascensão', ic: 'nivel', r: 'O que fazer depois do nível 100.', b: [
  ['p', 'No nível 100, a [[npc-ceci]], na Clareira do Alvorecer, deixa você voltar ao nível 1 e ganhar **100 pontos de atributo para sempre**. Dá para fazer até 5 vezes.'],
  ['l', ['A primeira ascensão e a quinta dão títulos.', 'Guarde equipamento de todos os níveis no armazém antes: a subida fica muito mais rápida.']],
]},
};

// ---------- EVENTOS ----------
window.EVENTOS = [
{ id: 'errante', n: 'Chefes errantes', ic: 'errante', quando: 'Um a cada 15 minutos', b: [
  ['p', 'São nove, cada um no seu lugar. O Diário mostra qual está no mapa, por quanto tempo ele fica e qual é o próximo.'],
  ['mesa', 'errantes'],
  ['p', 'Quem ajuda ganha Pedras de Bruma e um equipamento incomum ou melhor. Não precisa dar o último golpe.'],
]},
{ id: 'invasao', n: 'Invasão da Bruma', ic: 'invasao', quando: 'Horário marcado no Diário', b: [
  ['p', 'Cinco ondas atacam o portão sul de Pedraclara, e no fim vem um chefe. Todo mundo luta junto, e a força delas é a do seu nível.'],
  ['t', ['Sua ajuda', 'Nome', 'Prêmio'], [['2.000', 'Ajudou', 'garantido'], ['10.000', 'Defendeu', 'maior'], ['20.000', 'Herói da Muralha', 'o máximo']]],
  ['l', ['Quem ajuda a vencer ganha ouro, Pedras de Bruma, XP e pontos de passe.', 'Vencer dá 10% de desconto nas lojas até a próxima invasão.', 'Se ninguém segurar o portão, a loja da Brena fecha por um tempo.', 'Quem cai na invasão não perde XP.']],
]},
{ id: 'gigante', n: 'Chefes gigantes', ic: 'gigante', quando: 'Horário marcado no Diário', b: [
  ['p', 'Todos os canais lutam contra o mesmo gigante, com a força dele no seu nível. Quem ajuda ganha pedras, material do gigante e um equipamento raro ou melhor.'],
  ['mesa', 'gigantes'],
  ['l', ['Quem mais ajuda tem o dobro da chance de item bom.', 'A viagem até ele é de graça enquanto a luta durar.', 'Chegue no começo: o aviso na tela mostra até que horas ele fica.']],
]},
{ id: 'corrompido', n: 'Ignavar Corrompido e Krampus', ic: 'pista', quando: 'Só quando são marcados', b: [
  ['p', 'O [[bicho-corrompido]] aparece na cratera da Terra de Cinza. O [[bicho-krampus]] é do Natal e aparece ao sul de Pedraclara. Os dois acompanham o seu nível.'],
  ['p', 'Não há data fixa para nenhum. Quando são marcados, aparecem na lista de eventos do Diário.'],
]},
{ id: 'boi', n: 'Boi da Cara Preta', ic: 'pvp', quando: 'No canal PvP, com aviso 10 minutos antes', b: [
  ['p', 'O Diário mostra a hora do próximo. A força é a do seu nível, mas ali qualquer pessoa pode atacar você.'],
  ['l', ['Quem mais ajudar leva uma peça rara ou melhor.', 'Quem derruba alguém perto do boi fica com metade da parte dessa pessoa.', 'Bata, cure ou proteja alguém para ganhar o prêmio.']],
]},
{ id: 'bau', n: 'Baú da Bruma', ic: 'bau', quando: 'Mais ou menos de hora em hora, do nível 20 para cima', b: [
  ['p', 'Um baú aparece no mapa e abre uma área em que as pessoas podem se atacar. Quem fica mais tempo na roda dourada leva o prêmio. A caça automática não funciona ali.'],
  ['l', ['Quem luta na área só sai depois de 10 segundos sem lutar.', 'Cair ali não tira nada, e você volta perto.', 'O seu grupo e o seu clã não podem atacar você.']],
]},
{ id: 'saqueador', n: 'Saqueador', ic: 'busca', quando: 'Aparece perto de quem está caçando', b: [
  ['p', 'Ele foge com o ouro. Derrube antes que suma: sempre larga Pedras de Bruma e, em 21% das vezes, um equipamento incomum ou melhor.'],
  ['l', ['Guarde as habilidades fortes para ele.', 'Não corra atrás em linha reta se tiver muito bicho no caminho.']],
]},
{ id: 'ancestral', n: 'Ancestrais', ic: 'estrelas', quando: 'De vez em quando, no lugar de um monstro comum', b: [
  ['p', 'É um monstro comum bem maior e brilhando, com muito mais vida e XP. Solta Pedras de Bruma, uma peça incomum ou melhor e, em 2,8% das vezes, uma runa.'],
]},
{ id: 'bando', n: 'Líder do bando', ic: 'grupo', quando: 'Quando você derrota muitos da mesma espécie', b: [
  ['p', 'Depois de muitos abates seguidos da mesma espécie, um líder vem vingar os outros e chama ajudantes. Ele tem mais vida e dá bem mais XP.'],
]},
{ id: 'encontros', n: 'Encontros na estrada', ic: 'carroca', quando: 'Aparecem perto de quem está fora da cidade', b: [
  ['t', ['Encontro', 'O que fazer'], [
    ['Carroça quebrada', 'Segure os monstros enquanto o carroceiro troca a roda.'],
    ['Gente perdida', 'Fale e leve a pessoa até a cidade, sem correr na frente dela.'],
    ['Ninho', 'Quebre os ovos antes que choquem.'],
    ['Pegadas', 'Siga o rastro e derrote quem está no fim.'],
    ['Obelisco apagado', 'Fique perto até acender, com monstros atacando. Dá viagem de graça entre obeliscos.'],
  ]],
  ['p', 'Há um limite de prêmios por dia, e o jogo avisa quando você recebe o último.'],
]},
];
