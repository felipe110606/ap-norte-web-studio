const modal=document.querySelector('#booking'),form=document.querySelector('#book-form'),result=document.querySelector('#confirmation');
const localDate=new Date();localDate.setMinutes(localDate.getMinutes()-localDate.getTimezoneOffset());form.elements.date.min=localDate.toISOString().slice(0,10);
document.querySelectorAll('[data-book]').forEach(btn=>btn.addEventListener('click',()=>{form.reset();result.hidden=true;if(btn.dataset.book)form.elements.service.value=btn.dataset.book;modal.showModal()}));
modal.querySelector('.close').addEventListener('click',()=>modal.close());
modal.addEventListener('click',e=>{if(e.target===modal)modal.close()});
form.addEventListener('submit',e=>{e.preventDefault();const data=new FormData(form);const date=data.get('date');const day=new Date(date+'T12:00:00').getDay();if(day===0||day===1){result.hidden=false;result.textContent='Escolha uma data de terça a sábado para a demonstração.';return}if(day===6&&data.get('time')==='17:00'){}result.hidden=false;result.textContent='Simulação concluída! '+data.get('service')+' — '+date.split('-').reverse().join('/')+' às '+data.get('time')+'. Nenhum horário real foi reservado.'});
