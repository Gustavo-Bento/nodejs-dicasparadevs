const path = require('path')

//Apenas o nome do arquivo
console.log(path.basename(__filename));

//NOme do diretorio
console.log(path.dirname(__filename));

//Extensão do arquivo
console.log(path.extname(__filename));

//Objeto com informações do arquivo
console.log(path.parse(__filename));

//Juntar caminhos
console.log(path.join(__dirname, 'test', 'test.html'));