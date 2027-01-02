"use strict";

// Catálogo conferido com o README e as versões públicas em 02/01/2027.
// A primeira versão de cada item é a estável indicada no README.
// Cada arquivo preserva o nome na release, o tamanho em bytes e o SHA-256 informado pelo GitHub.
const produtos = [
  {
    id: "dashboard-p11",
    nome: "Dashboard P11",
    produto: "ecoscard-dashboard-p11-web",
    marca: "cryptoserver-p11",
    cor: "violeta",
    resumo: "Execute o Dashboard P11, o Ecoscard Login e o CryptoServer P11 no mesmo ambiente local.",
    instalacao: "No Windows atualizado, extraia o ZIP e abra Iniciar.bat. Conclua os assistentes do Visual C++ x64 e do LocalDB se aparecerem. Crie as senhas e o PIN. Para usar um HSM externo, consulte o LEIA-ME.html do pacote.",
    termos: "portal LocalDB SoftHSM2 PKCS#11 Visual C++ SQLWriter",
    versoes: [
      { versao: "20.27.1.2-r1", arquivos: [
        ["ecoscard-dashboard-p11-web-20.27.1.2-r1-win-x64.zip", 308025015, "b00e7052415a16dbbb6c19a7c584e5201694da9f63a85cdefa59eea819380899"],
        ["ecoscard-dashboard-p11-web-20.27.1.2-r1-win-x64.zip.sha256", 119, "d0a43f4f6422df8f5644ec9853da90ee3fc3d5af34fc7f5ad9e05af4822cbb9a"]
      ] },
      { versao: "20.27.1.2", arquivos: [
        ["ecoscard-dashboard-p11-web-20.27.1.2-win-x64.zip", 289405779, "69246ce547891ad286dc2b9117382dd2fe520a62fea4a9ed5260d18005114b4a"],
        ["ecoscard-dashboard-p11-web-20.27.1.2-win-x64.zip.sha256", 116, "fd6b987dfca66d61bc497f9fb04797d495a788d095744c1784327eee660e6b6d"]
      ] }
    ]
  },
  {
    id: "dataprep-multos",
    nome: "DataPrep MULTOS",
    produto: "ecoscard-dataprep-multos-privatesmart-config",
    marca: "emv-dataprep",
    cor: "ceu",
    resumo: "Configure o MULTOS PrivateSmart e gere os documentos da cerimônia de chaves.",
    instalacao: "Extraia o ZIP e execute start.ps1 no PowerShell. Abra o endereço local http://127.0.0.1:5080 no navegador.",
    termos: "RegistryDetail PaymentKeys TDES",
    selo: "multos",
    versoes: [
      { versao: "20.26.11.24", arquivos: [
        ["ecoscard-dataprep-multos-privatesmart-config-20.26.11.24-win-x64.zip", 52471983, "53aa17ccd2e58a4caaf7ddbe1b7172a55ad634ce203fb69ff5e109f77210ab26"],
        ["ecoscard-dataprep-multos-privatesmart-config-20.26.11.24-win-x64.zip.sha256", 135, "8bc3b6d6a3491a63abb5ed9b7e54257d9efd62cde385967734179b112f9a902b"]
      ] },
      { versao: "20.26.11.23", arquivos: [
        ["ecoscard-dataprep-multos-privatesmart-config-20.26.11.23-win-x64.zip", 52434156, "fb85d8f01677e42b7fb14fd0d526f6b39e0e897dcb10ef27edb4e1765f92d93b"],
        ["ecoscard-dataprep-multos-privatesmart-config-20.26.11.23-win-x64.zip.sha256", 135, "97bbae8fdb2e59f0012326dba4cf4cc5bc4c613384ee3ecde45595ddaea09be0"]
      ] },
      { versao: "20.26.11.20", arquivos: [
        ["ecoscard-dataprep-multos-privatesmart-config-20.26.11.20-win-x64.zip", 52434154, "e00f0e42873092db52e03a4d00c0b98e0e039542074a25999916c052e390bf66"],
        ["ecoscard-dataprep-multos-privatesmart-config-20.26.11.20-win-x64.zip.sha256", 135, "3ed0cdf7a285e17714c4206dd4989aecbeb9e650a682ae0f245bae50275f29fb"]
      ] }
    ]
  },
  {
    id: "hsm-gateway",
    nome: "HSM Gateway",
    produto: "ecoscard-hsm-gateway-worker",
    marca: "hsm-gateway",
    cor: "azul",
    resumo: "Valide criptogramas EMV com comandos A1 e acesso direto ao HSM via PKCS#11.",
    instalacao: "Extraia o ZIP e preencha o appsettings.json com as configurações do seu ambiente. Use instalar_servico.bat para instalar o serviço Windows.",
    termos: "TCP Docker",
    versoes: [
      { versao: "20.26.11.21", arquivos: [
        ["ecoscard-hsm-gateway-worker-20.26.11.21-win-x64.zip", 56497945, "2720f09d0ae47557c3fcb9bea53780017a78a4114d96e998f055270449521554"]
      ] },
      { versao: "20.26.11.20-r6", arquivos: [
        ["ecoscard-hsm-gateway-worker-20.26.11.20-r6-win-x64.zip", 56497976, "47a1de9d2b537c85dba87fe3dfbf71888b2bb93f32a007d6a1765e0e08c114a2"]
      ] },
      { versao: "20.26.11.20-r5", arquivos: [
        ["ecoscard-hsm-gateway-worker-20.26.11.20-r5-win-x64.zip", 56497970, "e186a61de258d154dcf238a07ef128681533ad2c76dff22e58ce93b7b8cf555a"]
      ] },
      { versao: "20.26.11.20-r4", arquivos: [
        ["ecoscard-hsm-gateway-worker-20.26.11.20-r4-win-x64.zip", 56497971, "9a7143dfd8ff40d0a6ea42dfc2d6d36b654bd59cdb73563403b4f788ada044c5"]
      ] }
    ]
  },
  {
    id: "tke-p11",
    nome: "TKE P11",
    produto: "ecoscard-tke-p11-desktop",
    marca: "tke-p11",
    cor: "menta",
    resumo: "Realize cerimônias de chaves e trabalhe com blocos TR-31 e certificados EMV.",
    instalacao: "Extraia o ZIP e execute EcosDTP_TKE_NetCore.exe. Na tela de login, selecione a biblioteca PKCS#11 do HSM e informe o slot e o PIN.",
    termos: "Terminal Key Entry",
    versoes: [
      { versao: "20.26.12.2", arquivos: [
        ["ecoscard-tke-p11-desktop-20.26.12.2-win-x64.zip", 57002589, "b31d8ea411f236cdcfafc27ba596fd15f55d602b77ecfdcf609c48e4008092cc"],
        ["ecoscard-tke-p11-desktop-20.26.12.2-win-x64.zip.sha256", 114, "bdebe70150cfafacb361b37b9c0046613dc1d85f9d5a5bd2e7de634c4211fa81"]
      ] },
      { versao: "20.26.12.1", arquivos: [
        ["ecoscard-tke-p11-desktop-20.26.12.1-win-x64.zip", 54872171, "9aca6ef2f7b3100a2967d18d19f1d62fc3f1f37e34064aef8e9aae4c85117141"],
        ["ecoscard-tke-p11-desktop-20.26.12.1-win-x64.zip.sha256", 114, "758f888e020539ae5434be29f62080607ef298f66a679350ce1483e083e45819"]
      ] }
    ]
  },
  {
    id: "dataprep-batch",
    nome: "DataPrep Batch",
    produto: "ecoscard-dataprep-batch-worker",
    marca: "emv-dataprep",
    cor: "lilas",
    resumo: "Processe arquivos em lote com RabbitMQ e integração ao HSM via PKCS#11 ou KMIP.",
    instalacao: "Extraia o pacote em C:\\EcosDataPrepNetCore\\bin e configure as variáveis de ambiente. O pacote inclui windows-service.ps1 para instalar o serviço Windows.",
    termos: "worker Docker",
    selo: "batch",
    versoes: [
      { versao: "20.26.12.3", arquivos: [
        ["ecoscard-dataprep-batch-worker-20.26.12.3-win-x64.zip", 52699306, "c4905278b8c26bbe00fc570455e207076df70f41313df03ce9d4fca592c1ac3f"],
        ["ecoscard-dataprep-batch-worker-20.26.12.3-win-x64.zip.sha256", 120, "2b8d2151a5f7666b20eef381d82830db51efb77292f8cf31438f1cbac20023b3"]
      ] },
      { versao: "20.26.12.1-r2", arquivos: [
        ["ecoscard-dataprep-batch-worker-20.26.12.1-r2-win-x64.zip", 52699286, "e04cc28ee6d26d58bb87928ed8b3d89c010d294750fb90418270b2f44cf8b6a8"],
        ["ecoscard-dataprep-batch-worker-20.26.12.1-r2-win-x64.zip.sha256", 123, "1754029232428b07f34e44ea6929e28881bd200afd896bf2588e79b380f94375"]
      ] },
      { versao: "20.26.12.1", arquivos: [
        ["ecoscard-dataprep-batch-worker-20.26.12.1-win-x64.zip", 52699170, "9d201397ba1016a22edd941545bc2af599f841b02a51c64328fd824d5baa86fe"],
        ["ecoscard-dataprep-batch-worker-20.26.12.1-win-x64.zip.sha256", 120, "45830d1a96e4277eefdeb0c99db26ab641b97cbbaa40292d26e1d4848da19587"]
      ] },
      { versao: "20.26.11.30-r2", arquivos: [
        ["ecoscard-dataprep-batch-worker-20.26.11.30-r2-win-x64.zip", 52695280, "3e1aa7ec7dd39ca667a06f1c673fc557c97e51d568e8a12eaf0fa37dbeac66e6"],
        ["ecoscard-dataprep-batch-worker-20.26.11.30-r2-win-x64.zip.sha256", 124, "7d7d4dcfee22c21042a6d07ba726702f4680f1249bc6dfb913f3a45813502d80"]
      ] },
      { versao: "20.26.11.30", arquivos: [
        ["ecoscard-dataprep-batch-worker-20.26.11.30-win-x64.zip", 52695170, "922a6cf007453513ffd576f722173f2b5c94898aad6242c985386b851c0e2d08"],
        ["ecoscard-dataprep-batch-worker-20.26.11.30-win-x64.zip.sha256", 121, "a77e109ac46cf606e3318895ec5771a5dc45d9a8e98d95c1ec563ee9cd3869ea"]
      ] },
      { versao: "20.26.11.28-r2", arquivos: [
        ["ecoscard-dataprep-batch-worker-20.26.11.28-r2-win-x64.zip", 52691803, "b5511a0cb8ffc0d6805d245ab361511acab5fb9b0542916836227172c650b677"],
        ["ecoscard-dataprep-batch-worker-20.26.11.28-r2-win-x64.zip.sha256", 124, "ecb84dc7592fa09afb1dbecdf1e6f35203e8f96cf313f233ac9905f13bec7ac4"]
      ] },
      { versao: "20.26.11.28", arquivos: [
        ["ecoscard-dataprep-batch-worker-20.26.11.28-win-x64.zip", 52691424, "d2c892c81e72e06feb5a0682547fd663d9826acc1d0a421c1cb31d95a22ea4e4"],
        ["ecoscard-dataprep-batch-worker-20.26.11.28-win-x64.zip.sha256", 121, "ab5a31e9cbd40d351966eb3c8c1bdacdcf0ac6e06781528256566201822d9250"]
      ] },
      { versao: "20.26.11.27-r3", arquivos: [
        ["ecoscard-dataprep-batch-worker-20.26.11.27-r3-win-x64.zip", 52691439, "49f0c4b0467ac5003c6b185e2a4c7701b9632f2fa82fba920efe3c60fad4c2f5"],
        ["ecoscard-dataprep-batch-worker-20.26.11.27-r3-win-x64.zip.sha256", 124, "25746a3f185bdfb7e2b4b87fe5fec862815c2983fbb891c08a1fdcbcb5241bb5"]
      ] },
      { versao: "20.26.11.27-r2", arquivos: [
        ["ecoscard-dataprep-batch-worker-20.26.11.27-r2-win-x64.zip", 52688939, "8b977fd69c98628b01520e38c3da271e6f49bd211b5868a25e930bf218f7e306"],
        ["ecoscard-dataprep-batch-worker-20.26.11.27-r2-win-x64.zip.sha256", 124, "b8adcc9d968ce54978f9a6ef344485ea3637d43ceed803243d277e235ee9bccb"]
      ] },
      { versao: "20.26.11.27", arquivos: [
        ["ecoscard-dataprep-batch-worker-20.26.11.27-win-x64.zip", 52688927, "ef6e683009270e234659585a8afe2e4920f5b01a3770f3923c1906699d66bbe7"],
        ["ecoscard-dataprep-batch-worker-20.26.11.27-win-x64.zip.sha256", 121, "12cbc1653cb326064210979749369993f3135abbcb8f15133115d99abafbab12"]
      ] },
      { versao: "20.26.11.26", arquivos: [
        ["ecoscard-dataprep-batch-worker-20.26.11.26-win-x64.zip", 52688910, "abe6f43a7d3022305547701a3756efd763530d927e72f0d4b05d23f6dc4bb2bc"],
        ["ecoscard-dataprep-batch-worker-20.26.11.26-win-x64.zip.sha256", 121, "59ec02837d7c7730f89d96c9a990eb86bc47668cb12e36e1ce531ae5e2e668f0"]
      ] },
      { versao: "20.26.11.24-r2", arquivos: [
        ["ecoscard-dataprep-batch-worker-20.26.11.24-r2-win-x64.zip", 52688076, "9b3100cadc99ff3e6f4186a55f84cc72b32bb3a893d53b4335c2a697fe235e47"],
        ["ecoscard-dataprep-batch-worker-20.26.11.24-r2-win-x64.zip.sha256", 124, "6c6757dd6fd319d201a9a48875ba54c71194007e9cdc219940158e2923ed16a8"]
      ] },
      { versao: "20.26.11.24", arquivos: [
        ["ecoscard-dataprep-batch-worker-20.26.11.24-win-x64.zip", 52688069, "21965c011198ace90771fdeefe6c05cab549c65646ea8c14f6e4841204de4190"],
        ["ecoscard-dataprep-batch-worker-20.26.11.24-win-x64.zip.sha256", 121, "12b9be7ad5e61735477f993bdb6dfca8de8072b2c12270fd0bdac39bc25ccd52"]
      ] },
      { versao: "20.26.11.23-r2", arquivos: [
        ["ecoscard-dataprep-batch-worker-20.26.11.23-r2-win-x64.zip", 52688082, "10f6f6e4934b40b8da770e9fb3dc0fc1237c054aef4950907e4ee2ee1a31a520"],
        ["ecoscard-dataprep-batch-worker-20.26.11.23-r2-win-x64.zip.sha256", 124, "6ee48fb6395a78d9c21e8e9ff7f263f9da291fde866f6b16cf4ce0125042040e"]
      ] },
      { versao: "20.26.11.20", arquivos: [
        ["ecoscard-dataprep-batch-worker-20.26.11.20-win-x64.zip", 51939340, "1058417aaaec9b1e4cf9a47c4b86ef5612183d7e2b51fecc3f3b7f2e88d865aa"],
        ["ecoscard-dataprep-batch-worker-20.26.11.20-win-x64.zip.sha256", 121, "600a98c3b11aa21e0126b249f950d279c17ce5afe8f450d586849371b434dcf0"],
        ["windows-service.ps1", 6814, "13852e4a89cd27a61276e7dd8896934596a1a4716e5dff66e3d230d2ba5f8cee"]
      ] }
    ]
  },
  {
    id: "cardanalyzer-emv",
    nome: "CardAnalyzer EMV",
    produto: "ecoscard-cardanalyzer-emv-desktop",
    marca: "cardanalyzer-emv",
    cor: "pessego",
    resumo: "Analise cartões com e sem contato, simule um terminal PC/SC e gere laudos em PDF ou Word.",
    instalacao: "Instale o driver PC/SC da leitora. Extraia o ZIP e abra Ecoscard.CardAnalyzer.Emv.Desktop.exe. Use a configuração autorizada do laboratório.",
    termos: "Private Label laboratório ARQC ARPC ODA",
    versoes: [
      { versao: "20.26.11.20", arquivos: [
        ["ecoscard-cardanalyzer-emv-desktop-20.26.11.20-win-x64.zip", 51364322, "1cce99a4a3f2718081f35ad0ca6863826ab9f89a997fe760976c673500885d22"],
        ["ecoscard-cardanalyzer-emv-desktop-20.26.11.20-win-x64.zip.sha256", 123, "1d4b2da1256a49eeebefc006b3e062db2027f709d30cb5b6b94b17b0e72f0a7c"]
      ] },
      { versao: "20.26.12.18-private-label", arquivos: [
        ["Ecoscard-CardAnalyser-PrivateLabel-20.26.12.18-win-x64.zip", 53204749, "b596c8e4e635837c1749b0a0cd2a7b72ced9cddf836f0c72a810ff299193f964"],
        ["Ecoscard-CardAnalyser-PrivateLabel-20.26.12.18-win-x64.zip.sha256", 126, "98c2e801e5f7008ebbbedd339360b1ad190818dbd12efce00bf55e9bc81b8f27"]
      ] }
    ]
  },
  {
    id: "dataprep-client",
    nome: "DataPrep Client",
    produto: "ecoscard-dataprep-client-worker",
    marca: "emv-dataprep",
    cor: "agua",
    resumo: "Envie arquivos de embossing à API DataPrep e salve os dados de personalização.",
    instalacao: "Extraia o ZIP. Para processar um arquivo, execute start-console.bat. Para monitorar uma pasta, abra start-worker.bat.",
    termos: "serviço Windows",
    selo: "client",
    versoes: [
      { versao: "20.26.11.21-r2", arquivos: [
        ["ecoscard-dataprep-client-worker-20.26.11.21-r2-win-x64.zip", 49047831, "7dd98512fa7b870d6388ada434358455d9f5dd6b7017e1267eec9316f3c8f4e9"]
      ] },
      { versao: "20.26.11.21", arquivos: [
        ["ecoscard-dataprep-client-worker-20.26.11.21-win-x64.zip", 49047803, "acfb37f331fd5593f3e0fa2fd74bc91fd214c59ada70707454ecfad04a334a38"]
      ] },
      { versao: "20.26.11.20-r3", arquivos: [
        ["ecoscard-dataprep-client-worker-20.26.11.20-r3-win-x64.zip", 49047825, "5de99cee870f9fed76a73815180184a414d63815c1cfaeeabdf2165d4e83dac3"]
      ] },
      { versao: "20.26.11.20-r2", arquivos: [
        ["ecoscard-dataprep-client-worker-20.26.11.20-r2-win-x64.zip", 49047815, "d5d51d23be7fb3261c765b43828cf396af3ae705f363f8ef555491b1b58495a7"]
      ] },
      { versao: "20.26.11.20", arquivos: [
        ["ecoscard-dataprep-client-worker-20.26.11.20-win-x64.zip", 49047786, "ab3b986ece9a398e906abdff29225a1a31922b5a38c9363a1aa3e63de0d41013"]
      ] },
      { versao: "20.26.11.19-r5", arquivos: [
        ["ecoscard-dataprep-client-worker-20.26.11.19-r5-win-x64.zip", 49047815, "90bf691c33819da233c3484c44b5c92b19e583683b094f1ca2519363d01a3d39"]
      ] }
    ]
  },
  {
    id: "dataprep-editor",
    nome: "DataPrep Editor",
    produto: "ecoscard-dataprep-configeditor-web",
    marca: "emv-dataprep",
    cor: "azul",
    resumo: "Edite configurações e valide projetos da API DataPrep com uma prévia dos dados e um diagrama 3D.",
    instalacao: "Extraia o ZIP e execute start.bat. Abra o endereço local http://127.0.0.1:5098 no navegador.",
    termos: "Bootstrap ProjectProcessing ALU MULTOS Docker",
    selo: "editor",
    versoes: [
      { versao: "20.26.11.19-r5", arquivos: [
        ["ecoscard-dataprep-configeditor-web-20.26.11.19-r5-win-x64.zip", 48697877, "902cdcd204d80833c4c316b9d749b7d4fc43a6a781c02c3effd3edd1dcb51d55"]
      ] }
    ]
  }
];
