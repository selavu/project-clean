
const list=['Без сахара','120г+ белка','2.5л воды','Сон 8ч','Умывание утром','Умывание вечером','Тренировка','Не трогал лицо'];
const box=document.getElementById('tasks');
const state=JSON.parse(localStorage.getItem('pc')||'{"day":1,"xp":0,"streak":0,"done":[]}');
function render(){
box.innerHTML='';
list.forEach((t,i)=>{
const l=document.createElement('label');
l.innerHTML=`<span>${t}</span><input type="checkbox" ${state.done.includes(i)?'checked':''}>`;
l.querySelector('input').onchange=e=>{
if(e.target.checked){if(!state.done.includes(i))state.done.push(i);}
else state.done=state.done.filter(x=>x!==i);
save();update();
};
box.appendChild(l);
});
update();
}
function update(){
day.textContent=`Day ${state.day} / 60`;
xp.textContent=state.xp+' XP';
streak.textContent=state.streak;
const p=Math.round(state.done.length/list.length*100);
progress.textContent=p+'%';
fill.style.width=p+'%';
}
function save(){localStorage.setItem('pc',JSON.stringify(state));}
complete.onclick=()=>{
if(state.done.length!==list.length){alert('Выполни все задания');return;}
state.day++;state.xp+=100;state.streak++;state.done=[];save();render();
};
render();


document.getElementById("resetDay").onclick = () => {

    if (!confirm("Сбросить сегодняшний день?")) return;

    // Сбрасываем список выполненных задач
    state.done = [];

    // Снимаем все галочки
    document.querySelectorAll("#tasks input[type='checkbox']").forEach(cb => {
        cb.checked = false;
    });

    save();
    render();

};

document.getElementById("resetAll").onclick=()=>{
 if(!confirm("Удалить весь прогресс?")) return;
 localStorage.removeItem("pc");
 state.day=1; state.xp=0; state.streak=0; state.done=[];
 save();
 render();
};
