window.addEventListener("load", () => {
   const areaTexto = document.querySelector('.areaText');
   areaTexto.focus();
});

function formatarText(){
    const areaTexto = document.querySelector('.areaText');
    const resultado = document.getElementById('result');

    const tamanho = (areaTexto.value).length;
    const texto = areaTexto.value;
    

    if (tamanho === 0){
        resultado.innerHTML = "🚨Por favor: Digite o texto para ser formatado!"
    }else{
        if (document.getElementById('maiuscula').checked){
            areaTexto.value = texto.toUpperCase();
            resultado.innerHTML = "✅ Texto formatado com sucesso!"
            setTimeout(() => {
                resultado.innerHTML = "";
            }, 2000);
        }
        else if(document.getElementById('minuscula').checked){
            areaTexto.value = texto.toLowerCase();
            resultado.innerHTML = "✅ Texto formatado com sucesso!";
            setTimeout(() => {
                resultado.innerHTML = "";
            },2000);
        }
        else if(document.getElementById('capitalize').checked){
            areaTexto.value = texto
            .toLowerCase()
            .replace(/(?:^|\s)\S/g, letra => letra.toUpperCase());
            resultado.innerHTML = "✅ Texto formatado com sucesso!";
            setTimeout(()=>{
                resultado.innerHTML = "";
            },2000);
        }
        else{
            resultado.innerHTML = "🚨Selecione uma opção de formatação!"
        }
    }
}

function copiarTexto() {
    const areaTexto = document.querySelector('.areaText');
    const resultado = document.getElementById('result');

    if (areaTexto.value.trim().length === 0) {
        resultado.innerHTML = "⚠️ Nada para copiar. Digite algo primeiro.";
        setTimeout(() => {
            resultado.innerHTML = '';
        }, 2000);
        return;
    }

    // ✅ Tenta usar a API moderna
    if (navigator.clipboard) {
        navigator.clipboard.writeText(areaTexto.value)
            .then(() => {
                resultado.innerHTML = "✅ Texto copiado!";
                setTimeout(() => {
                    resultado.innerHTML = '';
                }, 2000);
            })
            .catch(() => {
                fallbackCopy(areaTexto, resultado);
            });
    } else {
        // 🔄 Usa fallback se API moderna não estiver disponível
        fallbackCopy(areaTexto, resultado);
    }
}

function fallbackCopy(areaTexto, resultado) {
    areaTexto.select();
    try {
        const sucesso = document.execCommand('copy');
        resultado.innerHTML = sucesso ? "✅ Texto copiado!" : "❌ Erro ao copiar.";
    } catch (err) {
        resultado.innerHTML = "❌ Erro ao copiar.";
    }
    setTimeout(() => {
        resultado.innerHTML = '';
    }, 2000);
}
