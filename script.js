

               
const result = document.querySelector(".result") //classe do resultado
const humanScore = document.querySelector("#human-score")  //id dos spans do placar humano
const machineScore = document.querySelector("#machine-score") //id dos spans do placar máquina

let humanScoreNumber = 0   //placar do humano
let machineScoreNumber = 0  //placar da máquina

const buttonOne = (humanchooses) => { //função do humano

    game(humanchooses, buttonTwo())  //chama a função do jogo passando a escolha do humano e da máquina

}
const GAME_CHOICES = { //objeto com as escolhas do jogo =ENUM
    STONE: "stone",
    PAPER: "paper",
    SCISSORS: "scissors"
}


const buttonTwo = () => {  //função da máquina

    const chooses = [ GAME_CHOICES.STONE,  GAME_CHOICES.PAPER,  GAME_CHOICES.SCISSORS]  //array das escolhas da máquina
    const randomIndex = Math.floor(Math.random() * 3)  //número aleatório entre 0 e 2, math floor arredonda para baixo

    return chooses[randomIndex] //retorna a escolha da máquina com base no número aleatório
}
const game = (human, machine) => {  //função do jogo

    if (human === machine) {  //condição de empate
        result.innerHTML = "Empate !" //classe do resultado
        result.style.color = "aqua";

    } else if ((human ===  GAME_CHOICES.STONE && machine === GAME_CHOICES.SCISSORS) || //condições de vitória do humano
        (human === GAME_CHOICES.PAPER && machine === GAME_CHOICES.STONE) ||
        (human === GAME_CHOICES.SCISSORS && machine === GAME_CHOICES.PAPER)) {


        humanScoreNumber++
        humanScore.innerHTML = humanScoreNumber //id do span do placar do humano
        result.innerHTML = "Você Ganhou !"
         result.style.color = "green";
    } else {
        machineScoreNumber++
        machineScore.innerHTML = machineScoreNumber //id do span do placar da máquina
        result.innerHTML = "Você Perdeu !"
         result.style.color = "red";
    }
}
























