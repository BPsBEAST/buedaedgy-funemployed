# Multiplayer — preparação

engine.mjs contém motor independente para execução num servidor de confiança. Não é ainda utilizado pela interface local nem publicado no OS. startGame cria estado; act valida identidade fornecida pelo servidor, fase e revisão; view devolve projeção privada. Nunca enviar estado integral, deck ou mãos de terceiros ao cliente.

## Integração pendente
- Usar conta/sala do OS, sem autenticação paralela. Validar identidade e pertença à sala no servidor, nunca aceitar actor arbitrário do cliente.
- Persistir estado privado e aplicar ações atomicamente com comparação de revisão. A revisão do motor por si só não impede concorrência no armazenamento.
- Projetar apenas view para cada jogador. Validar anfitrião, roster, packs, ciclos, expiração e reconexão no adaptador.
- Party Mode: ecrã público sem mãos; controladores privados autenticados, avanço e contratação pelo recrutador.
- Não inventar endpoints nem publicar migrações sem revisão e autorização.

## Testes
Executar `node --test engine.test.mjs`. Testes preparados para 3–12 jogadores, ciclos completos, cartas privadas, ações inválidas e revisões antigas. Ainda não executados.
