// Monta as três páginas: node montar.mjs
import fs from 'node:fs'
const base = 'https://sf2studio-site.pages.dev', gh = 'https://github.com/DaSilvaMoreno', email = 'theusmoreno.mmds2@gmail.com'
const apps = [['sf2', 'SF2 Studio', 'index.html', '/'], ['trakvion', 'Trakvion', 'trakvion.html', '/trakvion'], ['pedaleira', 'Pedaleira', 'pedaleira.html', '/pedaleira']]
const foto = (src, alt, w = 1600, h = 900) => `<button class="foto" type="button" aria-label="Ampliar foto"><img src="img/${src}.webp" alt="${alt}" width="${w}" height="${h}" loading="lazy"></button>`
const recurso = (f, t, p, itens, i) => `<div class="recurso${i % 2 ? ' vira' : ''}">${f}<div class="txt"><h3>${t}</h3><p>${p}</p><ul>${itens.map(x => `<li>${x}</li>`).join('')}</ul></div></div>`
const recursos = l => l.map((r, i) => recurso(...r, i)).join('\n')
const linha = (nome, req, acao) => `<div class="linha"><div><strong>${nome}</strong><span>${req}</span></div>${acao}</div>`
const faq = l => `<section class="faixa" id="perguntas"><div class="perguntas"><h2>Perguntas</h2><div>${l.map(([q, r]) => `<details><summary>${q}</summary><p>${r}</p></details>`).join('')}</div></div></section>`

const servidor = process.env.SUGESTOES || 'https://sugestoes-apps.aulascommatheus.workers.dev/enviar'
const sugestoes = ([id, nome], f = id === 'pedaleira') => `<section class="faixa cor" id="sugestoes"><div class="baixar"><div><h2>Mande sua sugestão</h2><p class="nota">Eu leio todas as mensagens. As sugestões que fizerem sentido para ${f ? "a" : "o"} ${nome} serão analisadas e podem entrar nas próximas versões.</p></div>
<form class="sugerir" data-app="${id}" data-servidor="${servidor}">
<label for="sg-texto">O que você gostaria de ver ${f ? "na" : "no"} ${nome}?</label><textarea id="sg-texto" rows="6" minlength="5" maxlength="1000" required></textarea>
<label for="sg-contato">Seu @ ou e-mail (opcional)</label><input id="sg-contato" maxlength="120" autocomplete="email" aria-describedby="sg-nota"><p class="nota" id="sg-nota">Só para eu responder você, se precisar. Não aparece no site.</p>
<input class="isca" name="site" tabindex="-1" autocomplete="off" aria-hidden="true">
<button class="bt cheio" type="submit">Enviar sugestão</button><p class="retorno" role="status"></p>
<noscript><p>Para enviar por aqui, ative o JavaScript. Ou escreva para ${email}.</p></noscript></form></div></section>`

function pagina({ id, titulo, desc, icone, capa, secoes, corpo, script = '', rodape = '' }) {
  const app = apps.find(a => a[0] === id)
  fs.writeFileSync(app[2], `<!doctype html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${titulo}</title>
<meta name="description" content="${desc}">
<meta property="og:title" content="${titulo}">
<meta property="og:description" content="${desc}">
<meta property="og:image" content="${base}/img/${capa}">
<meta property="og:url" content="${base}${app[3]}">
<meta property="og:type" content="website">
<link rel="canonical" href="${base}${app[3]}">
<link rel="icon" type="image/png" href="img/${icone}">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Sofia+Sans+Condensed:wght@800&family=Sofia+Sans:wght@400;600;700&display=swap">
<link rel="stylesheet" href="site.css">
</head>
<body class="${id}">
<header class="topo"><div>
<nav class="apps" aria-label="Programas">${apps.map(a => `<a href="${a[2]}"${a[0] === id ? ' aria-current="page"' : ''}>${a[1]}</a>`).join('')}</nav>
<nav class="secoes" aria-label="Nesta página">${secoes.map(([h, t]) => `<a href="#${h}">${t}</a>`).join('')}</nav>
</div></header>
<main>
${corpo}
${sugestoes(app)}
</main>
<footer><div><span>© 2026 ${app[1]}</span><span>Contato: <a href="mailto:${email}">${email}</a></span><a href="${gh}">Projetos no GitHub</a>${rodape}</div></footer>
<script src="site.js"></script>${script}
</body>
</html>
`)
}

