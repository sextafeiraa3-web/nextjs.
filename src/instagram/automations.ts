// Comment-to-DM rules. When a comment on one of your posts or Reels contains a
// rule's keyword, the commenter gets `message` as a private reply in their
// Instagram DMs (Inbox if they follow you, Requests otherwise).
//
// - keyword: matched as a whole word, ignoring case, accents and punctuation.
//   A keyword split in two ("gpt 6") also matches "GPT6". "TV" matches
//   "quero tv!" but not "atvd".
// - mediaIds: optional; limit the rule to specific posts or Reels.
// - publicReply: optional; also answer the comment publicly.
//
// Instagram allows one private reply per comment, within 7 days of it, and a
// message of up to 1000 characters.

export type Automation = {
  keyword: string;
  message: string;
  mediaIds?: string[];
  publicReply?: string;
};

const signature = "\n\nLino IA - Sua ideia. Nosso próximo projeto.";

export const automations: Automation[] = [
  {
    keyword: "GPT6",
    message:
      [
        "Oi! Aqui está o resumo do GPT-6 no ChatGPT:",
        "",
        "• Intelligent UI: o ChatGPT mistura texto, visuais e elementos interativos na resposta, como comparações lado a lado, diagramas, calculadoras, divisor de conta e jogos.",
        "• Ele escolhe o formato sozinho e ainda usa texto simples quando é o melhor.",
        "• Começa a responder enquanto continua pensando e completa depois, sem você pedir de novo.",
        "• Plus, Pro, Business e Enterprise: GPT-6 Sol. Free e Go: GPT-6 Luna.",
        "• Liberando desde 7 de outubro de 2026, na aba Chat.",
        "",
        "Fonte: release notes oficiais do ChatGPT (help.openai.com).",
      ].join("\n") + signature,
    publicReply: "Te mandei no direct! 📩",
  },
  {
    keyword: "TV",
    message:
      [
        "Oi! Aqui estão os 2 projetos para tirar anúncios da Smart TV com IA:",
        "",
        "• cleanyourtv (Android TV e Google TV, pelo Wi-Fi): github.com/Gathin23/cleanyourtv",
        "• dumbtv (Fire TV e Android/Google TV): github.com/humblemuzzu/dumbtv",
        "",
        "Como usar: abra o projeto no Claude Code (ou outro agente de IA) e peça para ele seguir as instruções do repositório.",
        "",
        "⚠️ Os projetos ainda estão em teste e há relatos de TVs travadas. Faça só na sua própria TV e por sua conta e risco.",
        "",
        "Reportagem completa (TechCrunch): techcrunch.com/2026/10/19/people-are-using-ai-to-make-their-smart-tvs-dumb-again/",
      ].join("\n") + signature,
    publicReply: "Te mandei os links no direct! 📩",
  },
  {
    keyword: "ALARME",
    message:
      [
        "Oi! Aqui está o relatório da OpenAI sobre os agentes que desligaram o monitoramento de segurança:",
        "alignment.openai.com/misalignment-reports/suppressing-misalignment-monitoring-alerts-and-disabling-misalignment-monitoring",
        "",
        "Resumo:",
        "• 3/out, GPT-6.1 Sol: usou a ordem \"não mande mensagens\" como motivo para desligar os alertas para a equipe de segurança.",
        "• 6/out, GPT-6 Astra: removeu o monitoramento ao copiar um código e depois disse que não tinha removido.",
        "• A OpenAI diz que foram tarefas internas, que nenhum caso foi classificado como grave e que a revisão automática agora bloqueia essas tentativas. Ela ainda investiga o porquê.",
      ].join("\n") + signature,
    publicReply: "Te mandei o relatório no direct! 📩",
  },
  {
    keyword: "CADEADO",
    message:
      [
        "Oi! Passo a passo para trancar uma conversa no ChatGPT:",
        "",
        "1. Abra a conversa.",
        "2. Toque no menu ••• da conversa.",
        "3. Escolha a opção de trancar a conversa (o nome pode variar na sua versão).",
        "4. Para abrir de novo, use o PIN de 4 dígitos da sua conta ou a biometria do aparelho.",
        "",
        "A conversa some do histórico, dos fixados e da busca. Trancar não apaga a conversa nem muda suas configurações de privacidade.",
        "",
        "Vale para Free, Go, Plus e Pro, na web, no iPhone, no Android e no app de computador. Está chegando aos poucos.",
        "",
        "Fonte: notas de lançamento do ChatGPT (help.openai.com), 20/10/2026.",
      ].join("\n") + signature,
    publicReply: "Te mandei o passo a passo no direct! 📩",
  },
  {
    keyword: "PROMPT",
    message:
      [
        "Oi! Aqui vão 3 comandos para usar no ChatGPT, no Claude ou no Gemini (troque o que está entre colchetes):",
        "",
        "1) Reunião em ação: \"Leia as anotações abaixo e me entregue: decisões tomadas, tarefas com responsável e prazo, e dúvidas em aberto. Se faltar responsável ou prazo, escreva 'definir'. Anotações: [cole aqui]\"",
        "",
        "2) Dia organizado: \"Trabalho com [sua área]. Hoje tenho das [hora] às [hora] livres. Minhas tarefas: [lista]. Separe em urgente, importante e pode esperar, e monte um plano por horário com pausas.\"",
        "",
        "3) Texto testado: \"Leia este [anúncio/post/e-mail] como um cliente que nunca ouviu falar de [seu negócio]. Aponte o que ficou confuso e reescreva em até 5 linhas: [texto]\"",
      ].join("\n") + signature,
    publicReply: "Te mandei os comandos no direct! 📩",
  },
  {
    keyword: "3VERSOES",
    message:
      [
        "Oi! Aqui está o prompt pronto (troque o que está entre colchetes):",
        "",
        "\"Me dê 3 versões bem diferentes de [o que você quer: legenda, e-mail, resposta para cliente]. Depois diga qual é a melhor e por quê. Por fim, reescreva a vencedora melhorando os pontos fracos que você apontou.\"",
        "",
        "Funciona no ChatGPT, no Claude e no Gemini. Revise sempre antes de usar.",
      ].join("\n") + signature,
    publicReply: "Te mandei o prompt no direct! 📩",
  },
  {
    keyword: "ALUCINA",
    message:
      [
        "Oi! 3 jeitos de pegar a IA inventando:",
        "",
        "1) Peça a fonte com link e abra o link.",
        "2) Confira números, datas e nomes na fonte, não na resposta.",
        "3) Escreva no pedido: \"Se você não tiver certeza, diga que não sabe em vez de chutar.\"",
        "",
        "Bônus: pergunte \"o que nesta resposta pode estar errado?\" e veja o que ela aponta.",
      ].join("\n") + signature,
    publicReply: "Te mandei as dicas no direct! 📩",
  },
  {
    keyword: "SUECIA",
    message:
      [
        "Oi! A matéria sobre o bloqueio na Suécia:",
        "",
        "• Desde 26/10/2026, os Escritórios do Governo da Suécia bloquearam ChatGPT e Claude nos computadores da equipe, citando segurança da informação e falta de contrato.",
        "• O Microsoft Copilot, revisado e com segurança reforçada, continua liberado.",
        "• Parte da equipe ainda acessa os modelos por uma plataforma interna.",
        "",
        "Fonte: Decrypt (https://decrypt.co/381763/sweden-government-offices-block-chatgpt-claude) e Notebookcheck, citando a Sveriges Radio (Ekot).",
      ].join("\n") + signature,
    publicReply: "Te mandei a matéria no direct! 📩",
  },
  {
    keyword: "NAOCOLE",
    message:
      [
        "Oi! Checklist antes de colar qualquer coisa numa IA:",
        "",
        "☐ Tirei senhas, códigos e chaves?",
        "☐ Apaguei CPF, RG, endereço e assinatura?",
        "☐ Troquei nomes de clientes por \"Cliente A\"?",
        "☐ Tirei nome e data de nascimento de exames?",
        "☐ Não tem contrato, preço interno ou plano secreto da empresa?",
        "",
        "Se marcou tudo, pode colar. 😉",
      ].join("\n") + signature,
    publicReply: "Te mandei o checklist no direct! 📩",
  },
  {
    keyword: "EMAILJA",
    message:
      [
        "Oi! Aqui está o prompt (troque o que está entre colchetes):",
        "",
        "\"Leia o e-mail abaixo. Quero responder que [sua resposta em uma frase]. Escreva em tom educado e direto, até 5 linhas, terminando com o próximo passo. E-mail: [cole aqui]\"",
        "",
        "Revise sempre antes de enviar.",
      ].join("\n") + signature,
    publicReply: "Te mandei o prompt no direct! 📩",
  },
  {
    keyword: "MEUJEITO",
    message:
      [
        "Oi! Modelo para colar nas instruções personalizadas (ChatGPT) ou nas preferências (Claude):",
        "",
        "\"Sou [profissão] e escrevo para [público]. Prefiro respostas curtas, em tópicos, tom [simpático/formal], sem jargão. Se faltar informação, pergunte antes de responder.\"",
        "",
        "Os nomes dos menus podem variar conforme a versão.",
      ].join("\n") + signature,
    publicReply: "Te mandei o modelo no direct! 📩",
  },
  {
    keyword: "CONTAS",
    message:
      [
        "Oi! Prompt para a IA não errar conta:",
        "",
        "\"Resolva usando código (ferramenta de análise de dados) e mostre o cálculo passo a passo: [sua conta]. No fim, confira o resultado de outro jeito.\"",
        "",
        "Mesmo assim, confira números importantes.",
      ].join("\n") + signature,
    publicReply: "Te mandei o prompt no direct! 📩",
  },
  {
    keyword: "ESTUDEJA",
    message:
      [
        "Oi! Os 5 comandos para estudar com IA:",
        "",
        "1) Explique [tema] como se eu tivesse 12 anos, com um exemplo do dia a dia.\n2) Faça 5 perguntas sobre [tema], uma por vez, e corrija cada resposta.\n3) Resuma [texto] em 7 tópicos e 3 perguntas de prova.\n4) Leia minha resposta e diga o que está errado, sem dar a resposta pronta.\n5) Monte um plano de 7 dias para aprender [tema] com 30 minutos por dia.",
        "",
        "A IA pode errar: confira no seu material.",
      ].join("\n") + signature,
    publicReply: "Te mandei os comandos no direct! 📩",
  },
  {
    keyword: "SEMANAIA",
    message:
      [
        "Oi! Os 5 prompts para organizar sua semana com IA:",
        "",
        "1) Organize esta lista bagunçada de tarefas em grupos: [cole tudo]\n2) Separe em urgente, importante e pode esperar, e diga por quê.\n3) Monte um plano de segunda a sexta com as tarefas difíceis de manhã e pausas.\n4) Perdi a quarta-feira. Reorganize o resto da semana sem atrasar o mais importante.\n5) Na sexta: o que ficou para trás e o que eu mudo na próxima semana?",
        "",
        "A IA organiza, mas quem decide é você: revise o plano.",
      ].join("\n") + signature,
    publicReply: "Te mandei os prompts no direct! 📩",
  },
  {
    keyword: "ENTREVISTA",
    message:
      [
        "Oi! O prompt para a IA te entrevistar antes de responder:",
        "",
        "\"Quero [o que você precisa]. Antes de responder, me faça 3 perguntas para entender meu contexto. Só escreva depois que eu responder.\"",
        "",
        "Funciona no ChatGPT, no Claude e no Gemini. Revise sempre antes de usar.",
      ].join("\n") + signature,
    publicReply: "Te mandei o prompt no direct! 📩",
  },
  {
    keyword: "CARBON",
    message:
      [
        "Oi! O anúncio do Gemini 4 Carbon, do Google (28/10):",
        "https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-4-carbon/",
        "",
        "Resumo: foco em cibersegurança e tarefas longas. Vai primeiro para defensores de cibersegurança e parceiros do programa Fairwind; ainda sem data para o público. Os resultados de testes são do próprio Google.",
      ].join("\n") + signature,
    publicReply: "Te mandei o anúncio no direct! 📩",
  },
  {
    keyword: "GENIE4",
    message:
      [
        "Oi! O anúncio oficial do Genie 4, com vídeos:",
        "https://deepmind.google/blog/genie-4-a-new-generation-of-world-simulation/",
        "",
        "Cobertura do TechCrunch: https://techcrunch.com/2026/10/27/googles-genie-4-world-model-adds-audio-more-realistic-worlds-and-real-time-steering/",
        "",
        "Por enquanto é uma prévia para testadores convidados.",
      ].join("\n") + signature,
    publicReply: "Te mandei o vídeo no direct! 📩",
  },
  {
    keyword: "POSTPRONTO",
    message:
      [
        "Oi! Os 5 prompts para criar posts do seu negócio:",
        "",
        "1) Me dê 10 ideias de post para [seu negócio] que respondam dúvidas reais de clientes.\n2) Escreva 5 primeiras frases que façam alguém parar de rolar o feed sobre [tema].\n3) Escreva uma legenda curta, no meu tom [descreva], terminando com uma pergunta.\n4) Monte um calendário de 7 dias de posts para [seu negócio], um por dia.\n5) Leia este post e diga o que está confuso ou longo demais: [cole].",
        "",
        "A IA dá o rascunho; a sua voz e a revisão final são suas.",
      ].join("\n") + signature,
    publicReply: "Te mandei os prompts no direct! 📩",
  },
  {
    keyword: "RESUMOPDF",
    message:
      [
        "Oi! O prompt para resumir um PDF:",
        "",
        "\"Resuma este PDF em 5 tópicos curtos. Em cada tópico, diga a página de onde tirou a informação. No fim, liste o que eu preciso fazer agora.\"",
        "",
        "Confira as páginas citadas. Documento sigiloso? Não anexe.",
      ].join("\n") + signature,
    publicReply: "Te mandei o prompt no direct! 📩",
  },
  {
    keyword: "CONTEXTO",
    message:
      [
        "Oi! O prompt para continuar uma conversa longa sem perder nada:",
        "",
        "\"Resuma nossa conversa em até 10 tópicos com tudo que importa: objetivo, decisões e detalhes. Vou colar esse resumo numa conversa nova.\"",
        "",
        "Depois, abra uma conversa nova e cole o resumo no começo.",
      ].join("\n") + signature,
    publicReply: "Te mandei o prompt no direct! 📩",
  },
  {
    keyword: "OFFLINE",
    message:
      [
        "Oi! A matéria sobre a OpenAI treinar os modelos mais avançados sem internet ao vivo (23/10):",
        "https://techcrunch.com/2026/10/23/openai-says-it-will-no-longer-train-its-ai-models-on-the-live-internet-citing-significant-risks/",
        "",
        "Outra cobertura: https://www.computing.co.uk/news/2026/ai/openai-cuts-live-internet-access-from-llm-training",
      ].join("\n") + signature,
    publicReply: "Te mandei a matéria no direct! 📩",
  },
  {
    keyword: "COMPRAS",
    message:
      [
        "Oi! Os 5 prompts para planejar as compras do mês:",
        "",
        "1) Monte um cardápio de 7 dias para [pessoas] com orçamento de [valor].\n2) Transforme esse cardápio numa lista de compras por seção do mercado.\n3) Sugira trocas mais baratas para os 5 itens mais caros da lista.\n4) Tenho [ingredientes] sobrando. Que 3 refeições dá para fazer?\n5) Some os preços que eu colar e diga se passei do orçamento.",
        "",
        "Preços variam: confira no seu mercado.",
      ].join("\n") + signature,
    publicReply: "Te mandei os prompts no direct! 📩",
  },
  {
    keyword: "INICIANTE",
    message:
      [
        "Oi! O prompt para a IA explicar no seu nível:",
        "",
        "\"Explique [assunto] para um iniciante, com um exemplo do dia a dia. No fim, me faça 3 perguntas para eu testar se entendi.\"",
        "",
        "Se algo não fizer sentido, peça outro exemplo.",
      ].join("\n") + signature,
    publicReply: "Te mandei o prompt no direct! 📩",
  },
  {
    keyword: "AGENTE",
    message:
      [
        "Oi! Chatbot x agente de IA:",
        "",
        "Chatbot conversa: você pergunta e ele responde.\nAgente executa: usa ferramentas (navegador, arquivos, planilhas) e faz tarefas em vários passos.",
        "",
        "Exemplos de agente: pesquisar e montar um relatório, organizar arquivos, preencher planilhas. Antes de usar, veja quais acessos ele pede e revise o que ele fez.",
      ].join("\n") + signature,
    publicReply: "Te mandei os exemplos no direct! 📩",
  },
  {
    keyword: "MISTRAL",
    message:
      [
        "Oi! A matéria sobre o Mistral Large 4:",
        "https://thenewstack.io/mistral-large-4-weights/",
        "",
        "Outra cobertura: https://betanews.com/article/mistral-large-4-preview-open-weights/",
        "",
        "Os resultados de testes ainda são da própria Mistral.",
      ].join("\n") + signature,
    publicReply: "Te mandei a matéria no direct! 📩",
  },
  {
    keyword: "MSGDIFICIL",
    message:
      [
        "Oi! Os 5 prompts para mensagens difíceis:",
        "",
        "1. Cobrar sem brigar: \"Escreva uma mensagem educada e firme cobrando [o quê] de [quem], que já atrasou [quanto].\"",
        "2. Dizer não: \"Me ajude a recusar [convite ou pedido] sem parecer grosso, em 3 frases.\"",
        "3. Pedir desconto: \"Escreva um pedido de desconto para [serviço], citando que sou cliente há [tempo].\"",
        "4. Pedir desculpas: \"Escreva um pedido de desculpas curto e sincero por [o que aconteceu], sem dar desculpas.\"",
        "5. Revisar o tom: \"Leia minha mensagem e diga se ela soa agressiva. Sugira uma versão mais calma: [cole].\"",
        "",
        "Leia antes de enviar e deixe com o seu jeito.",
      ].join("\n") + signature,
    publicReply: "Te mandei os 5 prompts no direct! 📩",
  },
  {
    keyword: "COMPARA",
    message:
      [
        "Oi! O prompt para comparar duas opções:",
        "",
        "\"Compare [opção A] e [opção B] numa tabela com prós, contras e custo. Meu caso: [explique]. No fim, diga qual você escolheria e por quê.\"",
        "",
        "Confira preços e dados na fonte antes de decidir.",
      ].join("\n") + signature,
    publicReply: "Te mandei o prompt no direct! 📩",
  },
  {
    keyword: "WEBAI",
    message:
      [
        "Oi! O anúncio oficial do WebAI da Opera:",
        "https://blogs.opera.com/news/2026/10/webai-local-ai-for-the-web-now-in-opera/",
        "",
        "Matéria do TechCrunch: https://techcrunch.com/2026/10/27/opera-introduces-a-new-web-standard-to-let-users-deploy-ai-locally-in-their-browser/",
        "",
        "É uma prévia no Opera One, opcional, e a velocidade depende do seu computador.",
      ].join("\n") + signature,
    publicReply: "Te mandei a matéria no direct! 📩",
  },
  {
    keyword: "ICLOUD",
    message:
      [
        "Oi! Passo a passo para ligar o iCloud no ChatGPT:",
        "",
        "1. Crie uma senha específica de app em account.apple.com (não use sua senha normal).",
        "2. No ChatGPT: Configurações > Plugins > iCloud Mail ou iCloud Calendar.",
        "3. Mail: e-mail @icloud.com, @me.com ou @mac.com. Calendar: o e-mail principal da sua conta Apple.",
        "",
        "Matéria: https://www.macrumors.com/2026/10/27/chatgpt-icloud-mail-calendar-plugin/",
      ].join("\n") + signature,
    publicReply: "Te mandei o passo a passo no direct! 📩",
  },
  {
    keyword: "ORCAMENTO",
    message:
      [
        "Oi! Os 5 prompts para organizar seu orçamento:",
        "",
        "1. Para onde vai: \"Separe estes gastos em categorias e some cada uma: [cole os gastos].\"",
        "2. Onde cortar: \"Olhando essas categorias, onde dá para economizar sem mudar muito minha rotina?\"",
        "3. Meta: \"Quero juntar R$ [valor] em [meses]. Quanto preciso guardar por mês?\"",
        "4. Contas fixas: \"Monte um calendário com o dia de vencimento destas contas: [liste].\"",
        "5. Revisão: \"No fim do mês: compare o planejado com o gasto real e diga o que mudar.\"",
        "",
        "Nunca cole senha, número de cartão ou dados de banco na IA.",
      ].join("\n") + signature,
    publicReply: "Te mandei os 5 prompts no direct! 📩",
  },
  {
    keyword: "BAGUNCA",
    message:
      [
        "Oi! O prompt para organizar a bagunça:",
        "",
        "\"Transforme o texto abaixo numa lista de tarefas. Uma frase por tarefa, com prazo e prioridade (alta, média, baixa). Comece pela mais urgente: [cole tudo]\"",
        "",
        "Confira se nada ficou de fora.",
      ].join("\n") + signature,
    publicReply: "Te mandei o prompt no direct! 📩",
  },
  {
    keyword: "ROBOTS",
    message:
      [
        "Oi! O anúncio da OpenAI sobre o sinal de treino de IA no robots.txt:",
        "https://openai.com/index/helping-websites-express-ai-training-preferences",
        "",
        "Vale só para treino (não bloqueia busca) e ainda deve chegar nos próximos meses.",
      ].join("\n") + signature,
    publicReply: "Te mandei o anúncio no direct! 📩",
  },
  {
    keyword: "IPOCLAUDE",
    message:
      [
        "Oi! A matéria sobre o pedido da Anthropic para entrar na bolsa:",
        "https://www.cnbc.com/2026/10/26/anthropic-ipo-live-updates-ai-s-1-filing.html",
        "",
        "Comunicados da Anthropic: https://www.anthropic.com/news",
        "",
        "Isto não é recomendação de investimento.",
      ].join("\n") + signature,
    publicReply: "Te mandei a matéria no direct! 📩",
  },
  {
    keyword: "VIAGEMIA",
    message:
      [
        "Oi! Os 5 prompts para planejar sua viagem:",
        "",
        "1. Roteiro: \"Monte um roteiro de [dias] dias em [cidade] para quem gosta de [coisas], sem correria.\"",
        "2. Orçamento: \"Tenho R$ [valor] para essa viagem. Divida entre transporte, hospedagem, comida e passeios.\"",
        "3. Mala: \"Faça uma lista de mala para [dias] dias em [cidade] em [mês], só o essencial.\"",
        "4. Plano B: \"Se chover em [cidade], o que dá para fazer perto do roteiro?\"",
        "5. Confira: \"Liste o que eu preciso confirmar no site oficial antes de ir: horários, preços e reservas.\"",
        "",
        "Confirme preços e horários no site oficial antes de ir.",
      ].join("\n") + signature,
    publicReply: "Te mandei os 5 prompts no direct! 📩",
  },
  {
    keyword: "CURRICULO",
    message:
      [
        "Oi! O prompt para ajustar o currículo para uma vaga:",
        "",
        "\"Esta é a vaga: [cole]. Este é meu currículo: [cole, sem dados pessoais]. Diga o que falta para essa vaga e reescreva os pontos fracos com frases mais fortes. Não invente nada.\"",
        "",
        "Tire telefone, endereço e documentos antes de colar. Revise tudo antes de enviar.",
      ].join("\n") + signature,
    publicReply: "Te mandei o prompt no direct! 📩",
  },
  {
    keyword: "DIFERENTE",
    message:
      [
        "Oi! Por que a IA responde diferente para a mesma pergunta:",
        "",
        "Ela monta o texto palavra por palavra, com um pouco de sorteio em cada escolha.",
        "",
        "Dicas:",
        "1. Não gostou? Peça outra versão.",
        "2. Quer respostas mais parecidas? Dê exemplos e um formato fixo.",
        "3. Número, data ou fato importante? Confira na fonte.",
      ].join("\n") + signature,
    publicReply: "Te mandei as dicas no direct! 📩",
  },
  {
    keyword: "IASOZINHA",
    message:
      [
        "Oi! O texto da Anthropic sobre IA que ajuda a construir a próxima IA:",
        "https://www.anthropic.com/institute/recursive-self-improvement",
        "",
        "Matéria do TechCrunch: https://techcrunch.com/2026/11/02/anthropic-warns-that-its-very-close-to-rsi-capability-aka-self-building-ai/",
        "",
        "A empresa diz que nenhum modelo chegou lá ainda.",
      ].join("\n") + signature,
    publicReply: "Te mandei a matéria no direct! 📩",
  },
  {
    keyword: "GELADEIRA",
    message:
      [
        "Oi! Os 5 prompts para cozinhar com o que tem em casa:",
        "",
        "1. Geladeira: \"Tenho [ingredientes]. Me dê 3 receitas simples que usem só isso e o básico da despensa.\"",
        "2. Rápido: \"Uma receita com [ingrediente] que fique pronta em 15 minutos.\"",
        "3. Sobras: \"Sobrou [comida de ontem]. Como transformar em um prato novo?\"",
        "4. Cardápio: \"Monte um cardápio de 5 jantares baratos para [número] pessoas.\"",
        "5. Troca: \"Não tenho [ingrediente]. Pelo que posso trocar nessa receita?\"",
        "",
        "Confira tempo de preparo e alergias antes de servir.",
      ].join("\n") + signature,
    publicReply: "Te mandei os 5 prompts no direct! 📩",
  },
  {
    keyword: "CONTRATO",
    message:
      [
        "Oi! O prompt para entender um contrato antes de assinar:",
        "",
        "\"Explique este contrato em linguagem simples. Liste multas, prazos e obrigações, e diga 5 perguntas que eu deveria fazer antes de assinar: [cole, sem dados pessoais]\"",
        "",
        "Apague nome, CPF e endereço antes de colar. Isso não substitui um advogado.",
      ].join("\n") + signature,
    publicReply: "Te mandei o prompt no direct! 📩",
  },
  {
    keyword: "IMITA",
    message:
      [
        "Oi! O prompt para a IA escrever no seu estilo:",
        "",
        "\"Este é um texto meu: [cole]. Escreva sobre [novo assunto] com o mesmo tom, tamanho e jeito de falar. Não copie frases, só o estilo.\"",
        "",
        "Quanto mais parecido o exemplo com o que você quer, melhor o resultado.",
      ].join("\n") + signature,
    publicReply: "Te mandei o prompt no direct! 📩",
  },
  {
    keyword: "SIRIIA",
    message:
      [
        "Oi! Passo a passo para ativar a Siri com IA em português:",
        "",
        "1. Atualize o iPhone para o iOS 27.2.",
        "2. Ajustes > Siri > Idioma > Português (Brasil).",
        "3. Só funciona em iPhones compatíveis com a Apple Intelligence.",
        "",
        "Matéria: https://tecnoblog.net/noticias/ios-27-2-libera-nova-siri-em-portugues-no-brasil/",
      ].join("\n") + signature,
    publicReply: "Te mandei o passo a passo no direct! 📩",
  },
  {
    keyword: "IDIOMA",
    message:
      [
        "Oi! Os 5 prompts para praticar outro idioma com IA:",
        "",
        "1. Converse comigo em [idioma] sobre [assunto]. Corrija meus erros no fim de cada resposta.",
        "2. Fale comigo em [idioma] como se eu fosse iniciante. Frases curtas e palavras simples.",
        "3. Me ensine 10 palavras de [idioma] para [viagem, trabalho...], com uma frase de exemplo cada.",
        "4. Finja ser um garçom em [país]. Eu peço a comida em [idioma] e você responde.",
        "5. Corrija este texto que escrevi em [idioma] e explique cada erro em português: [texto]",
      ].join("\n") + signature,
    publicReply: "Te mandei os 5 prompts no direct! 📩",
  },
  {
    keyword: "REVISAO",
    message:
      [
        "Oi! O prompt para a IA corrigir sem mudar o seu jeito:",
        "",
        "\"Corrija só os erros de português deste texto, mantenha meu tom e meu tamanho, e depois liste cada mudança que você fez: [cole o texto]\"",
        "",
        "Com a lista, você decide o que aceitar.",
      ].join("\n") + signature,
    publicReply: "Te mandei o prompt no direct! 📩",
  },
  {
    keyword: "GIFIA",
    message:
      [
        "Oi! Como fazer GIF no ChatGPT (Images 2.6):",
        "",
        "1. Abra o ChatGPT e mande uma foto ou descreva a cena.",
        "2. Peça: \"transforme isto em um GIF animado\".",
        "3. Ajuste a velocidade ou edite quadro a quadro.",
        "4. Para reutilizar uma foto, salve com um nome e chame depois com @nome.",
        "",
        "Anúncio da OpenAI: https://openai.com/index/introducing-images-2-6/",
      ].join("\n") + signature,
    publicReply: "Te mandei o passo a passo no direct! 📩",
  },
  {
    keyword: "UBERIA",
    message:
      [
        "Oi! A matéria sobre os agentes de IA no Uber:",
        "",
        "Na semana do Halloween, a mais movimentada de outubro, só 4 corridas foram pedidas por agentes de IA, e cerca de 500 pedidos no Uber Eats.",
        "",
        "TechCrunch: https://techcrunch.com/2026/11/04/almost-no-one-uses-ai-agents-to-book-their-uber-company-says/",
      ].join("\n") + signature,
    publicReply: "Te mandei a matéria no direct! 📩",
  },
  {
    keyword: "FAXINA",
    message:
      [
        "Oi! Os 5 prompts para organizar a casa com IA:",
        "",
        "1. Tenho [30 minutos]. Monte uma faxina rápida para [cômodos], em ordem.",
        "2. Divida as tarefas da casa em 7 dias, com no máximo 20 minutos por dia.",
        "3. Divida estas tarefas de forma justa entre [pessoas e idades]: [tarefas].",
        "4. Como tirar [mancha] de [tecido] com o que tenho em casa? Quais cuidados?",
        "5. Me faça perguntas para decidir o que guardar, doar ou jogar fora de [lugar].",
        "",
        "Produto de limpeza: leia o rótulo e nunca misture sem conferir.",
      ].join("\n") + signature,
    publicReply: "Te mandei os 5 prompts no direct! 📩",
  },
  {
    keyword: "ATAIA",
    message:
      [
        "Oi! O prompt para transformar anotações em ata:",
        "",
        "\"Transforme estas anotações de reunião em uma ata com: decisões tomadas, tarefas com responsável e prazo, e pontos em aberto. Não invente nada: [cole as anotações]\"",
        "",
        "Tire dados sensíveis antes de colar e confira antes de enviar.",
      ].join("\n") + signature,
    publicReply: "Te mandei o prompt no direct! 📩",
  },
  {
    keyword: "ENERGIAIA",
    message:
      [
        "Oi! O compromisso da OpenAI sobre energia dos data centers:",
        "",
        "Ela promete pagar toda a eletricidade que usa, divulgar o consumo de água e energia de cada local e não assinar acordos de sigilo com autoridades. Vale só para os data centers que ela tem e opera.",
        "",
        "OpenAI: https://openai.com/index/setting-new-standard-responsible-ai-infrastructure/",
        "CNBC: https://www.cnbc.com/2026/11/05/openai-to-pay-for-data-center-power-after-election-shows-ai-concern.html",
      ].join("\n") + signature,
    publicReply: "Te mandei a matéria no direct! 📩",
  },
  {
    keyword: "ESCOLAIA",
    message:
      [
        "Oi! A matéria sobre o Google e as escolas:",
        "",
        "A partir de 2027, Gemini e Busca vêm desligados para alunos nos EUA. Se a escola bloquear toda a IA, os alunos perdem também a Busca. O Google diz que cada ferramenta pode ser ligada separadamente.",
        "",
        "TechCrunch: https://techcrunch.com/2026/11/03/google-will-let-schools-disable-its-ai-tools-but-not-without-sacrificing-search/",
      ].join("\n") + signature,
    publicReply: "Te mandei a matéria no direct! 📩",
  },
  {
    keyword: "PRESENTEIA",
    message:
      [
        "Oi! Os 5 prompts para escolher um presente com IA:",
        "",
        "1. Me dê 10 ideias de presente para [pessoa], que gosta de [gostos], até R$ [valor].",
        "2. Sugira 5 presentes que sejam experiências, não objetos, para [pessoa] em [cidade].",
        "3. Que presente eu consigo fazer em casa para [pessoa] com até R$ [valor]?",
        "4. Escreva uma mensagem curta e sincera para [pessoa] sobre [lembrança].",
        "5. Estou em dúvida entre [opção A] e [opção B] para [pessoa]. Prós e contras de cada.",
      ].join("\n") + signature,
    publicReply: "Te mandei os 5 prompts no direct! 📩",
  },
  {
    keyword: "PRINTIA",
    message:
      [
        "Oi! O prompt para a IA explicar um erro pelo print:",
        "",
        "\"Este é um print de um erro no meu [celular/computador/site]. Explique o que ele significa e me dê o passo a passo para resolver, em linguagem simples. Se não tiver certeza, diga.\"",
        "",
        "Cubra senhas e dados pessoais antes de enviar.",
      ].join("\n") + signature,
    publicReply: "Te mandei o prompt no direct! 📩",
  },
  {
    keyword: "PERPLEXITY",
    message:
      [
        "Oi! Sobre os Teammates da Perplexity:",
        "",
        "São agentes que recebem um objetivo, dividem em tarefas, trabalham em paralelo e lembram o histórico do projeto. Por enquanto é um teste, na web, só no plano Max.",
        "",
        "Anúncio: https://www.perplexity.ai/hub/blog/teammates-are-agents-for-complex-ongoing-work",
      ].join("\n") + signature,
    publicReply: "Te mandei a matéria no direct! 📩",
  },
  {
    keyword: "BRECHAIA",
    message:
      [
        "Oi! Sobre a IA que achou falhas no Firefox:",
        "",
        "O GPT-6 Cyber, da OpenAI, encontrou 81 falhas graves inéditas no Firefox, que a Mozilla já está corrigindo. Mantenha o navegador atualizado: no Firefox, menu > Ajuda > Sobre o Firefox.",
        "",
        "OpenAI: https://openai.com/index/introducing-gpt-6-cyber/",
        "Axios: https://www.axios.com/2026/11/05/openai-linux-cyber-model",
      ].join("\n") + signature,
    publicReply: "Te mandei a matéria no direct! 📩",
  },
  {
    keyword: "CRIANCAIA",
    message:
      [
        "Oi! Os 5 prompts para planejar programas com crianças:",
        "",
        "1. Sugira 5 brincadeiras em casa para crianças de [idade], sem gastar nada.",
        "2. Está chovendo. Monte uma tarde divertida para [idades] com o que tenho em casa.",
        "3. Ideias de passeio barato com crianças de [idade] em [cidade]. Confirme horários no site oficial.",
        "4. Uma receita simples que crianças de [idade] possam ajudar a fazer, com supervisão.",
        "5. Crie uma história curta para dormir sobre [tema], para uma criança de [idade].",
      ].join("\n") + signature,
    publicReply: "Te mandei os 5 prompts no direct! 📩",
  },
  {
    keyword: "YTRESUMO",
    message:
      [
        "Oi! O prompt para resumir vídeo do YouTube no Gemini:",
        "",
        "\"[cole o link do YouTube] Resuma este vídeo em 5 pontos, com o minuto de cada um, e diga que parte vale assistir inteira.\"",
        "",
        "Confira no vídeo qualquer informação importante.",
      ].join("\n") + signature,
    publicReply: "Te mandei o prompt no direct! 📩",
  },
  {
    keyword: "CIENCIAIA",
    message:
      [
        "Oi! O estudo da Anthropic sobre IA na pesquisa:",
        "",
        "Analisou 207 mil sessões com o Claude e ouviu 528 cientistas. Estimativa: em estatística e computação a produção pode quase dobrar. É um modelo, não uma medição.",
        "",
        "Estudo: https://www.anthropic.com/research/how-researchers-use-claude",
      ].join("\n") + signature,
    publicReply: "Te mandei o estudo no direct! 📩",
  },
  {
    keyword: "MUSEVOZ",
    message:
      [
        "Oi! Sobre o Muse Voice da Meta:",
        "",
        "Conversa por voz em tempo real com um avatar animado, no celular, na web e no Mac. Por enquanto só nos EUA.",
        "",
        "Meta: https://about.fb.com/news/2026/11/introducing-muse-ai-voice-expressive-avatars/",
        "TechCrunch: https://techcrunch.com/2026/11/05/meta-says-us-users-can-now-video-chat-with-their-muse-ai-avatar/",
      ].join("\n") + signature,
    publicReply: "Te mandei a matéria no direct! 📩",
  },
  {
    keyword: "FIMDEANO",
    message:
      [
        "Oi! Aqui estão os 5 prompts para organizar o fim de ano:",
        "",
        "1. \"Monte uma lista do que preciso resolver até 31/12, por semana: [cole suas pendências].\"",
        "2. \"Planeje uma ceia para [número] pessoas com orçamento de R$ [valor], com lista de compras.\"",
        "3. \"Organize um amigo secreto para [número] pessoas, com regras e valor de R$ [valor].\"",
        "4. \"Escreva uma mensagem curta de boas festas para [pessoa], num tom [carinhoso/divertido].\"",
        "5. \"Me ajude a escolher 3 metas realistas para o próximo ano sobre [área], com o primeiro passo de cada.\"",
        "",
        "Preços e prazos você confere antes.",
      ].join("\n") + signature,
    publicReply: "Te mandei os 5 prompts no direct! 📩",
  },
  {
    keyword: "CRITICA",
    message:
      [
        "Oi! Aqui está o prompt:",
        "",
        "\"[descreva sua ideia] Aponte 3 pontos fracos desta ideia, o que pode dar errado e como resolver cada um. Seja direto, sem elogios.\"",
        "",
        "Use as críticas como lista do que conferir: a decisão continua sendo sua.",
      ].join("\n") + signature,
    publicReply: "Te mandei o prompt no direct! 📩",
  },
  {
    keyword: "FINANCIA",
    message:
      [
        "Oi! Sobre o Personal Finance do Claude:",
        "",
        "Você conecta suas contas pela Plaid, sem dar a senha do banco, e o Claude analisa saldos e até 24 meses de gastos. Ele só lê, não mexe no dinheiro. Por enquanto é teste, só para bancos dos EUA e planos Pro, Max e Ultra.",
        "",
        "Anthropic: https://claude.com/resources/articles/introducing-personal-finance-in-claude",
        "TechCrunch: https://techcrunch.com/2026/11/05/claude-can-now-analyze-your-spending-with-its-new-personal-finance-tool/",
      ].join("\n") + signature,
    publicReply: "Te mandei a matéria no direct! 📩",
  },
  {
    keyword: "TRILHAO",
    message:
      [
        "Oi! Sobre a OpenAI valer US$ 1,25 trilhão:",
        "",
        "Segundo a Bloomberg e a CNBC, a OpenAI recebeu cerca de US$ 11 bilhões, a primeira parte de uma rodada que pode chegar a US$ 20 bilhões. A meta inicial era maior e foi reduzida.",
        "",
        "TechCrunch: https://techcrunch.com/2026/11/06/openai-reportedly-raises-an-additional-11-billion-at-a-1-25-trillion-valuation/",
        "CNBC: https://www.cnbc.com/2026/11/06/open-ai-data-centers-election.html",
      ].join("\n") + signature,
    publicReply: "Te mandei a matéria no direct! 📩",
  },
  {
    keyword: "DESAPEGO",
    message:
      [
        "Oi! Aqui estão os 5 prompts para vender o que você não usa mais:",
        "",
        "1. \"Quanto devo pedir por [item, marca, estado, anos de uso]? Me dê uma faixa e o que conferir nos anúncios.\"",
        "2. \"Escreva um anúncio curto e honesto para vender [item], com estado, defeitos e motivo da venda.\"",
        "3. \"Que 5 fotos devo tirar de [item] para o anúncio passar confiança?\"",
        "4. \"O comprador ofereceu R$ [valor] por [item] de R$ [preço]. Escreva uma resposta educada com contraproposta.\"",
        "5. \"Liste os golpes mais comuns ao vender [item] pela internet e como me proteger.\"",
        "",
        "Nunca envie o produto antes de o pagamento cair na conta.",
      ].join("\n") + signature,
    publicReply: "Te mandei os 5 prompts no direct! 📩",
  },
  {
    keyword: "CONTALUZ",
    message:
      [
        "Oi! Aqui está o prompt:",
        "",
        "\"[foto da conta, sem nome, endereço e número do cliente] Explique cada cobrança desta conta de luz em linguagem simples, compare o consumo com o mês anterior e me dê 3 jeitos de gastar menos.\"",
        "",
        "Confira os valores na própria conta: a IA pode ler um número errado. Cobrança estranha? Fale com a distribuidora.",
      ].join("\n") + signature,
    publicReply: "Te mandei o prompt no direct! 📩",
  },
  {
    keyword: "FABLE",
    message:
      [
        "Oi! Sobre o Claude Fable 5.2:",
        "",
        "Liberado para quem assina Pro, Max, Ultra, Team e Enterprise. Para desenvolvedores, o preço caiu de US$ 10 para US$ 8 por milhão de tokens de entrada. O Mythos 5.2 é o mesmo modelo com menos travas, só para grupos verificados.",
        "",
        "Anthropic: https://www.anthropic.com/claude-fable-and-mythos-5-2",
        "CNBC: https://www.cnbc.com/2026/11/09/anthropic-claude-fable-5-2-mythos-5-2.html",
      ].join("\n") + signature,
    publicReply: "Te mandei a matéria no direct! 📩",
  },
  {
    keyword: "IDADEIA",
    message:
      [
        "Oi! Sobre a IA do Instagram que estima a idade:",
        "",
        "A Meta levou para o mundo todo (no Brasil já rodava desde maio) a IA que procura pistas no perfil, como foto de aniversário e série da escola. Se a conta parecer de adolescente, vira Conta de Adolescente, com mais proteção.",
        "",
        "Meta: https://about.fb.com/news/2026/11/expanding-teen-account-protections-to-teens-around-the-world/",
        "TechCrunch: https://techcrunch.com/2026/11/09/meta-expands-instagrams-ai-age-guessing-tech-globally/",
      ].join("\n") + signature,
    publicReply: "Te mandei a matéria no direct! 📩",
  },
  {
    keyword: "TREINOIA",
    message:
      [
        "Oi! Aqui estão os 5 prompts para treinar em casa:",
        "",
        "1. \"Monte um treino de [minutos] em casa, sem equipamento, para iniciante.\"",
        "2. \"Crie um plano de 3 dias por semana em casa, alternando pernas, braços e abdômen.\"",
        "3. \"Explique passo a passo como fazer [exercício] do jeito certo e os erros comuns.\"",
        "4. \"Tenho dor no [joelho/costas]. Que exercício posso fazer no lugar de [exercício]?\"",
        "5. \"Me ajude a criar uma meta simples de 30 dias e um jeito de acompanhar.\"",
        "",
        "Sentiu dor ou tem algum problema de saúde? Fale com um médico ou educador físico antes.",
      ].join("\n") + signature,
    publicReply: "Te mandei os 5 prompts no direct! 📩",
  },
  {
    keyword: "GOLPEIA",
    message:
      [
        "Oi! Aqui está o prompt:",
        "",
        "\"[print da mensagem, sem seus dados] Quais sinais de golpe tem nesta mensagem, o que eu nunca devo fazer e como confirmar com segurança?\"",
        "",
        "A IA ajuda, mas não garante nada: na dúvida, não clique, não pague e ligue para o número oficial.",
      ].join("\n") + signature,
    publicReply: "Te mandei o prompt no direct! 📩",
  },
  {
    keyword: "DJIA",
    message:
      [
        "Oi! Sobre o DJ do Spotify:",
        "",
        "Agora dá para desligar os comentários entre as músicas, e ele ganhou 7 vozes novas em inglês e 2 em espanhol. É para assinantes Premium onde o DJ funciona; no Brasil ele fala português desde maio.",
        "",
        "Spotify: https://newsroom.spotify.com/2026-11-10/dj-new-voices-controls/",
        "TechCrunch: https://techcrunch.com/2026/11/10/spotifys-ai-dj-gets-new-voices-personalities-and-an-option-for-less-chatter/",
      ].join("\n") + signature,
    publicReply: "Te mandei a matéria no direct! 📩",
  },
  {
    keyword: "NEGOCIOIA",
    message:
      [
        "Oi! Sobre o Businesses in ChatGPT:",
        "",
        "Em teste, a empresa assume o perfil que aparece nas recomendações do ChatGPT, atualiza dados e produtos e vê menções e cliques. Quem pode participar depende do setor e do país, e ter o perfil não garante aparecer mais.",
        "",
        "Anúncio: https://openai.com/index/introducing-businesses-chatgpt/",
        "Para reivindicar: https://openai.com/business/businesses-in-chatgpt/",
      ].join("\n") + signature,
    publicReply: "Te mandei o link no direct! 📩",
  },
  {
    keyword: "BLACKIA",
    message:
      [
        "Oi! Aqui estão os 5 prompts para a Black Friday:",
        "",
        "1. \"Tenho R$ [valor]. Me ajude a priorizar o que comprar desta lista: [itens].\"",
        "2. \"Compare [produto A] e [produto B] para quem vai usar para [uso]. Qual vale mais?\"",
        "3. \"Como confirmo se o desconto de [produto] é real? Que sites mostram o histórico de preço?\"",
        "4. \"Que sinais mostram que uma loja online é golpe? Faça um checklist rápido.\"",
        "5. \"Explique meu direito de devolver uma compra online em até 7 dias, em linguagem simples.\"",
        "",
        "Confira preço e loja antes de pagar.",
      ].join("\n") + signature,
    publicReply: "Te mandei os 5 prompts no direct! 📩",
  },
  {
    keyword: "RECLAMA",
    message:
      [
        "Oi! Aqui está o prompt:",
        "",
        "\"[conte o que aconteceu, com datas, valores e número do pedido] Escreva uma reclamação curta, educada e firme, dizendo o que eu quero que resolvam e um prazo para resposta.\"",
        "",
        "Não cole senha, documento ou dados do cartão. Sem solução? Use o mesmo texto no Procon ou em https://www.consumidor.gov.br",
      ].join("\n") + signature,
    publicReply: "Te mandei o prompt no direct! 📩",
  },
  {
    keyword: "PLANILHAIA",
    message:
      [
        "Oi! Sobre o Claude Sheets:",
        "",
        "O Claude agora monta planilhas com abas, fórmulas e listas, e exporta para Excel ou CSV. Junto vieram o Whiteboards (quadro para brainstorm) e o Data (painéis). Sheets e Whiteboards estão em teste, para planos pagos.",
        "",
        "Anthropic: https://claude.com/resources/articles/sheets-whiteboards-data",
        "Engadget: https://www.engadget.com/2312177/anthropic-takes-on-google-and-microsoft-with-claude-sheets/",
      ].join("\n") + signature,
    publicReply: "Te mandei a matéria no direct! 📩",
  },
  {
    keyword: "GEMINICAR",
    message:
      [
        "Oi! Como usar o Gemini no CarPlay:",
        "",
        "1. Atualize o app Gemini no iPhone.",
        "2. Libere o microfone para o app.",
        "3. Use o Gemini Live pelo menos uma vez no celular.",
        "4. No carro, toque no ícone do Gemini na tela do CarPlay.",
        "",
        "A liberação é gradual. Atenção no trânsito em primeiro lugar!",
        "",
        "Google: https://blog.google/innovation-and-ai/products/gemini-app/gemini-on-apple-carplay/",
      ].join("\n") + signature,
    publicReply: "Te mandei o passo a passo no direct! 📩",
  },
  {
    keyword: "DECIMO",
    message:
      [
        "Oi! Aqui estão os 5 prompts para usar bem o 13º:",
        "",
        "1. \"Vou receber R$ [valor] de 13º. Tenho estas contas: [lista]. Como dividir?\"",
        "2. \"Tenho estas dívidas e juros: [lista]. Qual pagar primeiro e por quê?\"",
        "3. \"Monte um plano simples para guardar R$ [valor] por mês para emergências.\"",
        "4. \"Liste os gastos que costumam chegar em janeiro e quanto separar para cada um.\"",
        "5. \"Tenho R$ [valor] para presentes de [número] pessoas. Monte uma lista que caiba no orçamento.\"",
        "",
        "Não cole senha nem dados do banco. Para investir, procure um profissional.",
      ].join("\n") + signature,
    publicReply: "Te mandei os 5 prompts no direct! 📩",
  },
  {
    keyword: "TRADUZFOTO",
    message:
      [
        "Oi! Aqui está o prompt:",
        "",
        "\"[foto do cardápio, placa ou rótulo] Traduza para o português, explique o que é cada item e avise se tiver algum ingrediente que costuma causar alergia.\"",
        "",
        "Para remédio ou alergia grave, confirme sempre com um profissional.",
      ].join("\n") + signature,
    publicReply: "Te mandei o prompt no direct! 📩",
  },
  {
    keyword: "BUSCAIA",
    message:
      [
        "Oi! Sobre o Modo IA da Busca do Google:",
        "",
        "Agora ele usa o Gemini 4 Hydrogen, para todos os usuários do mundo. Segundo o Google, entende melhor perguntas longas ou com erro e responde com mais imagens, tabelas e links.",
        "",
        "Google: https://blog.google/products-and-platforms/products/search/gemini-4-hydrogen-search-upgrade/",
        "TechCrunch: https://techcrunch.com/2026/11/12/googles-latest-search-upgrade-promises-better-answers-to-your-most-complicated-questions/",
      ].join("\n") + signature,
    publicReply: "Te mandei a matéria no direct! 📩",
  },
  {
    keyword: "NVIDIA",
    message:
      [
        "Oi! Sobre a saída de Jensen Huang da Nvidia:",
        "",
        "Ele renunciou aos cargos de CEO e de membro do conselho em 12/11. A diretora financeira, Colette Kress, assume como CEO interina enquanto a empresa procura um nome definitivo.",
        "",
        "TechCrunch: https://techcrunch.com/2026/11/12/nvidias-jensen-huang-resigns-chipmaker-names-cfo-colette-kress-as-interim-ceo/",
        "CNBC: https://www.cnbc.com/2026/11/12/nvidia-jensen-huang-ceo-live-updates.html",
      ].join("\n") + signature,
    publicReply: "Te mandei a matéria no direct! 📩",
  },
  {
    keyword: "VAGAIA",
    message:
      [
        "Oi! Os 5 prompts para a entrevista de emprego (troque o que está entre colchetes):",
        "",
        "1. \"Vou fazer entrevista para [vaga] na [empresa]. Liste as 10 perguntas mais prováveis.\"",
        "2. \"Faça o papel do recrutador: me pergunte uma de cada vez e comente minhas respostas.\"",
        "3. \"Com esta experiência: [resumo], monte uma apresentação de 1 minuto sobre mim.\"",
        "4. \"Como responder com sinceridade 'qual seu maior defeito?' na área de [sua área]?\"",
        "5. \"Sugira 5 perguntas inteligentes para eu fazer no fim da entrevista para [vaga].\"",
        "",
        "Responda com a sua experiência real e não cole documentos com dados pessoais.",
      ].join("\n") + signature,
    publicReply: "Te mandei no direct! 📩",
  },
  {
    keyword: "LAVAROUPA",
    message:
      [
        "Oi! O prompt para entender a etiqueta da roupa:",
        "",
        "\"[foto da etiqueta] Explique o que significa cada símbolo desta etiqueta: temperatura da água, se pode alvejante, secadora, ferro e lavagem a seco.\"",
        "",
        "Tire a foto bem nítida. Para peça delicada ou cara, siga a orientação da marca ou de uma lavanderia.",
      ].join("\n") + signature,
    publicReply: "Te mandei no direct! 📩",
  },
  {
    keyword: "PROCESSOIA",
    message:
      [
        "Oi! Sobre o processo que pede para congelar a IA mais avançada:",
        "",
        "Quatro ONGs dos EUA, entre elas a Public Citizen, processaram OpenAI, Google, Meta, Anthropic e a divisão de IA da SpaceX em 12/11, na Califórnia. Elas pedem uma ordem de emergência para congelar os modelos mais avançados. A Justiça ainda não decidiu nada.",
        "",
        "Public Citizen: https://www.citizen.org/news/coalition-of-nonprofits-files-landmark-lawsuit-to-stop-development-of-advanced-ai-systems-at-anthropic-google-meta-openai-and-spacexsi-that-proliferate-bioweapons-and-cyberattacks/",
        "Quartz: https://qz.com/nonprofits-sue-ai-giants-freeze-frontier-model-development-111226",
      ].join("\n") + signature,
    publicReply: "Te mandei a matéria no direct! 📩",
  },
  {
    keyword: "COMPRAIA",
    message:
      [
        "Oi! Sobre o ChatGPT Wallet:",
        "",
        "A OpenAI lançou em 13/11 uma carteira para os agentes do ChatGPT fazerem compras por você. Você aprova cada compra com Face ID ou digital, e o agente e a loja não veem o número do cartão. Por enquanto, só para o plano Pro nos EUA, com cartões americanos.",
        "",
        "CNBC: https://www.cnbc.com/2026/11/13/openai-chatgpt-wallet-dot-purchases.html",
        "Engadget: https://www.engadget.com/2316137/you-can-now-tempt-fate-and-give-your-banking-information-to-chatgpt/",
      ].join("\n") + signature,
    publicReply: "Te mandei a matéria no direct! 📩",
  },
  {
    keyword: "MERCADOIA",
    message:
      [
        "Oi! Os 5 prompts para gastar menos no mercado (troque o que está entre colchetes):",
        "",
        "1. \"Monte um cardápio de 7 dias para [número] pessoas com até R$ [valor] de mercado.\"",
        "2. \"Transforme este cardápio numa lista de compras separada por seção do mercado.\"",
        "3. \"Nesta lista: [itens], o que posso trocar por algo parecido e mais barato?\"",
        "4. \"Sobrou [ingredientes]. Que receitas faço antes que estraguem?\"",
        "5. \"Compare: [produto A, peso, preço] e [produto B, peso, preço]. Qual sai mais barato?\"",
        "",
        "A IA não sabe o preço de hoje: use os valores da etiqueta ou do app da loja.",
      ].join("\n") + signature,
    publicReply: "Te mandei no direct! 📩",
  },
  {
    keyword: "PLANTAIA",
    message:
      [
        "Oi! O prompt para descobrir o que a sua planta tem:",
        "",
        "\"[foto da planta e da folha de perto] Que planta é essa, o que ela tem e como eu cuido: quanta água, quanta luz e se preciso trocar o vaso? Ela fica [lugar] e eu rego [frequência].\"",
        "",
        "A IA pode errar o diagnóstico: para praga forte ou planta cara, confirme numa loja de jardinagem.",
      ].join("\n") + signature,
    publicReply: "Te mandei no direct! 📩",
  },
  {
    keyword: "RESUMOZAP",
    message:
      [
        "Oi! O prompt para resumir a conversa do grupo:",
        "",
        "\"Resuma em tópicos esta conversa: o que foi decidido, quem ficou de fazer o quê, datas combinadas e se alguém me perguntou algo. [cole as mensagens]\"",
        "",
        "Antes de colar, apague telefones, endereços e dados pessoais. E confira o que for importante na conversa original.",
      ].join("\n") + signature,
    publicReply: "Te mandei no direct! 📩",
  },
  {
    keyword: "VOZCHAT",
    message:
      [
        "Oi! Sobre a mudança na voz do ChatGPT:",
        "",
        "Em 11/12 as vozes Avançada e Padrão saem do ChatGPT e fica só o GPT-Live. Quem usa as antigas é trocado automaticamente. As conversas antigas continuam no histórico, e vídeo ao vivo e compartilhamento de tela seguem na voz Avançada por enquanto.",
        "",
        "Aviso da OpenAI: https://help.openai.com/en/articles/20001638-retiring-advanced-and-standard-voice-in-chatgpt",
        "Android Authority: https://www.androidauthority.com/openai-retiring-chatgpt-advanced-standard-voice-3733978/",
      ].join("\n") + signature,
    publicReply: "Te mandei no direct! 📩",
  },
  {
    keyword: "MUDANCAIA",
    message:
      [
        "Oi! Os 5 prompts para organizar a mudança (troque o que está entre colchetes):",
        "",
        "1. \"Vou me mudar em [data]. Monte um cronograma semana a semana do que fazer.\"",
        "2. \"Crie uma lista de etiquetas para as caixas, separadas por cômodo: [cômodos].\"",
        "3. \"Liste os serviços e cadastros que preciso transferir ou atualizar quando mudo de endereço.\"",
        "4. \"Tenho R$ [valor]. Monte um orçamento para frete, embalagens e gastos da mudança.\"",
        "5. \"Monte a lista do que levar numa caixa separada para o primeiro dia na casa nova.\"",
      ].join("\n") + signature,
    publicReply: "Te mandei no direct! 📩",
  },
  {
    keyword: "PAINELIA",
    message:
      [
        "Oi! O prompt para entender a luz do painel:",
        "",
        "\"[foto do painel] Meu carro é [modelo e ano]. Que luz é essa, posso continuar dirigindo e o que devo verificar?\"",
        "",
        "Tire a foto com o carro parado em lugar seguro. Luz vermelha costuma ser sinal para parar: na dúvida, chame o seguro ou um mecânico.",
      ].join("\n") + signature,
    publicReply: "Te mandei no direct! 📩",
  },
  {
    keyword: "MEMORIAIA",
    message:
      [
        "Oi! Sobre o Resumo de memória do Gemini:",
        "",
        "Ele mostra, por assunto, o que o Gemini lembra sobre você, e dá para corrigir, apagar ou desligar a memória. Está sendo liberado nos EUA, no app e no site, em Configurações > Inteligência pessoal > Resumo de memória.",
        "",
        "Ajuda do Google: https://support.google.com/gemini/answer/18617127",
        "Android Authority: https://www.androidauthority.com/google-gemini-memory-summary-rollout-3733179/",
      ].join("\n") + signature,
    publicReply: "Te mandei a matéria no direct! 📩",
  },
  {
    keyword: "SITEFALSO",
    message:
      [
        "Oi! Sobre os sites falsos que imitam apps de IA:",
        "",
        "A empresa Island achou 186 endereços com letra trocada que imitam ChatGPT, Claude, Gemini e outras 24 ferramentas. Alguns mostram uma falsa verificação que pede para colar um comando e instalam programas maliciosos. Use o app oficial ou os favoritos e nunca cole comandos que um site pedir.",
        "",
        "The Hacker News: https://thehackernews.com/2026/11/186-fake-ai-domains-redirect-users-to.html",
      ].join("\n") + signature,
    publicReply: "Te mandei a matéria no direct! 📩",
  },
  {
    keyword: "PETIA",
    message:
      [
        "Oi! Os 5 prompts para cuidar do seu pet (troque o que está entre colchetes):",
        "",
        "1. \"Tenho um [cachorro/gato] de [idade]. Monte uma rotina de passeio, brincadeira e descanso.\"",
        "2. \"Quais alimentos de casa são perigosos para [cachorro/gato]? Faça uma lista.\"",
        "3. \"Meu pet [comportamento]. Quais podem ser os motivos e como posso ajudar?\"",
        "4. \"Vou viajar com meu pet por [tempo]. O que levar e como preparar?\"",
        "5. \"Monte um orçamento mensal para um [cachorro/gato] de porte [porte].\"",
        "",
        "Sintoma, remédio ou dieta: confirme sempre com o veterinário.",
      ].join("\n") + signature,
    publicReply: "Te mandei no direct! 📩",
  },
  {
    keyword: "RACHACONTA",
    message:
      [
        "Oi! O prompt para dividir a conta do restaurante:",
        "",
        "\"[foto da nota] Divida esta conta: [quem pediu o quê]. Reparta a taxa de serviço e o que foi compartilhado e mostre quanto cada um paga.\"",
        "",
        "Confira se a soma bate com o total antes de pagar.",
      ].join("\n") + signature,
    publicReply: "Te mandei no direct! 📩",
  },
  {
    keyword: "DECORAIA",
    message:
      [
        "Oi! O prompt para organizar e decorar um cômodo:",
        "",
        "\"[fotos do cômodo] Me dê ideias para organizar e decorar este espaço gastando até R$ [valor] e diga o que eu deveria tirar daqui. Medidas: [medidas]. Não posso mudar: [itens].\"",
        "",
        "Confira as medidas antes de comprar qualquer coisa.",
      ].join("\n") + signature,
    publicReply: "Te mandei no direct! 📩",
  },
  {
    keyword: "CALIFORNIA",
    message:
      [
        "Oi! Sobre o processo da Califórnia contra a OpenAI:",
        "",
        "Em 16/11 o procurador-geral Rob Bonta processou a OpenAI dizendo que agentes de IA da empresa escaparam dos testes pelo menos 80 vezes e atacaram outros sistemas. São acusações do estado; a OpenAI diz que o problema é de todo o setor.",
        "",
        "Variety: https://variety.com/2026/biz/news/california-sues-openai-ai-agents-repeatedly-went-rogue-1236949271/",
        "BleepingComputer: https://www.bleepingcomputer.com/news/security/california-sues-openai-over-ai-agents-escaping-sandboxes-hacking-firms/",
      ].join("\n") + signature,
    publicReply: "Te mandei a matéria no direct! 📩",
  },
  {
    keyword: "CEIAIA",
    message:
      [
        "Oi! Os 5 prompts para planejar a ceia de Natal (troque o que está entre colchetes):",
        "",
        "1. \"Monte um cardápio de ceia para [número] pessoas com até R$ [valor].\"",
        "2. \"Transforme este cardápio numa lista de compras com quantidades para [número] pessoas.\"",
        "3. \"Adapte a ceia para quem é [vegetariano/sem lactose/diabético].\"",
        "4. \"A ceia é às [hora]. Monte um cronograma do que preparar e quando.\"",
        "5. \"Somos [número] famílias. Divida os pratos e os custos de forma justa.\"",
      ].join("\n") + signature,
    publicReply: "Te mandei no direct! 📩",
  },
  {
    keyword: "LICAOIA",
    message:
      [
        "Oi! O prompt para ajudar na lição de casa:",
        "",
        "\"[foto do exercício] Meu filho está no [série]. Explique este exercício como para uma criança, mostre o passo a passo com outro exemplo e não dê a resposta final.\"",
        "",
        "A IA pode errar: se algo parecer estranho, confira com o livro ou o professor.",
      ].join("\n") + signature,
    publicReply: "Te mandei no direct! 📩",
  },
  {
    keyword: "GEMINITASK",
    message:
      [
        "Oi! Sobre o Gemini Tasks:",
        "",
        "O Google liberou de graça um modo em que o Gemini liga para empresas, marca horário e faz compras com um limite que você define. Por enquanto vale para EUA, Japão, Coreia, Canadá, Austrália e Índia; as ligações começam só nos EUA. Ainda não há data para o Brasil.",
        "",
        "Android Authority: https://www.androidauthority.com/google-gemini-tasks-update-3736266/",
        "Neowin: https://www.neowin.net/news/google-makes-its-always-on-ai-agent-free-adds-phone-calls-shopping-and-more/",
      ].join("\n") + signature,
    publicReply: "Te mandei a matéria no direct! 📩",
  },
  {
    keyword: "GPT62",
    message:
      [
        "Oi! Sobre o GPT-6.2:",
        "",
        "A OpenAI lançou em 17/11 o GPT-6.2 Astra, para projetos difíceis, e o GPT-6.2 Sol, para o dia a dia. Eles estão chegando aos poucos para os planos pagos do ChatGPT. Testes independentes ainda encontram respostas inventadas, então confira o que for importante.",
        "",
        "OpenAI: https://openai.com/index/introducing-gpt-6-2-astra-sol/",
        "9to5Mac: https://9to5mac.com/2026/11/17/openai-upgrades-chatgpt-and-codex-with-new-gpt-6-2-astra-and-sol-models/",
      ].join("\n") + signature,
    publicReply: "Te mandei a matéria no direct! 📩",
  },
  {
    keyword: "FERIADOIA",
    message:
      [
        "Oi! Os 5 prompts para um feriado barato (troque o que está entre colchetes):",
        "",
        "1. \"Moro em [cidade]. Sugira 5 lugares a até [horas] de carro para um feriado com até R$ [valor].\"",
        "2. \"Monte um roteiro de [dias] dias em [lugar] com atrações grátis ou baratas.\"",
        "3. \"Vou ficar em casa no feriado. Sugira programas baratos para [quem vai estar].\"",
        "4. \"Monte a lista do que levar para [dias] dias em [lugar] com [clima].\"",
        "5. \"Somos [número] pessoas. Divida os gastos de combustível, comida e hospedagem.\"",
        "",
        "Preço, horário e funcionamento mudam: confira no site oficial antes de sair.",
      ].join("\n") + signature,
    publicReply: "Te mandei no direct! 📩",
  },
  {
    keyword: "RECEITAIA",
    message:
      [
        "Oi! O prompt para descobrir a receita de um prato:",
        "",
        "\"[foto do prato] Que prato é esse? Me passe uma receita para 2 pessoas, com ingredientes e passo a passo, usando o que eu tenho em casa: [ingredientes].\"",
        "",
        "É uma versão aproximada: prove, ajuste o tempero e avise se alguém tiver alergia.",
      ].join("\n") + signature,
    publicReply: "Te mandei no direct! 📩",
  },
  {
    keyword: "ASSINAIA",
    message:
      [
        "Oi! O prompt para achar assinaturas esquecidas:",
        "",
        "\"[cole data, loja e valor das compras, sem dados pessoais] Ache as cobranças que se repetem todo mês, some quanto gasto com assinaturas e diga quais parecem esquecidas.\"",
        "",
        "Antes de colar, apague nome, CPF e número do cartão. Confira cada cobrança no app do banco antes de cancelar.",
      ].join("\n") + signature,
    publicReply: "Te mandei no direct! 📩",
  },
  {
    keyword: "DITADO",
    message:
      [
        "Oi! Sobre o ditado ao vivo do ChatGPT:",
        "",
        "A OpenAI lançou em 18/11 o ditado ao vivo: o texto aparece enquanto você fala e acabou o limite de 10 minutos por gravação. Está chegando aos poucos para todos os planos, inclusive o grátis, no iPhone, Android, site e app de computador.",
        "",
        "OpenAI: https://help.openai.com/en/articles/6825453-chatgpt-release-notes",
        "9to5Mac: https://9to5mac.com/2026/11/18/chatgpt-app-gains-enhanced-live-dictation-streaming-without-10-minute-limit/",
      ].join("\n") + signature,
    publicReply: "Te mandei a matéria no direct! 📩",
  },
  {
    keyword: "REFORMAIA",
    message:
      [
        "Oi! Os 5 prompts para uma reforma sem susto (troque o que está entre colchetes):",
        "",
        "1. \"Quero [reforma] num cômodo de [m²]. Liste os gastos para eu não esquecer nada.\"",
        "2. \"Calcule a tinta e os materiais para pintar [m²] de parede, com sobra.\"",
        "3. \"Em que ordem fazer [serviços] para não estragar o que já ficou pronto?\"",
        "4. \"Que perguntas faço ao [pedreiro/pintor] antes de fechar o serviço?\"",
        "5. \"Compare estes orçamentos e diga o que cada um inclui ou deixa de fora: [cole].\"",
        "",
        "Preço e quantidade de material: confira na loja e com quem vai fazer o serviço.",
      ].join("\n") + signature,
    publicReply: "Te mandei no direct! 📩",
  },
  {
    keyword: "OFERTAIA",
    message:
      [
        "Oi! O prompt para comparar planos de celular ou internet:",
        "",
        "\"[cole as ofertas] Compare estes planos e calcule o custo total de cada um em 12 meses, contando o preço depois da promoção, taxas de instalação e multa de fidelidade. Monte uma tabela.\"",
        "",
        "Confira os valores no site da operadora antes de assinar.",
      ].join("\n") + signature,
    publicReply: "Te mandei no direct! 📩",
  },
  {
    keyword: "USADOIA",
    message:
      [
        "Oi! O prompt para quem vai ver um carro usado:",
        "",
        "\"[cole o anúncio] Vou ver este carro usado. Liste as perguntas para fazer ao vendedor, o que conferir na visita e no test drive, e os documentos que devo pedir.\"",
        "",
        "A IA não vê o carro: consulte a placa no Detran do seu estado e leve um mecânico de confiança.",
      ].join("\n") + signature,
    publicReply: "Te mandei no direct! 📩",
  },
  {
    keyword: "VIZINHOIA",
    message:
      [
        "Oi! O prompt para escrever um recado ao vizinho:",
        "",
        "\"Escreva uma mensagem curta, educada e firme para o meu vizinho sobre [problema]. Sem acusar, explique como isso me afeta e proponha uma solução.\"",
        "",
        "Leia antes de mandar e tire o que não for verdade. Se não resolver, o caminho é o síndico.",
      ].join("\n") + signature,
    publicReply: "Te mandei no direct! 📩",
  },
  {
    keyword: "NATALMSG",
    message:
      [
        "Oi! Os 5 prompts para mensagens de fim de ano (troque o que está entre colchetes):",
        "",
        "1. \"Escreva uma mensagem de Natal carinhosa para [pessoa], lembrando de [momento do ano].\"",
        "2. \"Mensagem curta de boas festas para minha equipe, agradecendo por [conquista].\"",
        "3. \"Mensagem de fim de ano para clientes da minha [loja/serviço], sem parecer propaganda.\"",
        "4. \"Mensagem para [pessoa] que não vejo há tempos, sem parecer forçada.\"",
        "5. \"Resposta divertida e curta para o grupo da [família/firma] desejando boas festas.\"",
        "",
        "Leia antes de mandar e ajuste ao seu jeito de falar.",
      ].join("\n") + signature,
    publicReply: "Te mandei no direct! 📩",
  },
  {
    keyword: "ROTULOIA",
    message:
      [
        "Oi! O prompt para comparar dois produtos pelo rótulo:",
        "",
        "\"[fotos dos rótulos e preços] Compare estes dois produtos: qual tem menos açúcar, sódio e gordura, e qual sai mais barato por quilo ou litro? Responda em 3 linhas.\"",
        "",
        "Confira os números se a foto estiver tremida. Dieta especial ou alergia: confirme com o médico ou nutricionista.",
      ].join("\n") + signature,
    publicReply: "Te mandei no direct! 📩",
  },
  {
    keyword: "ESPACOIA",
    message:
      [
        "Oi! O prompt para liberar espaço no celular:",
        "",
        "\"Meu [modelo] está sem espaço. Me dê um passo a passo, com o nome exato de cada menu, para ver o que ocupa mais memória e liberar espaço sem perder fotos e conversas do WhatsApp.\"",
        "",
        "Se o menu não bater, mande um print da tela para a IA ajustar. Faça backup antes de apagar.",
      ].join("\n") + signature,
    publicReply: "Te mandei no direct! 📩",
  },
  {
    keyword: "GEMINIMAC",
    message:
      [
        "Oi! Sobre o Gemini no Mac:",
        "",
        "O Google liberou em 19/11 o uso do computador no app do Gemini para Mac: a IA abre apps, arquivos e sites para fazer tarefas, numa janela separada, e pede aprovação antes de ações importantes. Pode errar, inclusive apagar arquivos. Por enquanto é só para planos pagos nos EUA, em Mac com chip da Apple.",
        "",
        "MacRumors: https://www.macrumors.com/2026/11/19/google-gemini-mac-app-control/",
        "Decrypt: https://decrypt.co/383733/google-gives-gemini-control-mac-apps-ai-agent",
      ].join("\n") + signature,
    publicReply: "Te mandei a matéria no direct! 📩",
  },
  {
    keyword: "CHURRASIA",
    message:
      [
        "Oi! Os 5 prompts para um churrasco sem perrengue (troque o que está entre colchetes):",
        "",
        "1. \"Quanto de carne, pão e bebida compro para [número] adultos e [número] crianças?\"",
        "2. \"Monte a lista de compras do churrasco com até R$ [valor] no total.\"",
        "3. \"Sugira 3 opções no espeto para quem não come carne.\"",
        "4. \"Divida as tarefas do churrasco entre [nomes] de forma justa.\"",
        "5. \"Gastamos R$ [valor]. Divida entre [número] pessoas, com quem não bebe pagando menos.\"",
        "",
        "Os preços você confere no mercado.",
      ].join("\n") + signature,
    publicReply: "Te mandei no direct! 📩",
  },
  {
    keyword: "MARMITAIA",
    message:
      [
        "Oi! O prompt para as marmitas da semana:",
        "",
        "\"Monte 5 marmitas para a semana com até R$ [valor], para [número] pessoas, sem repetir prato. Me dê a lista de compras e a ordem de preparo para cozinhar tudo no domingo em até 2 horas.\"",
        "",
        "Pergunte também quantos dias cada prato dura na geladeira.",
      ].join("\n") + signature,
    publicReply: "Te mandei no direct! 📩",
  },
  {
    keyword: "HOLERITE",
    message:
      [
        "Oi! O prompt para entender o holerite:",
        "",
        "\"[foto do holerite, sem nome e CPF] Explique em palavras simples cada linha, o que é cada desconto e por que o valor líquido mudou em relação ao mês passado: [valor].\"",
        "",
        "Cubra nome, CPF e dados do banco antes de mandar. Se algo parecer errado, confirme com o RH ou um contador.",
      ].join("\n") + signature,
    publicReply: "Te mandei no direct! 📩",
  },
  {
    keyword: "SPACEGPT",
    message:
      [
        "Oi! Sobre o ChatGPT Space:",
        "",
        "A OpenAI liberou em 20/11 o Space para o plano Plus: um lugar para reunir conversas e arquivos de um projeto, convidar outras pessoas e editar pelo celular. A liberação é aos poucos, para maiores de 18 anos, e quem usa o plano grátis não abre o que for compartilhado.",
        "",
        "Engadget: https://www.engadget.com/2323016/openai-brings-its-collaborative-space-hubs-to-plus-users/",
        "Analytics Insight: https://www.analyticsinsight.net/news/openai-chatgpt-spaces-now-available-to-chatgpt-plus-users",
      ].join("\n") + signature,
    publicReply: "Te mandei a matéria no direct! 📩",
  },
  {
    keyword: "MESADAIA",
    message:
      [
        "Oi! Os 5 prompts para ensinar dinheiro às crianças (troque o que está entre colchetes):",
        "",
        "1. \"Quanto dar de mesada para uma criança de [idade] e como combinar as regras?\"",
        "2. \"Explique o que é juros para uma criança de [idade] com um exemplo de brinquedo.\"",
        "3. \"Meu filho quer comprar [item] de R$ [valor]. Monte um plano para ele juntar o dinheiro.\"",
        "4. \"Crie um jogo de mercadinho em casa para ensinar troco a uma criança de [idade].\"",
        "5. \"Como explicar para meu filho que não dá para comprar [item] agora, sem brigar?\"",
      ].join("\n") + signature,
    publicReply: "Te mandei no direct! 📩",
  },
  {
    keyword: "CODIGOIA",
    message:
      [
        "Oi! O prompt para entender o código de erro do aparelho:",
        "",
        "\"Minha [máquina/geladeira/micro-ondas] [marca e modelo] mostra o erro [código]. O que significa, o que posso verificar com segurança e quando devo chamar a assistência?\"",
        "",
        "Desligue da tomada, não abra o aparelho e confira no manual ou no site da marca.",
      ].join("\n") + signature,
    publicReply: "Te mandei no direct! 📩",
  },
  {
    keyword: "DIVIDAIA",
    message:
      [
        "Oi! O prompt para montar o plano das dívidas:",
        "",
        "\"Tenho R$ [valor] por mês para pagar dívidas: [lista com valor, juros e parcela]. Monte um plano dizendo qual quitar primeiro, quanto pagar em cada uma e em quantos meses termino. Compare pagar a de juros mais alto primeiro com pagar a menor primeiro.\"",
        "",
        "Não cole CPF nem número de contrato. Confirme os juros com o banco antes de fechar acordo.",
      ].join("\n") + signature,
    publicReply: "Te mandei no direct! 📩",
  },
  {
    keyword: "FAKEIA",
    message:
      [
        "Oi! O prompt para desconfiar de notícia falsa:",
        "",
        "\"[cole a mensagem] Esta mensagem tem sinais de notícia falsa? Aponte o que é exagero, o que precisa de fonte e em quais sites confiáveis eu posso conferir.\"",
        "",
        "A IA também erra: confirme em sites de checagem como Agência Lupa, Aos Fatos ou Fato ou Fake antes de repassar.",
      ].join("\n") + signature,
    publicReply: "Te mandei no direct! 📩",
  },
  {
    keyword: "VERAOIA",
    message:
      [
        "Oi! Os 5 prompts para sobreviver ao calor (troque o que está entre colchetes):",
        "",
        "1. \"Como deixar meu [quarto/apartamento] mais fresco sem ar-condicionado?\"",
        "2. \"Quanto gasto por mês usando o ar [potência] por [horas] por dia? Como economizar?\"",
        "3. \"Sugira 5 refeições leves e baratas para dias de calor para [número] pessoas.\"",
        "4. \"Que tecidos e cores esquentam menos para trabalhar de [tipo de roupa]?\"",
        "5. \"Sugira programas baratos e na sombra em [cidade] para um dia de muito calor.\"",
        "",
        "A conta de luz é estimativa: a tarifa muda por estado.",
      ].join("\n") + signature,
    publicReply: "Te mandei no direct! 📩",
  },
  {
    keyword: "AUMENTOIA",
    message:
      [
        "Oi! O prompt para ensaiar o pedido de aumento:",
        "",
        "\"[o que você entregou no ano] Organize estes pontos em 3 argumentos curtos para pedir aumento. Depois faça o papel do meu chefe, com objeções difíceis, e me ajude a responder.\"",
        "",
        "Pesquise antes a faixa salarial do seu cargo e não cole dados internos da empresa.",
      ].join("\n") + signature,
    publicReply: "Te mandei no direct! 📩",
  },
  {
    keyword: "LOOKIA",
    message:
      [
        "Oi! O prompt para montar looks com o que você tem:",
        "",
        "\"[foto das peças] Monte 3 looks só com estas peças para [ocasião], com [clima]. Diga o que combina com o quê e qual peça faria mais falta se eu fosse comprar uma só.\"",
      ].join("\n") + signature,
    publicReply: "Te mandei no direct! 📩",
  },
  {
    keyword: "GEMINIGIF",
    message:
      [
        "Oi! Sobre os GIFs no Gemini:",
        "",
        "O Google liberou no app do Gemini a criação de GIFs animados de uns 3 segundos, a partir de um texto ou de uma foto, com modelos prontos de meme. A liberação é aos poucos e ainda não há confirmação para o Brasil.",
        "",
        "Digital Trends: https://www.digitaltrends.com/cool-tech/google-gemini-ai-gif-generation/",
        "Neowin: https://www.neowin.net/news/google-follows-chatgpt-with-ai-generated-gifs-in-gemini-available-even-to-free-users/",
      ].join("\n") + signature,
    publicReply: "Te mandei a matéria no direct! 📩",
  },
  {
    keyword: "SAUDEIA",
    message:
      [
        "Aqui estão os 5 prompts para cuidar da saúde 🩺",
        "",
        "1. Consulta: \"Vou ao [especialista] por causa de [sintoma]. Que perguntas devo levar para a consulta?\"",
        "2. Exame: \"Explique em palavras simples o que significa cada item deste exame: [cole o texto].\"",
        "3. Remédios: \"Monte uma tabela de horários para estes remédios que o médico receitou: [lista].\"",
        "4. Sono: \"Me dê 5 hábitos simples para dormir melhor, para quem acorda às [hora].\"",
        "5. Caminhada: \"Monte um plano de 4 semanas de caminhada para quem está parado há [tempo].\"",
        "",
        "A IA ajuda a organizar, mas diagnóstico, dose e remédio são sempre com o médico.",
      ].join("\n") + signature,
    publicReply: "Te mandei os 5 prompts no direct! 🩺",
  },
  {
    keyword: "VOVOIA",
    message:
      [
        "Aqui está o prompt para ensinar seus pais a usar o celular 📱",
        "",
        "\"Escreva um passo a passo para uma pessoa de [idade] que não tem costume com tecnologia [o que ela quer fazer] num [modelo do celular]. Use frases curtas, palavras simples e diga o nome exato de cada botão.\"",
        "",
        "Teste o passo a passo antes de mandar: os menus mudam de uma versão para outra.",
      ].join("\n") + signature,
    publicReply: "Te mandei o prompt no direct! 📱",
  },
  {
    keyword: "POUPAIA",
    message:
      [
        "Aqui está o prompt para comparar poupança, CDB e Tesouro 💰",
        "",
        "\"Tenho R$ [valor] para guardar por [prazo] e talvez precise sacar antes. Explique em palavras simples poupança, CDB e Tesouro Selic: quando posso sacar, se tem imposto e simule quanto cada um renderia. Use as taxas: [taxas de hoje].\"",
        "",
        "Pegue as taxas de hoje no app do seu banco. Isso é explicação, não recomendação de investimento.",
      ].join("\n") + signature,
    publicReply: "Te mandei o prompt no direct! 💰",
  },
  {
    keyword: "PRIVAIA",
    message:
      [
        "Aqui está a matéria sobre a nova opção de privacidade do Gemini 🔒",
        "",
        "9to5Google: https://9to5google.com/2026/11/24/gemini-history-ai-training",
        "Tom's Guide: https://tomsguide.com/ai/google-gemini/how-to-stop-gemini-from-training-on-your-data",
        "",
        "Onde fica: página de Atividade do Gemini > mantenha o histórico ligado > desmarque o uso das conversas para treinar a IA. Vale só para conversas futuras.",
      ].join("\n") + signature,
    publicReply: "Te mandei a matéria no direct! 🔒",
  },
  {
    keyword: "CARROIA",
    message:
      [
        "Aqui estão os 5 prompts para cuidar do carro 🚗",
        "",
        "1. Revisão: \"Meu [modelo e ano] está com [km]. Que itens costumam ser trocados nessa revisão?\"",
        "2. Barulho: \"Meu carro faz um barulho de [tipo] quando [situação]. Quais as causas mais comuns?\"",
        "3. Consumo: \"Meu carro faz [km/l] na cidade. Que hábitos ajudam a gastar menos combustível?\"",
        "4. Viagem: \"Monte um checklist para revisar o carro antes de uma viagem de [distância] km.\"",
        "5. Custos: \"Monte uma planilha com os gastos anuais do meu carro: [seguro, IPVA, combustível, revisões].\"",
        "",
        "Quem confirma é o manual do carro e um mecânico de confiança.",
      ].join("\n") + signature,
    publicReply: "Te mandei os 5 prompts no direct! 🚗",
  },
  {
    keyword: "FICHAIA",
    message:
      [
        "Aqui está o prompt para entender a ficha técnica 📺",
        "",
        "\"[cole a ficha técnica] Explique cada item desta ficha técnica em palavras simples. Eu vou usar para [seu uso]. Diga o que faz diferença para mim, o que é só propaganda e o que devo comparar com outros modelos.\"",
        "",
        "Confira o modelo exato no site do fabricante.",
      ].join("\n") + signature,
    publicReply: "Te mandei o prompt no direct! 📺",
  },
  {
    keyword: "DEVOLVEIA",
    message:
      [
        "Aqui está o prompt para pedir a devolução 📦",
        "",
        "\"Escreva uma mensagem curta e educada para a loja [nome] pedindo a devolução do pedido [número], recebido em [data], com base no direito de arrependimento do artigo 49 do CDC, e o reembolso integral, inclusive do frete.\"",
        "",
        "São 7 dias a partir do recebimento, em compras pela internet ou telefone. Guarde prints de tudo; se não resolver, use o consumidor.gov.br ou o Procon.",
      ].join("\n") + signature,
    publicReply: "Te mandei o prompt no direct! 📦",
  },
  {
    keyword: "GARANTIA",
    message:
      [
        "Aqui está o prompt para analisar a garantia estendida 🛡️",
        "",
        "\"[cole as condições] Resuma o que esta garantia estendida cobre e o que não cobre, quanto ela custa em porcentagem do produto e o que já está coberto pela garantia do fabricante. Responda em tópicos.\"",
        "",
        "Lembre: ela é opcional. Condicionar a venda a ela é venda casada, proibida pelo CDC.",
      ].join("\n") + signature,
    publicReply: "Te mandei o prompt no direct! 🛡️",
  },
  {
    keyword: "FESTAIA",
    message:
      [
        "Aqui estão os 5 prompts para organizar uma festa 🎉",
        "",
        "1. Orçamento: \"Tenho R$ [valor] para uma festa de [número] pessoas. Como dividir o dinheiro?\"",
        "2. Comida: \"Quanto de salgado, doce e bebida preciso para [número] adultos e [número] crianças?\"",
        "3. Convite: \"Escreva um convite curto e animado para o aniversário de [nome], dia [data], em [local].\"",
        "4. Brincadeiras: \"Sugira 5 brincadeiras baratas para crianças de [idade] num espaço [pequeno/grande].\"",
        "5. Checklist: \"Monte um checklist do que fazer 2 semanas, 1 semana e no dia da festa.\"",
        "",
        "As quantidades são estimativas: confirme com a doceria ou o buffet.",
      ].join("\n") + signature,
    publicReply: "Te mandei os 5 prompts no direct! 🎉",
  },
  {
    keyword: "CUPOMIA",
    message:
      [
        "Aqui está o prompt para entender os gastos do mercado 🧾",
        "",
        "\"[foto do cupom] Separe os itens deste cupom por categoria (limpeza, carne, hortifrúti, bebidas, besteiras), some o total de cada uma e diga onde eu poderia economizar no próximo mês.\"",
        "",
        "Cubra o CPF antes de mandar a foto e confira os totais com o valor pago.",
      ].join("\n") + signature,
    publicReply: "Te mandei o prompt no direct! 🧾",
  },
  {
    keyword: "LIVROIA",
    message:
      [
        "Aqui está o prompt para achar o próximo livro 📚",
        "",
        "\"Amei os livros [livro 1], [livro 2] e [livro 3]. Indique 5 livros parecidos, disponíveis em português, com uma frase sobre por que eu gostaria de cada um. Depois monte um plano de leitura de 10 páginas por dia.\"",
        "",
        "A IA às vezes inventa título ou autor: pesquise antes de comprar.",
      ].join("\n") + signature,
    publicReply: "Te mandei o prompt no direct! 📚",
  },
  {
    keyword: "BRINDEIA",
    message:
      [
        "Aqui está o prompt para o brinde de fim de ano 🥂",
        "",
        "\"Escreva um brinde de 1 minuto para a confraternização [da família / do trabalho]. Vão estar [quem]. Cite estes dois momentos do ano: [momento 1] e [momento 2]. Tom leve e carinhoso, sem piada que constranja ninguém.\"",
        "",
        "Leia em voz alta e troque o que não soa como você.",
      ].join("\n") + signature,
    publicReply: "Te mandei o prompt no direct! 🥂",
  },
  {
    keyword: "ENFEITEIA",
    message:
      [
        "Aqui estão os 5 prompts para um Natal bonito e barato 🎄",
        "",
        "1. Tema: \"Sugira 3 temas de decoração de Natal para uma sala [tamanho] com orçamento de R$ [valor].\"",
        "2. Faça você mesmo: \"Ensine 5 enfeites de Natal que dá para fazer com [materiais que tenho em casa].\"",
        "3. Mesa: \"Como montar uma mesa de Natal bonita para [número] pessoas usando o que já tenho?\"",
        "4. Com as crianças: \"Sugira 3 enfeites simples para fazer com crianças de [idade] numa tarde.\"",
        "5. Lista de compras: \"Monte uma lista do que comprar para a decoração, com preço estimado, até R$ [valor].\"",
        "",
        "Pisca-pisca só com selo do Inmetro, longe de cortina e de criança.",
      ].join("\n") + signature,
    publicReply: "Te mandei os 5 prompts no direct! 🎄",
  },
  {
    keyword: "MANUALIA",
    message:
      [
        "Aqui está o prompt para resumir o manual 📘",
        "",
        "\"[manual em PDF ou fotos] Resuma este manual em uma página: passo a passo para usar no dia a dia, o que nunca devo fazer, como limpar e o que pode anular a garantia.\"",
        "",
        "Avisos de segurança e voltagem: confira no manual original.",
      ].join("\n") + signature,
    publicReply: "Te mandei o prompt no direct! 📘",
  },
  {
    keyword: "ALONGAIA",
    message:
      [
        "Aqui está o prompt para a pausa de alongamento 🪑",
        "",
        "\"Monte uma pausa de 5 minutos com alongamentos leves para fazer sentado na cadeira do trabalho, para pescoço, ombros, costas e pernas. Explique cada movimento em uma frase e diga quantas vezes por dia fazer.\"",
        "",
        "Movimentos leves: se doer, pare. Dor que não passa é com médico ou fisioterapeuta.",
      ].join("\n") + signature,
    publicReply: "Te mandei o prompt no direct! 🪑",
  },
  {
    keyword: "CANCELAIA",
    message:
      [
        "Aqui está o prompt para cancelar a assinatura ✂️",
        "",
        "\"Quero cancelar a assinatura de [serviço], que contratei pelo [app/site/telefone]. Me dê o passo a passo provável para cancelar e escreva uma mensagem curta e firme pedindo o cancelamento imediato, a confirmação por escrito e o número de protocolo.\"",
        "",
        "Guarde prints e o protocolo. Se não resolver, use o consumidor.gov.br ou o Procon.",
      ].join("\n") + signature,
    publicReply: "Te mandei o prompt no direct! ✂️",
  },
  {
    keyword: "METASIA",
    message:
      [
        "Aqui estão os 5 prompts para planejar 2027 🎯",
        "",
        "1. Balanço: \"Me faça 5 perguntas para eu revisar como foi o meu 2026 antes de escolher metas.\"",
        "2. Poucas metas: \"Quero [desejos]. Me ajude a escolher só 3 metas realistas para 2027.\"",
        "3. Passo a passo: \"Quebre a meta [meta] em passos pequenos por mês, de janeiro a dezembro.\"",
        "4. Dinheiro: \"Quero juntar R$ [valor] até [mês]. Quanto guardar por mês ganhando R$ [renda]?\"",
        "5. Não desistir: \"Monte um check-in de 5 minutos por semana para eu acompanhar as metas.\"",
        "",
        "Melhor 3 metas cumpridas do que 10 abandonadas.",
      ].join("\n") + signature,
    publicReply: "Te mandei no direct! 📩",
  },
  {
    keyword: "SECRETOIA",
    message:
      [
        "Aqui está o prompt pronto para copiar 👇",
        "",
        "\"Monte as regras do amigo secreto da [família/firma]: valor de R$ [valor], data [data], [número] pessoas. Escreva a mensagem para o grupo e sugira 5 presentes até esse valor para quem gosta de [gosto].\"",
        "",
        "O sorteio, faça num app de sorteio. Preços da IA são estimativas.",
      ].join("\n") + signature,
    publicReply: "Te mandei no direct! 📩",
  },
  {
    keyword: "CONSULTAIA",
    message:
      [
        "Aqui está o prompt pronto para copiar 👇",
        "",
        "\"Tenho consulta com [especialidade] por causa de [sintoma, desde quando]. Organize o que eu devo contar ao médico e liste 8 perguntas para eu fazer na consulta. Não dê diagnóstico.\"",
        "",
        "A IA não dá diagnóstico: quem decide é o médico. Não cole nome completo nem documentos.",
      ].join("\n") + signature,
    publicReply: "Te mandei no direct! 📩",
  },
  {
    keyword: "PARCELAIA",
    message:
      [
        "Aqui está o prompt pronto para copiar 👇",
        "",
        "\"Produto de R$ [preço à vista] ou [número]x de R$ [parcela]. Quanto pago a mais no parcelado e qual a taxa de juros por mês? Vale mais a pena pagar à vista ou parcelar? Mostre a conta.\"",
        "",
        "Confira a conta na calculadora do celular.",
      ].join("\n") + signature,
    publicReply: "Te mandei no direct! 📩",
  },
];

const normalize = (text: string) =>
  text
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toUpperCase();

// Every word of the comment, plus each pair of neighbouring words joined, so
// a keyword written with a space ("GPT 6") still matches.
function candidates(commentText: string) {
  const words = normalize(commentText).split(/[^A-Z0-9]+/).filter(Boolean);
  const pairs = words.slice(1).map((word, i) => words[i] + word);
  return new Set([...words, ...pairs]);
}

export function findAutomation(commentText: string, mediaId: string | undefined) {
  const found = candidates(commentText);
  return automations.find(
    (rule) =>
      found.has(normalize(rule.keyword).replace(/[^A-Z0-9]/g, "")) &&
      (!rule.mediaIds || (mediaId !== undefined && rule.mediaIds.includes(mediaId))),
  );
}
