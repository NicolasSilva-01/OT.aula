const usuarios = [
  { nome: "Ana", ativo: true },
  { nome: "Carlos", ativo: true },
  { nome: "Bruna", ativo: false }
];
const usuariosFormatados = usuarios.map(usuario => 
  `${usuario.nome} - ${usuario.ativo ? "Ativo" : "Inativo"}`
);
console.log(usuariosFormatados);