// ---------------- SF2 Studio ----------------
pagina({
  id: 'sf2', titulo: 'SF2 Studio Workstation: teclado ao vivo no computador', icone: 'icone.png', capa: 'sf2/sf2.webp',
  desc: 'Workstation para teclado ao vivo no Windows e no Android, grátis e de código aberto: timbres SF2 em camadas, pads, sintetizador de leads, efeitos e cenas. Programa próprio, VST3 e AU.',
  secoes: [['recursos', 'Recursos'], ['perguntas', 'Perguntas'], ['sugestoes', 'Sugestões'], ['baixar', 'Baixar']],
  corpo: `<section class="abre">
<div class="texto"><h1>Seu teclado ao vivo no computador</h1>
<div><p>Piano, cordas, pads, leads e bateria numa tela feita para o palco. Funciona sozinho ou como plugin no seu DAW.</p>
<div class="acoes"><a class="bt cheio" href="#baixar">Baixar grátis</a><a class="bt" href="${gh}/sf2studio-app">Ver o código</a></div></div></div>
<div class="palco"><p class="dica">Toque nas teclas e veja as frequências. É uma demonstração do navegador, o som do programa é outro.</p>
<canvas id="raios" aria-hidden="true"></canvas><div class="teclas" id="teclas" role="group" aria-label="Teclado de demonstração"></div></div>
</section>
<section class="faixa noite" id="recursos"><div>
<h2>Uma tela para cada parte do show</h2>
<p class="intro">Monte o som em casa, salve em cenas e troque de música com um toque.</p>
${recursos([
  [foto('sf2/sf2', 'Mesa de som do SF2 Studio com um layer de piano, um lead e o Master', 1440, 778), 'Junte timbres em camadas', 'Cada timbre SF2 vira um canal de mesa, com fader, pan, oitava e transposição.', ['Escolha em que parte do teclado cada um toca', 'GeneralUser GS já incluído, ou abra seus próprios arquivos .sf2', 'Mudo e solo por layer, controlados também por MIDI']],
  [foto('sf2/eq', 'Equalizador de 8 bandas com o espectro ao vivo de um piano', 1280, 760), 'Equalize vendo o som', 'Um equalizador de 8 bandas em cada layer, com as frequências se mexendo ao vivo atrás da curva.', ['Arraste os pontos direto no gráfico', 'O espectro mostra o som depois do ajuste', 'Disponível na próxima versão']],
  [foto('sf2/pads', 'Pad Machine com 12 tons e 8 pads de bateria', 1440, 778), 'Pads por tom e bateria', 'Doze tons de pad contínuo com troca suave, e oito pads de bateria na mesma tela.', ['Sete kits de bateria incluídos', 'Dispare pelo mouse ou pelo teclado MIDI', 'Use seus próprios arquivos de áudio']],
  [foto('sf2/leads', 'Sintetizador de leads com osciladores, filtro e envelopes', 1440, 778), 'Um sintetizador de verdade para os solos', 'Três osciladores com wavetables, filtro, envelopes, modulação e efeitos.', ['Até três leads ao mesmo tempo', 'Presets prontos e os seus salvos', 'Importe formas de onda em WAV ou SF2']],
])}
</div></section>
<section class="faixa"><div><h2>Pronto para o palco</h2><div class="fatos">
<div><h3>USB ou Bluetooth</h3><p>Conecte o teclado pelo cabo ou por Bluetooth MIDI e ajuste a sensibilidade do toque.</p></div>
<div><h3>Cenas e setlist</h3><p>Guarde o som inteiro de cada música e troque por botão, pedal ou Program Change.</p></div>
<div><h3>Pedais e controles</h3><p>Sustain, expressão e MIDI Learn: gire um botão do teclado e ele passa a comandar a tela.</p></div>
<div><h3>Sem internet</h3><p>Depois de instalado, funciona totalmente offline.</p></div>
</div></div></section>
<section class="faixa cor" id="baixar"><div class="baixar"><div><h2>Baixar grátis</h2><p class="nota">Versão 1.5.3, em teste e de código aberto. Encontrou um problema? Conte no GitHub.</p></div>
<div><div class="linhas">
${linha('Windows', 'Windows 10 ou 11, 64 bits. Programa e VST3. 42 MB', `<a class="bt cheio" href="${gh}/downloads#sf2-studio-workstation">Baixar no GitHub</a>`)}
${linha('Android', 'Android 8.0 ou mais novo. 49 MB', `<a class="bt cheio" href="${gh}/downloads#sf2-studio-workstation">Baixar no GitHub</a>`)}
${linha('Mac', 'Versão em teste. macOS 11 ou mais novo, Intel e Apple Silicon. Programa, VST3 e AU. 133 MB', `<a class="bt cheio" href="${gh}/downloads#sf2-studio-workstation">Baixar no GitHub</a>`)}
${linha('iPhone', 'iOS 15 ou mais novo. Versão em teste, fora da App Store: instala pelo computador com o seu Apple ID. 40 MB', `<a class="bt cheio" href="${gh}/downloads#sf2-studio-workstation">Baixar no GitHub</a>`)}
</div></div></div></section>
${faq([
  ['Como instalo no Android?', 'Baixe o arquivo .apk no celular ou tablet e abra. O Android vai pedir permissão para instalar apps do navegador: libere e continue.'],
  ['Como instalo no Mac?', 'Feche o DAW, clique no arquivo .pkg com o botão direito e escolha Abrir. No macOS 15 ou mais novo, tente abrir e depois vá em Ajustes do Sistema, Privacidade e Segurança, Abrir Mesmo Assim. Em Personalizar, você escolhe entre o programa, o VST3 e o AU.'],
  ['Como instalo no iPhone?', 'Ele não está na App Store. No computador, instale o <a href="https://sideloadly.io">Sideloadly</a>, ligue o iPhone no cabo, arraste o arquivo .ipa, coloque o seu Apple ID e clique em Start. Depois, no iPhone, vá em Ajustes, Geral, VPN e Gerenciamento de Dispositivo e toque em Confiar. Se ele pedir, ligue o Modo de Desenvolvedor em Ajustes, Privacidade e Segurança. Com Apple ID gratuito, é preciso instalar de novo a cada 7 dias.'],
  ['Tem manual?', 'Sim, dentro do app: toque no botão ? da barra lateral, escolha um assunto e o app mostra cada parte na tela. Está em português, inglês e espanhol, no Windows e no Android a partir da 1.5.4 e no iPhone.'],
  ['Funciona em quais DAWs?', 'Como VST3: REAPER, Ableton Live 11 ou mais novo, FL Studio, Cubase, Studio One, Bitwig e outros. No Mac também como AU, no Logic Pro e no GarageBand. E há o programa próprio, sem DAW nenhum.'],
  ['Como conecto um teclado Bluetooth?', 'No programa: Opções, Teclado MIDI, Bluetooth, buscar e conectar. No plugin dentro do DAW, conecte pelo sistema e escolha o teclado como entrada MIDI da trilha.'],
  ['O Windows ou o Mac avisa que o programa é desconhecido. E agora?', 'No Windows, clique em Mais informações e depois em Executar assim mesmo. No Mac, clique com o botão direito no arquivo e escolha Abrir.'],
])}`,
  rodape: '<a href="https://docs.google.com/document/d/e/2PACX-1vSKjKso35f7FE-5UIubAALPqOLhEGayOTr3IAtdjqeA3BzhM5tmn2qZ8tKUQCo55UnMN2VD4hKN1FM0/pub">Política de privacidade</a>',
  script: '<script src="teclado.js"></script>',
})

