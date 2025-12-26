/* PARTIKEL */
const stars = document.getElementById('stars');
for(let i=0;i<40;i++){
  const s=document.createElement('div');
  s.className='star';
  s.style.left=Math.random()*100+'%';
  s.style.animationDuration=6+Math.random()*10+'s';
  s.style.opacity=Math.random();
  stars.appendChild(s);
}

/* QUIZ DATA */
const quiz=[
  {q:'sin 30° =', o:['1','½','√3/2','0'], a:1},
  {q:'cos 60° =', o:['½','√3/2','1','0'], a:0}
];

let index=0;
let timer;
let time=100;

/* ELEMENT */
const startBtn=document.getElementById('startBtn');
const quizScreen=document.getElementById('quiz');
const questionText=document.getElementById('questionText');
const optionsBox=document.getElementById('options');
const timerBar=document.getElementById('timerBar');
const counter=document.getElementById('counter');

/* START */
startBtn.onclick=()=>{
  document.querySelector('.start-screen').style.display='none';
  quizScreen.style.display='block';
  loadQuestion();
};

/* LOAD */
function loadQuestion(){
  clearInterval(timer);
  time=100;
  timerBar.style.width='100%';
  counter.innerText=`Soal ${index+1} / ${quiz.length}`;
  questionText.innerText=quiz[index].q;
  optionsBox.innerHTML='';

  quiz[index].o.forEach((opt,i)=>{
    const div=document.createElement('div');
    div.className='option';
    div.innerText=opt;
    div.onclick=()=>next(i);
    optionsBox.appendChild(div);
  });

  timer=setInterval(()=>{
    time--;
    timerBar.style.width=time+'%';
    if(time<=0) next(-1);
  },100);
}

/* NEXT */
function next(ans){
  clearInterval(timer);
  index++;
  if(index<quiz.length) loadQuestion();
  else alert('Quiz selesai 🎉');
}
