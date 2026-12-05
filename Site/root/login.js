import { db } from "./firebase.js";
import { collection, getDocs, query, where }
  from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

const form = document.getElementById("formLogin");
const mensagem = document.getElementById("mensagem");

form.addEventListener("submit", async (evento) => {
  evento.preventDefault();

 const email = document.getElementById("usuario").value.trim().toLowerCase();

  try {
    const consulta = query(
      collection(db, "usuarios"),
      where("email", "==", email)
    );
    const resultado = await getDocs(consulta);

    if (resultado.empty) {
      mensagem.textContent = "Usuário não encontrado!";
      mensagem.style.color = "red";
    } else {
      const dados = resultado.docs[0].data();
      mensagem.textContent = "Bem-vindo(a), " + dados.nome + "!";
      mensagem.style.color = "green";
    }
  } catch (erro) {
    console.error(erro);
    mensagem.textContent = "Erro ao conectar. Veja o Console (F12).";
    mensagem.style.color = "red";
  }
});