// ---------------- Trakvion ----------------
const mac = 'macOS 11 ou mais novo (13.4 para a IA)'
pagina({
  id: 'trakvion', titulo: 'Trakvion: playback multitrack para tocar ao vivo', icone: 'trakvion/icone.png', capa: 'trakvion/1-toque-ao-vivo.webp',
  desc: 'Click, guia e todas as faixas da música sincronizadas, com mixer, seções, setlist e pedal MIDI. Grátis e de código aberto.',
  secoes: [['recursos', 'Recursos'], ['perguntas', 'Perguntas'], ['sugestoes', 'Sugestões'], ['baixar', 'Baixar grátis']],
  corpo: `<section class="abre">
<div class="texto"><h1>A banda inteira tocando com você</h1>
<div><p>O Trakvion toca click, guia e todas as faixas da música em sincronia, no culto, no show ou no ensaio.</p>
<div class="acoes"><a class="bt cheio" href="#baixar">Baixar grátis</a><a class="bt" href="${gh}/trakvion-app">Ver o código</a></div></div></div>
<p class="dica dica-t" id="aviso">Mexa no painel: toque numa seção para saltar, suba os faders, use solo e mudo. É uma demonstração sem som.</p>
<div class="app" role="group" aria-label="Demonstração do painel do Trakvion">
<div class="transp"><div class="bpm"><b>72</b><small>4/4</small></div><button type="button" id="menos" aria-label="Baixar o tom">−</button><div><b id="tom">+2</b><small>Tom</small></div><button type="button" id="mais" aria-label="Subir o tom">+</button><div class="tempo"><b id="tempo">0:21,8</b><small><span id="parte">Verso 1</span> / 3:20,0</small></div>
<button type="button" class="gr" id="volta" aria-label="Voltar ao início"><svg viewBox="0 0 24 24" fill="#ee7036"><path d="M5 5h3v14H5zM19 5v14L9 12z"/></svg></button><button type="button" class="gr" id="toca" aria-label="Pausar"><svg viewBox="0 0 24 24" fill="#fff"><path/></svg></button><button type="button" class="gr fade" id="fade" aria-label="Fade de saída"><svg viewBox="0 0 24 24" fill="#e8c12e"><path d="M4 5v14h16z"/></svg></button></div>
<div class="set"><span><i style="background:radial-gradient(circle at 64% 10%,#ffc861 0 26%,transparent 27%),linear-gradient(120deg,#f0764a,#d63f62 60%,#7c3a6a)"></i>Faróis de Setembro</span><span><i style="background:radial-gradient(circle at 50% -20%,transparent 0 52%,#a9d8e8 53% 56%,transparent 57%),linear-gradient(160deg,#17608f,#2c8fae)"></i>Ponte de Vidro</span><span><i style="background:linear-gradient(#27403a,#42602c)"></i>Céu de Lona</span></div>
<div class="onda" id="onda"><canvas aria-hidden="true"></canvas><div id="agulha"></div></div>
<div class="mesa" id="mesa"></div></div>
</section>
<section class="faixa noite" id="recursos"><div>
<h2>Do ensaio ao último refrão</h2>
<p class="intro">Tudo numa tela só, sem depender de internet.</p>
${recursos([
  [foto('trakvion/3-secoes', 'Seções da música marcadas na forma de onda'), 'O refrão pediu mais uma? Repita', 'Marque as partes da música e salte entre elas sem perder o tempo.', ['Loop em qualquer parte, com saída na hora certa', 'A voz guia é lida pelo app, que sugere as partes', 'A IA encontra BPM, compasso e estrutura no próprio aparelho']],
  [foto('trakvion/2-mixer', 'Mixer com volume, pan, mudo e solo por faixa'), 'Uma mesa para cada faixa', 'Volume, pan, mudo e solo, com medidores e grupos para mexer em várias faixas juntas.', ['Mude o tom de −6 a +6 semitons sem mudar o andamento', 'Click e guia ficam fora da mudança de tom', 'Fade no Master para encerrar']],
  [foto('trakvion/4-setlist', 'Setlist com três músicas'), 'A noite toda na ordem', 'Monte a setlist e deixe a próxima música pronta para entrar.', ['Passagem automática, com crossfade se quiser', 'Metrônomo com click ou contagem falada', 'Abre WAV, MP3, FLAC, OGG, M4A e AAC']],
  [foto('trakvion/8-modo-dividido', 'Configuração de saída dividida entre click e música'), 'Click no fone, música na mesa', 'O modo dividido manda click e guia para um lado e a música para o outro.', ['Escolha a placa de áudio USB', 'Teste cada saída antes de começar']],
  [foto('trakvion/7-pedal-midi', 'Configuração do pedal MIDI'), 'Comande com o pé', 'Um pedal MIDI, por cabo ou Bluetooth, controla tudo sem tirar as mãos do instrumento.', ['Tocar, pausar e trocar de música', 'Saltar de parte e mudar o tom']],
])}
</div></section>
<section class="faixa cor" id="baixar"><div class="baixar"><div><h2>Baixar grátis</h2><p class="nota">Versão 1.0.2 para Windows e Android e 1.0.1 para Mac, de código aberto. Na primeira vez no Mac, clique com o botão direito no app e escolha Abrir.</p></div>
<div><div class="linhas">
${linha('Mac com Apple Silicon', `M1 ou mais novo. ${mac}. 254 MB`, `<a class="bt cheio" href="${gh}/downloads#trakvion">Baixar no GitHub</a>`)}
${linha('Mac com Intel', `Versão em teste. ${mac}. 257 MB`, `<a class="bt cheio" href="${gh}/downloads#trakvion">Baixar no GitHub</a>`)}
${linha('Windows', 'Versão em teste. Windows 10 ou 11, 64 bits. 257 MB', `<a class="bt cheio" href="${gh}/downloads#trakvion">Baixar no GitHub</a>`)}
${linha('Android', 'Versão em teste. Android 8.0 ou mais novo. 287 MB', `<a class="bt cheio" href="${gh}/downloads#trakvion">Baixar no GitHub</a>`)}
</div></div></div></section>
${faq([
  ['Como instalo no Android?', 'Baixe o arquivo .apk no celular ou tablet e abra. O Android vai pedir permissão para instalar apps do navegador: libere e continue.'],
  ['O Windows avisa que o programa é desconhecido. E agora?', 'Clique em Mais informações e depois em Executar assim mesmo.'],
  ['Tem manual?', 'Sim, dentro do app: toque no botão ? no canto de cima, escolha um assunto e o app mostra cada parte na tela, com uma música de exemplo. Está no Windows e no Android a partir da 1.0.2. No Mac ainda não tem.'],
  ['Precisa de internet?', 'Não. Tudo roda no próprio aparelho, inclusive a IA.'],
  ['O que a IA faz?', 'Separa a música em bateria, baixo, vozes e outros, e analisa BPM, compasso e partes. Você revisa antes de aplicar. No Mac, precisa do macOS 13.4 ou mais novo.'],
  ['Como funciona a leitura da voz guia?', 'Se a sua multitrack tem uma faixa que anuncia as partes, o Trakvion ouve essa faixa e sugere as seções. Você confere e aplica com um clique.'],
  ['Encontrei um problema. Onde aviso?', `Abra uma issue no <a href="${gh}/trakvion-app/issues">GitHub</a> ou escreva para o e-mail no fim da página.`],
])}`,
  script: '<script src="musica.js"></script>',
})

