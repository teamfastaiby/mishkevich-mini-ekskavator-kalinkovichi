(function(){
  "use strict";
  var $=function(s,c){return (c||document).querySelector(s)};
  var $$=function(s,c){return Array.prototype.slice.call((c||document).querySelectorAll(s))};

  /* ревил */
  var rv=$$(".rv");
  if("IntersectionObserver" in window){
    var io=new IntersectionObserver(function(es){
      es.forEach(function(e){ if(e.isIntersecting){ e.target.classList.add("in"); io.unobserve(e.target);} });
    },{threshold:.12,rootMargin:"0px 0px -8% 0px"});
    rv.forEach(function(el){io.observe(el)});
  } else { rv.forEach(function(el){el.classList.add("in")}); }

  /* меню */
  var bg=$(".bg"), mn=$(".mnav");
  if(bg&&mn){
    bg.addEventListener("click",function(){ mn.classList.toggle("on"); document.body.style.overflow=mn.classList.contains("on")?"hidden":""; });
    $$(".mnav a").forEach(function(a){a.addEventListener("click",function(){mn.classList.remove("on");document.body.style.overflow="";})});
  }

  /* калькулятор */
  var calc=$("#calc");
  if(calc){
    var H=80, MINH=2, SHIFT=8, SHIFTSUM=640;
    var rng=$("#hours"), outSum=$("#sum"), outNote=$("#note"), outHours=$("#hoursOut");
    var draw=function(){
      var h=Math.max(MINH, parseInt(rng.value,10)||MINH);
      outHours.textContent=h;
      var sum = (h>=SHIFT && h%SHIFT===0) ? (h/SHIFT)*SHIFTSUM : h*H;
      outSum.textContent=sum.toLocaleString("ru-RU")+" р";
      var note="";
      if(h<=MINH) note="Минимальный заказ — 2 часа. Доставка считается отдельно, по расстоянию.";
      else if(h<SHIFT) note="Доставка считается отдельно, по расстоянию до объекта.";
      else if(h%SHIFT===0){ var n=h/SHIFT; var w=(n===1?"смена":(n<5?"смены":"смен")); note="Это "+n+" "+w+" по 8 часов. Доставка отдельно."; }
      else note="Считаем по часам: 80 р за час. Доставка отдельно.";
      outNote.textContent=note;
    };
    rng.addEventListener("input",draw); draw();
    var go=$("#calcGo");
    if(go) go.addEventListener("click",function(){
      var h=Math.max(MINH, parseInt(rng.value,10)||MINH);
      var sum=$("#sum").textContent;
      var t=["Здравствуйте! Нужен мини-экскаватор.","Задача: "+($("#taskSel")?$("#taskSel").value:"")+"","Объём работ: "+h+" ч, ориентир по стоимости "+sum+".","Подскажите доставку и свободное время."].join("\n");
      window.open("https://wa.me/375336522187?text="+encodeURIComponent(t),"_blank");
    });
  }

  /* задача → оборудование */
  var tl=$("#taskList");
  if(tl){
    var data={
      fund:["Ковш 30 см","Траншея под ленточный фундамент","Траншея нужной ширины и глубины, грунт в отвал или в сторону.","Глубина копания до 2 м","Ширина ковша 30 см","Работа в стеснённых условиях — у забора и строений"],
      pipe:["Ковш 20–30 см","Траншея под коммуникации","Водопровод, газ, электрические, телефонные и телекоммуникационные кабели.","Узкий ковш 20 см для аккуратной траншеи","Проходы между строениями","Планировка дна траншеи"],
      septik:["Ковш 30–80 см","Котлован под септик, погреб, колодец","Выемка грунта с выгрузкой на высоту до 3 м.","Глубина копания до 2 м","Высота выгрузки 3 м","Планировочный ковш 80 см для зачистки"],
      pond:["Планировочный 80 см","Котлован под пруд или бассейн","Поэтапная выемка с ровными стенками и дном.","Планировочный ковш 80 см","Работа на участке с ограниченным въездом","Вывоз или отвал грунта на месте"],
      pni:["Клык-рыхлитель","Корчевание пней и кустов","Клык вместо ковша: подрезает корни и вытаскивает пень.","Клык-рыхлитель","Масса машины 950 кг — не рвёт газон","Уборка порубочных остатков"],
      demont:["Клык-рыхлитель","Демонтаж бордюров и бетона","Бордюры, остатки обоймы, бетонная подготовка, асфальт.","Клык-рыхлитель","Точная работа рядом с покрытием","Погрузка обломков в вашу тару"]
    };
    var set=function(k){
      var d=data[k]; if(!d) return;
      $("#tName").textContent=d[1];
      $("#tLead").textContent=d[2];
      $("#tTool").textContent=d[0];
      $("#tList").innerHTML=d.slice(3).map(function(x){return "<li>"+x+"</li>"}).join("");
      var sel=$("#taskSel"); if(sel) sel.value=d[1];
    };
    tl.addEventListener("click",function(e){
      var b=e.target.closest("button"); if(!b) return;
      $$("button",tl).forEach(function(o){o.classList.remove("on")});
      b.classList.add("on"); set(b.getAttribute("data-t"));
    });
    var first=$("button",tl); if(first){ first.classList.add("on"); set(first.getAttribute("data-t")); }
  }

  /* форма → WhatsApp */
  $$("form[data-wa]").forEach(function(f){
    f.addEventListener("submit",function(e){
      e.preventDefault();
      var g=function(n){var el=f.querySelector('[name="'+n+'"]');return el?el.value.trim():""};
      var L=["Заявка с сайта — мини-экскаватор, Мишкевич Д. В.","Имя: "+g("name"),"Телефон: "+g("phone"),"Задача: "+g("service"),"Адрес: "+g("addr"),"Комментарий: "+g("msg")];
      window.open("https://wa.me/375336522187?text="+encodeURIComponent(L.filter(function(x){return x.split(": ")[1]!==""}).join("\n")),"_blank");
    });
  });
})();
