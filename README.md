<a href="https://ecoscard.github.io/ecoscard-hub-web/"><img src="assets/produtos/ecoscard.svg" width="276" alt="Ecoscard"></a>

# Downloads oficiais Ecoscard

[**Abrir hub.ecoscard**](https://ecoscard.github.io/ecoscard-hub-web/) · [Aplicações](#aplicações-disponíveis) · [Treinamentos](#treinamento) · [Como instalar](#como-instalar)

Pacotes compilados para clientes e ambientes autorizados. Selecione um produto para acessar o ZIP, conferir o SHA-256 e consultar as instruções de instalação. As versões anteriores estão em [Releases](../../releases).

## Aplicações disponíveis

<table>
  <tr>
    <td align="center" width="400"><a href="#ecoscard-dashboard-p11"><img src="assets/produtos/cryptoserver-p11.png" width="54" height="54" alt=""><br><strong>Dashboard P11</strong></a></td>
    <td align="center" width="400"><a href="#ecoscard-dataprep-multos-privatesmart-config"><img src="assets/produtos/dataprep-multos.svg" width="54" height="54" alt=""><br><strong>DataPrep MULTOS</strong></a></td>
  </tr>
  <tr>
    <td align="center" width="400"><a href="#ecoscard-tke-p11"><img src="assets/produtos/tke-p11.svg" width="54" height="54" alt=""><br><strong>TKE P11</strong></a></td>
    <td align="center" width="400"><a href="#ecoscard-dataprep-batch-worker"><img src="assets/produtos/dataprep-batch.svg" width="54" height="54" alt=""><br><strong>DataPrep Batch</strong></a></td>
  </tr>
  <tr>
    <td align="center" width="400"><a href="#ecoscard-hsm-gateway-worker"><img src="assets/produtos/hsm-gateway.svg" width="54" height="54" alt=""><br><strong>HSM Gateway</strong></a></td>
    <td align="center" width="400"><a href="#ecoscard-dataprep-client"><img src="assets/produtos/dataprep-client.svg" width="54" height="54" alt=""><br><strong>DataPrep Client</strong></a></td>
  </tr>
  <tr>
    <td align="center" width="400"><a href="#ecoscard-cardanalyzer-emv"><img src="assets/produtos/cardanalyzer-emv.svg" width="54" height="54" alt=""><br><strong>CardAnalyzer EMV</strong></a></td>
    <td align="center" width="400"><a href="#ecoscard-dataprep-configeditor"><img src="assets/produtos/dataprep-editor.svg" width="54" height="54" alt=""><br><strong>DataPrep Editor</strong></a></td>
  </tr>
</table>

<!-- BEGIN ecoscard-dashboard-p11-web -->
### Ecoscard Dashboard P11

<a href="../../releases/tag/ecoscard-dashboard-p11-web-20.27.1.2"><img align="right" src="assets/produtos/cryptoserver-p11.png" width="64" height="64" alt="Abrir a versão de Dashboard P11"></a>

Dashboard P11, Ecoscard Login e CryptoServer P11 para execução local. Inclui o instalador do SQL Server Express LocalDB, o SoftHSM2 para laboratório e o guia de primeiro acesso.

| Item | Valor |
| --- | --- |
| Nome técnico | `ecoscard-dashboard-p11-web` |
| Versão atual | [20.27.1.2](../../releases/tag/ecoscard-dashboard-p11-web-20.27.1.2) — 02/01/2027 |
| Download | [`ecoscard-dashboard-p11-web-20.27.1.2-win-x64.zip`](../../releases/download/ecoscard-dashboard-p11-web-20.27.1.2/ecoscard-dashboard-p11-web-20.27.1.2-win-x64.zip) |
| SHA-256 | [`69246ce547891ad286dc2b9117382dd2fe520a62fea4a9ed5260d18005114b4a`](../../releases/download/ecoscard-dashboard-p11-web-20.27.1.2/ecoscard-dashboard-p11-web-20.27.1.2-win-x64.zip.sha256) |
| Plataforma | Windows x64, .NET 10.0.16 autocontido |
| Execução | Extraia o ZIP e abra `Iniciar.bat`. O portal abre em `http://127.0.0.1:18124`. Defina as senhas e o PIN no primeiro uso. |
| HSM externo | Use `Iniciar-com-HSM.bat` com a DLL PKCS#11 x64 do fabricante, o slot e o PIN. Consulte `LEIA-ME.html`. |
<!-- END ecoscard-dashboard-p11-web -->

<!-- BEGIN ecoscard-dataprep-multos-privatesmart-config -->
### Ecoscard DataPrep MULTOS PrivateSmart Config

<a href="../../releases/tag/ecoscard-dataprep-multos-privatesmart-config-20.26.11.24"><img align="right" src="assets/produtos/dataprep-multos.svg" width="64" height="64" alt="Abrir a versão de DataPrep MULTOS"></a>

Aplicação web para gerar as configurações DataPrep MULTOS PrivateSmart (RegistryDetail, Template Private, PaymentKeys, ALT/ALR/DAT), os componentes de chaves TDES e os PDFs da cerimônia de chaves.

| Item | Valor |
| --- | --- |
| Nome técnico | `ecoscard-dataprep-multos-privatesmart-config` (antes `EcosDataPrepConfigMultosPrivateSmart`) |
| Versão atual | [20.26.11.24](../../releases/tag/ecoscard-dataprep-multos-privatesmart-config-20.26.11.24) — 24/11/2026 |
| Download | [`ecoscard-dataprep-multos-privatesmart-config-20.26.11.24-win-x64.zip`](../../releases/download/ecoscard-dataprep-multos-privatesmart-config-20.26.11.24/ecoscard-dataprep-multos-privatesmart-config-20.26.11.24-win-x64.zip) |
| SHA-256 | `53aa17ccd2e58a4caaf7ddbe1b7172a55ad634ce203fb69ff5e109f77210ab26` |
| Plataforma | Windows x64, autocontido (não exige .NET instalado) |
| Execução | `start.ps1`, abre em `http://127.0.0.1:5080` |
<!-- END ecoscard-dataprep-multos-privatesmart-config -->

<!-- BEGIN ecoscard-dataprep-batch-worker -->
### Ecoscard DataPrep Batch Worker

<a href="../../releases/tag/ecoscard-dataprep-batch-worker-20.26.12.3"><img align="right" src="assets/produtos/dataprep-batch.svg" width="64" height="64" alt="Abrir a versão de DataPrep Batch"></a>

Serviço de processamento em lote do DataPrep (Worker Service com HSM PKCS#11/KMIP, RabbitMQ e Serilog).

| Item | Valor |
| --- | --- |
| Nome técnico | `ecoscard-dataprep-batch-worker` (antes `EcosDataPrepNetCore`) |
| Versão atual | [20.26.12.3](../../releases/tag/ecoscard-dataprep-batch-worker-20.26.12.3) — 03/12/2026 |
| Download | [`ecoscard-dataprep-batch-worker-20.26.12.3-win-x64.zip`](../../releases/download/ecoscard-dataprep-batch-worker-20.26.12.3/ecoscard-dataprep-batch-worker-20.26.12.3-win-x64.zip) |
| SHA-256 | `c4905278b8c26bbe00fc570455e207076df70f41313df03ce9d4fca592c1ac3f` |
| Plataforma | Windows x64 (self-contained, .NET 10, não exige .NET instalado); Docker `suporte472/ecoscard-dataprep-batch-worker` |
| Execução | extrair em `C:\EcosDataPrepNetCore\bin`; serviço Windows com `windows-service.ps1` (no pacote); credenciais por variável de ambiente |
<!-- END ecoscard-dataprep-batch-worker -->

<!-- BEGIN ecoscard-dataprep-client-worker -->
### Ecoscard DataPrep Client

<a href="../../releases/tag/ecoscard-dataprep-client-worker-20.26.11.21-r2"><img align="right" src="assets/produtos/dataprep-client.svg" width="64" height="64" alt="Abrir a versão de DataPrep Client"></a>

Cliente DataPrep que envia arquivos de embossing à API DataPrep e grava os arquivos de personalização. Roda em modo console (um arquivo) ou worker (monitora uma pasta, também como serviço Windows).

| Item | Valor |
| --- | --- |
| Nome técnico | `ecoscard-dataprep-client-worker` (antes `EcosDataPrep.Client`) |
| Versão atual | [20.26.11.21-r2](../../releases/tag/ecoscard-dataprep-client-worker-20.26.11.21-r2) — 21/11/2026 |
| Download | [`ecoscard-dataprep-client-worker-20.26.11.21-r2-win-x64.zip`](../../releases/download/ecoscard-dataprep-client-worker-20.26.11.21-r2/ecoscard-dataprep-client-worker-20.26.11.21-r2-win-x64.zip) |
| SHA-256 | `7dd98512fa7b870d6388ada434358455d9f5dd6b7017e1267eec9316f3c8f4e9` |
| Plataforma | Windows x64 (self-contained, não exige .NET instalado) |
| Execução | `start-worker.bat` (monitora pasta) ou `start-console.bat` (um arquivo); serviço com `install-windows-service.ps1` |
<!-- END ecoscard-dataprep-client-worker -->

<!-- BEGIN ecoscard-dataprep-configeditor-web -->
### Ecoscard DataPrep ConfigEditor

<a href="../../releases/tag/ecoscard-dataprep-configeditor-web-20.26.11.19-r5"><img align="right" src="assets/produtos/dataprep-editor.svg" width="64" height="64" alt="Abrir a versão de DataPrep Editor"></a>

Editor web das configurações do DataPrep (Bootstrap, ProjectProcessing e projetos da API), com validação, diagrama 3D, prévia de payloads e extração de ALU MULTOS.

| Item | Valor |
| --- | --- |
| Nome técnico | `ecoscard-dataprep-configeditor-web` (antes `EcosDataPrepConfigEditorGitRepo`) |
| Versão atual | [20.26.11.19-r5](../../releases/tag/ecoscard-dataprep-configeditor-web-20.26.11.19-r5) — 19/11/2026 |
| Download | [`ecoscard-dataprep-configeditor-web-20.26.11.19-r5-win-x64.zip`](../../releases/download/ecoscard-dataprep-configeditor-web-20.26.11.19-r5/ecoscard-dataprep-configeditor-web-20.26.11.19-r5-win-x64.zip) |
| SHA-256 | `902cdcd204d80833c4c316b9d749b7d4fc43a6a781c02c3effd3edd1dcb51d55` |
| Plataforma | Windows x64 (self-contained, não exige .NET instalado); Docker `suporte472/ecoscard-dataprep-configeditor-web` |
| Execução | `start.bat`, abre em `http://127.0.0.1:5098` |
<!-- END ecoscard-dataprep-configeditor-web -->

<!-- BEGIN ecoscard-cardanalyzer-emv-desktop -->
### Ecoscard CardAnalyzer EMV

<a href="../../releases/tag/ecoscard-cardanalyzer-emv-desktop-20.26.11.20"><img align="right" src="assets/produtos/cardanalyzer-emv.svg" width="64" height="64" alt="Abrir a versão de CardAnalyzer EMV"></a>

Analisador de cartões EMV: simulador de terminal PC/SC (contato e sem contato), validação de ARQC/ARPC e ODA, scripts de emissor e laudos em PDF e Word.

| Item | Valor |
| --- | --- |
| Nome técnico | `ecoscard-cardanalyzer-emv-desktop` (antes `Ecoscard.EmvCardAnalyzer`) |
| Versão atual | [20.26.11.20](../../releases/tag/ecoscard-cardanalyzer-emv-desktop-20.26.11.20) — 20/11/2026 |
| Download | [`ecoscard-cardanalyzer-emv-desktop-20.26.11.20-win-x64.zip`](../../releases/download/ecoscard-cardanalyzer-emv-desktop-20.26.11.20/ecoscard-cardanalyzer-emv-desktop-20.26.11.20-win-x64.zip) |
| SHA-256 | `1cce99a4a3f2718081f35ad0ca6863826ab9f89a997fe760976c673500885d22` |
| Plataforma | Windows x64 (self-contained, não exige .NET instalado); requer leitora com driver PC/SC |
| Execução | `Ecoscard.CardAnalyzer.Emv.Desktop.exe`; configuração autorizada do laboratório em `Data\config.private.xml` (o pacote não contém IMKs) |
<!-- END ecoscard-cardanalyzer-emv-desktop -->

<!-- BEGIN ecoscard-hsm-gateway-worker -->
### Ecoscard HSM Gateway Worker

<a href="../../releases/tag/ecoscard-hsm-gateway-worker-20.26.11.21"><img align="right" src="assets/produtos/hsm-gateway.svg" width="64" height="64" alt="Abrir a versão de HSM Gateway"></a>

Gateway TCP para comandos A1 (validação de criptograma EMV) com PKCS#11 direto no HSM. Roda como serviço Windows ou container Docker (`suporte472/ecoscard-hsm-gateway-worker`).

| Item | Valor |
| --- | --- |
| Nome técnico | `ecoscard-hsm-gateway-worker` (antes `EcosWorkerHSMGateway`) |
| Versão atual | [20.26.11.21](../../releases/tag/ecoscard-hsm-gateway-worker-20.26.11.21) — 21/11/2026 |
| Download | [`ecoscard-hsm-gateway-worker-20.26.11.21-win-x64.zip`](../../releases/download/ecoscard-hsm-gateway-worker-20.26.11.21/ecoscard-hsm-gateway-worker-20.26.11.21-win-x64.zip) |
| SHA-256 | `2720f09d0ae47557c3fcb9bea53780017a78a4114d96e998f055270449521554` |
| Plataforma | Windows x64 (self-contained, não exige .NET instalado) |
| Execução | serviço Windows com `instalar_servico.bat`; configuração em `appsettings.json` (modelo incluso) |
<!-- END ecoscard-hsm-gateway-worker -->

<!-- BEGIN ecoscard-tke-p11-desktop -->
### Ecoscard TKE P11

<a href="../../releases/tag/ecoscard-tke-p11-desktop-20.26.12.2"><img align="right" src="assets/produtos/tke-p11.svg" width="64" height="64" alt="Abrir a versão de TKE P11"></a>

Terminal Key Entry: cerimônia de chaves, importação e exportação por chave de transporte, blocos TR-31 e requisições de certificado EMV, com o HSM via PKCS#11.

| Item | Valor |
| --- | --- |
| Nome técnico | `ecoscard-tke-p11-desktop` (antes `EcosDTP_TKE_NetCore`) |
| Versão atual | [20.26.12.2](../../releases/tag/ecoscard-tke-p11-desktop-20.26.12.2) — 02/12/2026 |
| Download | [`ecoscard-tke-p11-desktop-20.26.12.2-win-x64.zip`](../../releases/download/ecoscard-tke-p11-desktop-20.26.12.2/ecoscard-tke-p11-desktop-20.26.12.2-win-x64.zip) |
| SHA-256 | `b31d8ea411f236cdcfafc27ba596fd15f55d602b77ecfdcf609c48e4008092cc` |
| Plataforma | Windows x64 (self-contained, .NET 10, não exige .NET instalado); inclui o OpenSSL 3 x64 (`libcrypto-3-x64.dll`); requer a biblioteca PKCS#11 do HSM |
| Execução | `EcosDTP_TKE_NetCore.exe`; menu escolhido em `EcosDTP_TKE_NetCore.dll.config`; biblioteca PKCS#11, slot e PIN na tela de login |
<!-- END ecoscard-tke-p11-desktop -->

## Treinamento

<!-- BEGIN treinamento -->
Manuais e vídeos do Ecos Cloud vHSM Dashboard, edição **20.27.1.1**. As aulas têm legendas em português e usam dados fictícios, sem narração. Pratique em homologação. Na capa de cada manual, selecione um tema para ir ao procedimento revisado.

### Key Lifecycle P11

<a href="https://ecoscard.github.io/ecoscard-hub-web/#key-lifecycle-p11"><img align="right" width="80" src="https://raw.githubusercontent.com/Ecoscard/.github/main/profile/assets/produtos/cryptoserver-p11.png" alt="Abrir treinamento de Key Lifecycle P11 no hub"></a>

Conduza a cerimônia local, insira a chave em outro HSM e confira o resultado em cada destino.

[**Abrir treinamento no hub ↗**](https://ecoscard.github.io/ecoscard-hub-web/#key-lifecycle-p11)

- [Manual de referência (PDF, 42 páginas)](../../releases/download/ecoscard-rcl-keylifecycle-p11-treinamento-20.27.1.1/ecoscard-rcl-keylifecycle-p11-manual-20.27.1.1.pdf)
- [Vídeo de treinamento (MP4, 12 min 38 s)](../../releases/download/ecoscard-rcl-keylifecycle-p11-treinamento-20.27.1.1/ecoscard-rcl-keylifecycle-p11-treinamento-20.27.1.1.mp4)
- [Legendas (SRT)](../../releases/download/ecoscard-rcl-keylifecycle-p11-treinamento-20.27.1.1/ecoscard-rcl-keylifecycle-p11-treinamento-20.27.1.1.srt)
- [Release 20.27.1.1 com os SHA-256](../../releases/tag/ecoscard-rcl-keylifecycle-p11-treinamento-20.27.1.1)

### Key Lifecycle KMIP

<a href="https://ecoscard.github.io/ecoscard-hub-web/#key-lifecycle-kmip"><img align="right" width="80" src="https://raw.githubusercontent.com/Ecoscard/.github/main/profile/assets/produtos/key-lifecycle-kmip.png" alt="Abrir treinamento de Key Lifecycle KMIP no hub"></a>

Conduza cerimônias virtuais e confira o UID da chave antes de exportar pelo vHSM.

[**Abrir treinamento no hub ↗**](https://ecoscard.github.io/ecoscard-hub-web/#key-lifecycle-kmip)

- [Manual de referência (PDF, 73 páginas)](../../releases/download/ecoscard-rcl-keylifecycle-kmip-treinamento-20.27.1.1/ecoscard-rcl-keylifecycle-kmip-manual-20.27.1.1.pdf)
- [Vídeo de treinamento (MP4, 13 min 44 s)](../../releases/download/ecoscard-rcl-keylifecycle-kmip-treinamento-20.27.1.1/ecoscard-rcl-keylifecycle-kmip-treinamento-20.27.1.1.mp4)
- [Legendas (SRT)](../../releases/download/ecoscard-rcl-keylifecycle-kmip-treinamento-20.27.1.1/ecoscard-rcl-keylifecycle-kmip-treinamento-20.27.1.1.srt)
- [Release 20.27.1.1 com os SHA-256](../../releases/tag/ecoscard-rcl-keylifecycle-kmip-treinamento-20.27.1.1)

### Ecos Company

<a href="https://ecoscard.github.io/ecoscard-hub-web/#ecos-company"><img align="right" width="80" src="https://raw.githubusercontent.com/Ecoscard/.github/main/profile/assets/produtos/ecos-company.png" alt="Abrir treinamento de Ecos Company no hub"></a>

Encontre usuários e provedores por nome e diferencie o bloqueio por tentativas da situação cadastral.

[**Abrir treinamento no hub ↗**](https://ecoscard.github.io/ecoscard-hub-web/#ecos-company)

- [Manual de referência (PDF, 58 páginas)](../../releases/download/ecoscard-rcl-company-treinamento-20.27.1.1/ecoscard-rcl-company-manual-20.27.1.1.pdf)
- [Vídeo de treinamento (MP4, 14 min 21 s)](../../releases/download/ecoscard-rcl-company-treinamento-20.27.1.1/ecoscard-rcl-company-treinamento-20.27.1.1.mp4)
- [Legendas (SRT)](../../releases/download/ecoscard-rcl-company-treinamento-20.27.1.1/ecoscard-rcl-company-treinamento-20.27.1.1.srt)
- [Release 20.27.1.1 com os SHA-256](../../releases/tag/ecoscard-rcl-company-treinamento-20.27.1.1)

### DataPrep

<a href="https://ecoscard.github.io/ecoscard-hub-web/#dataprep"><img align="right" width="80" src="https://raw.githubusercontent.com/Ecoscard/.github/main/profile/assets/produtos/dataprep.png" alt="Abrir treinamento de DataPrep no hub"></a>

Revise templates e DGIs, confira certificados EMV e verifique os vínculos de projetos Batch.

[**Abrir treinamento no hub ↗**](https://ecoscard.github.io/ecoscard-hub-web/#dataprep)

- [Manual de referência (PDF, 240 páginas)](../../releases/download/ecoscard-rcl-dataprep-treinamento-20.27.1.1/ecoscard-rcl-dataprep-manual-20.27.1.1.pdf)
- [Vídeo de treinamento (MP4, 36 min 04 s)](../../releases/download/ecoscard-rcl-dataprep-treinamento-20.27.1.1/ecoscard-rcl-dataprep-treinamento-20.27.1.1.mp4)
- [Legendas (SRT)](../../releases/download/ecoscard-rcl-dataprep-treinamento-20.27.1.1/ecoscard-rcl-dataprep-treinamento-20.27.1.1.srt)
- [Release 20.27.1.1 com os SHA-256](../../releases/tag/ecoscard-rcl-dataprep-treinamento-20.27.1.1)

### Audit

<a href="https://ecoscard.github.io/ecoscard-hub-web/#audit"><img align="right" width="80" src="https://raw.githubusercontent.com/Ecoscard/.github/main/profile/assets/produtos/audit.png" alt="Abrir treinamento de Audit no hub"></a>

Filtre os eventos por usuário e período, inclua o último dia e exporte o relatório com 2FA.

[**Abrir treinamento no hub ↗**](https://ecoscard.github.io/ecoscard-hub-web/#audit)

- [Manual de referência (PDF, 16 páginas)](../../releases/download/ecoscard-rcl-audit-treinamento-20.27.1.1/ecoscard-rcl-audit-manual-20.27.1.1.pdf)
- [Vídeo de treinamento (MP4, 4 min 45 s)](../../releases/download/ecoscard-rcl-audit-treinamento-20.27.1.1/ecoscard-rcl-audit-treinamento-20.27.1.1.mp4)
- [Legendas (SRT)](../../releases/download/ecoscard-rcl-audit-treinamento-20.27.1.1/ecoscard-rcl-audit-treinamento-20.27.1.1.srt)
- [Release 20.27.1.1 com os SHA-256](../../releases/tag/ecoscard-rcl-audit-treinamento-20.27.1.1)

### PIX e SPB P11

<a href="https://ecoscard.github.io/ecoscard-hub-web/#pix-e-spb-p11"><img align="right" width="80" src="https://raw.githubusercontent.com/Ecoscard/.github/main/profile/assets/produtos/pix-e-spb-p11.png" alt="Abrir treinamento de PIX e SPB P11 no hub"></a>

Confira o inventário no vHSM, importe DER ou PFX no PIX e acompanhe a troca de certificados.

[**Abrir treinamento no hub ↗**](https://ecoscard.github.io/ecoscard-hub-web/#pix-e-spb-p11)

- [Manual de referência (PDF, 34 páginas)](../../releases/download/ecoscard-rcl-pixspb-p11-treinamento-20.27.1.1/ecoscard-rcl-pixspb-p11-manual-20.27.1.1.pdf)
- [Vídeo de treinamento (MP4, 9 min 52 s)](../../releases/download/ecoscard-rcl-pixspb-p11-treinamento-20.27.1.1/ecoscard-rcl-pixspb-p11-treinamento-20.27.1.1.mp4)
- [Legendas (SRT)](../../releases/download/ecoscard-rcl-pixspb-p11-treinamento-20.27.1.1/ecoscard-rcl-pixspb-p11-treinamento-20.27.1.1.srt)
- [Release 20.27.1.1 com os SHA-256](../../releases/tag/ecoscard-rcl-pixspb-p11-treinamento-20.27.1.1)

### PIX e SPB KMIP

<a href="https://ecoscard.github.io/ecoscard-hub-web/#pix-e-spb-kmip"><img align="right" width="80" src="https://raw.githubusercontent.com/Ecoscard/.github/main/profile/assets/produtos/pix-e-spb-kmip.png" alt="Abrir treinamento de PIX e SPB KMIP no hub"></a>

Importe o PFX, acompanhe a validade e registre a troca de certificados PIX e SPB.

[**Abrir treinamento no hub ↗**](https://ecoscard.github.io/ecoscard-hub-web/#pix-e-spb-kmip)

- [Manual de referência (PDF, 35 páginas)](../../releases/download/ecoscard-rcl-pixspb-kmip-treinamento-20.27.1.1/ecoscard-rcl-pixspb-kmip-manual-20.27.1.1.pdf)
- [Vídeo de treinamento (MP4, 10 min 11 s)](../../releases/download/ecoscard-rcl-pixspb-kmip-treinamento-20.27.1.1/ecoscard-rcl-pixspb-kmip-treinamento-20.27.1.1.mp4)
- [Legendas (SRT)](../../releases/download/ecoscard-rcl-pixspb-kmip-treinamento-20.27.1.1/ecoscard-rcl-pixspb-kmip-treinamento-20.27.1.1.srt)
- [Release 20.27.1.1 com os SHA-256](../../releases/tag/ecoscard-rcl-pixspb-kmip-treinamento-20.27.1.1)
<!-- END treinamento -->

## Como instalar

1. Abra a versão atual da aplicação na tabela acima ou em [Releases](../../releases).
2. Baixe o arquivo ZIP e confira o SHA-256:
   - Windows (PowerShell): `Get-FileHash .\arquivo.zip -Algorithm SHA256`
   - Linux: `sha256sum arquivo.zip`
3. Extraia o conteúdo em uma pasta local.
4. Siga as notas da release para configurar e executar a aplicação.

## Versões

> Este repositório se chamava `Ecoscard-Dowloads` até 20/11/2026. Os links antigos são redirecionados pelo GitHub, mas use o endereço novo: `https://github.com/Ecoscard/ecoscard-downloads`.

As versões seguem a data do build no formato `YY.YY.M.D`: `20.26.11.19` corresponde a 19/11/2026. Uma segunda publicação no mesmo dia recebe o sufixo `-r2`. Releases a partir de 19/11/2026 usam a tag `<nome-técnico>-<versão>`, por exemplo `ecoscard-dataprep-multos-privatesmart-config-20.26.11.19`. Versões publicadas não são substituídas.

## Suporte

Fale com o suporte Ecoscard informando a aplicação, a versão e o SHA-256 do pacote utilizado.
