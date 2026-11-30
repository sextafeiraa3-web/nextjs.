# Manual da marca — Lino IA (@linoia.br)

Toda rotina (Fábrica, Fiscal, Analista) lê este arquivo antes de agir.
Seções "Dono:" só mudam quando o dono pede. Seções "Analista:" o Analista
reescreve toda segunda, com o número que justifica cada mudança.

## Dono: público e tom
- Público: brasileiros curiosos sobre IA, de pequenos empreendedores a quem só quer usar melhor o ChatGPT, o Claude e o Gemini. Não são técnicos.
- Objetivo agora: **audiência** (seguidores, compartilhamentos, salvamentos). Não vender serviços nos posts.
- Tom: direto, bem-humorado, frases curtas, sem jargão. Explicar como para um amigo esperto.
- Português do Brasil. "IA", não "AI". Valores em reais com a conversão quando a fonte está em dólar.

## Dono: regra de fonte
- Vale: comunicado, blog ou documentação oficial da empresa, ou imprensa confiável (TechCrunch, The Verge, Reuters, Folha, Estadão, Olhar Digital etc.).
- Post solto de rede social (X, Reddit, LinkedIn) só entra se uma dessas fontes confirmar; o post de origem pode ser citado junto.
- Número ou citação só com a fonte que o traz. Ressalvas da fonte vão no post ("liberando aos poucos", "só nos EUA", "em teste").
- Dia sem notícias verificadas suficientes: a vaga vira dica prática ou conceito. Nunca postar menos por falta de notícia.

## Dono: nunca fazer
- Publicar informação falsa, número inventado ou novidade sem fonte primária.
- Repetir tema ou palavra-chave dos últimos 14 dias (o validador barra).
- Prometer resultado, renda ou "ficar rico com IA". Clickbait que o vídeo não entrega.
- Usar marca, logo ou rosto de terceiros como se fossem nossos.
- Gastar créditos pagos (Kairogen) na produção diária.

## Dono: volume e redes
- 4 posts por dia: 3 vídeos (9:16, 15–30 s, narrados) + 1 carrossel (JPEG 1080×1350).
- Vídeos: Instagram Reels, Facebook Reels, TikTok e YouTube Shorts. Sem stories (cortados em 28/10 para caber no limite do plano do Metricool).
- Carrossel: Instagram (carrossel) e TikTok (fotos).

## Analista: pilares e proporção
Semana 23/11–29/11: pela terceira semana seguida, sem números por post. A leitura do Windsor continua bloqueada (o plano grátis só permite 1 conta conectada e há 3), e o Metricool não traz métricas por post do Instagram. As regras da semana 02/11–08/11 continuam valendo até haver dados:
- Mantém 2 notícias + 1 dica nos vídeos quando houver notícia confirmada. Na semana 02/11–08/11, notícia teve média de alcance 16,6 e dica/conceito 13,1.
- Na prática, a semana teve 3 notícias e 18 dicas em 21 vídeos (notícias em 23/11, 25/11 e 26/11). Entre 27/11 e 29/11 não apareceu notícia de IA confirmada por duas fontes que mexesse no dia a dia.
- Notícia só entra com efeito no dia a dia ou com conflito (conta de luz 33, escola sem Google 27, falhas no Firefox 25). Notícia de mercado ou de empresa, sem efeito para a pessoa, foi mal (IPO da Anthropic 3, robots.txt 5).
- Dica precisa resolver um problema visível e concreto (print do erro 51). Conceito abstrato ou dica de estilo foi mal (imitar estilo 3).
- Sem notícia confirmada por duas fontes, a vaga vira dica.

## Analista: horários
- Carrossel continua às 09:00 porque o validador (automation/src/validate.ts) só aceita esse horário. Testar às 11:00 continua recomendado (alcance de 3 a 6 às 09:00 em 02/11–08/11), mas depende de o dono liberar a mudança no código.
- Vídeos às 12:30, 17:00 e 19:00. Médias de alcance em 02/11–08/11: 12:30 = 15,3; 17:00 = 13,0; 19:00 = 17,0. A notícia mais forte vai às 19:00. Em dia sem notícia, vai às 19:00 a dica mais compartilhável.

## Analista: o que está funcionando
Dados de 23/11 a 29/11:
- Seguidores no Instagram: 13 de 23/11 a 28/11, sem variação (Metricool; o dado de 29/11 veio vazio). TikTok, Facebook e YouTube não publicaram nada na semana: todos os envios pelo Metricool deram ERROR por limite da conta.
- O Instagram publicou 28 de 28 posts pelo Windsor. Em 29/11, os das 17:00 e 19:00 saíram com atraso (às 18:08 e às 20:08) porque os lembretes foram desligados por volta das 13:16.
- Em 29/11, às 13:15, os posts de 29/11 e 30/11 viraram rascunho no Metricool, e os lembretes do Instagram de 30/11 foram desligados. A produção está pausada até o dono confirmar.
- Seguidores parados em 13 há 3 semanas: o volume de 4 posts por dia, só no Instagram, não está trazendo audiência. Sem números por post, não dá para saber qual formato puxar.
- Lições que continuam valendo: o gancho precisa prender em 1 segundo (cerca de 80% das pessoas pulam nos 3 primeiros segundos), começando pelo problema ou pelo número.

## Voz
- Narração por IA (Piper). Usa `voices/pt_BR-faber-medium.onnx` quando existir no repositório; senão `pt-br-edresson-low` (baixada do GitHub).
- Voz clonada do dono: depois (Kairogen, exige assinatura).
