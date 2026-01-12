function genera() {
    let valNome = document.getElementById("nome").value;
    let valCognome = document.getElementById("cognome").value;
    let valData = document.getElementById("data").value;
    let valSesso = document.getElementById("sesso").value;
    let elemFile = document.getElementById("file");
    let fileCaricato = elemFile.files[0];

    if (!valNome || !valCognome || valSesso === "" || !valData || !fileCaricato) {
        document.getElementById("errore").innerHTML =
            "Errore, inserisci dei valori reali";
        return;
    }

    document.getElementById("errore").innerHTML = "";

    valNome = valNome.toUpperCase();
    valCognome = valCognome.toUpperCase();

    let consCogn = [];
    for (let idx = 0; idx < valCognome.length; idx++) {
        if (!"AEIOU".includes(valCognome[idx])) {
            consCogn.push(valCognome[idx]);
        }
    }

    let cogA = consCogn[0] || "X";
    let cogB = consCogn[1] || "X";
    let cogC = consCogn[2] || "X";

    let consNome = [];
    for (let pos = 0; pos < valNome.length; pos++) {
        if (!"AEIOU".includes(valNome[pos])) {
            consNome.push(valNome[pos]);
        }
    }

    let nomA, nomB, nomC;
    if (consNome.length >= 4) {
        nomA = consNome[0];
        nomB = consNome[2];
        nomC = consNome[3];
    } else {
        nomA = consNome[0] || "X";
        nomB = consNome[1] || "X";
        nomC = consNome[2] || "X";
    }

    let dataNascita = new Date(valData);
    let annoCompleto = dataNascita.getFullYear().toString();
    let annoDecina = annoCompleto[2];
    let annoUnita = annoCompleto[3];

    let numeroMese = dataNascita.getMonth() + 1;
    let codiceMese;

    switch (numeroMese) {
        case 1: codiceMese = "A"; break;
        case 2: codiceMese = "B"; break;
        case 3: codiceMese = "C"; break;
        case 4: codiceMese = "D"; break;
        case 5: codiceMese = "E"; break;
        case 6: codiceMese = "H"; break;
        case 7: codiceMese = "L"; break;
        case 8: codiceMese = "M"; break;
        case 9: codiceMese = "P"; break;
        case 10: codiceMese = "R"; break;
        case 11: codiceMese = "S"; break;
        case 12: codiceMese = "T"; break;
    }

    let giornoNascita = dataNascita.getDate();
    let prefissoGiorno = "";

    if (giornoNascita < 10 && valSesso === "m") {
        prefissoGiorno = "0";
    }

    if (valSesso === "f") {
        giornoNascita += 40;
    }

    let nomeComuneInput = document.getElementById("comune").value
        .toUpperCase()
        .trim();

    let lettoreFile = new FileReader();
    lettoreFile.onload = function () {
        let testoFile = lettoreFile.result;
        let elencoRighe = testoFile.split(/\r?\n/);
        let codComune = null;

        for (let rigaTesto of elencoRighe) {
            let campi = rigaTesto.split(";");
            if (campi.length !== 2) continue;

            let comuneFile = campi[0].trim().toUpperCase();
            let codiceFile = campi[1].trim();

            if (comuneFile === nomeComuneInput) {
                codComune = codiceFile;
                break;
            }
        }

        if (!codComune) {
            document.getElementById("errore").innerHTML =
                "Comune non trovato nel file";
            return;
        }

        let cfFinale =
            cogA + cogB + cogC +
            nomA + nomB + nomC +
            annoDecina + annoUnita +
            codiceMese + prefissoGiorno + giornoNascita +
            codComune;

        document.getElementById("risultato").innerHTML =
            "Il codice fiscale è " + cfFinale;
    };

    lettoreFile.readAsText(fileCaricato);
}