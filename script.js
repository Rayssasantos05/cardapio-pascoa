function chamarWhatsapp() {
  const telefone = "5516993190038"; // número do cliente
  const mensagem = "Olá! Vim pelo site e gostaria de fazer um pedido de Páscoa 🐣🍫";
  window.open(`https://wa.me/${telefone}?text=${encodeURIComponent(mensagem)}`, "_blank");
}

