import { db } from "./firebase.js";
import { collection, addDoc, serverTimestamp }
  from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

const formulario = document.getElementById("formulario");
const aviso = document.getElementById("aviso");

formulario.addEventListener("submit", async (evento) => {
  evento.preventDefault();

  const nome = document.getElementById("nome").value.trim();
  const email = document.getElementById("email").value.trim().toLowerCase();

  try {
    await addDoc(collection(db, "usuarios"), {
      nome: nome,
      email: email,
      criadoEm: serverTimestamp()
    });
    aviso.textContent = "Cadastro feito! Bem-vindo(a), " + nome + "!";
    formulario.reset();
  } catch (erro) {
    console.error(erro);
    aviso.textContent = "Erro ao cadastrar. Aperte F12 e veja o Console.";
  }
});