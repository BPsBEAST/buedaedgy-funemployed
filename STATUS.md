# Funemployed — v0.3.0

Modo local 3–12 jogadores; 24 profissões; 120 qualificações originais em dois baralhos (Engraçadas e Sem filtro +18), seleção individual ou combinada. Baralho engraçado por defeito. Quatro cartas por candidato, uma ou duas voltas completas de recrutadores, ordem inicial aleatória, temporizador 30/60/90 segundos ou ilimitado (aviso visual, sem terminar automaticamente), classificação com empates. Distribuição sem duplicados na ronda e reaproveitamento das cartas restantes entre rondas. Cartas responsivas e animadas, saída com confirmação.

## Validação pendente
- Alterações guardadas no GitHub; testes de execução e dispositivos ainda não realizados.
- Interface provisória: falta comparar com Wordle aprovado e incorporar fontes locais, favicon e motion system oficiais.
- Separar motor, UI, conteúdo e estilos e adicionar testes automatizados.
- Online e Party Mode não implementados; OS e Supabase não alterados.

## Próximo passo
Validar fluxo local e responsividade, alinhar UI com referência Wordle, implementar adaptador online após revisão do contrato. Integrar no OS apenas após aprovação explícita.

## v0.3.0
Separados index.html, style.css, cards.js e game.js. Cabeçalho com marca e ponto azul, seta de regresso, ajuda em diálogo nativo, foco de navegação e cartões com superfícies discretas. 120 cartas preservadas. Consultados GAME_CONTRACT e GAME_UI_STANDARD do OS. Ainda falta validar visualmente contra a referência Wordle, copiar assets oficiais, testar execução e implementar online autoritativo e Party Mode. Não integrado no OS.

Atualização de conteúdo: 100 cartas engraçadas + 100 cartas sem filtro (+18), total 200. Sem duplicados exatos dentro de cada baralho. Testes de browser pendentes.


## Revisão 32 · Base 7b6297b
Nova configuração responsiva com nomes em grelha, conta de convidado e confirmação de saída. Interface PT-PT com tipo de letra local, foco e movimento reduzido. Teste local em Chromium a 390×844, 844×390 e 1280×800, abertura de partida sem erros JavaScript. Validação em hardware físico e online pendentes. Integração no OS tratada separadamente.

## v0.4.0 · OS v34 · base 21262bf

Seleção reversível de qualificações. Online com mãos privadas, apresentações orais ou escritas, baralhos e escolha do recrutador. Testada uma ronda com três clientes e uma partida completa no motor. Chromium local a 390×844, 844×390 e 1280×800. A entrada online autónoma remete para a Biblioteca do OS. Serviços, salas e testes multicliente no OS, com transporte simulado e motor real. Falta validar em dispositivos físicos.

## OS v41 · 01/01/2027 · base 25bb7de

Uma ou duas voltas completas de recrutador. O contador online apresenta o total de rondas do servidor. Tempo de 30, 60 ou 90 segundos. Motor e sala partilhados no OS. Teste de partida completa no motor e interface móvel em Chromium com transporte simulado. Falta validar em duas redes reais.
