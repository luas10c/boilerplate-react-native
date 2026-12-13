# PENDING.md - MyApp

Lista de itens ainda pendentes para concluir a aplicação (desktop, web e mobile).

## Status atual

- `npm run dev:desktop` funciona sem erros.
- `npm run build:web` funciona.
- `npm run start:mobile` inicia o Metro sem erros de configuração.
- A sinalização WebSocket desktop/mobile está implementada no Rust.
- O desktop recebe vídeo H264 via WebRTC e exibe preview via MSE.
- A câmera virtual está implementada apenas para Linux/V4L2 e ainda não está exposta por comandos/UI.

## Mobile

- [x] Restaurar a UI principal em `apps/mobile/src/app.tsx` a partir de `apps/mobile/src/app_backup.tsx`.
- [ ] Adaptar a UI antiga para o setup atual do Uniwind/Tailwind (`globals.css`, `className`).
- [x] Validar `MobileWebRtcPeer` e captura de câmera no emulador Android.
- [ ] Implementar permissões de câmera para iOS (hoje focado em Android em `camera-permissions.ts`).
- [ ] Ajustar resolução/bitrate para câmeras que não suportam 1920x1080/30fps.
- [ ] Adicionar tratamento de reconexão e cleanup completo no mobile.
- [ ] Configurar build Android/iOS, assinatura e variáveis de ambiente.
- [x] Testar em emulador Android (Pixel 8 AVD validado e executando).

## Desktop - câmera virtual

- [ ] Implementar câmera virtual no Windows (DirectShow/OBS Virtual Camera).
- [ ] Implementar câmera virtual no macOS (CoreMediaIO DAL plugin).
- [x] Expor comandos Tauri para iniciar/parar/selecionar dispositivo virtual.
- [x] Adicionar UI desktop para status e seleção da câmera virtual.
- [x] Melhorar tratamento de erros de escrita no V4L2 e suporte a YUYV / YU12 para Discord, Teams e Meet.
- [x] Corrigir erro de socket mDNS (`os error 19`) desativando modo multicast no Linux.
- [x] Corrigir geração de ICE candidates no desktop para usar IPs reais de rede local em vez de `0.0.0.0`.
- [x] Normalizar formato de ICE candidate no mobile para aceitar strings e objetos sem falhar.
- [x] Iniciar transmissão automaticamente ao conectar no mobile para experiência de 1 clique.
- [x] Manter o preview montado no desktop ao alternar entre abas Studio e Câmera Virtual.
- [ ] Adicionar backpressure/controle de FPS para não sobrecarregar CPU.
- [x] Validar formato/pixel format suportado por cada app consumidor (Discord, Teams, Zoom).

## Desktop - recepção de vídeo

- [x] Tornar a decodificação H264 compatível com múltiplos perfis de mobile (Baseline, Constrained, Main, High).
- [x] Corrigir decodificação OpenH264 garantindo SPS/PPS antes das slices IDR.
- [ ] Melhorar recuperação de perda de pacotes/keyframes.
- [ ] Evitar decodificar todo frame duas vezes (preview MSE + câmera virtual).
- [ ] Adicionar métricas de latência e qualidade no desktop.

## Sinalização e rede

- [ ] Adicionar autenticação/validação mais forte do session code.
- [ ] Tratar reconexão automática no desktop e mobile.
- [ ] Evitar conflito de portas fixas (1420, 19444, 9339).
- [ ] Documentar uso em redes diferentes (firewall, IP local).

## Web/Desktop UI

- [ ] Revisar acessibilidade e responsividade da UI Tauri.
- [ ] Adicionar testes de componentes (hoje não há testes).
- [ ] Revisar warnings de hooks/exhaustive-deps no ESLint.

## Qualidade e entrega

- [ ] Adicionar testes unitários/integrados para Rust e TypeScript.
- [ ] Configurar CI para build desktop/web/mobile.
- [ ] Configurar assinatura e updater do Tauri.
- [ ] Atualizar README com instruções de instalação e uso.
- [ ] Criar pacotes de release para Linux, Windows e macOS.

## Observações

- As crates em `crates/` estão vazias e podem ser usadas para compartilhar protocolo/plataforma.
- O backup `apps/mobile/src/app_backup.tsx` contém a UI mobile completa e deve ser a base para restaurar `app.tsx`.

## Atualizações da análise automatizada

### Já corrigidos nesta rodada
- [x] `metro.config.cjs` migrado para `metro.config.js` em ESM.
- [x] `withUniwindConfig` recebeu `cssEntryFile`.
- [x] iOS `SceneDelegate` usa o módulo `myapp` em vez de `RnDiffApp`.
- [x] Caminho do `SceneDelegate.swift` corrigido no `project.pbxproj`.
- [x] `eslint-plugin-tailwindcss` aponta para `src/globals.css`.
- [x] Lint web sem erros.
- [x] Alias `build-android:mobile` adicionado no `package.json` raiz.
- [x] Versão do Node nos workflows alinhada para `26.x`.
- [x] Câmera virtual Linux inicial implementada.

### Pendências adicionais identificadas
- [ ] `qrcode.react` está declarado na web mas não é usado.
- [ ] Tipos `ReceiverVideoInitSegmentEvent` e `ReceiverVideoFragmentEvent` na web não são consumidos.
- [ ] Preview MSE assume H264/AVCC e não tem fallback de codec.
- [ ] Configurações da UI desktop não são persistidas.
- [ ] `DesktopSignalingClient` tem retry que pode mascarar desconexões.
- [ ] Serviço foreground Android existe mas não é chamado pelo JS.
- [ ] `react-native-vision-camera` está declarado mas não é usado.
- [ ] Mobile signaling não tem reconexão/backoff.
- [ ] Permissão de câmera no iOS é assumida como concedida.
- [ ] Updater endpoint ainda aponta para projeto antigo (`keira4`).
- [ ] Crates de plataforma e protocolo estão vazios.
- [ ] `base64` e `jpeg-encoder` não são usados no desktop.
- [ ] Não há áudio, STUN/TURN ou suporte a redes externas.
- [ ] Preview bridge usa porta fixa `19444`.
- [ ] Não há testes automatizados.
