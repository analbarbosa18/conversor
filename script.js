function geral() {
    let opcao = Number(document.getElementById("opcao").value);
    let telefone = "";

    switch (opcao) {
        case 1:
            telefone = "190";
            break;
        case 2:
            telefone = "193";
            break;
        case 3:
            telefone = "192";
            break;
        case 4:
            telefone = "199";
            break;
        case 5:
            telefone = "197";
            break;
        case 6:
            telefone = "(21) 2332-2924";
            break;
        case 7:
            telefone = "(21) 2253-1177";
            break;
        case 8:
            telefone = "180";
            break;
        case 9:
            telefone = "100";
            break;
        case 10:
            telefone = "151";
            break;
        case 11:
            telefone = "(21) 2332-8611";
            break;
        case 12:
            telefone = "(21) 3460-4040";
            break;
        case 13:
            telefone = "(21) 2334-7910";
            break;
        default:
            telefone = "Opção inválida";
            break;
    }

    document.getElementById("resultado").innerHTML = telefone;
}
