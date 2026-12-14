
import genqr from './qrcode.min.js';

function show_code(elText){
	if(! elText.value){
		alert("Input a text");
		elText.focus();
		return;
	}
	const the_lnk = elText.value;
	console.log(`GEN2 FOR LINK=${the_lnk}`);

	// Tipo 0 significa que calcula automáticamente el tamaño necesario según la longitud del texto
	var typeNumber = 0;
	var errorCorrectionLevel = 'L'; // 'L' permite más capacidad que 'H'
	var qr = genqr(typeNumber, errorCorrectionLevel);
	qr.addData(the_lnk);
	qr.make();

	// Insertarlo en el DOM (por ejemplo, como una etiqueta <img> o SVG)
	document.getElementById('qrcode').innerHTML = qr.createImgTag(4);
}

export function start_gen_qr(){
	console.log("STARTING GEN2");

	let inp_box = document.getElementById("qr_text");
	inp_box.addEventListener('keydown', async function(ev) {
		if(ev.key === "Enter"){
			show_code(inp_box);
		}
	});
}