// ---------------- Pedaleira ----------------
const cats = ['Dinâmica', 'Drive', 'Filtro e EQ', 'Modulação', 'Tempo', 'Amplificadores', 'Afinação', 'Controle']
const ordem = [1, 5, 3, 4, 0, 2, 6, 7]
const pedais = fs.readFileSync('pedais.txt', 'utf8').trim().split(/\r?\n/).map(l => { const [id, c, nome, , d] = l.split('|'); return { id, c: +c, nome: id === 'univibe' ? 'Vibe' : nome, d } }).sort((a, b) => ordem.indexOf(a.c) - ordem.indexOf(b.c))
const frente = ['fuzz', 'overdrive', 'chorus', 'cuboguitarra', 'delay', 'shimmer', 'looper']
const nomeDe = id => pedais.find(p => p.id === id).nome
pagina({
  id: 'pedaleira', titulo: 'Pedaleira: efeitos para guitarra, baixo e violão', icone: 'pedaleira/icone.png', capa: 'pedaleira/crunch.webp',
  desc: `${pedais.length} pedais, amplificadores, afinador, looper e bateria para guitarra, baixo e violão. Programa, VST3 e Android, grátis e de código aberto.`,
  secoes: [['recursos', 'Recursos'], ['pedais', 'Pedais'], ['perguntas', 'Perguntas'], ['sugestoes', 'Sugestões'], ['baixar', 'Baixar']],
  corpo: `<section class="abre">
<div class="texto"><h1>${pedais.length} pedais e um cabo só</h1>
<div><p>Uma pedaleira completa para guitarra, baixo e violão, no computador, no celular ou dentro do seu DAW. Grátis e de código aberto.</p>
<div class="acoes"><a class="bt cheio" href="#baixar">Baixar grátis</a><a class="bt" href="${gh}/pedaleira">Ver o código</a></div></div></div>
<div class="fila" role="group" aria-label="Pedais: clique para ligar e desligar">${frente.map(id => `<button type="button" aria-pressed="true" aria-label="${nomeDe(id)}"><img src="img/pedaleira/pedais/${id}.webp" alt="" width="300" height="442"></button>`).join('')}</div>
</section>
<section class="faixa noite" id="recursos"><div>
<h2>Monte do jeito que você monta no chão</h2>
<p class="intro">Os pedais ficam na case, ligados por cabos. Arraste para mudar a ordem e pise para ligar.</p>
${recursos([
  [foto('pedaleira/crunch', 'Case da pedaleira com gate, drive, amplificador, caixa, delay e reverb'), 'Mexa direto no pedal', 'Gire os knobs e acione as chaves no próprio desenho, como num pedal de verdade.', ['Até 16 pedais montados ao mesmo tempo', 'Amplificadores e caixas para guitarra, baixo e violão', 'Carregue seus próprios IRs de caixa']],
  [foto('pedaleira/foco', 'Modo foco com o overdrive aberto e os ajustes grandes'), 'Um pedal grande por vez', 'O modo foco mostra a cadeia em cima e o pedal escolhido com ajustes grandes, bom para o celular.', ['Passe de um pedal para outro com um toque', 'Cada controle pode ser ligado a um pedal MIDI']],
  [foto('pedaleira/presets', 'Tela de presets de guitarra em cartões'), 'Comece por um som pronto', 'Presets para guitarra, baixo e violão: limpo, crunch, metal, blues, funk, ambiente e outros.', ['Salve os seus e organize o repertório do show', 'Troque de preset pelo pedal MIDI', 'Envie e receba presets em arquivo']],
  [foto('pedaleira/afinador', 'Afinador com ponteiro'), 'Afine sem sair do app', 'Afinador com ponteiro e referência ajustável. A saída fica muda enquanto ele está aberto.', ['Metrônomo e bateria com 11 ritmos', 'Looper e gravação em WAV', 'Faixa de fundo mais lenta sem mudar o tom, para estudar']],
])}
</div></section>
<section class="faixa" id="pedais"><div>
<h2>Os ${pedais.length} pedais</h2>
<div class="filtros" id="filtros" role="group" aria-label="Filtrar pedais"><button type="button" data-c="" aria-pressed="true">Todos</button>${ordem.map(c => `<button type="button" data-c="${c}" aria-pressed="false">${cats[c]}</button>`).join('')}</div>
<ul class="pedais" id="lista">${pedais.map(p => `<li data-c="${p.c}"><img src="img/pedaleira/pedais/${p.id}.webp" alt="" width="300" height="442" loading="lazy"><b>${p.nome}</b><span>${p.d}</span></li>`).join('')}</ul>
</div></section>
<section class="faixa cor" id="baixar"><div class="baixar"><div><h2>Baixar grátis</h2><p class="nota">Versão 0.2.0 para Windows e Android, 0.1.0 para Mac e iPhone. Em teste e de código aberto. O app abre no mudo: comece com o volume baixo.</p></div>
<div><div class="linhas">
${linha('Mac', 'Intel ou Apple Silicon (M1 ou mais novo), macOS 12 ou mais novo. Versão em teste, sem plugin. 8 MB', `<a class="bt cheio" href="${gh}/downloads#pedaleira">Baixar no GitHub</a>`)}
${linha('Windows', 'Windows 10 ou 11, 64 bits. Programa e plugin VST3 no mesmo arquivo. 9 MB', `<a class="bt cheio" href="${gh}/downloads#pedaleira">Baixar no GitHub</a>`)}
${linha('Android', 'Android 8.0 ou mais novo, 64 bits, com interface de áudio USB. 17 MB', `<a class="bt cheio" href="${gh}/downloads#pedaleira">Baixar no GitHub</a>`)}
${linha('iPhone', 'iOS 15 ou mais novo. Versão em teste, fora da App Store: instala pelo computador com o seu Apple ID. 3 MB', `<a class="bt cheio" href="${gh}/downloads#pedaleira">Baixar no GitHub</a>`)}
</div></div></div></section>
${faq([
  ['Como instalo no Android?', 'Baixe o arquivo .apk no celular ou tablet e abra. O Android vai pedir permissão para instalar apps do navegador: libere e continue.'],
  ['Preciso de uma interface de áudio?', 'Sim, para ligar o instrumento com qualidade. No Windows, use o driver ASIO da interface, se ela tiver. No celular, use uma interface USB e fone de ouvido.'],
  ['Tem atraso no som?', 'Depende do aparelho e da interface. No computador, um driver ASIO costuma dar o menor atraso. No Android, ligue a opção USB direto em Config: o app conversa direto com a interface, sem passar pelo áudio do celular, e o atraso cai bastante. Testado com a Joyo Momix; funciona com interfaces USB Audio 1.0 em 48 kHz. Se a sua não for compatível, o app continua no modo normal.'],
  ['Abri o app e não sai som. O que faço?', 'O app abre no mudo, para proteger seus ouvidos. Comece com o volume baixo e clique em MUDO para liberar o som.'],
  ['Como instalo no Mac?', 'Abra o .dmg e arraste a Pedaleira para Aplicativos. Na primeira vez, clique com o botão direito no app e escolha Abrir. No macOS 15 ou mais novo, tente abrir e depois vá em Ajustes do Sistema, Privacidade e Segurança, Abrir Mesmo Assim. Permita o microfone: é a entrada do instrumento.'],
  ['Como instalo no iPhone?', 'Ela não está na App Store. No computador, instale o <a href="https://sideloadly.io">Sideloadly</a>, ligue o iPhone no cabo, arraste o arquivo .ipa, coloque o seu Apple ID e clique em Start. Depois, no iPhone, vá em Ajustes, Geral, VPN e Gerenciamento de Dispositivo e toque em Confiar. Se ele pedir, ligue o Modo de Desenvolvedor em Ajustes, Privacidade e Segurança. Com Apple ID gratuito, é preciso instalar de novo a cada 7 dias.'],
  ['Posso ajudar?', `Pode. Abra uma issue ou mande um pull request no <a href="${gh}/pedaleira">GitHub</a>.`],
])}`,
  script: '<script src="pedais.js"></script>',
})
