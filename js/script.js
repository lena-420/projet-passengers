// selection de tous les éléments requis
const start_btn = document.querySelector(".start_btn button");
const quiz_box = document.querySelector(".quiz_box");
const result_box = document.querySelector(".result_box");
const option_list = document.querySelector(".option_list");
const next_btn = document.querySelector("footer .next_btn");
const total_que = document.querySelector("footer .total_que");

// si le bouton start_quiz est cliqué
start_btn.onclick = ()=>{
    quiz_box.classList.add("activeQuiz"); //afficher la boite du quiz
    showQuetions(0); //appeler la fonction showQestions
    queCounter(1); //passer le numéro de la question à queCounter
}

//déclarer et initialiser quelques variables
let que_count = 0;
let que_numb = 1;
let userScore = 0;
let counter;
let counterLine;
let widthValue = 0;

const restart_quiz = result_box.querySelector(".buttons .restart");
const quit_quiz = result_box.querySelector(".buttons .quit");

// si le bouton restartQuiz est cliqué
restart_quiz.onclick = ()=>{
    quiz_box.classList.add("activeQuiz"); //afficher la boite du quiz
    result_box.classList.remove("activeResult"); //masquer la boite de résultat
    que_count = 0;
    que_numb = 1;
    userScore = 0;
    widthValue = 0;
    showQuetions(que_count); //appeler la fonction showQestions
    queCounter(que_numb); //passer le numéro de la question à queCounter
    next_btn.classList.remove("show"); //masquer le bouton next
}

// si le bouton quitQuiz est cliqué
quit_quiz.onclick = ()=>{
    window.location.reload(); //recharger la fenêtre actuelle
}

// si le bouton next est cliqué
next_btn.onclick = ()=>{
    if(que_count < questions.length - 1){ //si le numéro de question est inférieur à la longueur totale de la question
        que_count++; //incrémenter la valeur de que_count
        que_numb++; //incrémenter la valeur de que_numb
        showQuetions(que_count); //appeler la fonction showQestions
        queCounter(que_numb); //passer le numéro de la question à queCounter
        next_btn.classList.remove("show"); //masquer le bouton next
    }else{
        showResult(); //appeler la fonction showResult
    }
}

// obtenir des questions et des options à partir du tableau
function showQuetions(index){
    const que_text = document.querySelector(".que_text");

    //créer une nouvelle balise span et div pour question et option et passer la valeur en utilisant l'index du tableau
    let que_tag = '<span>'+ questions[index].numb + ". " + questions[index].question +'</span>';
    let option_tag = '<div class="option"><span>'+ questions[index].options[0] +'</span></div>'
    + '<div class="option"><span>'+ questions[index].options[1] +'</span></div>'
    + '<div class="option"><span>'+ questions[index].options[2] +'</span></div>'
    + '<div class="option"><span>'+ questions[index].options[3] +'</span></div>';
    que_text.innerHTML = que_tag; //ajouter une nouvelle balise span à que_tag
    option_list.innerHTML = option_tag; //ajouter une nouvelle balise div à option_tag
    
    const option = option_list.querySelectorAll(".option");

    // définir l'attribut onclick pour toutes les options disponibles
    for(i=0; i < option.length; i++){
        option[i].setAttribute("onclick", "optionSelected(this)");
    }
}

// créer une nouvelle balise div pour les icônes
let tickIconTag = '<div class="icon tick"><i class="fas fa-check"></i></div>';
let crossIconTag = '<div class="icon cross"><i class="fas fa-times"></i></div>';

//si l'utilisateur a cliqué sur une option
function optionSelected(answer){
    let userAns = answer.textContent; //obtenir l'option sélectionnée par l'utilisateur
    let correcAns = questions[que_count].answer; //obtenir la réponse correcte du tableau
    const allOptions = option_list.children.length; //obtenir tous les éléments option
    
    if(userAns == correcAns){ //si l'option sélectionnée par l'utilisateur est égale à la réponse correcte du tableau
        userScore += 1; //incrémenter la valeur de score avec 1
        answer.classList.add("correct"); //ajouter la couleur verte pour corriger l'option sélectionnée
        answer.insertAdjacentHTML("beforeend", tickIconTag); //ajouter l'icône tick pour corriger l'option sélectionnée
    }else{
        answer.classList.add("incorrect"); //ajouter la couleur rouge pour corriger l'option sélectionnée
        answer.insertAdjacentHTML("beforeend", crossIconTag); //ajouter l'icône croix pour corriger l'option sélectionnée

        // si la réponse est incorrecte, sélectionner automatiquement l'option correcte
        for(i=0; i < allOptions; i++){
            if(option_list.children[i].textContent == correcAns){ //si l'option correspond à la réponse du tableau
                option_list.children[i].setAttribute("class", "option correct"); //ajouter la couleur verte à l'option correspondante
                option_list.children[i].insertAdjacentHTML("beforeend", tickIconTag); //ajouter l'icône tick à l'option correspondante
            }
        }
    }
    for(i=0; i < allOptions; i++){
        option_list.children[i].classList.add("disabled"); //une fois que l'utilisateur sélectionne une option, désactiver toutes les options
    }
    next_btn.classList.add("show"); //afficher le bouton next si l'utilisateur a sélectionné une option
}

function showResult(){
    quiz_box.classList.remove("activeQuiz"); //masquer la boite de quiz
    result_box.classList.add("activeResult"); //afficher la boite de résultat
    const scoreText = result_box.querySelector(".score_text");
    if (userScore > 3){ // si l'utilisateur a marqué plus de 3
        //créer une nouvelle balise span et passer le nombre de score de l'utilisateur et le nombre total de questions
        let scoreTag = '<span>et bravo 🎉, Tu as eu <p>'+ userScore +'</p> sur <p>'+ questions.length +'</p></span>';
        scoreText.innerHTML = scoreTag;  //ajouter une nouvelle balise span à score_Text
    }
    else if(userScore > 1){ // si l'utilisateur a marqué plus de 1
        let scoreTag = '<span>et cool 😎, Tu as eu <p>'+ userScore +'</p> sur <p>'+ questions.length +'</p></span>';
        scoreText.innerHTML = scoreTag;
    }
    else{ // si l'utilisateur a marqué moins de 1
        let scoreTag = '<span>et désolé 😐, Tu as eu seulement <p>'+ userScore +'</p> sur <p>'+ questions.length +'</p></span>';
        scoreText.innerHTML = scoreTag;
    }
}

function queCounter(index){
    //créer une nouvelle balise span et passer le numéro de question et la longueur totale de la question
    let totalQueCounTag = '<span><p>'+ index +'</p> sur <p>'+ questions.length +'</p> Questions</span>';
    total_que.innerHTML = totalQueCounTag;  //ajouter une nouvelle balise span à total_que
}
