(() => {
  const profiles = [
    {
      section:"Balcão de carnes", storage:"Mantenha refrigerado e guarde separado de alimentos prontos. Siga a temperatura indicada na embalagem.",
      serving:"100 g", reference:"corte bovino cru sem gordura aparente", values:[131,21.5,0,55],
      tip:"Sele o corte, deixe descansar e fatie contra as fibras."
    },{
      section:"Balcão de carnes / aves e suínos", storage:"Mantenha refrigerado ou congelado conforme a embalagem. Descongele na geladeira.",
      serving:"100 g", reference:"carne suína magra crua", values:[176,22.6,0,53],
      tip:"Asse ou grelhe completamente e sirva com limão e ervas."
    },{
      section:"Balcão de carnes / embutidos", storage:"Mantenha refrigerado e respeite a validade após abrir.",
      serving:"100 g", reference:"linguiça suína crua", values:[227,16.1,0,1176],
      tip:"Asse por inteiro e sirva com vinagrete de tomate e cebola."
    },{
      section:"Refrigerados", storage:"Feche a tampa após o uso e mantenha na geladeira.",
      serving:"10 g", reference:"margarina com sal", values:[60,0,0,90],
      tip:"Espalhe sobre pão tostado ou use para refogar legumes."
    },{
      section:"Mercearia / grãos", storage:"Guarde em pote fechado, em local seco e ao abrigo da luz.",
      serving:"50 g", reference:"arroz branco tipo 1 cru", values:[179,3.6,39.4,1],
      tip:"Refogue o arroz com alho antes de cozinhá-lo."
    },{
      section:"Mercearia / óleos e temperos", storage:"Feche bem e preserve longe do calor e da luz direta.",
      serving:"10 g", reference:"azeite de oliva extravirgem", values:[88,0,0,0],
      tip:"Use para finalizar saladas, legumes e pratos quentes."
    },{
      section:"Mercearia / confeitaria", storage:"Guarde o produto fechado em local seco. Depois de aberto, siga as instruções do rótulo.",
      serving:"20 g", reference:"leite condensado tradicional", values:[63,1.5,11.4,19],
      tip:"Use uma colher para adoçar cremes ou frutas."
    },{
      section:"Mercearia / chocolates", storage:"Conserve em local fresco e seco, fora do sol.",
      serving:"25 g", reference:"chocolate ao leite", values:[135,1.8,14.9,19],
      tip:"Pique e sirva com frutas frescas ou café."
    },{
      section:"Bebidas / refrigerantes", storage:"Refrigere depois de aberto e feche para preservar o gás.",
      serving:"100 ml", reference:"refrigerante de limão sem açúcar", values:[0,0,0,10],
      tip:"Sirva gelado com uma rodela de limão."
    },{
      section:"Bebidas / cervejas", storage:"Guarde longe da luz e refrigere antes de servir.",
      serving:"100 ml", reference:"cerveja tipo pilsen", values:[41,0.6,3.3,4],
      tip:"Sirva gelada com legumes grelhados."
    },{
      section:"Adega / vinhos e espumantes", storage:"Preserve ao abrigo do sol e do calor. Após abrir, feche e refrigere.",
      serving:"100 ml", reference:"vinho de mesa tinto seco, como referência", values:[85,0.1,2.6,4],
      tip:"Sirva tinto com pratos assados. Para os rótulos brancos e rosés, experimente queijos frescos."
    },{
      section:"Hortifrúti / hortaliças", storage:"Mantenha na gaveta de legumes e lave antes do preparo.",
      serving:"100 g", reference:"abobrinha italiana crua", values:[19,1.1,4.3,1],
      tip:"Corte e salteie rapidamente com azeite e ervas."
    },{
      section:"Hortifrúti / raízes e tubérculos", storage:"Conserve em local seco e ventilado. Refrigere apenas se já estiver cortado e protegido.",
      serving:"100 g", reference:"batata-doce crua", values:[118,1.3,28.2,9],
      tip:"Corte em gomos e leve ao forno com ervas."
    },{
      section:"Hortifrúti / frutas", storage:"Deixe amadurecer em local ventilado. Depois de cortada, cubra e refrigere.",
      serving:"100 g", reference:"mamão papaia cru", values:[40,0.5,10.4,2],
      tip:"Corte e sirva após a refeição, ou use em uma salada de frutas."
    },{
      section:"Hortifrúti / frutas cítricas", storage:"Mantenha em local fresco. Para conservar por mais tempo, use a gaveta da geladeira.",
      serving:"100 g", reference:"laranja pera crua", values:[37,1,8.9,0],
      tip:"Use raspas para aromatizar molhos ou sirva em gomos."
    },{
      section:"Peixaria", storage:"Refrigere imediatamente e siga as orientações do balcão ou da embalagem.",
      serving:"100 g", reference:"tilápia crua", values:[94,18.5,0,52],
      tip:"Asse ou grelhe até a carne ficar totalmente cozida. Finalize com limão."
    },{
      section:"Peixaria / congelados", storage:"Mantenha congelado até o preparo e descongele na geladeira.",
      serving:"100 g", reference:"camarão cozido sem sal adicionado", values:[90,19,0,170],
      tip:"Aqueça no fim do preparo para preservar a textura."
    },{
      section:"Higiene e limpeza", storage:"Guarde na embalagem original, longe de alimentos.",
      tip:"Siga as instruções do fabricante e use apenas para a finalidade indicada."
    }
  ];
  const nonFood = [
    "Higiene bucal. Utilize conforme o rótulo e não ingira.",
    "Higiene pessoal. Feche a embalagem após cada uso.",
    "Lavanderia. Use a indicação de dosagem da embalagem.",
    "Limpeza doméstica. Siga as orientações de aplicação e não misture com outros produtos.",
    "Higiene pessoal. Mantenha o pacote seco."
  ];
  function profile(id) {
    if(id<5)return profiles[0];
    if(id<9)return profiles[1];
    if(id<11)return profiles[2];
    if(id<=14)return profiles[id-8];
    if(id<=16)return profiles[7];
    if(id<=18)return profiles[id-9];
    if(id<=25)return profiles[10];
    if(id<=30)return {...profiles[17],tip:nonFood[id-26]};
    if([33,37].includes(id))return profiles[12];
    if(id<=41)return profiles[11];
    if([44,51,52].includes(id))return profiles[14];
    if(id<=56)return profiles[13];
    if(id<=59)return profiles[15];
    return profiles[16];
  }
  const format=new Intl.NumberFormat("pt-BR",{maximumFractionDigits:1});
  for(const card of document.querySelectorAll("[data-product]")){
    const id=Number(card.dataset.product);
    const item=profile(id);
    const face=card.querySelector(".product-back");
    const title=face.querySelector("h3");
    const price=card.querySelector(".price").textContent;
    const facts=document.createElement("dl");
    for(const [label,value] of [["Seção",item.section],["Oferta",price],["Conservação",item.storage],["Sugestão",item.tip]]){
      const term=document.createElement("dt");
      const definition=document.createElement("dd");
      term.textContent=label;
      definition.textContent=value;
      facts.append(term,definition);
    }
    face.replaceChildren(title,facts);
    if(!item.values){
      const note=document.createElement("p");
      note.className="nutrition-note";
      note.textContent="Produto não alimentício.";
      face.append(note);
      continue;
    }
    const table=document.createElement("table");
    table.className="nutrition";
    const caption=table.createCaption();
    caption.textContent="Estimativa por "+item.serving;
    for(const [index,label] of ["Energia","Proteínas","Carboidratos","Sódio"].entries()){
      const row=table.insertRow();
      const th=document.createElement("th");
      th.scope="row";
      th.textContent=label;
      row.append(th);
      row.insertCell().textContent=format.format(item.values[index])+" "+["kcal","g","g","mg"][index];
    }
    const reference=document.createElement("small");
    reference.className="nutrition-note";
    reference.textContent="Referência: "+item.reference+". Para o produto anunciado, consulte o rótulo.";
    face.append(table,reference);
  }
})();
