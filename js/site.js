
(function(){
  const btn=document.querySelector('.menu-btn');
  const nav=document.querySelector('.main-nav');
  if(btn&&nav){btn.addEventListener('click',()=>{const open=nav.classList.toggle('open');btn.setAttribute('aria-expanded',String(open));});nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>nav.classList.remove('open')));}
  document.querySelectorAll('[data-current-year]').forEach(el=>el.textContent=new Date().getFullYear());

  const sum=document.getElementById('sum');
  const term=document.getElementById('term');
  const sumOut=document.getElementById('sumOut');
  const termOut=document.getElementById('termOut');
  const summaryOut=document.getElementById('summaryOut');
  const amountField=document.getElementById('amount');
  const rub=n=>new Intl.NumberFormat('ru-RU').format(Number(n))+' ₽';
  const word=n=>{n=Number(n);if(n%10===1&&n%100!==11)return 'месяц';if([2,3,4].includes(n%10)&&![12,13,14].includes(n%100))return 'месяца';return 'месяцев';};
  function sync(){if(!sum||!term)return;if(sumOut)sumOut.textContent=rub(sum.value);if(termOut)termOut.textContent=term.value+' '+word(term.value);if(summaryOut)summaryOut.textContent=rub(sum.value)+' на '+term.value+' '+word(term.value);if(amountField)amountField.value=sum.value;}
  if(sum&&term){sum.addEventListener('input',sync);term.addEventListener('input',sync);sync();}

  // Текущий диапазон ПСК 121,019% рассчитан для III квартала 2026 г.
  // После 30.09.2026 сайт не должен продолжать принимать заявки со старой ПСК.
  const pskExpiry=new Date('2026-10-01T00:00:00+03:00');
  if(new Date()>=pskExpiry){
    document.querySelectorAll('[data-psk-current]').forEach(el=>el.textContent='требует обновления');
    const form=document.getElementById('loanForm');
    if(form){
      form.querySelectorAll('input,select,button,textarea').forEach(el=>{if(el.type!=='hidden')el.disabled=true;});
      const status=document.getElementById('formStatus');
      if(status){status.className='form-status show error';status.textContent='Прием онлайн-заявок временно приостановлен до обновления условий ПСК на новый квартал. Позвоните в МКК для уточнения действующих условий.';}
    }
  }

  const params=new URLSearchParams(location.search);
  if(params.get('sent')==='1'){
    const st=document.getElementById('formStatus');
    if(st){st.className='form-status show ok';st.textContent='Заявка отправлена. Специалист свяжется с вами по указанному номеру телефона.';}
    history.replaceState({},document.title,location.pathname+(location.hash||''));
  }
  if(params.get('error')==='1'){
    const st=document.getElementById('formStatus');
    if(st){st.className='form-status show error';st.textContent='Не удалось отправить заявку. Проверьте поля или свяжитесь с нами по телефону.';}
  }
})();
