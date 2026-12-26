# Relatório Codex — JM Estoque 9.4.7

Data: 2026-11-07

## Escopo

Foi feita uma auditoria global do projeto antes das alterações. O backup pré-alteração foi salvo fora do repositório em `/data/data/com.itsaky.androidide/files/usr/tmp/jmestoque-before-removal-widget-20261107.tgz`. Alterações anteriores do worktree foram preservadas.

## Remoção da integração de mensagens

Removidos do produto: listener nativo de notificações, ponte Android, serviço, permissões e consultas de pacote exclusivas, gateway remoto, fila de pedidos, parser e testes específicos. A tela de configurações e os textos associados foram retirados. Compartilhamento genérico de texto/imagem e notificações gerais do aplicativo não foram removidos.

Arquivos removidos do projeto:

- `listener nativo exclusivo`
- `app/src/main/assets/entregas.js`
- `app/src/main/java/com/example/MainActivity.kt.codex` (cópia morta)
- testes exclusivos da integração de pedidos recebidos

O banco, os lançamentos, água, gás, farmácia, relatórios, backup, sincronização e totais físicos permanecem no aplicativo. Não houve migração nem exclusão de dados.

## Widget nativo

A implementação já usava `AppWidgetProvider`, mas a validação de APK mostrou apenas o registro básico. O provider agora usa nome explícito `com.example.JMEstoqueWidgetProvider`, descrição, preview, dimensões-alvo de células, layout inicial, redimensionamento e categoria `home_screen`. O receiver mantém `APPWIDGET_UPDATE`, `android.appwidget.provider`, `exported=true` e quatro `PendingIntent`s para Gás, Água, Farmácia e lançamento geral.

A catalogação foi validada no manifesto compilado e no XML de recursos do APK. Isso não substitui o teste físico em launcher Xiaomi/HyperOS: ainda é necessário instalar no aparelho, abrir a lista de widgets, adicionar JM Estoque e tocar nos quatro atalhos.

## Versão e validação

- `versionCode`: 100
- `versionName`: 9.4.7
- `applicationId`: `com.aistudio.jmestoque.bqkrvz` preservado
- Certificado: deve ser comparado no APK final com o certificado original antes da instalação por cima.

Testes concluídos: 8 scripts `.cjs` restantes, `./gradlew --offline :app:assembleDebug` com sucesso, `git diff --check`, inspeção do manifesto compilado, `aapt dump badging` e verificação de assinatura com sucesso. O APK debug verificável está em `app/build/outputs/apk/debug/app-debug.apk`. O Gradle também reportou `assembleRelease` como concluído, mas a inspeção do arquivo release encontrou um ZIP sem `AndroidManifest.xml`; ele foi reprovado e não é disponibilizado como instalável. O certificado debug verificado tem SHA-256 `5ddd1dfb90c132a677800df1ccfd6164cb931e41ada2a1eeaedcbcb61461038b`.

## Pendências

Não houve dispositivo físico/ADB disponível para confirmar o catálogo do launcher, renderização e navegação real do widget. A execução do GitHub Actions depende do acesso externo ao repositório e não foi declarada como concluída sem evidência. O release local não foi aceito como artefato devido ao empacotamento inválido. O debug verificável usa a configuração `debug.keystore` existente; não há evidência nesta sessão de que ela seja o certificado original de produção.



## Edição de Pendentes — 9.4.7

- Criado o módulo `app/src/main/assets/pendentes-edicao.js`, com modal responsivo, seleção do registro de origem, edição de cliente/produto/data, validação, cancelar e salvar.
- A persistência usa `loadLan()` + `saveLanArr()`; o registro é atualizado pelo identificador original e não chama `addLan()`.
- Após salvar, Pendentes, Resumo e lista de lançamentos são atualizados.
- Teste específico: `node tests/pendentes-edicao-v947.cjs` — aprovado. Suíte completa de 9 scripts `.cjs` — aprovada.
- DEBUG: `./gradlew --offline :app:assembleDebug` — BUILD SUCCESSFUL. APK: `app/build/outputs/apk/debug/app-debug.apk`.
- APK DEBUG verificado com applicationId `com.aistudio.jmestoque.bqkrvz`, versionCode 100, versionName 9.4.7 e assinatura v2 válida.
- RELEASE não foi considerado válido sem nova verificação independente de manifesto e assinatura.


