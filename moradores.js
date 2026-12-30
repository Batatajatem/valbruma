// Os dez moradores: falas anotadas em prints por quem joga.
// Para acrescentar uma fala, é só pôr mais uma linha na lista do morador.
//   reacoes:   [linha em itálico, fala]
//   falas:     fala comum, com _ no lugar do nome de alguém
//   assuntos:  [pergunta, resposta]   (null = ninguém anotou ainda)
//   especiais: [id de quem recebe, recado]
//   genericos: recado, com _ no lugar do nome
{
const D = [
{ id:'irene', nome:'Irene', papel:'Conta estrelas', lugar:'Chapada das Estrelas', obelisco:'Degrau da Chapada', cor:'#9fabf5', miolo:'#f0f2ff', larg:46,
  resumo:'Conta as estrelas da chapada. Perdeu a conta uma única vez, quando a irmã gritou que o jantar estava pronto.',
  reacoes:[],
  falas:[
    'Oito mil duzentos e seis. Não respire. Oito mil duzentos e sete.',
    'Você trouxe uma lanterna? Apague. Pronto, voltaram trinta.',
  ],
  assuntos:[
    ['Vai contar todas?','Alguém tem que saber se falta alguma. E falta. Eu quero descobrir qual.'],
    ['É verdade que elas caem aqui?','Caem quando se esquecem de que estão no céu. Eu recolho e anoto o horário, para a família.'],
    ['Não se sente só?','Toda noite, às seis, o chão treme um pouquinho. É o Bento, tocando um sino debaixo da água. É uma companhia pontual.'],
    ['Já perdeu a conta alguma vez?','Uma. Faltavam onze. Me chamaram para jantar. Aos berros. Sopa de batata.'],
    ['A Olga ainda faz a sopa.','No mesmo horário? Que teimosa. Você provou? Continua sem sal? Não me conte. Conte.'],
  ],
  especiais:[
    ['olga','Para a Olga: eu estava em cento e nove mil, quatrocentos e doze. Ela sabe por que é importante.'],
    ['bento','Para o Bento: ontem foram sete toques, e não seis. A estrela tremeu a mais. Está tudo bem por aí?'],
  ],
  genericos:[
    'Para _: tem uma nova, baixa, perto do morro. Ainda não dei nome. Aceito sugestão.',
    'Diga a _ para olhar para cima às nove. Não vai acontecer nada. É que eu também vou estar olhando.',
  ] },
{ id:'olga', nome:'Olga', papel:'Mede a neve', lugar:'Picos de Geada', obelisco:'Passo da Geada', cor:'#8fd6f2', miolo:'#ebf8fe', larg:45,
  resumo:'Mede a neve dos picos com uma régua que comprou do Abel. Faz dezenove anos que a irmã não fala com ela.',
  reacoes:[
    ['A neve em volta de você derreteu, num círculo perfeito.','Um metro e dez de diâmetro. Isso não está em nenhuma tabela.'],
  ],
  falas:[
    'Quarenta e um. Não fale, que eu perco a conta. Quarenta e dois. Pronto, bom dia.',
    'Feche a porta. Eu sei que não tem porta. Feche assim mesmo.',
    'Ela lembra do número? Dezenove anos, e lembra do número. Nunca mais eu chamo ninguém para jantar gritando. Vou pôr mais batata.',
  ],
  assuntos:[
    ['Por que medir a neve?','Porque todo mundo diz que antes nevava mais. Eu quero ter razão com número.'],
    ['Já nevou muito aqui?','No ano em que a Dama dançou, subiu até a janela do segundo andar. A casa tinha um andar.'],
    ['Vem alguém aqui em cima?','O Ramiro me escreve da cinza. Ele mede a fumaça, eu meço a neve. É a correspondência mais séria que eu tenho.'],
    ['Você falou de uma irmã.','A Irene conta estrelas. Um dia eu chamei para o jantar, e ela perdeu a conta. Faz dezenove anos que não fala comigo.'],
    ['O que tinha para o jantar?','Sopa de batata. Faço até hoje, no mesmo horário. Para uma pessoa só, sobra.'],
  ],
  especiais:[
    ['ramiro','Ao Ramiro: a neve veio cinza na terça. Ele que explique, porque eu não vou.'],
    ['irene','Para a Irene: pergunte em que número ela estava. Eu anoto, e ela continua de lá.'],
  ],
  genericos:[
    'Para _, com exatidão: quarenta e dois centímetros. Não arredonde no caminho.',
    'Diga a _ que os números continuam certos. Quem errou foi o tempo.',
  ] },
{ id:'ramiro', nome:'Ramiro', papel:'Vigia da cratera', lugar:'Terra de Cinza', obelisco:'Portão de Cinza', cor:'#f3745d', miolo:'#fff0ec', larg:50,
  resumo:'Filho do Tião. Trocou o forno do pai pela cratera e passa o dia contando a respiração do dragão.',
  reacoes:[],
  falas:[
    'Trouxe pão? Não tem problema. Da próxima.',
    'Sete minutos e vinte entre um ronco e outro. Está sonhando com alguma coisa.',
    'Pode chegar. Pise na cinza, que a brasa é por baixo. Não, por baixo de você não.',
    'Psiu. Ele virou de lado.',
  ],
  assuntos:[
    ['Você vigia o dragão?','Eu conto o tempo da respiração dele. Se passar de oito minutos, eu grito. Se passar de dez, não vai adiantar.'],
    ['Por que veio para cá?','Fui criado do lado de um forno. Um dia vi este aqui, do tamanho de uma montanha, e quis saber quem tomava conta.'],
    ['Com quem você conversa?','A dona Olga me manda cartas com a altura da neve. Só isso, a altura. São as melhores cartas que eu recebo.'],
    ['Seu pai sabe que está aqui?','Ele faz carvão no bosque. Quando eu saí, disse "hum". Estou há quatro anos pensando no que quis dizer.'],
    ['E se ele acordar?','Aí alguém precisa ter visto. Meu pai diz que fogo sem ninguém olhando é que é perigoso.'],
  ],
  especiais:[
    ['tiao','Para o meu pai: diga que aqui também cheira a lenha, quando venta do lado certo. E que eu como, sim.'],
    ['olga','Para a dona Olga: terça eu espirrei em cima da fumaça. Peço desculpa pela neve.'],
  ],
  genericos:[
    'Fala para _ que eu estou bem. Pula a parte do capacete derretido.',
    'Para _: sete minutos e vinte. Quem entende, entende.',
  ] },
{ id:'tiao', nome:'Tião', papel:'Carvoeiro', lugar:'Bosque do Uivo', obelisco:'Clareira do Uivo', cor:'#f99a4d', miolo:'#fff3e7', larg:54,
  resumo:'Faz carvão no bosque, nove dias por fornada. O banco pequeno do filho continua no mesmo lugar.',
  reacoes:[
    ['A fumaça do forno, que subia reta, se deita na sua direção.','Hum. Isso ela não faz para qualquer um.'],
    ['Tião larga a pá.','Escutou? Os lobos pararam.'],
  ],
  falas:[
    'Ficou, sentou. Pega o banco.',
    'De _? Hum. Fala.',
  ],
  assuntos:[
    ['Que trabalho é esse?','Carvão. Empilha, cobre de terra, acende por baixo e espera nove dias. Quem tem pressa faz cinza.'],
    ['Não tem medo dos lobos?','Eles têm medo da fumaça. Eu tenho medo do silêncio. A gente se acertou.'],
    ['Você fala com alguém?','O Zacarias compra carvão para o inverno. Mora na frente do cemitério, do lado de fora. Faz questão de dizer isso.'],
    ['Você corta as árvores?','Só a que caiu. Se não caiu nenhuma, eu espero. Uma vez esperei um ano.'],
    ['Para quem é o banco pequeno?','Era do menino. Foi ver o fogo da montanha e gostou mais daquele. Trabalha na cinza agora. Come mal, aposto.'],
  ],
  especiais:[
    ['rosa','Fala para a Rosa que eu bebi. Não falei em que dia.'],
    ['ramiro','Para o Ramiro. Diz que o banco está no mesmo lugar. E que eu não disse nada.'],
  ],
  genericos:[
    'Diz a _... Deixa. Diz que eu mandei um abraço. Não, diz que eu mandei carvão.',
    'Fala para _ que o saco fica pronto em nove dias.',
  ] },
{ id:'rosa', nome:'Rosa', papel:'Benzedeira', lugar:'Campos do Moinho', obelisco:'Praça de Pedraclara', cor:'#f996ad', miolo:'#fff0f3', larg:50,
  resumo:'Benze com arruda do lado de fora da muralha. Guarda no cordão o anel do noivo que ficou tocando o sino.',
  reacoes:[
    ['Rosa cheira o ar e fecha a janela.','Tem coisa andando atrás de você. Não olhe. Ainda não é para olhar.'],
  ],
  falas:[
    'Você de novo. A panela já sabia, pus água para dois.',
    'Entra, que porta aberta é para entrar. Está com cara de quebranto.',
    'Se veio pedir reza, senta. Se veio pedir sal, acabou.',
    'Chegou na hora da arruda. Fica parado que já passa.',
    'Recado de _? Deixa eu sentar primeiro. Pronto, pode falar.',
  ],
  assuntos:[
    ['O que é uma benzedeira?','É quem tira de você o que os outros puseram. Uso arruda, água e paciência. A arruda eu planto.'],
    ['Por que mora aqui fora?','Dentro da muralha todo mundo quer ser curado antes de contar o que fez. Aqui a caminhada já vai soltando a língua.'],
    ['Quem mais mora por aqui?','No bosque tem o Tião, que faz carvão e quase não fala. Leve assunto, porque ele não tem.'],
    ['E esse anel no cordão?','É de noivado. Ele ficou para tocar o sino até todo mundo sair da cidade. Todo mundo saiu.'],
    ['Você ainda espera por ele?','Espero nada. Só não mudei de casa, para o caso de perguntarem onde moro.'],
  ],
  especiais:[
    ['tiao','Diga ao Tião que o chá para a tosse se bebe. Não é para jogar no fogo e cheirar.'],
    ['bento','Diga ao Bento que a rua continua com o mesmo nome. Só isso. Ele que entenda.'],
  ],
  genericos:[
    'Leve para _: três galhos de arruda atrás da porta, e o terceiro é o que resolve.',
    'Diga a _ que eu sonhei com água limpa. Quem deve sabe o que é.',
  ] },
{ id:'bento', nome:'Bento', papel:'Sineiro', lugar:'Cidade Afogada', obelisco:'Portão Alagado', cor:'#4fc7ba', miolo:'#e8f9f6', larg:52,
  resumo:'Toca o sino da cidade que afundou. Passou vinte anos procurando a Rosa nas casas.',
  reacoes:[
    ['A água da sala recua até a porta e fica esperando.','Ela só faz isso para deixar alguém passar.'],
    ['Lá no alto da torre, o sino bate uma vez. A corda está parada na mão de Bento.','Um toque é para chamar. Só não sei quem você chamou.'],
  ],
  falas:[ 'Bonito. Faz tempo que não me dão uma coisa seca.' ],
  assuntos:[
    ['Por que ainda toca o sino?','Porque me pediram para tocar até todo mundo sair. E toda noite eu escuto gente lá dentro, andando.'],
    ['Como a cidade afundou?','Devagar e com educação. Primeiro a praia, depois a feira, depois as escadas. Deu tempo de varrer.'],
    ['Você conhece alguém lá de cima?','A Irene, da chapada. Ela diz que, quando o sino toca, uma estrela treme. Deve ser gentileza dela.'],
    ['Por que não foi embora?','Eu ia, no último barco. Aí contei as cabeças, e faltava uma. Voltei para procurar. O barco tinha hora.'],
    ['A Rosa usa o anel num cordão.','Usa? Então ela saiu. Era ela que faltava na conta, sabe? Eu passei vinte anos procurando nas casas.'],
  ],
  especiais:[
    ['rosa','Para a Rosa: pergunte se a rua ainda tem o mesmo nome. Se tiver, diga que eu sei o caminho.'],
    ['zacarias','Ao Zacarias: agradeça pelas pedras. Às seis eu toco uma vez para cada uma.'],
  ],
  genericos:[
    'Diga a _ que às seis tem missa. Vir não precisa. É bom saber que sabem.',
    'Leve a _ o som. Não dá? Então leve o recado: ainda está tocando.',
  ] },
{ id:'zacarias', nome:'Zacarias', papel:'Coveiro', lugar:'Cemitério Velho', obelisco:'Ponte Velha', cor:'#c2bbd8', miolo:'#f6f4fa', larg:51,
  resumo:'Cuida do cemitério e mora do lado de fora dele. Gosta da Filó e não consegue dizer.',
  extra:['texto completo da fala sobre a tampa de pedra'],
  reacoes:[
    ['Zacarias tira o chapéu, bem devagar.','Não fui eu que falei o seu nome. E alguém falou.'],
  ],
  falas:[
    'Boa tarde. Aqui toda hora é boa tarde.',
    'Para mim? Geralmente quem ganha coisa aqui não agradece. Obrigado.',
    'Recado de _? Deixe eu tirar o chapéu.',
  ],
  assuntos:[
    ['Faz tempo que é coveiro?','Enterrei meu patrão, que tinha enterrado o dele. É uma profissão com futuro.'],
    ['Os mortos se levantam mesmo?','Levantam, dão uma volta e reclamam do vizinho. O trabalho dobrou, e o salário é o mesmo.'],
    ['E gente viva, conhece?','Tem a Filó, lá no brejo. Ela cata rã. Se for para aqueles lados, diga que eu estou bem de saúde. Assim, por acaso.'],
    ['De quem é a lápide sem nome?','De ninguém. Comprei na promoção. Com o tempo a gente se afeiçoa.'],
    ['Você gosta da Filó, não é?','Eu cavo buraco a vida inteira, e foi nesse que eu caí. Não conte. Quer dizer, se ela perguntar, conte.'],
  ],
  especiais:[
    ['filo','Para a Filó: diga que domingo eu lavo a camisa. Ela que faça o que quiser com essa informação.'],
    ['bento','Diga ao Bento que os dele eu também cuido. Pus uma pedra para cada um, mesmo sem ter quem pôr embaixo.'],
  ],
  genericos:[
    'Avise _ que aqui está tudo em paz. Na medida do possível.',
    'Diga a _ que eu perguntei se está comendo direito. É uma pergunta profissional.',
  ] },
{ id:'filo', nome:'Filó', papel:'Catadora de rã', lugar:'Pântano do Sussurro', obelisco:'Passarela do Brejo', cor:'#93d175', miolo:'#f0f9ea', larg:61,
  resumo:'Cata, limpa, frita e vende rã no brejo. Espera há tempos o Zacarias parar de travar.',
  reacoes:[
    ['Uma bolha enorme estoura do lado da tábua.','Ele respondeu. O brejo, criatura. Você perguntou alguma coisa sem querer.'],
  ],
  falas:[
    'Veio se perder ou já veio assim de casa?',
    'Rã grande é três, rã pequena é duas, e conversa é de graça.',
    'Pisa na tábua! Na tábua! Pronto, pisou fora. Agora o pé é do brejo.',
    'A camisa? Ele disse a camisa? Ai, meu Deus. Então é domingo. Segura este balde, que eu preciso sentar.',
  ],
  assuntos:[
    ['Você cata rã de verdade?','Cato, limpo, frito e vendo. Nos dias bons, ainda peço desculpa.'],
    ['Como consegue viver aqui?','O brejo só engole quem tem pressa. Eu saí de casa há trinta anos e ainda não cheguei na cerca.'],
    ['Tem notícia de alguém?','A Iolanda, do farol da ilha, compra rã salgada. Mulher séria. Nunca vi pagar atrasado nem rir.'],
    ['E os bruxos do brejo?','São meus vizinhos. Não devolvem panela. Fora isso, gente normal.'],
    ['O Zacarias mandou perguntar de você.','Mandou? O que ele disse? Com que cara? Ai, aquele homem fala com morto o dia inteiro e trava comigo.'],
  ],
  especiais:[
    ['zacarias','Para o Zacarias: que domingo tem rã frita e duas cadeiras. Uma está quebrada, e eu fico com ela.'],
    ['iolanda','Para a Iolanda: a rã vai salgada, a conta vai junto, e o marido dela eu não vi. Se vir, amarro.'],
  ],
  genericos:[
    'Grita para _ que a encomenda saltou do balde. Semana que vem tem mais.',
    'Conta a _ que eu estou ótima. Se perguntar, eu estou mais ou menos.',
  ] },
{ id:'iolanda', nome:'Iolanda', papel:'Faroleira', lugar:'Ilha do Naufrágio', obelisco:'Praia do Naufrágio', cor:'#ffd84d', miolo:'#fffae3', larg:49,
  resumo:'Cuida do farol há trinta e um anos. Acende até de dia, para o marido que foi buscar querosene.',
  reacoes:[
    ['Iolanda fecha o caderno sem terminar a linha.','Fale de frente para o mar, por favor. Eu preciso olhar enquanto escuto. Um navio apagou as luzes agora, lá fora. Para ouvir melhor.'],
    ['A luz do farol dá uma volta sozinha e para em você.','Ela não faz isso. Eu cuido dela há trinta e um anos, e ela não faz isso.'],
  ],
  falas:[],
  assuntos:[
    ['Há quanto tempo cuida do farol?','Trinta e um anos. Apagou uma vez, por quatro minutos. Não quero falar dos quatro minutos.'],
    ['O que houve com os navios?','Vieram depressa, de noite, e olhando para trás. Luz nenhuma ajuda quem olha para trás.'],
    ['Alguém ainda passa por aqui?','O Abel passou vendendo óleo de lampião. Era água com cheiro. Está nas dunas, perto do oásis, e me deve um galão.'],
    ['Mora sozinha?','Meu marido foi buscar querosene. O jantar está tampado.'],
    ['Por que acende também de dia?','Porque ele enxergava mal. E porque, se eu apagar, quer dizer que eu já sei.'],
  ],
  especiais:[
    ['filo','À Filó: as rãs estavam boas. Pode dizer que eu sorri. Ninguém vai conferir.'],
    ['abel','Ao Abel: um galão de óleo. De óleo. Se vier água outra vez, eu subo a duna.'],
  ],
  genericos:[
    'Informe _: a luz está em ordem. É o que precisa ser informado.',
    'Transmita a _ que eu recebi a última. E que a letra estava péssima.',
  ] },
{ id:'abel', nome:'Abel', papel:'Caixeiro-viajante', lugar:'Dunas de Sal', obelisco:'Oásis de Sal', cor:'#ebbb68', miolo:'#fef6e6', larg:60,
  resumo:'Vende de tudo no deserto e deve óleo para a Iolanda. Carrega um maço de cartas que nunca entregou.',
  reacoes:[
    ['Dentro da mala pequena, alguma coisa bate duas vezes.','Amostra, eu já falei. Só que ela nunca tinha respondido.'],
  ],
  falas:[
    'Compro, vendo, troco e, se apertar, corro.',
    'Não repare a mala, que ela já foi de um homem honesto.',
    'Freguesia! Tenho pente, agulha, fumo e saudade. A saudade está em promoção.',
  ],
  assuntos:[
    ['O que vende no meio do deserto?','Guarda-chuva. Comprei barato. Agora é esperar o mercado virar.'],
    ['Por que parou aqui?','O camelo parou. Eu só tive que concordar.'],
    ['Conhece bastante gente, então?','De nome e de dívida! Tem a Olga, lá em cima, no gelo. Vendi uma régua para ela. Ela mede neve. Com a minha régua!'],
    ['O que tem na mala pequena?','Amostra. É o que eu digo. Nela eu não vendo nada, e olha que eu já vendi o sapato do pé.'],
    ['E esse maço de cartas?','Foram me dando para entregar, e eu fui gastando o dinheiro do selo. Levo todas comigo. Um dia eu passo na rua certa.'],
  ],
  especiais:[
    ['olga','Para a Olga: aquela régua está dois dedos errada. Eu não durmo desde que descobri.'],
    ['iolanda','Para a dona Iolanda: o galão sai esta semana, e é óleo. Jure por mim, que eu já gastei os meus.'],
  ],
  genericos:[
    'Para _! Diga que chegou mercadoria. Não diga qual, que eu ainda não sei.',
    'Avise _ que eu pago na volta. A volta é um conceito amplo, mas avise.',
  ] },
];
// O que liga cada morador ao seguinte, na ordem da corda.
const LACOS = ['irmãs','trocam medidas','pai e filho','o chá da tosse','noivos','pedras e toques','paixão escondida','rã salgada','um galão de óleo'];
// ---------- DESENHOS DAS CAPAS ----------
const est = (x,y,r) => `M${x} ${y-r}l${r*.28} ${r*.72} ${r*.72} ${r*.28}-${r*.72} ${r*.28}-${r*.28} ${r*.72}-${r*.28}-${r*.72}-${r*.72}-${r*.28} ${r*.72}-${r*.28}z`;
const CHAO = '<path d="M-600 238h1500v90H-600z"/>';
const CENAS = {
  irene:`<path class="l" d="${est(52,120,17)}${est(108,58,10)}${est(196,36,14)}${est(262,92,20)}${est(150,104,7)}${est(24,60,8)}${est(238,150,8)}"/><path d="M-60 238v-26h70l12-34h64l12 34h96l10-22h56l12 22h90v30H-60z"/>${CHAO}`,
  olga:`<path d="M-60 238l84-116 46 62 44-74 62 84 34-44 60 78 40-40 60 50z"/><path class="l" d="M24 122l-22 30 14-3 9 11 10-10 10 3zM114 110l-20 34 13-4 9 12 10-12 11 3zM210 150l-16 21 11-2 7 8 9-8 8 2z"/><g class="l"><circle cx="46" cy="60" r="4"/><circle cx="104" cy="40" r="5"/><circle cx="176" cy="66" r="4"/><circle cx="238" cy="38" r="5"/><circle cx="268" cy="96" r="4"/><circle cx="148" cy="22" r="3"/></g>${CHAO}`,
  ramiro:`<path class="l" d="M140 118c-14-14-6-30 8-32-10-22 14-36 30-24 4-18 34-18 36 2 20-4 28 20 12 30 6 14-6 26-20 24z"/><path d="M24 238l98-124 18 10 20-8 22 10 20-10 88 122z"/><path class="l" d="M150 122l10 34-8 20 12 30-6 32h16l4-30-10-26 8-24-6-34z"/>${CHAO}`,
  tiao:`<path class="sl" d="M236 184c-8-24 12-32 0-54s-44-14-74-26-32-26-60-26"/><path d="M4 238l30-118 30 118zM44 238l24-86 24 86z"/><path d="M184 238a54 52 0 0 1 108 0z"/><path class="c" d="M226 238v-10a12 12 0 0 1 24 0v10z"/>${CHAO}`,
  rosa:`<circle class="l" cx="226" cy="74" r="30"/><path d="M6 238v-66l62-46 62 46v66z"/><path class="c" d="M54 238v-40h26v40z"/><path class="s" d="M246 240c2-40 0-66-5-92M246 214c-17-3-27-13-29-27M246 194c15-4 25-14 27-27M244 172c-13-3-21-12-23-23M242 156c11-3 19-11 21-21"/>${CHAO}`,
  bento:`<path class="sl" d="M-20 44q20-16 40 0t40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0M-10 68q20-16 40 0t40 0 40 0 40 0 40 0 40 0 40 0 40 0"/><path d="M196 238v-106h-8l50-40 50 40h-8v106zM4 238v-54h28v-18h32v18h24v54z"/><path class="c" d="M218 196v-30a20 20 0 0 1 40 0v30z"/><path d="M225 190q6-6 6-20a7 7 0 0 1 14 0q0 14 6 20z"/><g class="l"><circle cx="122" cy="150" r="6"/><circle cx="134" cy="126" r="4"/><circle cx="118" cy="108" r="3"/></g>${CHAO}`,
  zacarias:`<circle class="l" cx="70" cy="72" r="34"/><path d="M14 238v-50a22 22 0 0 1 44 0v50z"/><path d="M236 238v-66h-18v-15h18v-22h16v22h18v15h-18v66z"/><path class="s" d="M282 240c-4-50 2-82-6-118M278 170c-10-12-22-16-34-18M279 146c8-12 18-18 30-20M277 128c-8-14-14-20-24-26"/>${CHAO}`,
  filo:`<path class="s" d="M26 250c2-50 0-84 4-120M50 250c0-40 2-66-2-92M262 250c-2-50 2-90-2-126M284 250c0-40-2-70 4-96"/><path d="M22 96h16v44H22zM40 128h15v38H40zM252 90h16v44h-16zM281 122h15v38h-15z"/><path d="M196 240c-2-20 12-30 28-30s30 10 28 30z"/><circle cx="212" cy="210" r="8"/><circle cx="236" cy="210" r="8"/>${CHAO}<path class="l" d="M-600 236h1500v4H-600z"/>`,
  iolanda:`<path class="l" d="M236 96L-60 30v150z"/><path d="M212 238l12-120h26l12 120z"/><path class="c" d="M220 164h34l2 18h-38zM216 200h42l2 18h-46z"/><path d="M218 118V88h38v30zM212 88l25-24 25 24z"/><path class="l" d="M226 94h22v18h-22z"/><path d="M180 238c10-16 26-10 34-20 20 2 40-6 60 4s20 12 40 16z"/><path class="s" d="M-20 226q14-10 28 0t28 0 28 0 28 0 28 0"/>${CHAO}`,
  abel:`<circle class="l" cx="220" cy="82" r="38"/><path d="M-60 214c60-46 118-44 160-18s78 34 118 6 74-28 142-4v30H-60z"/><path d="M8 196l38-58 38 58z"/><path class="c" d="M38 196l8-26 9 26z"/><path class="s" d="M264 196c2-26-2-42 2-60"/><path d="M266 138c-18-12-34-6-40 8 14-6 26-4 40-6 14-2 26 2 36 10 0-16-18-26-36-12zM266 138c-10-18-24-22-36-16 14 2 24 8 36 16 6-14 18-22 32-18-6-10-26-6-32 18z"/>${CHAO}`,
};

window.MORADORES = { D, LACOS, CENAS };
}
