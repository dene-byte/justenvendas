// LISTA DAS PEÇAS DO SITE
// Cada peça tem um "id" (o nome usado nas fotos) e uma "cat" (a aba onde ela aparece).
// As abas disponíveis estão em CATEGORIAS logo abaixo.
// ADICIONAR FOTO em peça que já existe: coloque o arquivo na pasta "fotos" com o próximo número (ex.: snoopy-4.jpg). Não precisa mexer aqui.
// ADICIONAR PEÇA NOVA: copie uma linha da lista, troque os textos, e coloque a foto id-1.jpg na pasta "fotos".
// A foto id-original.jpg (opcional) é a que abre quando a pessoa clica.
// TEXTO DE ABERTURA DO SITE (a frase que fica logo abaixo do título).
// Para mudar, troque só o que está entre as aspas e salve o arquivo.
var TEXTO_ABERTURA = "Pijamas e moda íntima feminina, masculina e infantil, com conforto e estilo para toda a família. Revenda Justen.";
var CATEGORIAS = ["Pijamas","Fitness","Moda íntima","Masculino","Infantil"];
var PECAS = [
  {id:"snoopy", cat:"Pijamas", nome:"Pijama longo Snoopy Love", detalhe:"Azul e branco · Tamanho G", preco:"R$ 99,90"},
  {id:"ursinhos", cat:"Pijamas", nome:"Short doll ursinhos", detalhe:"Vinho · com alça fina · Tamanho M", preco:"R$ 99,90"},
  {id:"coelhinhos", cat:"Pijamas", nome:"Short doll coelhinhos", detalhe:"Vermelho · alça fina · Tamanho M", preco:"R$ 89,90"},
  {id:"stitch", cat:"Pijamas", nome:"Short doll Stitch", detalhe:"Vermelho · alça fina · Tamanho M", preco:"R$ 69,90"},
  {id:"cupcake", cat:"Pijamas", nome:"Short doll Love cupcake", detalhe:"Branco e azul-marinho", preco:"Consulte o valor"},
  {id:"acorde", cat:"Pijamas", nome:"Short doll Acorde com um motivo", detalhe:"Branco e amarelo", preco:"R$ 39,90"},
  {id:"coracoes", cat:"Pijamas", nome:"Short doll corações", detalhe:"Azul-marinho e vermelho", preco:"Consulte o valor"},
  {id:"stitch-infantil", cat:"Infantil", nome:"Conjunto Stitch infantil", detalhe:"Preto · com bolsinha", preco:"R$ 59,90"},
  {id:"meia-calca", cat:"Fitness", nome:"Meia-calça canelada", detalhe:"Cinza e preta · Tamanho M", preco:"R$ 49,90"},
  {id:"short-fitness", cat:"Fitness", nome:"Short fitness cintura alta", detalhe:"Azul canelado", preco:"R$ 59,90"},
  {id:"fitness-preto", cat:"Fitness", nome:"Conjunto fitness preto", detalhe:"Top alças cruzadas · short cintura alta", preco:"Consulte o valor"},
  {id:"robe-floral", cat:"Pijamas", nome:"Robe floral com renda", detalhe:"Preto floral · renda vinho", preco:"Consulte o valor"},
  {id:"cueca-men", cat:"Masculino", nome:"Cueca boxer MEN", detalhe:"Preta", preco:"R$ 19,90"},
  {id:"boxer-sem-costura", cat:"Masculino", nome:"Boxer sem costura", detalhe:"Azul", preco:"R$ 19,90"},
  {id:"cueca-justen", cat:"Masculino", nome:"Cueca boxer Justen for man", detalhe:"Preta", preco:"R$ 39,90"},
  {id:"top-fitness", cat:"Fitness", nome:"Top fitness", detalhe:"Rosa", preco:"R$ 79,90"},
  {id:"top-trancado", cat:"Fitness", nome:"Top trançado", detalhe:"Bege · alças cruzadas", preco:"R$ 59,90"},
  {id:"sutia-rose", cat:"Moda íntima", nome:"Sutiã com fecho frontal", detalhe:"Rosê · alças ajustáveis", preco:"R$ 39,90"},
  {id:"sutia-preto", cat:"Moda íntima", nome:"Sutiã preto", detalhe:"Preto", preco:"R$ 99,90"},
  {id:"sutia-azul-renda", cat:"Moda íntima", nome:"Sutiã com renda", detalhe:"Azul marinho", preco:"R$ 59,90"},
  {id:"sutia-cinza-renda", cat:"Moda íntima", nome:"Sutiã com renda e laço", detalhe:"Cinza · alças pretas", preco:"R$ 59,90"},
  {id:"tangas-justen", cat:"Moda íntima", nome:"Tangas Justen", detalhe:"Várias cores", preco:"Consulte o valor"},
  {id:"calcolinha-infantil", cat:"Infantil", nome:"Calcolinha infantil", detalhe:"Estampas divertidas", preco:"Consulte o valor"},
  {id:"meias-hoahi", cat:"Masculino", nome:"Meias Hoahi algodão", detalhe:"Kit com 3 pares · 39 ao 43", preco:"Consulte o valor"},
  {id:"legging-rosa", cat:"Fitness", nome:"Legging rosa estampada", detalhe:"Cintura alta", preco:"Consulte o valor"},
  {id:"robe-azul", cat:"Pijamas", nome:"Robe azul floral com renda", detalhe:"Azul marinho · renda", preco:"R$ 99,90"},
  {id:"conjunto-elastico", cat:"Moda íntima", nome:"Conjunto top e calcinha", detalhe:"Branco · faixa azul e vermelha", preco:"Consulte o valor"},
  {id:"tanga-renda-preta", cat:"Moda íntima", nome:"Tanga fio com renda", detalhe:"Preta", preco:"Consulte o valor"},
  {id:"tanga-renda-branca", cat:"Moda íntima", nome:"Tanga fio com renda", detalhe:"Branca", preco:"Consulte o valor"},
  {id:"tanga-renda-pink", cat:"Moda íntima", nome:"Tanga fio com renda", detalhe:"Pink com renda branca", preco:"Consulte o valor"},
  {id:"tangas-elastico-largo", cat:"Moda íntima", nome:"Tangas com elástico largo", detalhe:"Verde-água e rosa", preco:"Consulte o valor"},
  {id:"tanga-cos-largo", cat:"Moda íntima", nome:"Tanga cós largo rendado", detalhe:"Preta", preco:"Consulte o valor"},
  {id:"calcinha-vinho", cat:"Moda íntima", nome:"Calcinha canelada", detalhe:"Vinho · Tamanho M", preco:"Consulte o valor"},
  {id:"meias-justen", cat:"Moda íntima", nome:"Meia soquete atoalhada", detalhe:"Kit com 3 pares · tam. 33-38", preco:"Consulte o valor"},
  {id:"conjunto-estampado", cat:"Fitness", nome:"Conjunto estampado", detalhe:"Cropped e bermuda · Tam. M", preco:"R$ 159,90"},
  {id:"conjunto-jacquard", cat:"Fitness", nome:"Conjunto jacquard", detalhe:"Azul estampado · Tam. M", preco:"R$ 159,90"},
  {id:"macaquinho-preto", cat:"Fitness", nome:"Macaquinho", detalhe:"Preto · com bolsos · P, M e G", preco:"R$ 109,90"},
  {id:"macaquinho-pink", cat:"Fitness", nome:"Macaquinho", detalhe:"Pink · com bolsos · Tam. P", preco:"R$ 109,90"},
  {id:"topper-maia-preto", cat:"Fitness", nome:"Topper Maia", detalhe:"Preto · Tam. M", preco:"R$ 79,90"},
  {id:"topper-maia-bege", cat:"Fitness", nome:"Topper Maia", detalhe:"Bege · Tam. G", preco:"R$ 79,90"},
  {id:"legging-poliester", cat:"Fitness", nome:"Legging poliéster com tela", detalhe:"Preta · Tam. P", preco:"R$ 59,90"},
  {id:"soutien-top-canelado", cat:"Fitness", nome:"Soutien top canelado", detalhe:"Rosa · Tam. GG", preco:"R$ 69,90"},
  {id:"conjunto-suplex", cat:"Fitness", nome:"Conjunto suplex marca", detalhe:"Preto e lilás · Tam. M", preco:"R$ 109,90"},
  {id:"topper-maia-roxo", cat:"Fitness", nome:"Topper Maia", detalhe:"Roxo · Tam. G", preco:"R$ 79,90"},
  {id:"topper-maia-marinho", cat:"Fitness", nome:"Topper Maia", detalhe:"Azul-marinho · Tam. M", preco:"R$ 79,90"},
];
