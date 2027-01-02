"use strict";

// Catálogo conferido com o README e as versões públicas em 02/01/2027.
// A primeira versão de cada item é a estável indicada no README.
// Cada arquivo preserva o nome na release, o tamanho em bytes e o SHA-256 informado pelo GitHub.
const produtos = [
  {
    id: "key-lifecycle-p11",
    nome: "Key Lifecycle P11",
    produto: "ecoscard-rcl-keylifecycle-p11-treinamento",
    marca: "cryptoserver-p11",
    cor: "verde",
    resumo: "Conduza a cerimônia local, insira a chave em outro HSM e confira o resultado em cada destino.",
    paginas: "42 páginas",
    tempo: "12 min 38 s",
    versoes: [
      { versao: "20.27.1.1", arquivos: [
        ["ecoscard-rcl-keylifecycle-p11-manual-20.27.1.1.pdf", 861437, "fc32b8c8e13316311f15fbb3697be2ecec2ee6b6d212c01955de5cb7e017dd84"],
        ["ecoscard-rcl-keylifecycle-p11-treinamento-20.27.1.1.mp4", 12435856, "530c86ee32e8a716e994c8babc4ad418ce9cffdadb9fe538e4f03fbe0de1f139"],
        ["ecoscard-rcl-keylifecycle-p11-treinamento-20.27.1.1.srt", 13902, "4b399d44d94d5a578f5cf06375320085bc173399d646c550bb71c0e7dc7f7bfa"]
      ] }
    ]
  },
  {
    id: "key-lifecycle-kmip",
    nome: "Key Lifecycle KMIP",
    produto: "ecoscard-rcl-keylifecycle-kmip-treinamento",
    marca: "cryptoserver-kmip",
    cor: "azul",
    resumo: "Conduza cerimônias virtuais e confira o UID da chave antes de exportar pelo vHSM.",
    paginas: "73 páginas",
    tempo: "13 min 44 s",
    versoes: [
      { versao: "20.27.1.1", arquivos: [
        ["ecoscard-rcl-keylifecycle-kmip-manual-20.27.1.1.pdf", 9678332, "b57d2ed2344e949cbb4f9dc4e8f4920321125e17f119fa6eda8d3e38fc1e8301"],
        ["ecoscard-rcl-keylifecycle-kmip-treinamento-20.27.1.1.mp4", 15110324, "781eb52b96df545be153334c44eb3339ccf4abdf48fe5390e374adcad46dfad0"],
        ["ecoscard-rcl-keylifecycle-kmip-treinamento-20.27.1.1.srt", 14688, "070d2ad6ed21e2ee5916268df46fd13a188ab690efcecfdd69a4b2256927aae3"]
      ] },
      { versao: "20.26.11.25", arquivos: [
        ["ecoscard-rcl-keylifecycle-kmip-manual-20.26.11.25.pdf", 9457323, "5c6128c3c7798dc3338de8b8df6f271f808d04714d0305a862fef1887d17eb52"],
        ["ecoscard-rcl-keylifecycle-kmip-treinamento-20.26.11.25.mp4", 11132472, "0aff56eab27009bba2d48f3004650a10442521c4a7d6a01bc78551e749dc7ae1"],
        ["ecoscard-rcl-keylifecycle-kmip-treinamento-20.26.11.25.srt", 14722, "d8f24d804d528db9e842fb9e702109262258608c90e0c0d93a409422de805f6c"]
      ] }
    ]
  },
  {
    id: "ecos-company",
    nome: "Ecos Company",
    produto: "ecoscard-rcl-company-treinamento",
    marca: "ecos-company",
    cor: "lilas",
    resumo: "Encontre usuários e provedores por nome e diferencie o bloqueio por tentativas da situação cadastral.",
    paginas: "58 páginas",
    tempo: "14 min 21 s",
    versoes: [
      { versao: "20.27.1.1", arquivos: [
        ["ecoscard-rcl-company-manual-20.27.1.1.pdf", 5157429, "bce1a0968891d7ab2162a4db4871e395be1268dc9ee666395879b833940cad6a"],
        ["ecoscard-rcl-company-treinamento-20.27.1.1.mp4", 16037490, "0f316b394e579cde78d5785b3c0d51bc60428ca06074d78c13e4300204d242b6"],
        ["ecoscard-rcl-company-treinamento-20.27.1.1.srt", 15844, "f8b4bb0681bf411027f480324a4924e6efebca07ea3a1da053e55e78899dc043"]
      ] },
      { versao: "20.26.11.25-r4", arquivos: [
        ["ecoscard-rcl-company-manual-20.26.11.25-r4.pdf", 4893843, "810ffe58dbcac2b9f9fa25099a966c5c5a8b908f35c904f894520fa0b13bcb59"]
      ] },
      { versao: "20.26.11.25-r3", arquivos: [
        ["ecoscard-rcl-company-treinamento-20.26.11.25-r3.mp4", 11780519, "ef0c66a2c29081eef8443e4e3f861387c204309cbc04ab5e16a6fc982a130dae"],
        ["ecoscard-rcl-company-treinamento-20.26.11.25-r3.srt", 15653, "8701d162246b1235266990595c41b0b67ecf54989082f5329a7e74aadb77b864"]
      ] },
      { versao: "20.26.11.25-r2", arquivos: [
        ["ecoscard-rcl-company-manual-20.26.11.25-r2.pdf", 235512, "d9a99a54ef748626958382d32f1c8b160041b3fb68fe7653daa8533de5b56192"]
      ] },
      { versao: "20.26.11.25", arquivos: [
        ["ecoscard-rcl-company-manual-20.26.11.25.pdf", 236921, "0b0f4da2987457f80bc20aa78a76411dfedad4636470a51d1c47d39953317341"],
        ["ecoscard-rcl-company-treinamento-20.26.11.25.mp4", 12434108, "c5f74e238e60c6eabebf9f62ecc6d22b3cee61f520dd0eb3e4d9d0b34e6b997f"],
        ["ecoscard-rcl-company-treinamento-20.26.11.25.srt", 15673, "87d4d5e910c90ecaf7e08940fce0cd6e10c3f77ac1704c0f153c801d9660aad0"]
      ] }
    ]
  },
  {
    id: "dataprep",
    nome: "DataPrep",
    produto: "ecoscard-rcl-dataprep-treinamento",
    marca: "emv-dataprep",
    cor: "ceu",
    resumo: "Revise templates e DGIs, confira certificados EMV e verifique os vínculos de projetos Batch.",
    paginas: "240 páginas",
    tempo: "36 min 04 s",
    versoes: [
      { versao: "20.27.1.1", arquivos: [
        ["ecoscard-rcl-dataprep-manual-20.27.1.1.pdf", 25889097, "cd3f357b681896a15e117941c68b82035f0d43789b91aed10f58d735e19311a1"],
        ["ecoscard-rcl-dataprep-treinamento-20.27.1.1.mp4", 38733153, "90e280915e27a659bb9ce6c113240de935371b7e33551105bb8d5ee2fe1a7309"],
        ["ecoscard-rcl-dataprep-treinamento-20.27.1.1.srt", 40502, "757ad3ae74024fac84af4b51403334478cc27949ab113b257581f9b8eb894b79"]
      ] },
      { versao: "20.26.11.25", arquivos: [
        ["ecoscard-rcl-dataprep-manual-20.26.11.25.pdf", 25749777, "0f4e5e5c26fbd274b4cae53edeae331dc926f93ab80bad61efc1bc1df64b3564"],
        ["ecoscard-rcl-dataprep-treinamento-20.26.11.25.mp4", 27401616, "1f584ad0aab1ee20687881f2f7ed004ed96c1b54ff4e73ec0e255b183c6f716d"],
        ["ecoscard-rcl-dataprep-treinamento-20.26.11.25.srt", 39599, "06b73cff3f6c21214078dab1c9addbab1c5f8a36d927941b4ddc1dc6dd5c950a"]
      ] }
    ]
  },
  {
    id: "audit",
    nome: "Audit",
    produto: "ecoscard-rcl-audit-treinamento",
    marca: "audit",
    cor: "damasco",
    resumo: "Filtre os eventos por usuário e período, inclua o último dia e exporte o relatório com 2FA.",
    paginas: "16 páginas",
    tempo: "4 min 45 s",
    versoes: [
      { versao: "20.27.1.1", arquivos: [
        ["ecoscard-rcl-audit-manual-20.27.1.1.pdf", 531516, "1541d57048efaa2d7772ad9a11b849b297d254f466a876558dd566893068f978"],
        ["ecoscard-rcl-audit-treinamento-20.27.1.1.mp4", 4408486, "51f75d3df21a2f7260e798b8eff020131b0b4599608fb628b65b3cce9989e2d3"],
        ["ecoscard-rcl-audit-treinamento-20.27.1.1.srt", 5162, "f821a34ecd72737fcaa25c15149102d9e82a8bdf6e777dd63a2f444d677e93b8"]
      ] },
      { versao: "20.26.11.25", arquivos: [
        ["ecoscard-rcl-audit-manual-20.26.11.25.pdf", 239576, "762783aba53d7420628d4c3f18f8056dc54e56fbbb365f3f3ea47741cf316ba7"],
        ["ecoscard-rcl-audit-treinamento-20.26.11.25.mp4", 3667955, "6b855af9dadff544fbbf023b20d54d0e5956953645508be60890bac459a94c74"],
        ["ecoscard-rcl-audit-treinamento-20.26.11.25.srt", 5478, "e9aa98b7fc5a9354fdd63f4e0842dbdbd3c6c1bfdaf6cc116e1c72414b5f8134"]
      ] }
    ]
  },
  {
    id: "pix-e-spb-p11",
    nome: "PIX e SPB P11",
    produto: "ecoscard-rcl-pixspb-p11-treinamento",
    marca: "pix-spb",
    cor: "agua",
    resumo: "Confira o inventário no vHSM, importe DER ou PFX no PIX e acompanhe a troca de certificados.",
    paginas: "34 páginas",
    tempo: "9 min 52 s",
    plataforma: "cryptoserver-p11",
    versoes: [
      { versao: "20.27.1.1", arquivos: [
        ["ecoscard-rcl-pixspb-p11-manual-20.27.1.1.pdf", 4322961, "199fb14b3b21b9998cddaba0d5d55952720672396aaa48d849e86738b0a5f3c9"],
        ["ecoscard-rcl-pixspb-p11-treinamento-20.27.1.1.mp4", 11883425, "800225601476e763f4ad9405959fbbd9f52ea5b837b5d0c94f01013bd56b6444"],
        ["ecoscard-rcl-pixspb-p11-treinamento-20.27.1.1.srt", 10801, "02045a88651eb7854800d6dc619a244a8fcaaf7fc701e90d39926ac7a0250328"]
      ] },
      { versao: "20.26.12.16", arquivos: [
        ["ecoscard-rcl-pixspb-p11-manual-20.26.12.16.pdf", 4014573, "fa15798464b7424e4fb67c63819eb703c7123a71fbd21ac172859650cfc7054e"],
        ["ecoscard-rcl-pixspb-p11-treinamento-20.26.12.16.mp4", 8054276, "21558d92e391d48354cd895e94e432da88851bf875b6a487e0e8a275e578ee40"],
        ["ecoscard-rcl-pixspb-p11-treinamento-20.26.12.16.srt", 10165, "14f7b26b99718245455917d056bceabf082ce6559d8e38d4d69775c4935ad7fd"]
      ] }
    ]
  },
  {
    id: "pix-e-spb-kmip",
    nome: "PIX e SPB KMIP",
    produto: "ecoscard-rcl-pixspb-kmip-treinamento",
    marca: "pix-spb",
    cor: "anil",
    resumo: "Importe o PFX, acompanhe a validade e registre a troca de certificados PIX e SPB.",
    paginas: "35 páginas",
    tempo: "10 min 11 s",
    plataforma: "cryptoserver-kmip",
    versoes: [
      { versao: "20.27.1.1", arquivos: [
        ["ecoscard-rcl-pixspb-kmip-manual-20.27.1.1.pdf", 4884510, "667040c5f60406a312615ba9e4549f343d3c60415dc51a82656dd3abc7864b6d"],
        ["ecoscard-rcl-pixspb-kmip-treinamento-20.27.1.1.mp4", 12035436, "ca2655ec82ac0df688a109b72f5298b88b3b54150e67cd047c38f2d6e926bb23"],
        ["ecoscard-rcl-pixspb-kmip-treinamento-20.27.1.1.srt", 11049, "fc43ec7baf9d92e9fcae982c52118e2a365e8e3d2d33fe888e626cb84ddc93db"]
      ] },
      { versao: "20.26.12.25", arquivos: [
        ["ecoscard-rcl-pixspb-kmip-manual-20.26.12.25.pdf", 4596035, "32cf72c2bf1431b77d44abf22058f788307f7c5888e8beaaef9663eb18501e35"],
        ["ecoscard-rcl-pixspb-kmip-treinamento-20.26.12.25.mp4", 8612544, "3d48b90e6c1a2a7fb57b57df1e991952f8effda3b9eaab8adf687370168ccc49"],
        ["ecoscard-rcl-pixspb-kmip-treinamento-20.26.12.25.srt", 10519, "ec01b34a95624141ed936e463cb8716edbd7255ab48223878854f108517079a0"]
      ] },
      { versao: "20.26.12.24", arquivos: [
        ["ecoscard-rcl-pixspb-kmip-manual-20.26.12.24.pdf", 4662652, "2872b94a8334b73cbfbde1479d1db6715f12315c9b9321a863712f2f4e25a126"],
        ["ecoscard-rcl-pixspb-kmip-treinamento-20.26.12.24.mp4", 8562683, "2b6d932cf7dec8e5bb8af1b109d84edd025ea7a5fbb1270435fc70a555b059f0"],
        ["ecoscard-rcl-pixspb-kmip-treinamento-20.26.12.24.srt", 10458, "bbe89646e5222dcaeb87664db239d9415b42f39018b62e5a7a3929e3194266fe"]
      ] }
    ]
  }
];
