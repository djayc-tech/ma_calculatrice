function ObtenirVal(valeur){
    let exp = $("#exp").val();
    exp = exp + valeur;
    $("#exp").val(exp);
}

function calculer(){
        let exp = $("#exp").val();
        exp = exp.replaceAll("%","/100");
        exp = exp.replaceAll("÷","/");
        exp = exp.replaceAll("×","*");
        $("#exp").val(eval(exp));
}

function EffacerTout(){
    $("#exp").val("");
}

function BackS(){
    let exp = $("#exp").val();
    exp = exp.slice(0,-1);
    $("#exp").val(exp);
}
/*--------------------------------------------------------------------*/
/*
[0-9.] →[0123456789.] chiffres de ou point décimal .
+ → plusieurs caractères.exp : 12355.65878
$ → à la fin de la chaîne. 
exp : /abc$/
correspond à : xyzabc => oui (abc est à la fin)
abcxyz => non (abc n'est pas à la fin)
*/
function effacerLast(){
    let exp = $("#exp").val();

    // Supprime le dernier nombre de l'expression
    exp = exp.replace(/[0-9.]+$/, "");

    $("#exp").val(exp);
}
/*---------------------------------------ou---------------------------------*/
/*
substring() est une méthode JavaScript qui permet d'extraire une partie d'une chaîne de caractères.

Syntaxe
chaine.substring(debut, fin)
debut : position du premier caractère à garder.
fin : position du caractère où s'arrêter (non incluse).
*/
function effacerLast(){
    let exp = $("#exp").val();

    let pos = Math.max(
        exp.lastIndexOf("+"),
        exp.lastIndexOf("-"),
        exp.lastIndexOf("×"),
        exp.lastIndexOf("÷")
    );

    if(pos == -1){
        $("#exp").val("");
    }
    else{
        $("#exp").val(exp.substring(0, pos + 1));
    }
}