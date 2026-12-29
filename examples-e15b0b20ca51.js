/* Three local models. All figures and messages are illustrative; no data is sent. */
(()=>{
 'use strict';
 const style=document.createElement('style');
 style.textContent=".pf-modes{display:flex;align-items:stretch;max-width:31.5rem;gap:.25rem;margin:0 0 1.25rem;padding:.23rem;background:#e8eee4;border-radius:.85rem}.pf-modes button{flex:1 1 0;cursor:pointer;padding:.5rem .65rem;border:0;border-radius:.68rem;min-height:2.8rem;font-family:inherit;font-size:.96rem;font-weight:620;color:#183b32;background:transparent;line-height:1.26}.pf-modes button:hover{background:#dae7d9}.pf-modes button[aria-pressed=true]{color:#fffcf4;background:#153e34;box-shadow:0 2px 6px #16382919}.pf-when{display:grid;grid-template-columns:1.6rem 1fr 1fr 1fr;gap:.35rem;align-items:center;min-height:2.4rem;padding:.3rem 0;border-top:1px solid #cbd6c8;font-size:.91rem}.pf-when strong,.pf-when span:last-child{text-align:right}.pf-when[data-late=\"05\"]{background:#fde6bd;color:#533409;box-shadow:0 0 0 .2rem #fde6bd;border-color:transparent;border-radius:.18rem}.pf-when.pf-titles{font-size:.84rem;font-weight:620}.pf-choose{display:grid;gap:.48rem;font-weight:610;max-width:100%;margin-bottom:.32rem}.pf-choose select{min-height:3rem;width:100%;font:inherit;font-weight:520;font-size:1rem;color:#133b31;border:1px solid #768f82;border-radius:.6rem;background-color:#fffef8;padding:.62rem}.pf-draft>div small.pf-source{color:#264a3d}@media(max-width:47rem){.pf-modes{margin:.05rem 0 .9rem;max-width:100%}.pf-modes button{font-size:.91rem}.pf-when{font-size:.86rem}}@media(max-width:29rem){.pf-modes button{padding-inline:.18rem;font-size:.86rem}.pf-when,.pf-when.pf-titles{font-size:.82rem;gap:.25rem;grid-template-columns:1.5rem 1fr 1fr 1fr}}@media(max-width:22.5rem){.pf-when,.pf-when.pf-titles{font-size:.78rem;gap:.16rem;grid-template-columns:1.2rem 1fr 1fr 1fr}}.pf-grid{display:grid;gap:clamp(1.1rem,4vw,4.5rem);grid-template-columns:minmax(0,.9fr) minmax(0,1.1fr);line-height:1.45;font-size:1rem;font-weight:490}.pf-left{display:flex;flex-direction:column;align-items:start;justify-content:space-between;gap:.9rem}.pf-inputs{width:100%}.pf-note{font-weight:680;line-height:1.45;margin:0 0 .6rem;font-size:1.12rem;color:var(--deep)}.pf-hint{color:#4a5c55;margin:0 0 1.25rem;line-height:1.52;text-wrap:pretty}.pf-adjust{display:grid;grid-template-columns:1fr auto;gap:.1rem .5rem;align-items:center;font-weight:630}.pf-adjust input{grid-column:1/-1;display:block;width:100%;min-width:0;height:2.75rem;margin:0;accent-color:#235344;cursor:pointer}.pf-check{display:flex;align-items:center;gap:.72rem;min-height:2.8rem;font-size:.98rem;cursor:pointer;padding:.32rem 0}.pf-check input{width:1.31rem;height:1.31rem;flex-shrink:0;accent-color:#235344;margin:0}.pf-reset{padding:.4rem 0;min-height:2.75rem;color:#39584d;background:none;border:none;text-decoration:underline;text-decoration-color:#9db3a7;text-underline-offset:.25rem;font-size:.9rem;font-weight:550;cursor:pointer;line-height:1.4;font-family:inherit}.pf-reset:hover{color:var(--ink);text-decoration-color:currentColor}.pf-right{display:flex;flex-direction:column;padding:1.25rem 1.4rem;background:#eff2e9;border-radius:.85rem;font-variant-numeric:tabular-nums;align-self:stretch;justify-content:flex-start}.pf-ruler{display:flex;justify-content:space-between;align-items:baseline;gap:.5rem;flex-wrap:wrap;padding-bottom:.85rem;font-size:.97rem}.pf-line{display:grid;grid-template-columns:3rem 1fr auto;align-items:center;gap:.47rem;font-size:.93rem;min-height:2.78rem;padding:.36rem 0;border-top:1px solid #cdd7ca;line-height:1.38}.pf-line>span{color:#41584d}.pf-line strong{font-weight:665;color:#19513a}.pf-line[data-status=wait] strong{color:#815015}.pf-line[data-status=off] strong{color:#784536}.pf-line[data-status=off] b{text-decoration:line-through}.pf-totals{padding-top:.6rem;border-top:1px solid #cdd7ca}.pf-totals>div{display:grid;grid-template-columns:1.25rem 1fr auto;align-items:center;gap:.52rem;font-size:.91rem;padding:.1rem 0}.pf-totals>div>span:first-of-type{height:.38rem;background:#c8d6c7;border-radius:.5rem;overflow:hidden}.pf-totals i{height:100%;display:block;background:#27644d;border-radius:inherit}.pf-report{background:var(--deep);border-radius:.7rem;color:#fff8e9;line-height:1.44;padding:1.05rem 1.2rem;margin:1rem 0 0}.pf-report strong{display:block;color:#ffe0a7;font-weight:680;line-height:1.37;font-size:1.05rem;text-wrap:balance}.pf-report span{display:block;color:#f8f3e8;margin-top:.32rem;font-size:.93rem;line-height:1.5}.pf-facts p{font-size:.93rem;margin:-.27rem 0 .53rem 2.03rem;color:#496056}.pf-draft>div{padding:.76rem 0;border-top:1px solid #cdd7ca}.pf-draft>div p{margin:0;font-size:1.01rem;line-height:1.4;font-weight:640}.pf-draft>div small{display:block;margin-top:.2rem;font-size:.89rem;color:#813b20}.pf-draft>div[data-status=ok] small{color:#215741}@media(max-width:57rem){.pf-grid{gap:1.2rem;font-size:.96rem}.pf-right{padding:1rem}.pf-line{grid-template-columns:2.75rem 1fr auto;font-size:.88rem}.pf-ruler{font-size:.91rem}}@media(max-width:47rem){.pf-grid{display:flex;flex-direction:column;gap:.9rem}.pf-left{display:contents}.pf-right{order:2}.pf-reset{order:3;align-self:flex-start;margin-top:-.5rem}.pf-hint{margin-bottom:.9rem;font-size:.94rem}.pf-note{font-size:1rem;margin-bottom:.34rem}.pf-check{font-size:.93rem}.pf-facts p{margin-bottom:.1rem}.pf-right{padding:1rem}.pf-report{margin-top:.73rem;padding:1rem}}@media(max-width:30rem){.pf-right{padding:.88rem}.pf-ruler{font-size:.875rem;gap:.25rem}.pf-line{min-height:2.45rem;gap:.18rem;grid-template-columns:2.42rem 1fr auto;font-size:.84rem}.lf-trial[data-practice=queue] .pf-line{grid-template-columns:1.65rem 1fr auto}.pf-line strong{text-align:right}.pf-report{padding:.87rem}.pf-report strong{font-size:1rem}.pf-report span{font-size:.9rem}.pf-totals>div{font-size:.85rem;gap:.36rem}.pf-draft>div{padding:.55rem 0}}@media(max-width:22.5rem){.pf-line,.lf-trial[data-practice=queue] .pf-line{grid-template-columns:auto 1fr;gap:.1rem .5rem;padding:.45rem 0}.pf-line strong{grid-column:1/-1;text-align:left}.pf-line>span{text-align:right}.pf-totals>div{grid-template-columns:1fr auto}.pf-totals>div>span:first-of-type{display:none}}";
 document.head.append(style);
 const first=(el,s)=>el.querySelector(s);
 const amount=n=>new Intl.NumberFormat('ru-RU').format(n)+'\u00a0₽';
 const tag=(key,cap,on=false)=>`<label class="pf-check"><input type="checkbox" name="${key}" ${on?'checked':''}><span>${cap}</span></label>`;
 const line=(key,cap,min,max,n,step)=>`<label class="pf-adjust"><span>${cap}</span><b data-val="${key}"></b><input type="range" min="${min}" max="${max}" value="${n}" step="${step}" name="${key}"></label>`;
 const cnt=(n,one,few,many)=>n+' '+(n===1?one:n>=2&&n<=4?few:many);
 const lead=(a,b)=>`<p class="pf-note">${a}</p><p class="pf-hint">${b}</p>`;
 function attach(frame,controls,setup,draw){
    frame.innerHTML=`<div class="pf-grid"><div class="pf-left"><div class="pf-inputs">${controls}</div><button class="pf-reset" type="button">Вернуть исходные данные</button></div>
    <div class="pf-right">${setup}<div class="pf-report" role="status" aria-atomic="true"></div></div></div>`;
    const inputs=[...frame.querySelectorAll('input, select')];
    function paint(){
       const values=Object.fromEntries(inputs.map(n=>[n.name,n.type==='checkbox'?n.checked:Number(n.value)]));
       const summary=draw(values,(s)=>first(frame,s));
       first(frame,'.pf-report').innerHTML=summary;
    }
    first(frame,'.pf-inputs').addEventListener('input',paint);
    first(frame,'.pf-reset').addEventListener('click',()=>{
       for(const node of inputs){
          if(node.nodeName==='SELECT')node.selectedIndex=0;
          else if(node.type==='checkbox')node.checked=node.defaultChecked;
          else node.value=node.defaultValue;
       }
       paint();
    });
    paint();
 }
 function seats(frame){
    const records=[[1,'А','09:00'],[2,'Б','09:03'],[3,'А','09:10'],[4,'Б','09:12'],[5,'Б','09:20']];
    const pad=i=>String(i).padStart(2,'0');
    attach(frame,
      lead('Заявки из двух форм попадают в общую очередь.','Отмените вторую заявку. Проверьте, кто получит освободившееся место.')+
        line('capacity','Число мест',1,5,3,1)+tag('cancel','Отменить заявку 02')+tag('repeat','Добавить повтор заявки 03'),
      '<div class="pf-ruler"></div><div class="pf-register"></div>',
      ({capacity,cancel,repeat},get)=>{
       const raw=repeat?[...records,[3,'Б','09:27']]:records;
       const seen=new Map();
       for(const row of raw){if(!seen.has(row[0]))seen.set(row[0],row)}
       const all=[...seen.values()].sort((a,b)=>a[2].localeCompare(b[2]));
       const valid=all.filter(r=>!cancel||r[0]!==2);
       const seated=valid.slice(0,capacity).map(r=>r[0]);
       const wait=valid.slice(capacity).map(r=>r[0]);
       get('[data-val=capacity]').textContent=String(capacity);
       get('input[name=capacity]').setAttribute('aria-valuetext',cnt(capacity,'место','места','мест'));
       get('.pf-ruler').innerHTML=`<b>Занято ${seated.length} из ${capacity}</b><span>В очереди · ${wait.length}</span>`;
       get('.pf-register').innerHTML=all.map(([i,s,t])=>{
          const state=seated.includes(i)?'ok':wait.includes(i)?'wait':'off';
          const text=state==='ok'?'Место есть':state==='wait'?'В очереди · '+(wait.indexOf(i)+1):'Отмена';
          return `<div class="pf-line" data-seq="${i}" data-status="${state}"><b>${pad(i)}</b><span>${t} · форма ${s}</span><strong>${text}</strong></div>`;
       }).join('');
       const moved=cancel&&capacity>=2&&capacity<records.length;
       const title=moved?'Место у заявки '+pad(capacity+1):wait.length?'На очереди заявка '+pad(wait[0]):capacity>seated.length?'Одно место свободно':'Хватило мест для всех';
       const tip=repeat?'У шести записей пять разных номеров. Заявку 03 учёл один раз.':cancel&&capacity===1?'Заявка 02 была в очереди. Место осталось у заявки 01.':moved?'Очередь сдвинулась по времени записи. Никому не пришлось подавать заявку заново.':'Порядок зависит от времени записи. Если номер заявки повторится, второе место она не займёт.';
       return `<strong>${title}</strong><span>${tip}</span>`;
      });
 }
 function ledger(frame){
   attach(frame,lead('Два заказа на 18 000 ₽. Все ли деньги пришли?','Снимите галочку у повтора. Затем добавьте второй платёж по заказу Б.')+
       line('paid','Платёж № 63',2000,10000,4000,1000)+tag('duplicate','Повторить строку № 52',true)+tag('part','Добавить 4 000 ₽ по заказу Б'),
      '<div class="pf-ruler"></div><div class="pf-transfers"></div><div class="pf-totals"></div>',
      ({paid,duplicate,part},get)=>{
        const rows=[[41,'А',6000],[52,'А',4000]];
        if(duplicate)rows.push([52,'А',4000]);
        rows.push([63,'Б',paid]);
        if(part)rows.push([64,'Б',4000]);
        const unique=new Set(),credited={'А':0,'Б':0},due={'А':10000,'Б':8000};
        let raw=0;
        get('[data-val=paid]').textContent=amount(paid);
        get('input[name=paid]').setAttribute('aria-valuetext',amount(paid));
        get('.pf-transfers').innerHTML=rows.map(([number,id,n])=>{
           const skip=unique.has(number);
           unique.add(number);
           raw+=n;
           if(!skip)credited[id]+=n;
           return `<div class="pf-line" data-status="${skip?'off':'ok'}"><b>№ ${number}</b><span>Заказ ${id}</span><strong>${skip?'<s>'+amount(n)+'</s> · повтор':amount(n)}</strong></div>`
        }).join('');
        const total=credited.А+credited.Б;
        get('.pf-ruler').innerHTML=`<span>В строках · ${amount(raw)}</span><b>Зачтено · ${amount(total)}</b>`;
        get('.pf-totals').innerHTML=Object.keys(due).map(i=>`<div data-id="${i}"><b>${i}</b><span><i style="width:${Math.min(100,100*credited[i]/due[i])}%"></i></span><span>${amount(credited[i])} из ${amount(due[i])}</span></div>`).join('');
        const delta=due.Б-credited.Б;
        let tip=duplicate?'Строка № 52 внесена дважды. Второй раз её не считаю.':'У каждой операции свой номер. Все платежи учтены.';
        if(part&&paid===4000)tip+=' У платежей № 63 и № 64 одинаковые суммы и разные номера. Засчитываю оба.';
        if(duplicate&&raw===18000)tip+=' Без сверки сумма выглядит верной.';
        const title=delta>0?'По заказу Б не хватает '+amount(delta):delta<0?'По заказу Б переплата '+amount(-delta):'Оба заказа оплачены полностью';
        return `<strong>${title}</strong><span>${tip}</span>`;
      });
 }
 function compare(frame){
    const facts=[
     ['Время','Начало 18 июня в 15:00.','Встречаемся 18 июня в 15:30.','Встречаемся 18 июня в 15:00.','Начало сдвинулось на полчаса.'],
     ['Стоимость','Первые 20 мест бесплатны.','Вход свободный для всех.','Первые 20 мест — без оплаты.','Бесплатный вход обещан всем.'],
     ['Запись','Запись может появиться завтра.','Завтра опубликуем запись.','Возможно, запись выйдет завтра.','Возможность стала обещанием.']
    ];
    attach(frame,
     lead('Сравните факт с новой формулировкой.','Выберите, какие условия вернуть. Сразу увидите новый текст и пояснения.')+
     '<div class="pf-facts">'+facts.map(([name,before],i)=>tag('f'+i,'Восстановить условие «'+name+'»')+'<p>'+before+'</p>').join('')+'</div>',
      '<div class="pf-ruler"></div><div class="pf-draft"></div>',
      (answers,get)=>{
        const missed=[];
        get('.pf-draft').innerHTML=facts.map(([name,before,wrong,right,hint],i)=>{
          const done=answers['f'+i];
          if(!done)missed.push(name.toLowerCase());
          return `<div data-status="${done?'ok':'wait'}"><p>${done?right:wrong}</p><small>${done?'Смысл сохранён':hint}</small></div>`;
        }).join('');
        get('.pf-ruler').innerHTML=` <b>Вариант для публикации</b><span>Верно · ${3-missed.length} из 3</span>`;
        const title=missed.length?'Исправлено '+(3-missed.length)+' из 3':'Все три условия на месте';
        return `<strong>${title}</strong><span>${missed.length?'Осталось уточнить '+missed.join(', ')+'.':'Фразы можно менять, если время, ограничения и степень уверенности остались прежними.'} Для примера я заранее подготовил обе версии.</span>`;
      });
 }
 function delayed(frame){
    // Before confirmations, compare sorting two existing timestamps.
    const people=[['01','09:00','09:00'],['02','09:03','09:03'],['03','09:10','09:10'],['04','09:12','09:12'],['05','09:02','09:20']];
    attach(frame,
     lead('Кто записался раньше?','Заявку 05 подали в 09:02, а получили в 09:20. Сравните два порядка до выдачи мест.')+
     line('places','Мест в списке',1,5,3,1)+tag('bySent','Считать по времени подачи'),
     '<div class="pf-ruler"></div><div class="pf-wait"></div>',
     ({bySent,places},get)=>{
        const order=[...people].sort((a,b)=>a[bySent?1:2].localeCompare(b[bySent?1:2]));
        const list=order.slice(0,places).map(r=>r[0]);
        get('[data-val=places]').textContent=String(places);
        get('input[name=places]').setAttribute('aria-valuetext',cnt(places,'место','места','мест'));
        get('.pf-ruler').innerHTML=`<b>${bySent?'По подаче':'По получению'}</b><span>В списке · ${list.length} из 5</span>`;
        get('.pf-wait').innerHTML='<div class="pf-when pf-titles"><span>№</span><span>Подали</span><span>Пришла</span><span>Статус</span></div>'+order.map(([id,sent,received],i)=>`<div class="pf-when" data-status="${i<places?'ok':'wait'}" data-late="${id}"><b>${id}</b><span>${sent}</span><span>${received}</span><strong>${i<places?'Место':'Ждёт'}</strong></div>`).join('');
        const late=places>1&&places<5;
        const shift=late?(bySent?'Заявка 05 получает место':'Заявка 05 оказалась последней'):places===1?'Первой остаётся заявка 01':'Мест хватит всем';
        const why=late?(bySent?`Заявку 05 подали второй по счёту. Заявка 0${places} переходит в очередь.`:`Место досталось заявке 0${places}. Проверьте, что изменится, если взять время подачи.`):'Здесь от способа сортировки меняется только порядок. Состав участников тот же.';
        return `<strong>${shift}</strong><span>${why}</span>`;
     });
 }
 function misplaced(frame){
    attach(frame,lead('Почему по заказу А остался долг, если общая сумма верна?','В платеже № 52 указан заказ А. В таблице деньги попали на счёт заказа Б.')+
      line('transfer','Платёж № 63',2000,10000,8000,1000)+tag('repair','Зачесть № 52 по заказу А'),
      '<div class="pf-ruler"></div><div class="pf-transfers"></div><div class="pf-totals"></div>',
      ({repair,transfer},get)=>{
        get('[data-val=transfer]').textContent=amount(transfer);
        get('input[name=transfer]').setAttribute('aria-valuetext',amount(transfer));
        const rows=[[41,'А',6000],[52,repair?'А':'Б',4000],[63,'Б',transfer]];
        const credited={'А':0,'Б':0},due={'А':10000,'Б':8000};
        get('.pf-transfers').innerHTML=rows.map(([n,id,v])=>{
           credited[id]+=v;
           const warn=n===52&&!repair;
           return `<div class="pf-line" data-status="${warn?'wait':'ok'}"><b>№ ${n}</b><span>Заказ ${id}${warn?'?':''}</span><strong>${amount(v)}</strong></div>`;
        }).join('');
        const delta=credited.А+credited.Б-18000;
        get('.pf-ruler').innerHTML=`<b>Пришло ${amount(18000+delta)}</b><span>Нужно ${amount(18000)}</span>`;
        get('.pf-totals').innerHTML=Object.keys(due).map(id=>{
           const d=credited[id]-due[id];
           const note=d===0?'Оплачен':d>0?'Лишние '+amount(d):'Не хватает '+amount(-d);
           return `<div data-order="${id}" data-delta="${d}"><b>${id}</b><span><i style="width:${Math.min(100,100*credited[id]/due[id])}%"></i></span><span>${note}</span></div>`;
        }).join('');
        const title=!repair?(delta===0?'Долг скрыт переплатой':'Платёж учли по другому заказу'):delta===0?'Оба заказа оплачены полностью':'Заказ А оплачен полностью';
        const reason=!repair?'По заказу А должно быть 10 000 ₽, по Б — 8 000 ₽. Проверьте, к какому заказу относится платёж № 52.':delta===0?'Деньги те же. Перенёс 4 000 ₽ на заказ А. Недоплата по одному заказу и переплата по другому исчезли.':'Теперь распределение верное. Осталось проверить сумму платежа № 63 по заказу Б.';
        return `<strong>${title}</strong><span>${reason}</span>`;
      });
 }
 function disputed(frame){
    const choices=['Встречаемся в 15:00.','Встречаемся в 15:30.','Время уточняем.'];
    const options=choices.map((v,i)=>`<option value="${i}">${v}</option>`).join('');
    attach(frame,lead('В письме стоит 15:00. В чате предложили перенести встречу на 15:30.','Решение за организатором. Выберите фразу для объявления. Затем проверьте, что изменит его ответ.')+
     `<label class="pf-choose"><span>Что сообщить участникам?</span><select name="choice">${options}</select></label>`+
     tag('approval','Организатор подтвердил перенос'),
     '<div class="pf-ruler"></div><div class="pf-draft"></div>',
     ({approval,choice},get)=>{
        const correct=choice===(approval?1:2);
        get('.pf-ruler').innerHTML='<b>Проверка перед публикацией</b>';
        const fact=approval?'Организатор подтвердил перенос.':'Из чата пока ясно только, что время хотят изменить.';
        const note=approval?(choice===0?'Прежнее время устарело.':choice===1?'Есть прямое подтверждение.':'Уточнение уже получено.'):(choice===0?'Время из письма могло измениться.':choice===1?'Предложение ещё не утвердили.':'Оставили вопрос открытым.');
        get('.pf-draft').innerHTML=`<div><p>Организатор</p><small class="pf-source">${approval?'«Да, начинаем в 15:30».':'Ответа пока нет.'}</small></div><div data-status="${correct?'ok':'wait'}"><p>${choices[choice]}</p><small>${note}</small></div>`;
        const title=correct?(approval?'Можно сообщить новое время':'Сначала уточнить время'):'Проверьте черновик';
        const why=correct?(approval?'Участники узнают, что встреча начнётся на полчаса позже.':'Можно предупредить об уточнении и задать организатору один вопрос о времени начала.'):approval?'В объявление можно поставить новое время из ответа.':'До ответа организатора безопаснее оставить время открытым.';
        return `<strong>${title}</strong><span>${fact} ${why}</span>`;
     });
 }
 const models={
    queue:[['Лист ожидания',seats],['Поздняя заявка',delayed]],
    money:[['Повтор платежа',ledger],['Не тот заказ',misplaced]],
    meaning:[['Правка текста',compare],['Спорное время',disputed]]
 };
 window.vtPractice=(panel,container)=>{
    const pairs=models[panel.dataset.practice];
    const id=panel.id+'-desk';
    container.innerHTML=`<div class="pf-modes" role="group" aria-label="Выберите ситуацию">${pairs.map(([label],i)=>`<button type="button" aria-pressed="${!i}" aria-controls="${id}">${label}</button>`).join('')}</div><div id="${id}"></div>`;
    const buttons=[...container.querySelectorAll('.pf-modes button')];
    const body=first(container,'#'+id);
    let current=-1;
    function change(i) {
       if(current===i)return;
       buttons.forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)));
       pairs[i][1](body);
       current=i;
    }
    buttons.forEach((b,i)=>b.addEventListener('click',()=>change(i)));
    change(0);
 };
})();