## Calculadora moderna — 9.4.7

Data: 2026-11-08

### Implementação

- Substituída a calculadora inline simples por uma implementação única em `app/src/main/assets/calculadora-v947.js`.
- Adicionadas somas contínuas, subtração, multiplicação, divisão, porcentagem, precedência de operadores, números decimais com vírgula ou ponto, AC, backspace e atualização do resultado durante a digitação.
- Adicionados histórico persistido localmente na chave `jm_calc_history`, recuperação de operações, cópia do resultado e continuidade a partir do resultado anterior.
- Divisão por zero, entradas incompletas e entradas inválidas agora exibem erro sem gerar `Infinity`/`NaN` e sem criar lançamentos.
- A interface da tela Calculadora foi revisada para uso em celular, com botão de vírgula decimal, histórico, estado acessível e botões de ação.
- Nenhuma operação da calculadora chama `addLan`, `saveLanArr`, cálculo de estoque ou persistência de pagamentos. Nenhuma integração de mensagens externas foi reintroduzida.

### Testes

- `node tests/calculadora-v947.cjs` — aprovado: aritmética, soma contínua, decimais, porcentagem, continuidade após resultado, divisão por zero, histórico, recuperação e isolamento de lançamentos.
- Todos os scripts `.cjs` em `tests/` — aprovados nesta execução.
- `./gradlew --offline :app:assembleDebug` — `BUILD SUCCESSFUL`.
- APK contém `AndroidManifest.xml`.
- Application ID: `com.aistudio.jmestoque.bqkrvz`.
- Versão: `versionCode 100`, `versionName 9.4.7`.
- Assinatura DEBUG verificada com APK Signature Scheme v2; certificado SHA-256: `5ddd1dfb90c132a677800df1ccfd6164cb931e41ada2a1eeaedcbcb61461038b`.
- APK gerado: `app/build/outputs/apk/debug/app-debug.apk`, SHA-256: `65678dda01dba9b8eeb654cd534890505bac85e69335cc2b8304ecc39e8b40a9`.

### Entrega

O APK foi validado antes da cópia para `/sdcard/Download/JM-Estoque-9.4.7.apk`. O arquivo anterior não estava presente nesse caminho no momento da validação; portanto a cópia final foi uma criação/atualização após as verificações. Não houve desinstalação nem exclusão de dados do aplicativo.

## Publicação em 26/12/2026

- Fonte exportada do AndroidIDE identificada como 9.4.7 (code 100).
- Suíte atual: 10 scripts Node executados com sucesso no Termux.
- A revisão de publicação preserva o histórico do Git e a chave original configurada em GitHub Actions. O certificado local relatado acima é diferente do certificado esperado no workflow; o artefato oficial deve passar pela verificação de certificado do workflow antes de ser entregue.
- O workflow passa a obter o nome e código de versão a partir de Gradle, executar os testes e verificar pacote, versão e assinatura antes de disponibilizar o APK.
- Logs, backups, arquivos locais, dados de clientes e chaves privadas não fazem parte desta publicação. Testes antigos ausentes da exportação continuam acessíveis no histórico do Git.
- O teste físico no launcher Android permanece pendente.
- Também foram preservados dois testes anteriores de regressão (relatórios/estoque e histórico diário), adaptando apenas referências à fila legada removida. A suíte final contém 12 scripts aprovados. Os prompts antigos permanecem no histórico da versão 9.4.5 e não são parte da versão ativa.
