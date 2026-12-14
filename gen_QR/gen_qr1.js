
let qrcode = new QRCode("qrcode");

function show_code(elText){
	if(! elText.value){
		alert("Input a text");
		elText.focus();
		return;
	}
	const the_lnk = elText.value;
	console.log(`GEN1 FOR LINK=${the_lnk}`);

	qrcode.makeCode(the_lnk);
}

export function start_gen_qr(){
	console.log("STARTING GEN1");

	let inp_box = document.getElementById("qr_text");
	inp_box.addEventListener('keydown', async function(ev) {
		if(ev.key === "Enter"){
			show_code(inp_box);
		}
	});
}

