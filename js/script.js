
var categorias = document.querySelectorAll(".categoria");
for (var i = 0; i < categorias.length; i++) {
	categorias[i].addEventListener("click", function() {
		for (var j = 0; j < categorias.length; j++) {
			categorias[j].classList.remove("selecionada");
		}
		this.classList.add("selecionada");
	});
}
var pesquisa = document.getElementById("pesquisa");
var eventos = document.querySelectorAll(".agenda-evento");
var semResultado = document.getElementById("semResultado");
pesquisa.addEventListener("input", function() {
	var texto = pesquisa.value.toLowerCase().trim();
	var encontrados = 0;
	for (var i = 0; i < eventos.length; i++) {
		var conteudo = eventos[i].textContent.toLowerCase();
		if (conteudo.includes(texto)) {
			eventos[i].style.display = "flex";
			encontrados++;
		} else {
			eventos[i].style.display = "none";
		}
	}
	if (encontrados === 0) {
		semResultado.style.display = "block";
	} else {
		semResultado.style.display = "none";
	}
});
