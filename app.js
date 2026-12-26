/* Wealthbuilding v24: entirely fictional, deterministic investment practice.
   Data, decision scores and account balances never depend on display language. */
(() => {
const es=window.WB_ES||(window.WB_ES={});
const pair=(en,sp)=>{es[en]=sp;return en};
const P=pair;
const title=P('Investing Simulator','Simulador de inversiones');
const desc=P('Research investments and grow a practice portfolio.','Analiza inversiones y haz crecer una cartera de práctica.');
const tip=P('A good decision can lose money. A risky decision can make money. Evaluate the process, not just the result.','Una buena decisión puede perder dinero. Una decisión arriesgada puede ganar dinero. Evalúa el proceso, no solo el resultado.');
const phrases={
 simple:P('Simple','Sencillo'),advanced:P('Advanced wording','Lenguaje avanzado'),mode:P('Investment wording','Lenguaje de inversión'),
 stock:P('Company stock','Acciones de la empresa'),broad:P('Broad-market index ETF','ETF de índice del mercado amplio'),mutual:P('Broad-market index mutual fund','Fondo mutuo de índice del mercado amplio'),sector:P('Sector ETF','ETF sectorial'),
 cash:P('Cash available','Efectivo disponible'),invested:P('Invested','Invertido'),portfolio:P('Portfolio value','Valor de la cartera'),holdings:P('Your investments','Tus inversiones'),
 fictional:P('Fictional company','Empresa ficticia'),market:P('Market update','Novedad del mercado'),disclaimer:P('Simulated money • Investments can lose value.','Dinero simulado • Las inversiones pueden perder valor.'),
 hint:P('Consider how much money you may need, the price, the business risks and how widely your money is spread.','Considera cuánto dinero podrías necesitar, el precio, los riesgos del negocio y cómo están repartidas tus inversiones.'),
 intro:P('Invest with practice money. Research, choose, and see what happens over simulated time. No math required.','Invierte con dinero de práctica. Investiga, elige y observa lo que sucede con el tiempo simulado. No necesitas hacer cálculos.'),
 terms:P('What do these terms mean?','¿Qué significan estos términos?'),
 termsText:P('Stock = a share of one company. ETF = a fund traded on an exchange. An index fund follows a market index; it may be an ETF or mutual fund. A sector ETF focuses on one industry. Cash can stay uninvested.','Acción = una parte de una empresa. ETF = un fondo que cotiza en bolsa. Un fondo indexado sigue un índice del mercado; puede ser un ETF o un fondo mutuo. Un ETF sectorial se centra en una industria. El efectivo puede mantenerse sin invertir.'),
 termsShort:P('Index funds follow a market index. They can be ETFs or mutual funds.','Los fondos indexados siguen un índice del mercado. Pueden ser ETF o fondos mutuos.'),
 habit:P('Evaluating investment risks','Evaluar riesgos de inversión'),
 diversity:P('Diversifying investments','Diversificar inversiones'),
 patience:P('Matching investments to your goals','Adaptar inversiones a tus metas'),
 action:P('Before investing, compare the business, price, fees, risks and your time horizon.','Antes de invertir, compara el negocio, el precio, las comisiones, los riesgos y tu horizonte de tiempo.'),
 after:P('Simulated market results are not forecasts.','Los resultados simulados del mercado no son pronósticos.'),
 setup:P('Each decision represents a simulated three-month period. Your portfolio carries forward.','Cada decisión representa tres meses simulados. Tu cartera se mantiene entre rondas.'),
 host:P('All players receive the same fictional market update. Decision scores reflect reasoning, not market luck.','Todos reciben la misma novedad ficticia del mercado. Los puntos reflejan el razonamiento, no la suerte.'),
 compare:P('Compare the stock, funds and cash against your goal.','Compara las acciones, los fondos y el efectivo con tu meta.'),
 keep:P('Keep the cash and existing investments','Mantener el efectivo y las inversiones actuales'),
 hold:P('Hold cash and existing positions','Mantener efectivo y posiciones actuales'),
 noCash:P('Cash is low. Choose whether to sell, rebalance or hold your investments.','Hay poco efectivo. Elige si vendes, reajustas o mantienes tus inversiones.'),
 buyQuestion:P('What would you do with the available money?','¿Qué harías con el dinero disponible?'),
 advQuestion:P('How would you allocate the available capital?','¿Cómo asignarías el capital disponible?'),
 exit:P('Your investments continue to change with the simulated market, even if you wait.','Tus inversiones siguen cambiando con el mercado simulado, aunque esperes.')
};
const labelPairs=[
 [P('Sales growth','Crecimiento de ventas'),P('Revenue growth','Crecimiento de ingresos')],
 [P('Profit after costs','Ganancia después de costos'),P('Net profit margin','Margen de beneficio neto')],
 [P('Money owed','Dinero que debe'),P('Debt level','Nivel de deuda')],
 [P('Price for its profits','Precio respecto a ganancias'),P('Valuation vs. peers','Valoración frente a competidores')],
 [P('Business advantage','Ventaja del negocio'),P('Economic moat','Ventaja competitiva')]
];
const debt=[P('Low','Bajo'),P('Moderate','Moderado'),P('High','Alto')];
const val=[P('Low compared with peers','Bajo respecto a competidores'),P('Similar to peers','Similar a competidores'),P('High compared with peers','Alto respecto a competidores')];
const moat=[P('Weak','Débil'),P('Recognized brand','Marca reconocida'),P('Strong loyal customers','Clientes muy leales'),P('Unique technology','Tecnología única'),P('Low-cost producer','Productor de bajo costo')];
const groups=[
 {goal:P('You want long-term growth and can handle some ups and downs.','Buscas crecimiento a largo plazo y puedes tolerar algunas subidas y bajadas.'),adv:P('Your long-term objective permits moderate volatility.','Tu objetivo a largo plazo permite volatilidad moderada.'),q:[2,2,1,1],habit:'investResearch',why:[P('The company has solid fundamentals; a modest position limits company-specific risk.','La empresa tiene fundamentos sólidos; una posición pequeña limita el riesgo específico.'),P('A broad fund spreads risk across many companies while pursuing growth.','Un fondo amplio reparte el riesgo entre muchas empresas mientras busca crecimiento.'),P('A sector fund spreads risk within one industry, but remains concentrated.','Un fondo sectorial reparte el riesgo dentro de una industria, pero sigue concentrado.'),P('Waiting preserves cash, but may miss long-term growth.','Esperar conserva el efectivo, pero puede perder oportunidades de crecimiento.')]},
 {goal:P('The business looks strong, but investors are paying a high price. You want to avoid overpaying.','El negocio parece sólido, pero los inversores pagan un precio alto. Quieres evitar pagar demasiado.'),adv:P('Your concern is valuation risk despite strong fundamentals.','Te preocupa el riesgo de valoración a pesar de fundamentos sólidos.'),q:[1,2,1,2],habit:'investResearch',why:[P('A strong company can still be an expensive stock. A smaller position reduces that risk.','Una empresa sólida puede tener acciones caras. Una posición menor reduce ese riesgo.'),P('A broad fund reduces dependence on the price of one company.','Un fondo amplio reduce la dependencia del precio de una empresa.'),P('An industry fund can still have expensive holdings. Check its overall valuation.','Un fondo de industria también puede tener inversiones caras. Revisa su valoración general.'),P('Waiting to research the price is reasonable when valuation is stretched.','Esperar para investigar el precio es razonable cuando la valoración es alta.')]},
 {goal:P('You want to avoid businesses that may struggle to pay their debts.','Quieres evitar negocios que puedan tener problemas para pagar sus deudas.'),adv:P('Your objective emphasizes balance-sheet strength and solvency.','Tu objetivo prioriza la solidez financiera y la solvencia.'),q:[0,2,1,2],habit:'investResearch',why:[P('High debt and thin profits leave little room for setbacks.','La deuda alta y las ganancias bajas dejan poco margen ante problemas.'),P('Diversification limits your exposure to one indebted company, though market risk remains.','Diversificar limita la exposición a una empresa endeudada, aunque sigue el riesgo de mercado.'),P('A sector fund may include other indebted companies, so inspect its holdings.','Un ETF sectorial puede incluir otras empresas endeudadas. Revisa sus inversiones.'),P('It is reasonable to wait for stronger financial evidence.','Es razonable esperar pruebas de mayor solidez financiera.')]},
 {goal:P('You may need this cash within three months for a planned expense.','Podrías necesitar este efectivo en tres meses para un gasto previsto.'),adv:P('Your investment horizon is three months; liquidity and principal preservation take priority.','Tu horizonte es de tres meses; la liquidez y la conservación del capital son prioritarias.'),q:[0,0,0,2],habit:'investGoals',why:[P('Single stocks can fall just when you need the cash.','Las acciones individuales pueden caer justo cuando necesitas efectivo.'),P('Even a diversified stock fund can lose value over three months.','Incluso un fondo diversificado de acciones puede perder valor en tres meses.'),P('A concentrated industry fund is not a safe substitute for near-term cash.','Un fondo concentrado en una industria no sustituye al efectivo a corto plazo.'),P('Keeping the needed cash available avoids risking it in the stock market.','Mantener el efectivo necesario disponible evita arriesgarlo en bolsa.')]},
 {goal:P('You want to spread money across many businesses rather than depend on one industry.','Quieres repartir el dinero entre muchas empresas en vez de depender de una industria.'),adv:P('Your priority is broad diversification across industries.','Tu prioridad es la diversificación amplia entre industrias.'),q:[0,2,0,1],habit:'investDiversify',why:[P('One company adds concentration risk, even if it looks promising.','Una sola empresa añade riesgo de concentración, aunque parezca prometedora.'),P('A broad-market index fund spreads the investment across many companies and industries.','Un fondo indexado de mercado amplio reparte la inversión entre muchas empresas e industrias.'),P('A sector ETF holds several companies but remains exposed to one industry.','Un ETF sectorial contiene varias empresas, pero sigue expuesto a una industria.'),P('Cash avoids stock-market exposure but does not diversify your stock holdings.','El efectivo evita la exposición bursátil, pero no diversifica tus acciones.')]},
 {goal:P('You want some exposure to this industry, without depending on one business.','Quieres invertir algo en esta industria sin depender de una sola empresa.'),adv:P('You seek diversified sector exposure as a limited satellite allocation.','Buscas exposición sectorial diversificada como una asignación limitada.'),q:[1,2,2,1],habit:'investDiversify',why:[P('One stock offers industry exposure, but the company could run into its own problems.','Una acción ofrece exposición a la industria, pero la empresa puede tener problemas propios.'),P('A broad fund includes many sectors, reducing concentration. Check its holdings for this industry.','Un fondo amplio incluye muchos sectores y reduce la concentración. Revisa si contiene esta industria.'),P('A sector ETF spreads company-specific risk within the industry. Keep the allocation modest.','Un ETF sectorial reparte el riesgo específico dentro de la industria. Mantén la asignación moderada.'),P('Waiting avoids the new risk but will not add industry exposure.','Esperar evita el riesgo nuevo, pero no añade exposición a la industria.')]},
 {goal:P('This company is getting lots of attention. You want evidence, not hype.','Esta empresa recibe mucha atención. Quieres pruebas, no publicidad.'),adv:P('You want to avoid momentum-driven decisions without sufficient due diligence.','Quieres evitar decisiones impulsadas por la popularidad sin suficiente investigación.'),q:[0,2,1,2],habit:'investResearch',why:[P('Popularity alone does not prove that the business is worth its price.','La popularidad no demuestra que el negocio valga su precio.'),P('A broad fund avoids betting the whole new investment on a popular name.','Un fondo amplio evita apostar toda la nueva inversión a una empresa popular.'),P('A sector fund may reduce single-company risk but still share the same hype.','Un fondo sectorial puede reducir el riesgo de una empresa, pero compartir la misma moda.'),P('Waiting for financial evidence is a reasonable choice.','Esperar pruebas financieras es una decisión razonable.')]},
 {goal:P('You want a long-term fund with low yearly fees. Compare the choices.','Quieres un fondo a largo plazo con comisiones anuales bajas. Compara las opciones.'),adv:P('Your goal prioritizes a low expense ratio and broad diversification.','Tu objetivo prioriza comisiones bajas y diversificación amplia.'),q:[1,2,1,1],habit:'investDiversify',why:[P('One stock may not charge a fund fee, but does not provide broad diversification.','Una acción puede no tener comisión de fondo, pero no ofrece diversificación amplia.'),P('The broad index fund has a lower annual fee and holds many industries.','El fondo indexado amplio tiene una comisión anual menor y contiene muchas industrias.'),P('The sector ETF costs more and is less diversified. Higher fees can reduce long-term returns.','El ETF sectorial cuesta más y es menos diversificado. Las comisiones altas pueden reducir los rendimientos a largo plazo.'),P('Waiting avoids the market for now; compare fees before committing.','Esperar evita el mercado por ahora; compara las comisiones antes de invertir.')] }
];
// Each of the forty distinct cases has a fictional company profile and a
// fixed, hidden market shock (stock, broad market, industry). These are not forecasts.
const rows=[
 ['Harbor Foods','Food',12,8,1,1,2,8,3,4,'Sales beat expectations.','Las ventas superaron las expectativas.'],
 ['Willow Markets','Retail',9,7,0,1,2,-6,-3,-4,'Even solid retailers fell during a market selloff.','Incluso minoristas sólidos cayeron durante una venta masiva.'],
 ['Cedar Water','Utilities',6,13,1,1,4,5,2,1,'A new service contract lifted earnings.','Un nuevo contrato de servicio elevó las ganancias.'],
 ['Juniper Tools','Manufacturing',11,15,0,1,4,7,4,6,'Factory orders came in stronger than expected.','Los pedidos de fábrica superaron las expectativas.'],
 ['Blue Meadow Health','Health',8,12,0,1,3,-4,2,-2,'A delayed product launch disappointed investors.','Un lanzamiento retrasado decepcionó a inversores.'],
 ['Summit Cloud','Technology',25,20,0,2,3,-15,-4,-9,'Earnings rose, but expectations were even higher.','Las ganancias subieron, pero las expectativas eran aún mayores.'],
 ['Olive Coffee','Food',14,10,1,2,2,9,3,4,'A popular new product boosted sales despite a high price.','Un producto popular elevó las ventas pese al precio alto.'],
 ['Bright Transit','Transport',16,9,1,2,2,-8,1,-3,'Investors reduced the price they were willing to pay.','Los inversores redujeron el precio que estaban dispuestos a pagar.'],
 ['North Star Games','Entertainment',20,18,0,2,3,13,2,8,'A surprise hit pushed shares up.','Un éxito inesperado impulsó las acciones.'],
 ['River Vision','Technology',31,11,1,2,3,-19,-6,-12,'Growth slowed and the expensive stock fell sharply.','El crecimiento se desaceleró y la acción cara cayó con fuerza.'],
 ['Amber Airlines','Transport',4,2,2,0,1,-16,-3,-7,'Borrowing costs increased and squeezed profits.','Subieron los costos de préstamos y disminuyeron las ganancias.'],
 ['Pine Furniture','Retail',-3,1,2,0,0,12,2,4,'A refinancing deal triggered a short-term rally.','Una refinanciación provocó una subida a corto plazo.'],
 ['Coast Energy','Energy',5,3,2,0,4,-12,1,-6,'Debt repayments cut into cash flow.','Los pagos de deuda redujeron el flujo de efectivo.'],
 ['Copper Media','Entertainment',-5,-2,2,0,1,-22,-5,-10,'A major lender demanded repayment.','Un prestamista importante exigió el pago.'],
 ['Maple Engines','Manufacturing',2,3,2,1,0,6,3,5,'A new contract temporarily improved sentiment.','Un contrato nuevo mejoró temporalmente el ánimo del mercado.'],
 ['Brook Books','Retail',10,9,0,1,2,4,-2,1,'An uneven market left fund investors with losses.','Un mercado irregular dejó pérdidas a inversores de fondos.'],
 ['Sunbeam Solar','Energy',18,7,1,1,3,-16,-7,-12,'A sudden economic slowdown hit stocks.','Una desaceleración económica repentina afectó las acciones.'],
 ['Orchard Foods','Food',7,8,0,1,2,6,4,2,'Markets recovered faster than expected.','Los mercados se recuperaron más rápido de lo esperado.'],
 ['Horizon Clinics','Health',8,11,1,1,1,-6,-3,-5,'An unexpected cost reduced earnings.','Un costo inesperado redujo las ganancias.'],
 ['Elm Networks','Technology',11,14,0,1,3,11,6,8,'Markets rallied before the cash was needed.','Los mercados subieron antes de que se necesitara el efectivo.'],
 ['Mosaic Devices','Technology',13,10,1,1,3,10,4,8,'Technology rose while other industries lagged.','La tecnología subió mientras otras industrias quedaron rezagadas.'],
 ['Oak Pharmacies','Health',5,9,0,1,2,-13,1,-6,'A regulatory setback hurt one business.','Un revés regulatorio afectó a una empresa.'],
 ['Golden Field','Food',9,6,1,1,4,4,3,1,'Different industries moved in different directions.','Distintas industrias se movieron en direcciones diferentes.'],
 ['Silver Rail','Transport',7,11,0,1,4,-10,-5,-11,'Transport companies faced higher fuel costs.','Las empresas de transporte enfrentaron mayores costos de combustible.'],
 ['Clear Brook','Utilities',4,10,1,1,1,7,2,4,'Defensive utility companies performed well.','Las empresas de servicios públicos tuvieron buen desempeño.'],
 ['Redwood Chips','Technology',19,16,1,1,3,-11,2,5,'Demand grew across technology but this company missed estimates.','Creció la demanda tecnológica, pero esta empresa no alcanzó las estimaciones.'],
 ['Harbor Wind','Energy',12,9,1,1,4,12,3,9,'Energy prices lifted the industry.','Los precios de energía impulsaron la industria.'],
 ['Prairie Care','Health',8,10,0,1,2,-7,-2,-4,'An industry policy change created uncertainty.','Un cambio de política sectorial creó incertidumbre.'],
 ['Lattice Logistics','Transport',6,8,1,1,1,14,4,6,'Shipping demand surprised the market.','La demanda de transporte sorprendió al mercado.'],
 ['Sequoia Studios','Entertainment',10,12,1,1,1,-4,1,7,'Several competitors did well despite one weak release.','Varios competidores tuvieron éxito pese a un lanzamiento débil.'],
 ['Comet Social','Technology',35,-8,2,2,0,28,4,12,'Online excitement pushed shares higher despite losses.','El entusiasmo en redes elevó las acciones pese a las pérdidas.'],
 ['Nova Sneakers','Retail',17,2,1,2,1,-23,-4,-8,'A viral trend faded and inventory built up.','Una moda viral terminó y aumentó el inventario.'],
 ['Flash Robotics','Manufacturing',28,-5,2,2,3,-25,-8,-14,'A much-hyped product failed a major test.','Un producto muy promocionado falló una prueba importante.'],
 ['Spark Stream','Entertainment',22,1,2,2,0,16,1,6,'Speculation continued despite thin profits.','La especulación continuó pese a ganancias pequeñas.'],
 ['Cloudberry Apps','Technology',30,3,1,2,0,-20,2,-3,'A competitor launched a similar product.','Un competidor lanzó un producto similar.'],
 ['Frost Foods','Food',6,8,0,1,2,5,4,2,'The broad market rose during a steady quarter.','El mercado amplio subió durante un trimestre estable.'],
 ['Evergreen Motors','Manufacturing',10,9,1,1,4,-8,-4,-6,'A wide selloff affected both broad and sector funds.','Una venta masiva afectó a fondos amplios y sectoriales.'],
 ['Atlas Hospitals','Health',7,10,0,1,1,4,2,6,'Health shares rose faster than the broad market.','Las acciones de salud subieron más que el mercado amplio.'],
 ['Rainier Electric','Utilities',5,12,1,1,4,3,5,2,'A broad recovery lifted many industries.','Una recuperación amplia impulsó muchas industrias.'],
 ['Pioneer Grocers','Retail',8,7,0,1,2,-6,-2,-3,'Consumer demand weakened unexpectedly.','La demanda de consumidores se debilitó inesperadamente.']
];
const sectorSpanish={Food:'Alimentos',Retail:'Comercio minorista',Utilities:'Servicios públicos',Manufacturing:'Manufactura',Health:'Salud',Technology:'Tecnología',Transport:'Transporte',Entertainment:'Entretenimiento',Energy:'Energía'};
Object.entries(sectorSpanish).forEach(([k,v])=>P(k,v));
const deck=rows.map((row,id)=>{const [name,industry,growth,margin,d,v,mo,stock,index,sector,news,newsEs]=row;return {kind:'invest',sourceId:id,name,industry,growth,margin,debt:d,valuation:v,moat:mo,amount:200,group:Math.floor(id/5),stock,index,sector,news:P(news,newsEs),mutual:id%2===1}});
const money=n=>'$'+Math.round(n).toLocaleString('en-US');
const total=m=>Object.values(m.holdings||{}).reduce((n,v)=>n+(Number(v)||0),0);
const start={cash:700,savings:0,card:0,owed:0,needs:0,wants:0,limit:0,target:0,place:'',investGame:true,investment:300,holdings:{broad:300},investMonths:0};
const holdingName=k=>k==='broad'?phrases.broad:k==='mutual'?phrases.mutual:k.startsWith('sector_')?P(k.slice(7)+' sector ETF','ETF sectorial de '+(sectorSpanish[k.slice(7)]||k.slice(7))):deck[Number(k.slice(1))]?.name||phrases.stock;
const pct=n=>(n>0?'+':'')+n+'%';
const holdAmount=(m,k,n)=>{const holdings={...m.holdings};holdings[k]=(holdings[k]||0)+n;return {...m,cash:m.cash-n,holdings}};
function mark(m,e){
 const holdings={};
 for(const [k,amount] of Object.entries(m.holdings||{})){
  const rate=k==='broad'||k==='mutual'?e.index-0.05/4:k.startsWith('sector_')?(k==='sector_'+e.industry?e.sector:e.index)-0.60/4:k==='s'+e.sourceId?e.stock:Math.round(e.index*1.2);
  holdings[k]=Math.max(0,Math.round(amount*(1+rate/100)));
 }
 return {...m,holdings,investment:total({holdings}),investMonths:(m.investMonths||0)+3};
}
function sell(m,amount){
 let remaining=amount;const holdings={...m.holdings};
 // Sell the most concentrated exposures first, then broadly diversified funds.
 const keys=Object.keys(holdings).sort((a,b)=>(a==='broad'||a==='mutual')-(b==='broad'||b==='mutual')||a.localeCompare(b));
 for(const k of keys){const n=Math.min(remaining,holdings[k]);holdings[k]-=n;remaining-=n;}
 return {...m,holdings,cash:m.cash+amount-remaining};
}
function scene(e,m){
 const g=groups[e.group],n=Math.min(200,Math.max(0,Math.floor(m.cash))),fund=e.mutual?'mutual':'broad',fundName=holdingName(fund);
 const facts=labelPairs.map((labels,i)=>({labels,value:[pct(e.growth),e.margin+'%',debt[e.debt],val[e.valuation],moat[e.moat]][i]}));
 const company=P(e.name+' · '+e.industry,e.name+' · '+sectorSpanish[e.industry]);
 const fees=P('Annual fund fees: broad 0.05% · sector 0.60%','Comisiones anuales: amplio 0.05% · sectorial 0.60%');
 const opt=(label,advanced,quality,beforeMarket,why,habit)=>{
  const model=mark(beforeMarket,e),delta=model.cash+model.investment-m.cash-m.investment;
  const market=P('Three simulated months: company stock '+pct(e.stock)+', broad market '+pct(e.index)+', sector '+pct(e.sector)+'.','Tres meses simulados: acción '+pct(e.stock)+', mercado amplio '+pct(e.index)+', sector '+pct(e.sector)+'.');
  const explanation=P(why+' Market update: '+e.news+' '+market+' Portfolio change: '+(delta<0?'−':'')+money(Math.abs(delta))+ (delta>0?' gain.':delta<0?' loss.':' (no change).'),(es[why]||why)+' Novedad del mercado: '+es[e.news]+' '+es[market]+' Cambio de cartera: '+money(Math.abs(delta))+(delta>0?' de ganancia.':delta<0?' de pérdida.':' (sin cambio).'));
  return {label,advancedLabel:advanced,good:quality===2,quality,model,why:explanation,habit};
 };
 let options;
 if(n>=50){
  const a=money(n);
  const l1=P('Buy '+a+' of '+e.name+' stock','Comprar '+a+' en acciones de '+e.name);
  const l2=P('Invest '+a+' in a fund of many companies ('+(e.mutual?'index mutual fund':'index ETF')+')','Invertir '+a+' en un fondo de muchas empresas ('+(e.mutual?'fondo mutuo indexado':'ETF indexado')+')');
  const l3=P('Invest '+a+' in one industry (sector ETF)','Invertir '+a+' en una industria (ETF sectorial)');
  const al1=P('Allocate '+a+' to '+e.name+' equity','Asignar '+a+' a acciones de '+e.name);
  const al2=P('Allocate '+a+' to '+fundName,'Asignar '+a+' a '+es[fundName]);
  const al3=P('Allocate '+a+' to a sector ETF','Asignar '+a+' a un ETF sectorial');
  options=[opt(l1,al1,g.q[0],holdAmount(m,'s'+e.sourceId,n),g.why[0],g.habit),opt(l2,al2,g.q[1],holdAmount(m,fund,n),g.why[1],g.habit),opt(l3,al3,g.q[2],holdAmount(m,'sector_'+e.industry,n),g.why[2],g.habit),opt(phrases.keep,phrases.hold,g.q[3],m,g.why[3],g.habit)];
 }else{
  const invested=total(m),a=Math.min(invested,100),b=Math.min(invested,250),c=Math.min(invested,Math.max(0,Math.round(invested*.5))),short=e.group===3;
  function sellOpt(amount,quality){const label=P('Sell '+money(amount)+' of investments for cash','Vender '+money(amount)+' de inversiones por efectivo');return opt(label,label,quality,sell(m,amount),P('Selling frees cash but reduces market exposure. Consider your goal.','Vender libera efectivo, pero reduce la exposición al mercado. Considera tu meta.'),'investGoals')}
  const risky=Object.entries(m.holdings||{}).filter(([k])=>k!=='broad'&&k!=='mutual').reduce((x,[,v])=>x+v,0),move=Math.min(200,risky);
  const rebalanced=holdAmount(sell(m,move),fund,move),relabel=P('Move '+money(move)+' from concentrated holdings to a broad fund','Mover '+money(move)+' de inversiones concentradas a un fondo amplio');
  const reb=move>0?opt(relabel,relabel,short?1:2,rebalanced,P('Moving concentrated investments to a broad fund reduces company-specific risk, but market risk remains.','Mover inversiones concentradas a un fondo amplio reduce el riesgo específico, pero sigue el riesgo de mercado.'),'investDiversify'):sellOpt(invested,short?2:0);
  options=[sellOpt(a,short?2:1),sellOpt(b===a?Math.max(0,c):b,short?2:1),reb,opt(phrases.keep,phrases.hold,short?0:2,m,P('Holding keeps your current exposure. The market can still change your account.','Mantener conserva tu exposición actual. El mercado aún puede cambiar tu cuenta.'),'investGoals')].filter((o,i,all)=>all.findIndex(x=>x.label===o.label)===i);
  if(options.length<3){const n=Math.floor(invested*.25);const alt=sellOpt(n,short?1:1);if(!options.some(o=>o.label===alt.label))options.splice(1,0,alt);}

 }
 const prompt=g.goal,advancedPrompt=g.adv;
 return {prompt,advancedPrompt,company,facts,fees:e.group===7?fees:'',context:n<50?phrases.noCash:'',question:phrases.buyQuestion,advancedQuestion:phrases.advQuestion,hint:phrases.hint,options,invest:true};
}
function missed(e,m){return {good:false,quality:0,label:'No choice submitted',why:P('No order was placed. Existing investments still changed with the market.','No se hizo ninguna orden. Las inversiones actuales aún cambiaron con el mercado.'),habit:'investGoals',model:mark(m,e)}}
const checkpoints=[P('A strong business is not always a good purchase at any price.','Un negocio sólido no siempre es una buena compra a cualquier precio.'),P('Index funds may lose money too, but broad ones reduce company-specific risk.','Los fondos indexados también pueden perder dinero, pero los amplios reducen el riesgo específico.'),P('A good process is more important than a lucky short-term return.','Un buen proceso es más importante que un rendimiento afortunado a corto plazo.')];
// Question bank: same concepts, separate concise simple and technical wording.
// 30 independent topics, choices shared across levels to keep scoring fair.
const quizRows=[
 ['What does buying a stock mean?','What does equity ownership represent?','Owning a small part of a company','Borrowing from a bank','A guaranteed interest payment','Owning every company','¿Qué significa comprar una acción?','¿Qué representa la propiedad de acciones?','Ser dueño de una pequeña parte de una empresa','Pedir un préstamo al banco','Un pago de interés garantizado','Ser dueño de todas las empresas','A stock represents ownership, not a guaranteed return.','Una acción representa propiedad, no un rendimiento garantizado.'],
 ['What is an ETF?','What is an exchange-traded fund?','A fund traded on an exchange','A savings account','A credit card','A guaranteed loan','¿Qué es un ETF?','¿Qué es un fondo cotizado en bolsa?','Un fondo que cotiza en bolsa','Una cuenta de ahorros','Una tarjeta de crédito','Un préstamo garantizado','ETFs can hold stocks, bonds or other assets.','Los ETF pueden contener acciones, bonos u otros activos.'],
 ['What does an index fund try to do?','What is the objective of a passive index fund?','Track a market index','Beat every stock','Guarantee returns','Avoid every market loss','¿Qué intenta hacer un fondo indexado?','¿Cuál es el objetivo de un fondo indexado pasivo?','Seguir un índice de mercado','Superar todas las acciones','Garantizar rendimientos','Evitar toda pérdida','An index fund aims to follow an index, not guarantee profit.','Un fondo indexado busca seguir un índice, no garantizar ganancias.'],
 ['Can an ETF also be an index fund?','Can an exchange-traded structure implement an index strategy?','Yes, many ETFs track indexes','No, never','Only if it holds cash','Only if it has no fees','¿Un ETF también puede ser un fondo indexado?','¿Una estructura cotizada puede seguir una estrategia indexada?','Sí, muchos ETF siguen índices','No, nunca','Solo si mantiene efectivo','Solo si no cobra comisiones','ETF refers to structure; index fund refers to strategy.','ETF describe la estructura; fondo indexado describe la estrategia.'],
 ['Why spread money across companies?','What is a key benefit of diversification?','Reduce dependence on one company','Guarantee the highest return','Avoid all market risk','Make fees disappear','¿Por qué repartir dinero entre empresas?','¿Cuál es un beneficio de la diversificación?','Reducir la dependencia de una empresa','Garantizar el mayor rendimiento','Evitar todo riesgo de mercado','Eliminar las comisiones','Diversification reduces company-specific risk, not all risk.','Diversificar reduce el riesgo específico, no todo riesgo.'],
 ['Which investment depends most on one company?','Which holding has the greatest single-company exposure?','One company’s stock','A broad index ETF','A broad index mutual fund','Cash','¿Qué inversión depende más de una empresa?','¿Qué inversión tiene mayor exposición a una empresa?','Acciones de una empresa','ETF de índice amplio','Fondo mutuo de índice amplio','Efectivo','An individual stock is exposed to that business.','Una acción individual está expuesta a ese negocio.'],
 ['What is sales growth?','What does revenue growth measure?','Change in money from sales','Change in debt only','A guaranteed return','A company’s stock price alone','¿Qué es el crecimiento de ventas?','¿Qué mide el crecimiento de ingresos?','Cambio en el dinero de ventas','Cambio solo en deuda','Un rendimiento garantizado','Solo el precio de las acciones','Revenue is income from business activity, before costs.','Los ingresos provienen del negocio, antes de costos.'],
 ['What is left after a company pays its costs?','What does net profit represent?','Profit','Revenue before costs','Debt','Market share','¿Qué queda después de pagar los costos de una empresa?','¿Qué representa el beneficio neto?','Ganancia','Ingresos antes de costos','Deuda','Cuota de mercado','Profit reflects earnings after expenses.','La ganancia refleja lo que queda después de gastos.'],
 ['Why check how much a company owes?','Why assess a company’s debt burden?','Debt can make hard times harder','Debt always increases stock prices','Debt means sales are high','Debt guarantees profit','¿Por qué revisar cuánto debe una empresa?','¿Por qué evaluar la carga de deuda?','La deuda puede empeorar tiempos difíciles','La deuda siempre eleva las acciones','La deuda significa ventas altas','La deuda garantiza ganancias','Debt commitments can strain cash flow.','Las obligaciones de deuda pueden presionar el flujo de efectivo.'],
 ['A great company has a very expensive stock. What matters?','Why does valuation matter even for a strong business?','Price compared with business results','Logo color','Social media followers only','Never checking price','Una gran empresa tiene acciones muy caras. ¿Qué importa?','¿Por qué importa la valoración incluso para una empresa sólida?','Precio respecto a resultados del negocio','Color del logo','Solo seguidores en redes','Nunca revisar el precio','A good business can be a poor investment at an excessive price.','Un buen negocio puede ser una mala inversión a un precio excesivo.'],
 ['Why might customers keep choosing a company?','What is an example of an economic moat?','A lasting competitive advantage','A temporary viral post','High debt alone','A stock rising today','¿Por qué los clientes siguen eligiendo una empresa?','¿Cuál es un ejemplo de ventaja competitiva duradera?','Una ventaja competitiva duradera','Una publicación viral temporal','Solo deuda alta','Una acción que sube hoy','A durable advantage can help protect a business against competitors.','Una ventaja duradera puede proteger el negocio ante competidores.'],
 ['You need money for a bill next month. Where is less exposed to market losses?','Which choice best protects near-term liquidity from equity-market risk?','Cash','A volatile stock','A sector ETF','A broad stock index fund','Necesitas dinero para una factura el próximo mes. ¿Qué tiene menos exposición a pérdidas bursátiles?','¿Qué opción protege mejor la liquidez a corto plazo del riesgo bursátil?','Efectivo','Una acción volátil','Un ETF sectorial','Un fondo indexado de acciones','Cash avoids stock-market price swings, though it may lose purchasing power.','El efectivo evita fluctuaciones bursátiles, aunque puede perder poder adquisitivo.'],
 ['Can a broad index fund lose value?','Is broad equity diversification immune to market drawdowns?','Yes, markets can fall','No, never','Only if fees are zero','Only if the fund is closed','¿Un fondo indexado amplio puede perder valor?','¿La diversificación amplia evita caídas de mercado?','Sí, los mercados pueden caer','No, nunca','Solo si no hay comisiones','Solo si el fondo cierra','Diversified stock funds still carry market risk.','Los fondos diversificados de acciones también tienen riesgo de mercado.'],
 ['What is a sector ETF focused on?','What exposure does a sector ETF typically provide?','One industry or related group','Every asset equally','Only cash','A guaranteed interest rate','¿En qué se centra un ETF sectorial?','¿Qué exposición suele ofrecer un ETF sectorial?','Una industria o grupo relacionado','Todos los activos por igual','Solo efectivo','Una tasa de interés garantizada','Sector ETFs can diversify firms but remain concentrated by industry.','Los ETF sectoriales pueden diversificar empresas, pero siguen concentrados en una industria.'],
 ['What can high fund fees do over time?','How does a higher expense ratio affect long-run net returns?','Reduce investment returns','Guarantee more profit','Eliminate market risk','Raise company sales','¿Qué pueden hacer las comisiones altas con el tiempo?','¿Cómo afecta una comisión mayor a los rendimientos netos a largo plazo?','Reducir rendimientos de inversión','Garantizar más ganancias','Eliminar riesgo de mercado','Aumentar ventas de empresas','Fees reduce the money that remains invested.','Las comisiones reducen el dinero que permanece invertido.'],
 ['You hear that a stock is popular online. What should you do first?','What is a prudent response to speculative market hype?','Research the company and its price','Invest all your money immediately','Ignore its debt','Assume it cannot fall','Oyes que una acción es popular en redes. ¿Qué haces primero?','¿Qué respuesta es prudente ante la especulación?','Investigar la empresa y su precio','Invertir todo de inmediato','Ignorar su deuda','Suponer que no puede caer','Popularity is not proof of business value.','La popularidad no demuestra valor empresarial.'],
 ['You make a careful investment that falls. What is true?','What distinguishes sound process from realized return?','Good decisions can have bad outcomes','Every loss proves a bad decision','Every gain proves skill','The market always rewards research immediately','Haces una inversión cuidadosa que cae. ¿Qué es cierto?','¿Qué distingue un buen proceso del rendimiento obtenido?','Las buenas decisiones pueden tener malos resultados','Toda pérdida demuestra una mala decisión','Toda ganancia demuestra habilidad','El mercado siempre premia la investigación de inmediato','Market uncertainty means outcomes are not direct grades of judgment.','La incertidumbre del mercado implica que los resultados no califican directamente el juicio.'],
 ['What happens when you buy $100 of stock with cash?','What is the immediate portfolio effect of buying $100 of equity, ignoring fees?','Cash falls $100; investments rise $100','Total wealth rises $100 immediately','Cash rises $100','You owe $100 to the company','¿Qué pasa al comprar $100 de acciones con efectivo?','¿Cuál es el efecto inmediato de comprar $100 de acciones sin comisiones?','Efectivo baja $100; inversiones suben $100','Patrimonio sube $100 de inmediato','Efectivo sube $100','Debes $100 a la empresa','Moving cash into investments does not create wealth at purchase.','Mover efectivo a inversiones no crea patrimonio al comprar.'],
 ['You hold $200 of stock and it rises 10%. How much is it worth?','What is the market value after a 10% gain on $200?','$220','$200','$210','$240','Tienes $200 en acciones y suben 10%. ¿Cuánto valen?','¿Cuál es el valor de mercado tras una ganancia del 10% sobre $200?','$220','$200','$210','$240','$200 plus $20 equals $220.','$200 más $20 son $220.'],
 ['You invest $100 and it drops 20%. What is the value?','What is the position value after a 20% drawdown on $100?','$80','$120','$100','$20','Inviertes $100 y cae 20%. ¿Cuánto vale?','¿Cuál es el valor tras una caída del 20% sobre $100?','$80','$120','$100','$20','$100 minus $20 equals $80.','$100 menos $20 son $80.'],
 ['What is a dividend?','What is a cash dividend?','A payment a company may distribute to shareholders','Guaranteed extra income','A stock price increase','A loan from a shareholder','¿Qué es un dividendo?','¿Qué es un dividendo en efectivo?','Un pago que una empresa puede distribuir a accionistas','Ingreso adicional garantizado','Una subida de la acción','Un préstamo de un accionista','Dividends may be reduced or stopped.','Los dividendos pueden reducirse o suspenderse.'],
 ['What does your portfolio include?','What makes up total portfolio value here?','Cash and current investment value','Only gains','Only cash','Only the purchase price of stocks','¿Qué contiene tu cartera?','¿Qué compone el valor total de la cartera aquí?','Efectivo y valor actual de inversiones','Solo ganancias','Solo efectivo','Solo precio de compra de acciones','Portfolio value includes cash and marked-to-market assets.','El valor de cartera incluye efectivo y activos a valor de mercado.'],
 ['A sector ETF owns 30 technology companies. Is it spread across all industries?','Is a 30-stock technology ETF broadly diversified across sectors?','No, it is focused on one industry','Yes, always','It has no risk','It must hold no stocks','Un ETF sectorial tiene 30 empresas de tecnología. ¿Está repartido entre todas las industrias?','¿Un ETF de 30 acciones tecnológicas está diversificado entre sectores?','No, se centra en una industria','Sí, siempre','No tiene riesgo','No puede tener acciones','Many holdings within one industry still share sector risk.','Muchas inversiones de una industria comparten riesgo sectorial.'],
 ['Why leave some money uninvested?','What role can a cash allocation serve?','Cover near-term needs and preserve flexibility','Guarantee highest growth','Remove inflation risk','Make stocks rise','¿Por qué dejar algo de dinero sin invertir?','¿Qué función puede cumplir el efectivo?','Cubrir necesidades próximas y conservar flexibilidad','Garantizar mayor crecimiento','Eliminar riesgo de inflación','Hacer subir las acciones','Cash can preserve flexibility, but can lose purchasing power.','El efectivo puede conservar flexibilidad, pero perder poder adquisitivo.'],
 ['What should you compare before buying two similar index funds?','What factors matter when comparing funds tracking similar indexes?','Fees, holdings and how they track the index','Only the fund name','Only last week’s return','Only the app color','¿Qué comparas antes de comprar dos fondos indexados parecidos?','¿Qué factores importan al comparar fondos de índices similares?','Comisiones, inversiones y seguimiento del índice','Solo el nombre','Solo el rendimiento de la semana pasada','Solo el color de la aplicación','Compare fees and underlying exposure, not just past returns.','Compara comisiones y exposición, no solo rendimientos pasados.'],
 ['Your whole portfolio is one stock. What could lower that concentration?','What action reduces idiosyncratic risk in a single-stock portfolio?','Spread investments across different businesses','Buy more of the same stock','Ignore company reports','Borrow to buy the same stock','Toda tu cartera es una acción. ¿Qué reduce la concentración?','¿Qué acción reduce el riesgo específico de una cartera de una acción?','Repartir inversiones entre distintos negocios','Comprar más de la misma acción','Ignorar informes empresariales','Pedir prestado para comprar la misma acción','Broad diversification reduces dependence on one business.','La diversificación amplia reduce la dependencia de un negocio.'],
 ['What does it mean to rebalance?','What is portfolio rebalancing?','Adjust investments toward your planned mix','Always sell everything','Guarantee a market gain','Buy only the newest stock','¿Qué significa reajustar la cartera?','¿Qué es rebalancear una cartera?','Ajustar inversiones hacia la mezcla prevista','Vender siempre todo','Garantizar una ganancia','Comprar solo la acción más nueva','Rebalancing can keep exposure aligned with a plan.','Rebalancear puede mantener la exposición acorde con un plan.'],
 ['Sales grew but profit fell. What should you check?','What might explain revenue growth with declining profit?','Costs and profit margins','Only the company logo','Nothing, sales always mean profit','Only yesterday’s share price','Crecieron ventas pero bajó la ganancia. ¿Qué revisas?','¿Qué puede explicar ingresos crecientes y ganancia decreciente?','Costos y márgenes de ganancia','Solo el logo','Nada, ventas siempre son ganancias','Solo el precio de ayer','Costs may rise faster than revenue.','Los costos pueden crecer más rápido que los ingresos.'],
 ['What does a high stock price compared with earnings suggest?','What can a high P/E ratio indicate?','Investors expect strong future results, but risk overpaying','Profit is guaranteed','The stock is always cheap','Debt is always zero','¿Qué sugiere un precio alto respecto a ganancias?','¿Qué puede indicar una relación precio-beneficio alta?','Se esperan resultados sólidos, pero hay riesgo de pagar demasiado','La ganancia está garantizada','La acción siempre es barata','La deuda siempre es cero','Valuation depends on expectations, growth, risk and industry.','La valoración depende de expectativas, crecimiento, riesgo e industria.'],
 ['What matters most when choosing an investment for your goal?','What should guide asset allocation?','Time horizon, risk tolerance and financial needs','A stranger’s favorite stock','Last hour’s price','A guaranteed-win promise','¿Qué importa más al elegir una inversión para tu meta?','¿Qué debe guiar la asignación de activos?','Horizonte, tolerancia al riesgo y necesidades financieras','Acción favorita de un desconocido','Precio de la última hora','Promesa de ganancias seguras','Choose investments that fit your circumstances and goals.','Elige inversiones acordes con tu situación y metas.']
];
const quiz=quizRows.map((r,i)=>{
 const [simple,advanced,correct,...tail]=r;
 const [wrong1,wrong2,wrong3,sp,ap,csp,w1sp,w2sp,w3sp,why,whysp]=tail;
 P(simple,sp);P(advanced,ap);P(why,whysp);
 const choices=[P(correct,csp),P(wrong1,w1sp),P(wrong2,w2sp),P(wrong3,w3sp)],rot=i%4;
 return {simple,advanced,choices:choices.slice(rot).concat(choices.slice(0,rot)),correct:(4-rot)%4,why,tip};
});
function bank(level){return quiz.map(q=>({q:level==='advanced'?q.advanced:q.simple,choices:q.choices,correct:q.correct,why:q.why,tip:q.tip}))}
Object.assign(es,{
 'INVESTING • PORTFOLIO':'INVERSIONES • CARTERA',
 'Investment opportunity':'Oportunidad de inversión',
 'Grow your practice portfolio':'Haz crecer tu cartera de práctica',
 'Stocks, ETFs and index funds':'Acciones, ETF y fondos indexados',
 'All-games solo QR':'QR de todos los juegos individuales',
 'Optional: opens the full five-game solo picker. For live games, use the direct-room QR from the host screen.':'Opcional: abre los cinco juegos individuales. Para juegos en vivo, usa el QR de sala directa del anfitrión.',
 'Simulated money only. Investment returns can be negative.':'Solo dinero simulado. Los rendimientos pueden ser negativos.',
 'Your portfolio over time':'Tu cartera a lo largo del tiempo',
 'Portfolio details':'Detalles de cartera',
 'Returns can be negative. Good decisions do not guarantee gains.':'Los rendimientos pueden ser negativos. Las buenas decisiones no garantizan ganancias.',
 'Start with $1,000: $700 in cash and $300 in a broad-market index ETF.':'Empieza con $1,000: $700 en efectivo y $300 en un ETF de índice de mercado amplio.',
 'Portfolio gains are not grades.':'Las ganancias de la cartera no son calificaciones.',
 'Portfolio growth':'Crecimiento de cartera',
 'Buy and sell decisions':'Decisiones de compra y venta',
 'Investment fundamentals':'Fundamentos de inversión',
 'View all investments':'Ver todas las inversiones',
 'Portfolio value: $§':'Valor de la cartera: $§',
 'Cash available: $§':'Efectivo disponible: $§',
 'Invested: $§':'Invertido: $§',
 'Portfolio gain/loss':'Ganancia/pérdida de cartera',
 'After three simulated months':'Después de tres meses simulados',
 'Index ETF':'ETF indexado',
 'Index mutual fund':'Fondo mutuo indexado',
 'Sector ETF':'ETF sectorial',
 'Invested amount':'Cantidad invertida',
 'Portfolio holdings':'Inversiones de la cartera',
 'Cash available + investments':'Efectivo disponible + inversiones',
 'Read portfolio':'Leer cartera',
 'Matching investments to your goals':'Adaptar inversiones a tus metas',
 'Market returns shown are fictional.':'Los rendimientos del mercado son ficticios.'
});
window.WB_INVEST={title,desc,tip,phrases,deck,start,scene,missed,bank,holdingName,checkpoints,groups,pct};
})();

/* Wealthbuilding v4: host-paced rounds, classroom sound recordings, emoji feedback. */
const GAME_ROUNDS = 5; // fallback for rooms created by an older game version
const DEFAULT_QUESTION_COUNT = 10;
const DEFAULT_TIMER_SECONDS = 15;
const MAX_QUESTION_COUNT = 30;
function roundCount(room){return Math.min(room?.playMode==='guided'?40:MAX_QUESTION_COUNT,Math.max(1,Number(room?.questionIds?.length||room?.questionCount||GAME_ROUNDS)))}
// Remember only the first question ID on this device, so a new game
// will not immediately repeat the opener. No learner data is stored here.
const lastOpeners=Object.create(null);
function lastOpener(mode,game){
 const key='wealthbuilding-last-opener-v21:'+mode+':'+game;
 if(Object.hasOwn(lastOpeners,key))return lastOpeners[key];
 try{const stored=localStorage.getItem(key);if(stored!==null&&/^\d+$/.test(stored))return Number(stored)}catch{}
 return -1;
}
function rememberOpener(mode,game,id){
 if(!Number.isInteger(id))return;
 const key='wealthbuilding-last-opener-v21:'+mode+':'+game;
 lastOpeners[key]=id;try{localStorage.setItem(key,String(id))}catch{}
}
function pickedQuestions(game,count,avoid=lastOpener('quiz',game)){
 const ids=shuffle(games[game].questions.map((_,i)=>i));
 if(ids.length>1&&ids[0]===avoid)[ids[0],ids[1]]=[ids[1],ids[0]];
 rememberOpener('quiz',game,ids[0]);
 return ids.slice(0,Math.max(1,Math.min(MAX_QUESTION_COUNT,count)));
}

const games = {
  credit: {
    title: 'Credit Utilization Challenge', short: 'Understand your balance, credit limit, and healthier credit habits.',
    image: 'assets/credit.webp', theme: '💳', tag: 'CREDIT • UTILIZATION',
    questions: [
      {q:'Your credit limit is $1,000 and your statement balance is $420. What is your utilization?', choices:['28%','30%','42%','68%'], correct:2, why:'Utilization = balance ÷ credit limit × 100. $420 ÷ $1,000 = 42%.', tip:'Below 30% is a commonly used learning benchmark, not a magic credit-score guarantee.'},
      {q:'You have a $2,000 limit and a $900 balance. How much must you pay to reach a 30% balance?',choices:['$100','$300','$600','$900'],correct:1,why:'30% of $2,000 is $600. Paying $300 reduces $900 to $600.',tip:'Paying balances in full by the due date generally avoids purchase interest when your grace period applies.'},
      {q:'Card A has a $1,000 limit and $100 balance. Card B has a $2,000 limit and $500 balance. What is your combined utilization?',choices:['10%','20%','25%','30%'],correct:1,why:'Add balances ($600), add limits ($3,000), then divide: 600 ÷ 3,000 = 20%.',tip:'Both overall utilization and individual card utilization may matter.'},
      {q:'Which choice is generally most helpful for managing credit-card costs?',choices:['Pay only the minimum forever','Pay on time and aim to pay the statement in full','Max out the limit to build credit faster','Ignore statement dates'],correct:1,why:'On-time payments and paying the statement balance in full can help avoid interest; check your card’s terms.',tip:'Never spend more just to build credit.'},
      {q:'You have a $5,000 limit and a $1,700 balance. Which balance would put you below 30% utilization?',choices:['$1,600','$1,500','$1,400','$1,700'],correct:2,why:'30% of $5,000 is $1,500. To be below 30%, the balance must be less than $1,500.',tip:'Credit score models can differ. Lower balances alone do not guarantee a particular score.'},
      {q:'You pay $200 toward a $700 balance on a $2,500 limit. What is the new utilization?',choices:['12%','20%','28%','40%'],correct:1,why:'Your new balance is $500. $500 ÷ $2,500 = 20%.',tip:'When the payment is reported can also affect the utilization a lender sees.'},
      {q:'Which statement about your credit limit is accurate?',choices:['It is money already in your savings account','It is the most you may borrow on that card','It is your monthly paycheck','You must use all of it every month'],correct:1,why:'A limit is borrowing capacity, not free cash or income.',tip:'Available credit is not a spending goal.'},
      {q:'Your balance is $750 on a $3,000 limit. What is your utilization?',choices:['15%','20%','25%','35%'],correct:2,why:'$750 ÷ $3,000 × 100 = 25%.',tip:'Paying attention to balances is more useful than memorizing one percentage.'}
    ]
  },
  pause: {
    title:'48-Hour Pause Challenge', short:'Spot spending impulses, protect your values, and grow a practice savings jar.',
    image:'assets/pause.webp', theme:'⏳', tag:'MINDSET • DELAYED GRATIFICATION',
    questions: [
      {q:'You feel stressed after work and see an $80 pair of sneakers you do not need. What is the strongest first move?',choices:['Buy to feel better now','Leave them in your cart for 48 hours','Swap for a $40 pair today','Borrow money for the sale'],correct:1, points:[0,200,120,0],save:[0,80,40,0],why:'PURE — Emotional impulse. Notice the feeling, pause, wait 48 hours, review your values, then decide.',tip:'Pausing protects optional spending. Do not delay essential or urgent needs.'},
      {q:'You get a reminder that you might be running low on shampoo—but you still have plenty at home. What do you do?',choices:['Order a bulk refill immediately','Check what you have and wait until it is needed','Buy the premium bundle','Put it on a credit card for points'],correct:1,points:[0,200,0,0],save:[0,24,0,0],why:'REMINDER — Refill impulse. Check inventory before turning a reminder into an unnecessary purchase.',tip:'Replenishing a genuine necessity is not a mistake; buy essentials when needed.'},
      {q:'An influencer recommends a $65 desk accessory that was not on your plan. What helps most?',choices:['Buy because everyone recommends it','Pause, check your goals and budget, and reconsider tomorrow','Add two so shipping is free','Purchase before watching the full review'],correct:1,points:[0,200,0,0],save:[0,65,0,0],why:'SUGGESTION — Temptation. Someone else’s recommendation does not automatically make it a priority.',tip:'Pause → Wait → Review → Decide: Buy, Swap, or Skip.'},
      {q:'A planned discount says “50% off today only” on a $120 item you never planned to buy. What is the best response?',choices:['Buy to save $60','Pause and ask whether you would buy it at full price','Use buy-now-pay-later to secure it','Buy because the countdown is almost finished'],correct:1,points:[0,200,0,0],save:[0,60,0,0],why:'PLANNED — Discount. A discount is not savings if it causes an unnecessary purchase.',tip:'Urgency is a marketing tactic. Your future self matters more than the timer.'},
      {q:'You need prescribed medication today. Would the 48-hour spending pause be appropriate?',choices:['Yes, always wait two days','No; urgent essentials should be handled when needed','Only if it costs over $20','Wait for a flash sale'],correct:1,points:[0,200,0,0],save:[0,0,0,0],why:'The 48-hour rule is for optional, nonurgent purchases—not medical needs, groceries, bills, or emergencies.',tip:'Use the pause selectively and responsibly.'},
      {q:'An optional $30 takeout order is tempting, but you have dinner at home. Which action aligns best with a savings goal?',choices:['Order without thinking','Eat at home, keep the $30, and review the craving later','Order twice to save a delivery fee','Stop paying your utilities to afford it'],correct:1,points:[0,200,0,0],save:[0,30,0,0],why:'Choose a value-based swap. A small choice can protect money for something more meaningful.',tip:'The jar adds dollars you chose not to spend. It is not investment interest.'},
      {q:'Which sequence best describes the 48-hour pause?',choices:['Buy → Regret → Return','Notice → Pause → Wait → Review → Decide','Scroll → Shop → Repeat','Discount → Purchase → Budget'],correct:1,points:[0,200,0,0],save:[0,0,0,0],why:'The five moves are Notice, Pause, Wait, Review, Decide. The final decision may be Buy, Swap, or Skip.',tip:'A thoughtful decision is the goal, not a blanket ban on purchases.'},
      {q:'You want an optional $50 game because your friends already have it. Which trigger should you notice first?',choices:['PURE — Emotional','REMINDER — Refill','SUGGESTION — Temptation','Essential expense'],correct:2,points:[0,0,200,0],save:[0,0,50,0],why:'Friends’ suggestions and social influence can trigger temptation. Notice the trigger before deciding.',tip:'Choose for your values, not just for someone else’s excitement.'}
    ]
  },
  emergency: {
    title:'Emergency Fund & HYSA Challenge', short:'Build a safety net, choose savings targets, and understand high-yield accounts.',
    image:'assets/emergency.webp', theme:'🛡️', tag:'SAVING • PROTECTION • HYSA',
    questions: [
      {q:'Your essential monthly costs are $1,200. How much is a 3-month emergency fund?',choices:['$1,200','$2,400','$3,600','$7,200'],correct:2,why:'$1,200 × 3 months = $3,600. A 6-month goal would be $7,200.',tip:'Start with a goal that fits your circumstances; you can build toward more.'},
      {q:'You have a 20% savings bucket of $800 and choose 75% of it for emergencies. How much goes to your fund?',choices:['$160','$400','$600','$800'],correct:2,save:[0,0,600,0],why:'$800 × 75% = $600. The remaining $200 can serve other savings goals.',tip:'This allocation comes from the savings bucket—not on top of it.'},
      {q:'Which is usually the better place for a near-term emergency fund?',choices:['A risky single stock','An insured, accessible savings account','A 20-year locked investment','Borrowing against your card'],correct:1,why:'Emergency savings should prioritize safety and access. An insured savings account can help.',tip:'Verify FDIC/NCUA coverage and the account terms.'},
      {q:'Bank A offers 3.2% APY and Bank B offers 4.0% APY. Both are insured and have no fees. What else must you compare?',choices:['Nothing: choose the highest rate immediately','Transfer speed, minimums, access, and rate changes','The bank logo color','Only social media popularity'],correct:1,why:'APY is important, but so are insurance, fees, minimum requirements, and access. Rates can change.',tip:'The example APYs are hypothetical—not current bank offers.'},
      {q:'You have $900 saved toward a $3,600 target. What percentage of your goal is complete?',choices:['15%','20%','25%','40%'],correct:2,why:'$900 ÷ $3,600 = 25%. You have $2,700 to go.',tip:'Small, regular contributions can build meaningful progress.'},
      {q:'You contribute $150 monthly toward a $1,200 gap. Ignoring interest, about how many months will it take?',choices:['4','6','8','12'],correct:2,why:'$1,200 ÷ $150 = 8 months.',tip:'Automating a comfortable transfer makes saving more consistent.'},
      {q:'What does APY describe?',choices:['Your guaranteed stock-market return','Interest earned in a year including compounding, if the rate holds','A brokerage account fee','A bank’s number of branches'],correct:1,why:'APY is annual percentage yield. On a savings account, it reflects compounding, assuming the stated rate and terms.',tip:'HYSA rates are variable unless the bank states otherwise.'},
      {q:'Which event is a typical reason to use an emergency fund?',choices:['A surprise necessary car repair','An optional concert ticket','A new phone just for style','A speculative crypto purchase'],correct:0,why:'An unexpected, necessary repair can be a legitimate emergency expense.',tip:'Use your emergency fund for genuine needs, then replenish it.'}
    ]
  },
  budget: {
    title:'50/30/20 Budget Challenge', short:'Sort needs and wants, balance your buckets, and strengthen savings and debt repayment.',
    image:'assets/budget.webp', theme:'🪙', tag:'BUDGET • NEEDS • WANTS • SAVINGS',
    questions: [
      {q:'You take home $2,000 each month. Under 50/30/20, how much is the Needs bucket?',choices:['$400','$600','$1,000','$1,200'],correct:2,why:'50% of $2,000 = $1,000 for necessities.',tip:'50/30/20 is a starting guideline, not a rule that fits every household.'},
      {q:'On $2,000 take-home pay, how much goes to Savings & Extra Debt under 50/30/20?',choices:['$200','$300','$400','$600'],correct:2,why:'20% of $2,000 = $400 for savings and debt payments beyond required minimums.',tip:'Required minimum debt payments usually belong with necessities.'},
      {q:'Which expense belongs in Needs most of the time?',choices:['Rent','Concert tickets','A luxury watch','Movie streaming upgrade'],correct:0,why:'Housing is generally an essential need. Entertainment is typically a want.',tip:'Classifications depend on your situation; avoid judging other people’s budgets.'},
      {q:'Which expense usually belongs in Wants?',choices:['Required medicine','Basic groceries','A movie night','Minimum loan payment'],correct:2,why:'Entertainment is usually a want, while essential medication, groceries, and required debt payments are needs.',tip:'Your budget is a tool for choices, not punishment.'},
      {q:'Your income is $3,000. What is the 30% Wants guideline?',choices:['$300','$600','$900','$1,500'],correct:2,why:'$3,000 × 30% = $900.',tip:'You can adjust percentages as long as all buckets together equal 100%.'},
      {q:'Your Needs need 60% this month. Which updated plan totals 100%?',choices:['60 / 30 / 20','60 / 20 / 20','60 / 35 / 15','60 / 30 / 30'],correct:1,why:'60% Needs + 20% Wants + 20% Savings/Debt = 100%.',tip:'Life circumstances can justify different bucket targets.'},
      {q:'You receive an extra $100. Which option directly strengthens future goals?',choices:['Spend it immediately because it is extra','Put it toward an emergency fund or extra debt payment','Borrow another $100','Ignore your budget altogether'],correct:1,save:[0,100,0,0],why:'Saving or reducing debt helps build resilience. Your priorities still depend on your needs.',tip:'Celebrate progress while balancing today and tomorrow.'},
      {q:'You need $75 more for essential transportation this month. What is a useful first step?',choices:['Hide the cost','Review the buckets and reduce a lower-priority want','Skip your rent payment','Assume next month will fix itself'],correct:1,why:'Adjust your plan transparently. Moving money from a less essential category can protect necessary expenses.',tip:'Your budget should respond to reality, not stay frozen.'}
    ]
  }
};
const LEVELS = {beginner:"Beginner",intermediate:"Intermediate",advanced:"Advanced"};
const levelQuestions = {"credit":{"beginner":[{"q":"Your card limit is $1,000 and you owe $100. What percent of your limit did you use?","choices":["$10","10%","50%","100%"],"correct":1,"why":"$100 ÷ $1,000 = 10%.","tip":"Utilization is how much of your available credit you use."},{"q":"Your credit limit is $1,000. You want your balance at $300. If you owe $400, how much should you pay?","choices":["$50","$100","$300","$400"],"correct":1,"why":"$400 − $100 = $300, which is 30% of $1,000.","tip":"30% is a learning reference, not a guaranteed credit-score threshold."},{"q":"Two cards have a combined $2,000 limit and a combined $200 balance. Your utilization is…","choices":["5%","10%","20%","40%"],"correct":1,"why":"$200 ÷ $2,000 = 10%.","tip":"Add all card balances, then divide by all limits."},{"q":"Which habit helps you manage a credit card?","choices":["Pay on time","Miss due dates","Spend to the limit","Ignore statements"],"correct":0,"why":"Paying on time is a key credit habit.","tip":"Pay the statement in full when you can to help avoid purchase interest."},{"q":"You owe $400 on a $1,000 limit. Which balance is below 30% utilization?","choices":["$400","$300","$200","$500"],"correct":2,"why":"$200 ÷ $1,000 = 20%, below 30%.","tip":"$300 is exactly 30%, not below it."},{"q":"You owe $500 and pay $100. What is your new balance?","choices":["$600","$400","$100","$500"],"correct":1,"why":"$500 − $100 = $400.","tip":"Then divide the new balance by your credit limit to find utilization."},{"q":"What is a credit limit?","choices":["Money in savings","A card borrowing limit","A monthly salary","A reward payment"],"correct":1,"why":"A credit limit is the maximum amount you may borrow using that card.","tip":"Borrowed money must be repaid."},{"q":"You owe $250 on a card with a $1,000 limit. What is your utilization?","choices":["10%","20%","25%","50%"],"correct":2,"why":"$250 ÷ $1,000 = 25%.","tip":"A lower balance means lower utilization on the same limit."}],"advanced":[{"q":"Card A: $870 balance/$2,000 limit. Card B: $330/$4,000. What is the combined utilization?","choices":["12%","20%","30%","43.5%"],"correct":1,"why":"Combined $1,200 ÷ $6,000 = 20%.","tip":"Never average card percentages without weighting their credit limits."},{"q":"A $5,000 credit line has a $1,925 statement balance. What payment puts the balance under 30%?","choices":["$425","$426","$400","$500"],"correct":1,"why":"30% of $5,000 is $1,500. Pay more than $425 to get below it; $426 works.","tip":"A payment being made does not guarantee the new balance is reported immediately."},{"q":"Card A: $500/$1,000. Card B: $200/$3,000. What is overall utilization?","choices":["14%","17.5%","28.3%","35%"],"correct":1,"why":"Total balance $700 ÷ total limit $4,000 = 17.5%.","tip":"An individual card can still have high utilization even with a lower overall rate."},{"q":"You plan to avoid purchase interest while maintaining responsible credit use. Best approach?","choices":["Carry a balance for your score","Pay your statement balance in full by its due date","Use all available credit","Make payments only after collection notices"],"correct":1,"why":"Paying the statement in full by the due date generally avoids interest on purchases when the grace period applies.","tip":"Interest rules differ by card and transaction type."},{"q":"A $7,500 credit limit shows a $2,400 balance. Which payment brings utilization below 30%?","choices":["$100","$150","$151","$75"],"correct":2,"why":"30% × $7,500 = $2,250. You must pay more than $150; $151 reaches $2,249.","tip":"Reporting dates matter; no specific credit-score outcome is guaranteed."},{"q":"On a $4,000 limit, your $1,080 balance falls by $280. What is the new utilization?","choices":["20%","22%","25%","27%"],"correct":0,"why":"($1,080 − $280) ÷ $4,000 = 20%.","tip":"Always use the updated balance."},{"q":"Which statement correctly distinguishes limit from available credit?","choices":["Both equal your cash savings","Available credit equals limit minus current balance, approximately","A limit is the next bill","Available credit is guaranteed extra income"],"correct":1,"why":"Available credit is usually limit minus posted outstanding balance, before holds and other adjustments.","tip":"Do not treat unused credit as money earned."},{"q":"Card A: $600/$2,000 and Card B: $900/$4,000. What is combined utilization?","choices":["22.5%","25%","26.25%","30%"],"correct":1,"why":"$1,500 ÷ $6,000 = 25%.","tip":"Compare balances relative to total limits, not the size of one balance."}]},"pause":{"beginner":[{"q":"You want $40 sneakers because you are upset, but you do not need them. What should you do first?","choices":["Buy now","Wait and decide after 48 hours","Borrow $40","Ignore your budget"],"correct":1,"why":"PURE — an emotion can influence a purchase. Pausing helps you choose on purpose.","tip":"The money jar shows a possible choice not to spend, not real earnings.","save":[0,40,0,0]},{"q":"A reminder tells you to buy more soap, but you already have enough. What should you do?","choices":["Buy two bottles","Check your supply first","Get the deluxe set","Buy with credit"],"correct":1,"why":"REMINDER — check what you own before buying a refill.","tip":"Buy real necessities when needed.","save":[0,12,0,0]},{"q":"A friend says you need a $25 phone case. You had not planned to buy one. Best move?","choices":["Buy because your friend said so","Pause and check your goals","Buy two cases","Use money for rent"],"correct":1,"why":"SUGGESTION — a friend’s idea does not have to become your purchase.","tip":"Think about whether it is useful for you.","save":[0,25,0,0]},{"q":"A $60 bag is “today only” but was not on your shopping list. What is a smart response?","choices":["Buy for the deal","Wait and check your budget","Use debt to buy it","Buy a second bag"],"correct":1,"why":"PLANNED / DISCOUNT — the offer can create pressure to buy.","tip":"A discount on an unneeded item is still spending.","save":[0,60,0,0]},{"q":"Should you wait 48 hours to buy needed asthma medicine?","choices":["Always","No, urgent necessities come first","Only on weekdays","Wait for a coupon"],"correct":1,"why":"The pause rule is for optional purchases, not urgent health or safety needs.","tip":"Use judgment about what cannot safely wait."},{"q":"You want an extra $15 dessert delivery. You already have a treat at home. What is a mindful option?","choices":["Order without checking","Enjoy what you have and keep the $15","Order twice","Skip your utility payment"],"correct":1,"why":"A thoughtful swap protects money for a goal.","tip":"Choosing to spend sometimes is okay after planning.","save":[0,15,0,0]},{"q":"What comes first in the 48-hour rule?","choices":["Notice the urge","Purchase immediately","Borrow money","Hide the receipt"],"correct":0,"why":"First notice what is triggering the desire to spend.","tip":"Notice → Pause → Wait → Review → Decide."},{"q":"An online ad convinces you to want a $35 accessory. Which trigger is this?","choices":["REMINDER","SUGGESTION","Emergency","Required bill"],"correct":1,"why":"Ads are suggestions that may create a want.","tip":"Choose based on your plan instead of the ad.","save":[0,35,0,0]}],"advanced":[{"q":"After a stressful shift, a $120 “reward” purchase feels urgent. You have a savings goal. Best response?","choices":["Pay immediately","Write down the feeling, wait 48 hours and review the goal","Use buy-now-pay-later","Buy a cheaper unplanned item tonight"],"correct":1,"why":"PURE — identify emotional spending, use a deliberate cooling-off period, then decide.","tip":"The aim is intentional choice, not never buying anything.","save":[0,120,0,0]},{"q":"You receive a personalized “time to restock” message for $38 of supplies, but stock at home lasts three weeks. Best action?","choices":["Auto-order now","Check inventory and schedule a purchase when actually needed","Buy a three-month bundle","Charge it to maximize points"],"correct":1,"why":"REMINDER — a prompt is not evidence of an immediate need.","tip":"Distinguish a genuine need from a marketing nudge.","save":[0,38,0,0]},{"q":"Influencer reviews create pressure to buy $85 headphones although yours work. Best first strategy?","choices":["Follow the trend today","Compare current function to your budget and delay the choice","Use a payment plan","Make a rushed return plan"],"correct":1,"why":"SUGGESTION — social proof and advertising can shift perceived needs.","tip":"Research can help, but budget priorities come first.","save":[0,85,0,0]},{"q":"A $200 item is 60% off, but not on your planned list. Which statement is most accurate?","choices":["You saved $120 automatically","Not buying it avoids $80 of unplanned spending","You must buy before expiration","A low price makes debt safe"],"correct":1,"why":"PLANNED / DISCOUNT — the sale price is $80. Skipping avoids spending $80; it does not create $120 in savings.","tip":"The game jar tracks hypothetical money not spent.","save":[0,80,0,0]},{"q":"A car needs a safety-critical $300 repair now. Is a 48-hour pause appropriate?","choices":["Yes, all spending waits","No, address urgent safety needs promptly","Only if you have a coupon","Delay and risk driving"],"correct":1,"why":"Urgent necessities require action rather than an automatic pause.","tip":"Protect essentials before discretionary choices."},{"q":"You are tempted by a $45 subscription while holding a $250 savings target. Which choice best respects both present and future needs?","choices":["Sign up immediately","Try the free option and reassess after 48 hours","Open a new credit card","Ignore monthly recurring costs"],"correct":1,"why":"Assess recurring cost and alternatives before committing.","tip":"A subscription’s total annual cost can be much larger than one monthly charge.","save":[0,45,0,0]},{"q":"Which decision sequence creates the most useful pause-rule habit?","choices":["Scroll, buy, justify","Identify trigger, wait, check alternatives and goals, then decide","Avoid all spending, including essentials","Buy first and research later"],"correct":1,"why":"Pause-rule success means responding thoughtfully to triggers.","tip":"Buy, swap, or skip may each be reasonable depending on your needs."},{"q":"A work group pressures you to buy a $75 accessory. Which trigger and action match best?","choices":["REMINDER; buy it","SUGGESTION; pause and compare with goals","PURE; buy it to belong","Emergency; spend immediately"],"correct":1,"why":"SUGGESTION — social pressure can create a want without changing your needs.","tip":"Your values matter more than keeping up.","save":[0,75,0,0]}]},"emergency":{"beginner":[{"q":"Your must-pay bills cost $1,000 monthly. What is a 3-month emergency target?","choices":["$1,000","$2,000","$3,000","$6,000"],"correct":2,"why":"$1,000 × 3 months = $3,000.","tip":"Start with a realistic goal."},{"q":"You save $100 this month and put half toward emergencies. How much goes to your fund?","choices":["$25","$50","$75","$100"],"correct":1,"why":"Half of $100 = $50.","tip":"Your emergency portion comes from the savings bucket.","save":[0,50,0,0]},{"q":"Where should you generally keep money needed for an emergency?","choices":["In one risky stock","In an insured savings account you can access","In a locked long-term investment","In a shopping account"],"correct":1,"why":"Keep emergency money safe and accessible.","tip":"Check insurance, fees and withdrawal access."},{"q":"What does an HYSA help your cash do?","choices":["Guarantee stock-market gains","Earn bank interest while remaining savings","Avoid every tax","Never change its interest rate"],"correct":1,"why":"A high-yield savings account earns interest; the APY can change.","tip":"Verify FDIC or NCUA insurance and account terms."},{"q":"Your savings goal is $1,000 and you have $250. What percent have you saved?","choices":["10%","20%","25%","50%"],"correct":2,"why":"$250 ÷ $1,000 = 25%.","tip":"Celebrate progress without confusing it with investment growth."},{"q":"You need $600 more and can save $100 each month. How long will it take, ignoring interest?","choices":["3 months","4 months","6 months","12 months"],"correct":2,"why":"$600 ÷ $100 = 6 months.","tip":"Small automated amounts can add up."},{"q":"What does APY stand for?","choices":["Annual Percentage Yield","Automatic Payment Year","Account Profit Yard","Annual Price Year"],"correct":0,"why":"APY measures annual interest including compounding, assuming the stated rate and terms.","tip":"HYSA rates often vary."},{"q":"Which event is usually an emergency?","choices":["Unplanned urgent car repair","Concert tickets","New fashion item","A holiday sale"],"correct":0,"why":"A necessary surprise repair may require emergency savings.","tip":"Avoid using emergency cash for optional wants."}],"advanced":[{"q":"Essentials: rent $1,650, food $470, utilities $280, transportation $200. What is a 6-month reserve?","choices":["$13,200","$15,600","$16,800","$18,400"],"correct":1,"why":"Monthly essentials total $2,600; six months = $15,600.","tip":"Targets vary by household risk and responsibilities."},{"q":"Take-home pay is $5,000; savings bucket is 20%, and emergency allocation is 65% of savings. Monthly fund transfer?","choices":["$325","$650","$1,000","$1,500"],"correct":1,"why":"Savings = $1,000. Emergency contribution = 65% × $1,000 = $650.","tip":"Do not calculate the emergency percent from income twice.","save":[0,650,0,0]},{"q":"You need access to emergency cash within days. Which priority order is most suitable?","choices":["Highest return at any risk","Insurance, access, fees, then competitive APY","Longest lockup","A concentrated equity fund"],"correct":1,"why":"Emergency reserves prioritize safety and liquidity over maximum returns.","tip":"Insured savings may be a reasonable fit; check institution and terms."},{"q":"Bank A: 4.1% APY with $10 monthly fee. Bank B: 3.8% APY with no fee. What matters most?","choices":["APY alone","Net earnings after fees, coverage and access","Logo appeal","Promotional slogans"],"correct":1,"why":"Fees can outweigh a higher headline APY, especially for smaller balances.","tip":"APYs are hypothetical and can change."},{"q":"You have $2,400 against a $9,600 target. What percent is funded and what remains?","choices":["20% and $7,200","25% and $7,200","30% and $6,400","40% and $5,760"],"correct":1,"why":"$2,400 ÷ $9,600 = 25%; remaining $7,200.","tip":"Progress is measured against your actual essential-expense target."},{"q":"You are $3,000 short of your goal and automate $250 per month. Ignoring interest, time to goal?","choices":["8 months","10 months","12 months","15 months"],"correct":2,"why":"$3,000 ÷ $250 = 12 months.","tip":"A realistic automated amount supports consistency."},{"q":"Which APY statement is accurate?","choices":["APY guarantees the rate forever","APY reflects annualized interest with compounding at the stated rate","APY is the same as investment return","APY only applies to stocks"],"correct":1,"why":"APY reflects annualized interest and compounding, assuming the advertised terms.","tip":"A variable-rate HYSA may change its APY."},{"q":"An insured HYSA contains your emergency reserve. What is a sensible next step after a necessary $850 repair?","choices":["Ignore the withdrawal","Plan to replenish the reserve","Invest the remaining cash in a single stock","Borrow for shopping"],"correct":1,"why":"Replenishing protects your safety net for the next surprise.","tip":"Use emergency savings for genuine essential costs."}]},"budget":{"beginner":[{"q":"You bring home $1,000 monthly. What is 50% for Needs?","choices":["$200","$300","$500","$700"],"correct":2,"why":"50% × $1,000 = $500.","tip":"The 50/30/20 guideline is a starting point."},{"q":"On $1,000 take-home pay, what is 20% for Savings & Extra Debt?","choices":["$100","$200","$300","$500"],"correct":1,"why":"20% × $1,000 = $200.","tip":"Use this bucket for savings and debt above required minimums."},{"q":"Which item is typically a Need?","choices":["Rent","Concert ticket","Luxury bag","Game upgrade"],"correct":0,"why":"Housing is a common basic need.","tip":"Some household costs depend on your situation."},{"q":"Which item is usually a Want?","choices":["Medication","Groceries","Movie ticket","Required loan minimum"],"correct":2,"why":"Entertainment is typically a Want.","tip":"Budgets help you choose, not judge."},{"q":"You earn $2,000 monthly. What is 30% for Wants?","choices":["$200","$400","$600","$1,000"],"correct":2,"why":"30% of $2,000 = $600.","tip":"Adjust the guideline when life requires it."},{"q":"Your Needs are 60% this month. Which split adds up to 100%?","choices":["60/30/20","60/20/20","60/30/30","60/25/25"],"correct":1,"why":"60 + 20 + 20 = 100%.","tip":"Any updated buckets should total 100%."},{"q":"You have an unexpected extra $50. Which choice can help a savings goal?","choices":["Save it or pay extra debt","Spend it automatically","Hide it from the budget","Borrow $50 more"],"correct":0,"why":"Extra savings or debt repayment can support future goals.","tip":"Keep immediate essentials covered first.","save":[50,0,0,0]},{"q":"Bus fares go up, affecting a necessary commute. What should you review first?","choices":["Ignore the cost","Lower-priority Wants","Skip required bills","Your credit limit"],"correct":1,"why":"Adjust flexible spending to protect necessities.","tip":"A budget can change with real expenses."}],"advanced":[{"q":"Monthly take-home is $5,400. What is the 50% Needs target?","choices":["$1,620","$2,160","$2,700","$3,240"],"correct":2,"why":"50% × $5,400 = $2,700.","tip":"Household circumstances may call for different percentages."},{"q":"Take-home pay is $4,750. What is the 20% savings-and-extra-debt guideline?","choices":["$475","$950","$1,140","$1,425"],"correct":1,"why":"20% of $4,750 = $950.","tip":"Do not count minimum required debt payments twice."},{"q":"Your family must pay rent, utilities and minimum loan payments. Which budget bucket typically holds these?","choices":["Needs","Wants","Savings growth","Unplanned fun"],"correct":0,"why":"Housing, utilities, and minimum required debt payments are usually Needs.","tip":"Optional additional principal payments fit Savings & Extra Debt."},{"q":"Which option is usually a Want rather than a Need?","choices":["Basic groceries","Mandatory insurance","Optional streaming bundle","Prescribed medication"],"correct":2,"why":"An optional entertainment subscription generally belongs to Wants.","tip":"Review costs without judging personal circumstances."},{"q":"Your take-home pay is $4,200. Under 50/30/20, the Wants target is…","choices":["$840","$1,050","$1,260","$2,100"],"correct":2,"why":"30% × $4,200 = $1,260.","tip":"Dollar targets change with income; percentages are flexible."},{"q":"Your actual Needs require 58%. Which two other percentages produce exactly 100%?","choices":["Wants 30%, Savings 20%","Wants 22%, Savings 20%","Wants 25%, Savings 25%","Wants 28%, Savings 20%"],"correct":1,"why":"58 + 22 + 20 = 100%.","tip":"If one bucket rises, at least one other must fall."},{"q":"After a $120 monthly expense reduction, what action most directly advances a long-term goal?","choices":["Ignore $120","Automate $120 to savings or extra debt payments","Add a recurring $120 want","Rely on unplanned borrowing"],"correct":1,"why":"Redirecting $120 every month creates a repeatable plan.","tip":"$120 monthly is $1,440 over twelve months, before any interest.","save":[0,120,0,0]},{"q":"A monthly transit increase adds $95 to Needs. What is a sensible first budgeting response?","choices":["Ignore the increase","Rebalance discretionary buckets and recalculate all percentages","Skip minimum loan payments","Use credit without a repayment plan"],"correct":1,"why":"Review actual costs and adjust the Wants or Savings/Debt allocations responsibly.","tip":"Your revised percentages still must total 100%."}]}};
function getQuestion(game,id,level){
 if(game==='invest')level=investAdvanced?'advanced':'beginner';
 const q=levelQuestions[game]?.[level]?.[id]||games[game].questions[id];if(!q||q.q.includes('?'))return q;
 let prompt=q.q;
 if(game==='credit')prompt=prompt.replace(/Your utilization is…$/,'What is your combined utilization?').replace(/Calculate overall utilization\.$/,'What is your overall utilization?');
 else if(game==='budget')prompt=prompt.replace(/Under 50\/30\/20, the Wants target is…$/,'Under 50/30/20, how much is your Wants target?');
 if(!prompt.includes('?'))prompt+=' What is the best next step?';
 return {...q,q:prompt};
}
/* Additional matched questions: indices 8-29 in every game and difficulty. */
function extendBank(){
 const out=Object.fromEntries(Object.keys(games).map(g=>[g,{beginner:[],intermediate:[],advanced:[]}]));
 const add=(g,b,i,a)=>{out[g].beginner.push(b);out[g].intermediate.push(i);out[g].advanced.push(a)};
 function mc(text,correct,wrong,why,tip,seed=0,save=0){
   const opts=[String(correct),...wrong.map(String)];
   if(new Set(opts).size!==4)throw Error('Question choices repeated: '+text);
   const rotation=seed%4, choices=[...opts.slice(rotation),...opts.slice(0,rotation)];
   const idx=choices.indexOf(String(correct));
   const q={q:text,choices,correct:idx,why,tip};if(save>0)q.save=choices.map((_,i)=>i===idx?save:0);return q;
 }
 function num(text,answer,unit,why,tip,seed=0,save=0){
   const step=unit==='%'?5:Math.max(1,Math.round(answer*.12));
   const wrong=[answer+step,Math.max(0,answer-step),answer+2*step];
   const display=x=>unit==='$'?'$'+x.toLocaleString('en-US'):unit==='%'?x+'%':String(x);
   return mc(text,display(answer),wrong.map(display),why,tip,seed,save);
 }
 const creditTip='Lower utilization can help manage credit responsibly, but no score change is guaranteed.';
 // Eight utilization exercises; the same concept has progressively more steps at each level.
 const cp=[10,15,20,25,30,35,40,45];
 const imLimits=[1500,2000,2500,3000,3500,4000,5000,6000];
 const imPct=[12,16,18,22,24,26,28,32];
 for(let j=0;j<8;j++){
   let pct=cp[j],bal=1000*pct/100, lim=imLimits[j], bp=imPct[j], iv=lim*bp/100;
   const total=5000+1000*j, aa=400+50*j, sum=total*(14+j*2)/100, bb=sum-aa;
   add('credit',
     num(`A card has a $1,000 limit. Your balance is $${bal}. What percent of the limit is in use?`,pct,'%',`$${bal} ÷ $1,000 × 100 = ${pct}%.`,creditTip,j),
     num(`You have a $${lim.toLocaleString()} credit limit and a $${iv.toLocaleString()} balance. What is the utilization rate?`,bp,'%',`$${iv.toLocaleString()} ÷ $${lim.toLocaleString()} × 100 = ${bp}%.`,creditTip,j+1),
     num(`Card A: $${aa.toLocaleString()} balance on $2,000. Card B: $${bb.toLocaleString()} balance on $${(total-2000).toLocaleString()}. Calculate overall utilization.`,14+j*2,'%',`Combined balance $${sum.toLocaleString()} ÷ combined limit $${total.toLocaleString()} = ${14+j*2}%.`, 'For overall utilization, divide combined balances by combined limits.',j+2)
   );
 }
 // Five payoff decisions, including the distinction between exactly 30% and below 30%.
 for(let j=0;j<5;j++){
   const current=450+50*j,target=250+20*j,pay=current-target;
   const lim=[2000,3000,4000,5000,6000][j],balance=lim*.30+150+50*j, payTo30=balance-lim*.30;
   add('credit',
     num(`Your balance is $${current}. How much must you pay to reach a balance of $${target}?`,pay,'$',`$${current} − $${target} = $${pay}.`,'Payments reduce the amount owed when posted.',j),
     num(`A credit card has a $${lim.toLocaleString()} limit and a $${balance.toLocaleString()} balance. How much do you pay to reach exactly 30% utilization?`,payTo30,'$',`30% of $${lim.toLocaleString()} is $${(lim*.3).toLocaleString()}; subtract from the current balance.`,creditTip,j+1),
     mc(`With a $${lim.toLocaleString()} limit and a $${balance.toLocaleString()} balance, what is the SMALLEST whole-dollar payment that gets utilization BELOW 30%?`,'$'+(payTo30+1),['$'+payTo30,'$'+(payTo30-1),'$'+(payTo30+50)],`Pay $${payTo30+1} to reach a balance $1 below 30% of the limit.`,'Exactly 30% is not below 30%.',j+2)
   );
 }
 for(let j=0;j<4;j++){
   const a=50+25*j,b=100+25*j, total=a+b, pct=total/1000*100;
   const la=1000+500*j,lb=2000+500*j,combined=la+lb,p=[10,15,20,25][j],owed=combined*p/100,first=150+50*j;
   add('credit',
     num(`Card A has a $500 limit and a $${a} balance. Card B has a $500 limit and a $${b} balance. What is your combined utilization?`,pct,'%',`Total $${total} ÷ $1,000 = ${pct}%.`,'Add the balances and limits before dividing.',j),
     num(`Card A has $${first} on $${la.toLocaleString()}; Card B has $${(owed-first).toLocaleString()} on $${lb.toLocaleString()}. What is combined utilization?`,p,'%',`Total $${owed.toLocaleString()} ÷ $${combined.toLocaleString()} = ${p}%.`,'A simple average of card percentages may be misleading.',j+1),
     num(`Three cards together have $${combined.toLocaleString()} in limits. Balances are $${first}, $${Math.round((owed-first)/2)} and $${Math.ceil((owed-first)/2)}. What is overall utilization?`,p,'%',`Total balances $${owed.toLocaleString()} ÷ total limits $${combined.toLocaleString()} = ${p}%.`,'Three balances still get added before dividing.',j+2)
   );
 }
 const creditConcepts=[
   [
    ['Which action best helps avoid late payments?','Set reminders and pay on time',['Ignore the due date','Pay only when someone calls','Close the account every month'],'Payment reminders support on-time payments.'],
    ['Your card bill is due next week. Which plan is most reliable?','Schedule a payment before the due date',['Wait until the due date passes','Only pay after a late fee','Assume autopay is active without checking'],'Scheduling and confirming payments reduces missed due dates.'],
    ['You have autopay turned on but your bank balance is low. What is the strongest action?','Verify funds and payment timing',['Assume autopay cannot fail','Make unrelated purchases first','Ignore possible returned payments'],'Autopay can fail without sufficient funds.']
   ],[
    ['What does carrying a card balance usually risk?','Interest charges',['Higher savings interest','Guaranteed free rewards','A larger paycheck'],'Interest can raise borrowing costs.'],
    ['How can an eligible cardholder generally avoid purchase interest?','Pay the full statement balance by the due date',['Pay only the minimum forever','Always carry $100','Max out the card'],'A grace period may allow interest-free purchases when terms are met.'],
    ['A card advertises 0% promotional APR. Which detail matters most?','When the offer ends and what balance remains',['Card color','Social media comments alone','Length of the bank name'],'Promotions can expire and terms differ, including deferred interest offers.']
   ],[
    ['Which is borrowed money rather than income?','Credit card available credit',['Paycheck','Money already in a savings account','Cash already earned'],'Available credit is lending capacity.'],
    ['Why is unused credit NOT the same as savings?','Using it creates debt to repay',['It automatically earns interest','It guarantees a credit score','It is wages owed to you'],'Borrowed money creates repayment obligations.'],
    ['A lender increases your card limit. What does that mean?','Your borrowing capacity changed, not your income',['Your salary rose automatically','Your debt was erased','You received an emergency fund'],'A limit increase is not cash or income.']
   ],[
    ['When should you review your credit card statement?','Regularly, to check charges',['Only after a penalty','Never if autopay is enabled','Only when you close the card'],'Statements help detect errors and track balances.'],
    ['You see a charge you do not recognize. What should you do?','Review it promptly and contact your issuer',['Ignore it for a year','Make a second purchase','Share your password on social media'],'Prompt review supports timely investigation and disputes.'],
    ['A statement shows an unexpected fee. What response best protects you?','Check account terms and contact the issuer promptly',['Assume all fees are permanent','Post your account number publicly','Close every bank account immediately'],'Checking terms and contacting the issuer helps clarify fees and options.']
   ],[
    ['A card balance goes down while the limit stays the same. What happens to utilization?','It goes down',['It always doubles','It becomes income','It must stay 100%'],'A smaller numerator lowers the percentage.'],
    ['A card has a $2,000 limit and $400 balance. After a $100 payment, what changes?','The balance decreases; utilization decreases',['The limit always doubles','The APR becomes 0%','A score increase is guaranteed'],'Balance falls to $300 and utilization to 15%.'],
    ['Your utilization falls after a payment but a credit report still shows an old balance. Why might this happen?','The issuer has not yet reported the new balance',['The payment automatically failed','Utilization never changes','A new bank account is required'],'Reporting schedules can lag payments.']
   ]
 ];
 for(let j=0;j<creditConcepts.length;j++){
   const [b,i,a]=creditConcepts[j];const wrap=(v,ix)=>mc(v[0],v[1],v[2],v[3],'Keep account access and payments safe.',ix);
   add('credit',wrap(b,j),wrap(i,j+1),wrap(a,j+2));
 }
 // Twenty-two distinct spending situations, including essential-expense exceptions.
 const pauseCases=[
  ['An unplanned $45 hoodie looks appealing after a frustrating day.','After a difficult shift, you want a $95 jacket that is not in your budget.','You have savings goals and a stressful week; a $155 designer jacket promises a quick mood boost.',45,'emotion'],
  ['You feel bored and want to order a $18 game add-on.','A slow evening makes a $42 streaming bundle tempting, though you seldom use it.','Your plan is to reduce recurring costs; boredom makes a $78 annual subscription look attractive.',18,'emotion'],
  ['A tiring day makes an unplanned $25 dessert delivery appealing.','You have groceries for dinner but feel like buying a $38 delivery to cope with stress.','A $64 delivery would use money set aside for tomorrow’s transit; you are exhausted tonight.',25,'emotion'],
  ['You want to buy a $30 candle to celebrate a small win.','A $60 treat sounds exciting even though a cheaper planned celebration is available.','You have already funded a celebration budget, but an additional $120 reward purchase is tempting.',30,'emotion'],
  ['A reminder says buy toothpaste, but you still have two tubes.','Your app prompts a $27 refill although your current supply will last weeks.','An automatic $62 bulk refill is scheduled despite plenty of unopened supplies.',12,'refill'],
  ['You get an alert to buy more coffee, but your pantry is full.','A $35 subscription refill will arrive before you use the previous order.','You could pause a $74 recurring shipment without risking running out of anything essential.',20,'refill'],
  ['A sale message reminds you to replace socks, but yours are fine.','A store offers a $48 essentials bundle you do not currently need.','You want to free room in your budget; an $88 overstock order adds inventory, not convenience.',18,'refill'],
  ['A pet supplies notice appears, but you already have enough food.','Your scheduled $45 refill will arrive while the pantry still holds a month’s supply.','You can safely postpone a $96 repeat delivery and reassess before supplies run low.',24,'refill'],
  ['A friend wants you to buy a $35 phone case you never planned to buy.','A friend says a $70 accessory is a must-have for everyone in the group.','Your group’s excitement creates pressure to spend $110 although your own priorities differ.',35,'social'],
  ['An influencer promotes an optional $28 desk light.','A sponsored video pushes a $64 desk gadget that solves no real need for you.','A creator earns commissions on a $125 upgrade; the advertised benefit is unclear for your use.',28,'social'],
  ['Your friends invite you to buy $25 matching shirts you had not budgeted for.','A group chat urges everyone to preorder $55 event merchandise immediately.','Your friends propose $140 VIP merchandise while you are saving for the event travel.',25,'social'],
  ['An ad tells you everyone needs a new $40 water bottle.','A product review makes a $75 premium bottle appealing although yours works.','Brand loyalty and social proof pull you toward a $135 replacement with minimal added value.',40,'social'],
  ['A coworker recommends a $20 game you do not really want.','Several coworkers recommend a $50 app subscription that overlaps your current tools.','You feel obligated to join a $90 monthly service because your team uses it socially.',20,'social'],
  ['A $50 item is marked “sale ends tonight,” but you do not need it.','A $90 optional purchase is discounted for 30 minutes; it was not on your list.','You are offered a $240 flash sale on a product that would disrupt your savings transfer.',50,'discount'],
  ['A buy-one-get-one offer tempts you to spend $30 on snacks.','A $65 bundle saves on the listed price but adds things you would not buy separately.','A $170 bundle appears to reduce unit costs, but most items will go unused.',30,'discount'],
  ['A coupon encourages you to spend $40 to “save $10.”','You are $25 away from free shipping on a cart you already intended to buy.','A $120 threshold incentive could add $55 in unwanted purchases to avoid a small delivery fee.',40,'discount'],
  ['A countdown pops up on a $65 pair of shoes you did not plan to buy.','A retailer says only one $135 optional gadget is left in stock.','A limited-time promotion adds pressure to finance a $300 discretionary item.',65,'discount'],
  ['You see a $32 item for half price but had no plan to buy it.','A $110 regular-price item is $75 today, but it offers no benefit for your goals.','The 40% markdown is tempting, yet an unplanned $185 purchase would affect your emergency-fund contribution.',32,'discount'],
  ['You need your prescribed medicine today. Should you delay buying it 48 hours?','A necessary prescription refill runs out today and the pharmacy can supply it.','You have an essential, time-sensitive medicine; the 48-hour rule would create unnecessary health risk.',0,'essential'],
  ['Your home has no groceries for tonight. Should you wait 48 hours?','Your household needs basic food now; the grocery purchase is within your essentials plan.','You need essential groceries; delaying to satisfy an arbitrary pause rule would create hardship.',0,'essential'],
  ['The bus pass you need for work expires this morning. Should you delay?','Your work commute depends on a transit pass that must be renewed today.','A necessary travel pass expires before tomorrow’s shift and the purchase is affordable.',0,'essential'],
  ['A pipe is leaking and emergency repair is needed now. Should you wait 48 hours?','A plumber says an active leak may cause more damage without prompt repairs.','Water damage is worsening; you have a necessary urgent repair that should not be deferred for a shopping rule.',0,'essential']
 ];
 pauseCases.forEach(([b,i,a,amt,type],j)=>{
   let opts,correctB,why,tip='The 48-hour rule applies to optional, nonurgent spending—not genuine necessities.';
   if(type==='essential'){
     opts=['Buy or arrange the urgent essential now','Delay for two days no matter what','Buy unrelated sale items instead','Skip the essential to earn practice points'];
     why='Urgent essentials and safety needs should be handled promptly; this is not optional impulse spending.';
   } else if(type==='refill'){
     opts=['Check your supply and postpone unnecessary refills','Order a second refill immediately','Buy an upgrade without checking','Use the emergency fund for a duplicate'];
     why='A reminder alone does not prove you are running low; check inventory and buy essentials when genuinely needed.';
   } else if(type==='discount'){
     opts=['Pause and decide whether the purchase fits your plan','Buy before the countdown reaches zero','Borrow to get the discount','Add extra items to unlock rewards'];
     why='Scarcity and discounts can prompt unplanned spending; evaluate usefulness and total cost first.';
   } else if(type==='social'){
     opts=['Check your own needs and budget before buying','Buy because someone influential approves','Purchase two to feel included','Ignore your savings goals forever'];
     why='Social suggestions do not replace your personal priorities and budget.';
   } else {
     opts=['Notice the emotion, pause, then review your plan','Buy immediately for relief','Borrow against next month’s essentials','Hide the purchase from your budget'];
     why='An emotion can be a spending trigger; pausing preserves room for a deliberate choice.';
   }
   const make=(txt,k)=>mc(txt,opts[0],opts.slice(1),why,tip,j+k,type==='essential'?0:amt);
   add('pause',make(b,0),make(i,1),make(a,2));
 });
 // Eight emergency-target calculations.
 for(let j=0;j<8;j++){
   const months=j%2?6:3,monthly=800+j*150,target=monthly*months;
   const imMonthly=1100+j*225,imTarget=imMonthly*months;
   const avMonthly=1600+j*240,avTarget=avMonthly*months, already=Math.round(avTarget/8/10)*10,gap=avTarget-already;
   add('emergency',
    num(`Your monthly essentials total $${monthly.toLocaleString()}. How much covers ${months} months?`,target,'$',`$${monthly.toLocaleString()} × ${months} = $${target.toLocaleString()}.`,'An emergency reserve is based on essential spending, not all optional wants.',j),
    num(`Your rent, food, and required bills total $${imMonthly.toLocaleString()}/month. What is a ${months}-month reserve target?`,imTarget,'$',`$${imMonthly.toLocaleString()} × ${months} = $${imTarget.toLocaleString()}.`,'Your chosen number of months depends on your needs and situation.',j+1),
    num(`Essential bills cost $${avMonthly.toLocaleString()}/month. You want ${months} months saved and already have $${already.toLocaleString()}. How much MORE is needed?`,gap,'$',`$${avMonthly.toLocaleString()} × ${months} − $${already.toLocaleString()} = $${gap.toLocaleString()}.`,'Subtract existing accessible emergency savings from your goal.',j+2)
   );
 }
 // Six contributions-to-target challenges.
 for(let j=0;j<6;j++){
   const months=j+3,contrib=50+25*j,gap=contrib*months;
   const imContrib=75+25*j,imSaved=150+100*j,imTarget=imSaved+imContrib*months;
   const avContrib=100+50*j,avSaved=400+125*j,avTarget=avSaved+avContrib*months;
   add('emergency',
    num(`You need $${gap.toLocaleString()} more and save $${contrib} each month. Ignoring interest, how many months?`,months,'months',`$${gap.toLocaleString()} ÷ $${contrib} = ${months} months.`,'Consistent small transfers can make progress.',j),
    num(`Your savings are $${imSaved} and the goal is $${imTarget.toLocaleString()}. If you add $${imContrib}/month, how many months, ignoring interest?`,months,'months',`($${imTarget.toLocaleString()} − $${imSaved}) ÷ $${imContrib} = ${months} months.`,'Plan for any fees or variable rates separately.',j+1),
    num(`You have $${avSaved.toLocaleString()} saved, need $${avTarget.toLocaleString()}, and automatically transfer $${avContrib} monthly. If no interest accrues, when do you reach the goal?`,months,'months',`($${avTarget.toLocaleString()} − $${avSaved.toLocaleString()}) ÷ $${avContrib} = ${months} months.`,'Emergency planning works best with predictable transfers you can afford.',j+2)
   );
 }
 // Four savings bucket allocation exercises.
 for(let j=0;j<4;j++){
   const savings=200+100*j,pct=25+25*j,value=savings*pct/100;
   const imSavings=400+200*j,imPct=40+10*j,imValue=imSavings*imPct/100;
   const salary=3000+1000*j,savings20=salary*.2,avPct=50+10*j,avValue=savings20*avPct/100;
   add('emergency',
    num(`You have a $${savings} savings bucket and direct ${pct}% to emergencies. How much goes to the emergency fund?`,value,'$',`$${savings} × ${pct}% = $${value}.`,'Take the emergency contribution from savings, not on top of it.',j),
    num(`Your monthly savings bucket is $${imSavings}. What is ${imPct}% of that amount for emergencies?`,imValue,'$',`$${imSavings} × ${imPct}% = $${imValue}.`,'Other savings goals can use the rest.',j+1),
    num(`You take home $${salary.toLocaleString()}, reserve 20% for savings/extra debt, then direct ${avPct}% of THAT bucket to emergencies. How much reaches the fund?`,avValue,'$',`$${salary.toLocaleString()} × 20% × ${avPct}% = $${avValue}.`,'A percentage of a savings bucket differs from a percentage of income.',j+2)
   );
 }
 const eConcepts=[
  [
   ['What is a key benefit of an accessible emergency savings account?','Money is available when needed',['It guarantees a stock-market gain','It is locked away for 20 years','It is borrowed money'],'Liquidity supports unexpected needs.'],
   ['For a cash reserve, which feature matters alongside the APY?','Access when an emergency occurs',['Only a colorful banking app','The bank logo','A promise that rates cannot change'],'Emergency money must be reachable when needed.'],
   ['A savings account pays more APY but takes a week to transfer money. What is the key tradeoff?','Yield versus access speed',['Stock price versus dividends','Credit score versus salary','Taxes versus grocery costs'],'Accessibility can outweigh a small yield difference for urgent needs.']
  ],[
   ['What should you check to protect money held in a bank or credit union?','Deposit insurance coverage',['Social media likes','Stock price charts','The color of the debit card'],'Eligible deposits may have FDIC or NCUA coverage up to applicable limits.'],
   ['Which is an important first check for an emergency-savings provider?','FDIC or NCUA insurance status and limits',['Influencer followers','Design of the website alone','Its highest advertised rate only'],'Deposit insurance eligibility and limits matter.'],
   ['You compare two accounts with similar APYs. Which question protects principal?','Is this deposit covered by applicable FDIC/NCUA insurance?',['Did the bank post a viral video?','Does the app have animated buttons?','Is the logo gold?'],'Insurance, eligibility, ownership type, and limits should be verified.']
  ],[
   ['Can a high-yield savings rate change?','Yes, rates can change',['No, it is fixed for life','Only if you buy a stock','Only at the end of ten years'],'Variable savings APYs can rise or fall.'],
   ['Two HYSA accounts show different APYs. What else matters?','Fees, access, and changing rates',['Only which bank has more ads','Only the color of statements','Nothing else ever matters'],'Net value and access depend on terms as well as rates.'],
   ['A variable APY drops after you open your HYSA. Which statement is correct?','Interest earnings can change when the rate changes',['Your past deposits automatically become stock','The original APY is always guaranteed','You must pay credit-card interest'],'Variable rates affect future earnings.']
  ],[
   ['You have a surprise car repair needed to keep getting to work. Which fund might help?','Your emergency savings',['Vacation souvenirs','An optional shopping budget','A loan you do not understand'],'Emergency money is intended for genuine unexpected essential expenses.'],
   ['A routine annual bill comes every year. Best place to plan for it?','A regular sinking fund or budget category',['Only emergency money forever','A payday loan automatically','An unrelated investment'],'Predictable bills belong in planned savings or a budget.'],
   ['Your roof needs urgent repair and vacation savings are also available. What is the key decision?','Prioritize safety and essential cash needs',['Ignore all housing damage','Spend everything on an impulse purchase','Assume emergency funds cannot be used'],'Emergency priorities depend on urgency, access, and available funds.']
  ]
 ];
 eConcepts.forEach((arr,j)=>{const wrap=(a,k)=>mc(a[0],a[1],a[2],a[3],'Prioritize safety, liquidity, and clear account terms.',k);add('emergency',wrap(arr[0],j),wrap(arr[1],j+1),wrap(arr[2],j+2))});
 // Eight budgeting calculations across needs/wants/savings, with harder multi-step reallocations.
 for(let j=0;j<8;j++){
   const income=1000+j*250, kind=j%2===0?'Needs':'Savings & Extra Debt',p=j%2===0?50:20,v=income*p/100;
   const imIncome=2400+j*400, imKind=j%2===0?'Wants':'Needs',imP=j%2===0?30:50,imV=imIncome*imP/100;
   const advIncome=3000+j*500,change=100+j*25, baseWant=advIncome*.30, newer=baseWant-change;
   add('budget',
    num(`Your take-home income is $${income.toLocaleString()}. Under 50/30/20, how many dollars go to ${kind}?`,v,'$',`${p}% of $${income.toLocaleString()} = $${v.toLocaleString()}.`,'Use percentages as a flexible planning starting point.',j),
    num(`Take-home pay is $${imIncome.toLocaleString()}. What is the ${imP}% ${imKind} amount under a 50/30/20 guideline?`,imV,'$',`$${imIncome.toLocaleString()} × ${imP}% = $${imV.toLocaleString()}.`,'Percentages describe the share of take-home income.',j+1),
    num(`On $${advIncome.toLocaleString()} take-home pay, your 30% Wants plan is reduced by $${change} to cover higher essentials. What is the new Wants dollar amount?`,newer,'$',`30% of $${advIncome.toLocaleString()} is $${baseWant.toLocaleString()}; minus $${change} is $${newer.toLocaleString()}.`,'Keep all category allocations within your actual income.',j+2)
   );
 }
 const budgetCases=[
  ['You need basic groceries for dinner. Which category is most appropriate?','Your rent rises. Which category typically covers housing?','You use a required portion of income for housing and choose to reduce an entertainment subscription. Which is the essential expense?','Basic groceries','Rent','Housing costs'],
  ['You buy a movie ticket for fun. What type of expense is that?','Which category normally covers an optional concert ticket?','A concert ticket competes with a required loan payment. Which is usually the discretionary expense?','Movie ticket','Concert ticket','Concert ticket'],
  ['You need a bus fare to get to work. Which type of expense is it?','You rely on a transit pass for your job. Where should the required cost go?','An essential commute costs more than planned. Which budget category needs adjustment first?','Work transportation','Required commute','Transportation needs'],
  ['You buy a premium phone theme you do not need. What category fits?','You upgrade to a luxury phone case although your old one works. What is this expense usually?','A discretionary $120 phone upgrade competes with essential utility payments. Which is the want?','Optional phone theme','Luxury case','Discretionary upgrade'],
  ['You must pay a minimum debt payment this month. Where does it usually fit?','A required minimum loan payment is due. How should it typically be prioritized?','Your debt has both a minimum due and an optional extra payment. Which is generally a required expense?','Minimum debt payment','Required minimum payment','Minimum due'],
  ['You choose to save extra money for emergencies. Which bucket fits best?','You transfer money into an emergency fund beyond required bills. Where should the contribution fit?','Your budget sets aside 20% for savings and extra debt; which belongs inside that bucket?','Emergency savings contribution','Savings transfer','Extra emergency savings']
 ];
 budgetCases.forEach(([b,i,a,bc,ic,ac],j)=>{
   const all=[
    [b,bc,["Vacation shopping","Optional streaming","Luxury accessories"]],
    [i,ic,["Social outings","Planned recreation","Extra takeout"]],
    [a,ac,["Unplanned entertainment","Impulse spending","Premium upgrades"]]
   ];
   if(j===1||j===3){all[0][2]=['Rent payment','Basic groceries','Required medicine'];all[1][2]=['Utility bills','Housing insurance','Required loan minimum'];all[2][2]=['Work commute','Basic food','Minimum debt payment']}
   if(j===5){all[0][2]=['Rent','Utilities','Basic groceries'];all[1][2]=['Required health costs','Essential transit','Required debt minimum'];all[2][2]=['Required minimum debt','Rent','Essential food']}
   const wrap=(v,k)=>mc(v[0],v[1],v[2],`The ${v[1].toLowerCase()} belongs in the category described by this situation.`,'Classifications depend on your own circumstances.',k);
   add('budget',wrap(all[0],j),wrap(all[1],j+1),wrap(all[2],j+2));
 });
 // Four rebalancing choices.
 for(let j=0;j<4;j++){
   const wants=[25,15,10,20][j],need=[60,55,65,50][j],save=100-need-wants;
   add('budget',
    mc(`Which plan totals exactly 100%?`,`${need}% Needs / ${wants}% Wants / ${save}% Savings`,[`${need}% / ${wants+5}% / ${save}%`,`${need+5}% / ${wants}% / ${save}%`,`${need}% / ${wants}% / ${save+5}%`],`The chosen percentages sum to 100%.`,'Your budget should allocate no more than the money available.',j),
    num(`Your Needs target is ${need}% and Wants is ${wants}%. What percent remains for Savings & Extra Debt?`,save,'%',`100% − ${need}% − ${wants}% = ${save}%.`,'All three categories together must total 100%.',j+1),
    num(`You shift ${j===3?10:5} percentage points from Wants to Needs in a ${need}/${wants}/${save} plan. What is the new Needs percentage?`,need+(j===3?10:5),'%',`${need}% + ${j===3?10:5} percentage points = ${need+(j===3?10:5)}%.`,'Moving percentages between categories keeps the total at 100%.',j+2)
   );
 }
 // Four additional savings projections and net-balance calculations.
 for(let j=0;j<4;j++){
   const months=3+j,monthly=40+j*20,saved=months*monthly;
   const income=2500+j*500,pct=10+5*j,imSaved=income*pct/100;
   const earnings=4000+j*600,required=2400+j*400,wants=700+j*100,remainder=earnings-required-wants;
   add('budget',
    num(`You save $${monthly} each month for ${months} months. Ignoring interest, how much do you save?`,saved,'$',`$${monthly} × ${months} = $${saved}.`,'Small consistent transfers add up.',j),
    num(`You take home $${income.toLocaleString()} and save ${pct}%. How many dollars is that?`,imSaved,'$',`$${income.toLocaleString()} × ${pct}% = $${imSaved}.`,'Save only an amount that fits your essentials.',j+1),
    num(`Take-home pay is $${earnings.toLocaleString()}. Required costs are $${required.toLocaleString()}, and optional spending is $${wants}. How much is left for savings or extra debt, ignoring other expenses?`,remainder,'$',`$${earnings.toLocaleString()} − $${required.toLocaleString()} − $${wants} = $${remainder.toLocaleString()}.`,'A budget must account for every essential expense before committing the remainder.',j+2)
   );
 }
 for(const g of Object.keys(out)){
  if(out[g].beginner.length!==22||out[g].intermediate.length!==22||out[g].advanced.length!==22)throw Error('Unexpected question count for '+g);
  levelQuestions[g].beginner.push(...out[g].beginner);
  games[g].questions.push(...out[g].intermediate);
  levelQuestions[g].advanced.push(...out[g].advanced);
 }
}
extendBank();
const INV=window.WB_INVEST;
games.invest={title:INV.title,short:INV.desc,theme:'📈',tag:'INVESTING • PORTFOLIO',questions:INV.bank('intermediate')};
levelQuestions.invest={beginner:INV.bank('beginner'),intermediate:games.invest.questions,advanced:INV.bank('advanced')};
let investAdvanced=false;
try{investAdvanced=localStorage.getItem('wealthbuilding-invest-wording')==='advanced'}catch{}
function investToggle(){
 return `<div class="invest-toggle" role="group" aria-label="Investment wording"><button type="button" data-act="invest-wording" data-wording="simple" aria-pressed="${!investAdvanced}">Simple</button><button type="button" data-act="invest-wording" data-wording="advanced" aria-pressed="${investAdvanced}">Advanced</button></div>`;
}
function investLabel(o){return investAdvanced&&o.advancedLabel?o.advancedLabel:o.label}
function investPrompt(scene){return investAdvanced&&scene.advancedPrompt?scene.advancedPrompt:scene.prompt}
function investQuestion(scene){return investAdvanced&&scene.advancedQuestion?scene.advancedQuestion:scene.question}
function investFacts(scene){
 return `<div class="invest-facts"><strong>${safe(scene.company)}</strong><small>Fictional company</small><dl>${scene.facts.map(f=>`<div><dt>${safe(f.labels[investAdvanced?1:0])}</dt><dd>${safe(f.value)}</dd></div>`).join('')}</dl>${scene.fees?`<p class="invest-fees">${safe(scene.fees)}</p>`:''}</div>`;
}
function investNarration(scene,index,result){
 if(result)return tr(result.label)+'. '+tr(result.why);
 return [tr(investPrompt(scene)),tr(scene.company),...scene.facts.map(f=>tr(f.labels[investAdvanced?1:0])+': '+tr(f.value)),scene.fees?tr(scene.fees):'',tr(scene.context),tr(investQuestion(scene)),...guidedOptionOrder(index,scene.options.length).map((i,j)=>(j+1)+'. '+tr(investLabel(scene.options[i])))].filter(Boolean).join('. ');
}
function investFinance(s){
 const m=s.model, n=guidedNet(m);
 if(wbLanguage==='es')return 'Valor de la cartera: '+money(n)+'. Efectivo disponible: '+money(m.cash)+'. Invertido: '+money(m.investment)+'. Inicio: '+money(s.start)+'. '+tr(INV.phrases.disclaimer);
 return 'Portfolio value: '+money(n)+'. Cash available: '+money(m.cash)+'. Invested: '+money(m.investment)+'. Starting money: '+money(s.start)+'. '+INV.phrases.disclaimer;
}
function investHoldings(m){
 return `<div class="invest-holdings"><h3>Portfolio holdings</h3><dl><div><dt>Cash available</dt><dd>${money(m.cash)}</dd></div>${Object.entries(m.holdings||{}).filter(([,v])=>v>0).sort((a,b)=>b[1]-a[1]).map(([k,v])=>`<div><dt>${safe(INV.holdingName(k))}</dt><dd>${money(v)}</dd></div>`).join('')}<div class="invest-total"><dt>Portfolio value</dt><dd>${money(guidedNet(m))}</dd></div></dl><p class="guided-foot">${safe(INV.phrases.disclaimer)}</p></div>`;
}



const $ = s=>document.querySelector(s);
const app = $('#app');
const cloudPill = $('#cloud-pill');
const safe = v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const money = n=>'$'+Math.round(n||0).toLocaleString('en-US');
const shuffle = a=>{let b=[...a];for(let i=b.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[b[i],b[j]]=[b[j],b[i]]}return b};
const config = window.WEALTHBUILDING_FIREBASE || {};
const cloudConfigured = ['apiKey','authDomain','databaseURL','projectId','appId'].every(k=>config[k] && !config[k].includes('PASTE'));
const fb = {sdk:null, auth:null, db:null, uid:null, ready:false, error:null, clockOffset:0};
const state = {mode:'home', game:'credit', solo:null, soloLevel:'beginner', soloCount:10, roomCode:null, room:null, unsub:null, localChoice:null, lastQuestionKey:'', joinName:'', joining:false, submitBusy:false, hostBusy:false, lastWarnKey:'', lastTimerExpiredKey:'', hostConfigBusy:false, lastHostCommand:'',roomQrMode:'direct',playerOnly:false,assignedGame:null,guided:null,guidedCount:5,guidedMinutes:0,guidedProfile:'general',guidedAdaptive:true,soloAdaptive:false,soloMinutes:0};
// Local language choice is intentionally NOT synchronized to Firebase.
// Translations are applied to display strings only; choice indices, scoring,
// account models, room state, and exports remain compatible with earlier versions.
let wbLanguage='en';
try{if(localStorage.getItem('wealthbuilding-language')==='es')wbLanguage='es'}catch{}
const esDict=window.WB_ES||{},esNames=window.WB_ES_NAMES||{};
const esNameKeys=Object.keys(esNames).sort((a,b)=>b.length-a.length);
const esMonths={Jan:'ene',Feb:'feb',Mar:'mar',Apr:'abr',May:'may',Jun:'jun',Jul:'jul',Aug:'ago',January:'enero',February:'febrero',March:'marzo',April:'abril',June:'junio',July:'julio',August:'agosto'};
function esDate(s){return s.replace(/\b(January|February|March|April|May|June|July|August|Jan|Feb|Mar|Apr|Jun|Jul|Aug) (\d+)\b/g,(_,m,d)=>d+' '+esMonths[m])}
function lookupSpanish(s){
 if(Object.hasOwn(esDict,s))return esDict[s];
 const ds=[],ns=[];
 let key=s.replace(/\b(?:January|February|March|April|May|June|July|August|Jan|Feb|Mar|Apr|Jun|Jul|Aug) \d+\b/g,x=>{ds.push(esDate(x));return '¶'}).replace(/[0-9]+(?:,\d{3})*(?:\.\d+)?/g,x=>{ns.push(x);return '§'});
 let value=esDict[key],name=null;
 if(value===undefined){
  for(const n of esNameKeys){
   if(!key.includes(n))continue;
   const candidate=key.replace(n,'¤');
   if(Object.hasOwn(esDict,candidate)){name=esNames[n];value=esDict[candidate];break}
  }
 }
 if(value===undefined)return null;
 let i=0,j=0;return value.replace(/§|¶|¤/g,x=>x==='§'?ns[i++]??'':x==='¶'?ds[j++]??'':name??'');
}
function translateSpanish(s,depth=0){
 if(!s||depth>4)return s;
 const pre=s.match(/^\s*/)[0],post=s.match(/\s*$/)[0],raw=s.trim();
 if(!raw||/^https?:\/\//.test(raw))return s;
 let translated=lookupSpanish(raw);
 if(translated!==null)return pre+translated+post;
 if(/^\b(?:Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|January|February|March|April|June|July|August) \d+\b$/.test(raw))return pre+esDate(raw)+post;
 // Handle dynamic UI labels without translating user-controlled nicknames.
 const patterns=[
  [/^(Starting money|Ending money|My strongest habit|One habit to practice|Try this in real life): (.+)$/,m=>({'Starting money':'Dinero inicial','Ending money':'Dinero final','My strongest habit':'Mi hábito más fuerte','One habit to practice':'Un hábito para practicar','Try this in real life':'Pruébalo en la vida real'})[m[1]]+': '+(translateSpanish(m[2],depth+1)!==m[2]?translateSpanish(m[2],depth+1):translateSpanish(m[2].replace(/\.$/,''),depth+1)+(m[2].endsWith('.')?'.':''))],

  [/^Host (.+)$/,m=>'Crear sala: '+translateSpanish(m[1],depth+1)],
  [/^▶ Start (Beginner|Intermediate|Advanced) solo$/,m=>'▶ Empezar: '+translateSpanish(m[1],depth+1)],
  [/^([+−-]?\$[\d,.]+) since start$/,m=>m[1]+' desde el inicio'],
  [/^Money change: (.+)$/,m=>'Cambio de dinero: '+translateSpanish(m[1],depth+1)],
  [/^Kept in: (.+)$/,m=>'Guardado en: '+translateSpanish(m[1],depth+1)],
  [/^LIVE LEARN BY DOING · ROOM (.+)$/,m=>'APRENDER HACIENDO EN VIVO · SALA '+m[1]],
  [/^LIVE HOST · ROOM (.+)$/,m=>'ANFITRIÓN EN VIVO · SALA '+m[1]],
  [/^PLAYER · (.+) · (Beginner|Intermediate|Advanced) · ROOM (.+)$/,m=>'JUGADOR · '+m[1]+' · '+translateSpanish(m[2],depth+1)+' · SALA '+m[3]],
  [/^LIVE · (.+)$/,m=>'EN VIVO · '+m[1]],
  [/^Room (.+)$/,m=>'Sala '+m[1]],
  [/^(.+) \(you\)$/,m=>m[1]+' (tú)'],
  [/^You're in, (.+)!$/,m=>'¡Ya estás dentro, '+m[1]+'!'],
  [/^(.+) leads the money habits challenge!$/,m=>'¡'+m[1]+' lidera el reto de hábitos financieros!'],
  [/^My level: (.+)$/,m=>'Mi nivel: '+translateSpanish(m[1],depth+1)],
  [/^Players joined: (\d+)$/,m=>'Jugadores unidos: '+m[1]],
  [/^Round (\d+) of (\d+)$/,m=>'Ronda '+m[1]+' de '+m[2]],
  [/^This QR joins room (.+) directly\.$/,m=>'Este QR conecta directamente a la sala '+m[1]+'.'],
  [/^(\d+)s per (decision|question)$/,m=>m[1]+' s por '+(m[2]==='decision'?'decisión':'pregunta')],
  [/^(\d+) rounds of financial choices at your chosen level—and a chance to apply what you learned outside the game\.$/,m=>m[1]+' rondas de decisiones financieras en tu nivel y una oportunidad para aplicar lo aprendido fuera del juego.'],
  [/^(\d+) of (\d+) primary answers correct\.$/,m=>m[1]+' de '+m[2]+' respuestas principales correctas.'],
  [/^You made (\d+) money decisions at the (.+) level\.$/,m=>'Tomaste '+m[1]+' decisiones financieras en el nivel '+translateSpanish(m[2],depth+1)+'.'],
  [/^(\d+) choices?$/,m=>m[1]+' opciones'],
  [/^Scan to play (.+)$/,m=>'Escanea para jugar '+translateSpanish(m[1],depth+1)],
  [/^(.+?) · (.+)$/,m=>translateSpanish(m[1],depth+1)+' · '+translateSpanish(m[2],depth+1)],
  [/^([^\p{L}\p{N}$]+)\s+(.+)$/u,m=>m[1]+' '+translateSpanish(m[2],depth+1)],
  [/^(\d+(?:\.\d+)?)% currently used; ten percent practice target$/,m=>m[1]+'% de uso actual; meta de práctica del diez por ciento'],
  [/^(\d+(?:\.\d+)?) percent current utilization; goal ten percent$/,m=>m[1]+'% de uso actual; meta del diez por ciento'],
 ];
 for(const [r,fn] of patterns){const m=raw.match(r);if(m){translated=fn(m);if(translated!==raw)return pre+translated+post}}
 // Guidance and outcome messages may contain several independently localized sentences.
 const parts=raw.split(/(?<=[.!?])\s+(?=[\p{L}\d$−])/u);
 if(parts.length>1)return pre+parts.map(x=>translateSpanish(x,depth+1)).join(' ')+post;
 return s;
}
function tr(s){return wbLanguage==='es'?translateSpanish(String(s??'')):String(s??'')}
function applyLanguage(root=app){
 document.documentElement.lang=wbLanguage;
 const sw=document.getElementById('language-switch');
 if(sw){sw.value=wbLanguage;sw.setAttribute('aria-label',wbLanguage==='es'?'Idioma / Language':'Language / Idioma')}
 const brand=document.querySelector('.brand-word span');if(brand)brand.textContent=tr('Wealthbuilding · Game Center');
 const brandLink=document.querySelector('.brand');if(brandLink)brandLink.setAttribute('aria-label',tr('Wealthbuilding home'));
 const soundTest=document.getElementById('sound-test');if(soundTest){soundTest.textContent=tr('🎵 Test sound');soundTest.title=tr('Hear the classroom Yay sound')}
 if(wbLanguage!=='es'||!root)return;
 const walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);
 let n;
 while(n=walker.nextNode()){
  const par=n.parentElement;if(!par||par.closest('svg,script,style,canvas,.room-code,.join-url'))continue;
  // Keep nicknames exactly as entered, even if they happen to be English words.
  if(par.matches('.roster-item')||par.matches('.leaderboard tbody td')||par.matches('.sim-rank-name b')){
   if(par.matches('.sim-rank-name b'))n.nodeValue=n.nodeValue.replace(/ \(you\)$/,' (tú)');
   continue;
  }
  if(n.nodeValue.trim())n.nodeValue=tr(n.nodeValue);
 }
 for(const e of root.querySelectorAll('[aria-label],[title],[placeholder]')){
  if(e.closest('svg'))continue;
  for(const a of ['aria-label','title','placeholder'])if(e.hasAttribute(a))e.setAttribute(a,tr(e.getAttribute(a)));
 }
}
function spanishFinance(s){
 if(s?.game==='invest')return investFinance(s);
 if(!s?.model)return '';const m=s.model,net=guidedNet(m),delta=net-s.start;
 let out='Dinero después de deudas: '+simMoney(net)+'. Dinero inicial: '+simMoney(s.start)+'. '+(delta===0?'Estás en tu cantidad inicial.':money(Math.abs(delta))+(delta>0?' más':' menos')+' que al comenzar.')+' Facturas pendientes: '+money(m.owed)+'. ';
 if(s.game==='credit'){
  out+='Cuenta de gastos: '+money(m.cash)+'. Cuenta de ahorros: '+money(m.savings)+'. Deuda de tarjeta: '+money(m.card)+'. Límite: '+money(m.limit)+'. Uso actual: '+creditUtil(m.card,m.limit)+' por ciento. Crédito disponible: '+money(m.limit-m.card)+'. Es dinero que puedes pedir prestado, no dinero propio. ';
  if(m.creditCalendarActive){
   out+='Hoy es '+esDate(creditDate(m.creditMonth,m.creditDay,true))+'. Cierre del estado de cuenta: '+esDate(creditDate(m.creditMonth,5,true))+'. Vencimiento del pago: '+esDate(creditDate(m.creditMonth,27,true))+'. Último uso reportado: '+(m.creditReported<0?'aún no reportado':creditUtil(m.creditReported,m.limit)+' por ciento')+'. '+(creditTargetPayment(m)>0?'Paga '+money(creditTargetPayment(m))+' para llegar a la meta de práctica del diez por ciento, si puedes.':'Estás en la meta de práctica del diez por ciento o por debajo.')+' ';
   if(m.creditStatementMonth)out+='Saldo del estado de cuenta: '+money(m.creditStatement)+'. Pendiente: '+money(m.creditRemaining)+'. Mínimo pendiente: '+money(m.creditMinRemaining)+'. ';
   out+='Pagos a tiempo: '+m.creditOnTime+' de '+m.creditCycles+'. Pagos seguidos a tiempo: '+m.creditStreak+'. Antigüedad de cuenta de práctica: '+(m.creditMonth-(m.creditJoinedMonth||1)+1)+' meses. Pagados por completo: '+m.creditFull+'. ';
  }
 }else if(s.game==='budget')out+='Necesidades: '+money(m.needs)+'. Deseos: '+money(m.wants)+'. Ahorros: '+money(m.savings)+'. Sin asignar: '+money(m.cash)+'. ';
 else if(s.game==='emergency')out+='Cuenta de gastos: '+money(m.cash)+'. Ahorros de emergencia: '+money(m.savings)+'. Meta: '+money(m.target)+'. '+(m.place?'Guardado en: '+tr(m.place)+'. ':'');
 else out+='Cuenta de gastos: '+money(m.cash)+'. Cuenta de ahorros: '+money(m.savings)+'. ';
 return out+(s.history?.length?Math.max(0,s.history.length-1)+' de '+s.count+' decisiones completadas.':'');
}
function spanishRead(section){
 function speakScene(scene,index,result,extra=''){
  if(!scene)return 'Espera al anfitrión.';
  if(scene.invest)return investNarration(scene,index,result);
  if(result)return 'Elegiste: '+tr(result.label)+'. '+tr(result.why)+' '+(result.milestones||[]).map(x=>tr(x.label)).join(' ')+' '+extra;
  return tr(scene.prompt)+' '+(scene.context?tr(scene.context)+' ':'')+tr(scene.question)+' Opciones: '+guidedOptionOrder(index,scene.options.length).map((i,j)=>(j+1)+'. '+tr(scene.options[i].label)).join('. ');
 }
 if(state.mode==='guided'){
  const s=state.guided;if(!s)return '';
  if(section==='finances')return spanishFinance(s);
  if(s.finished){return personalReportNarration(habitStats(s.history.slice(1)),s.game,s.start,s.model)}
  return speakScene(soloGuidedScene(s,s.result?s.before:s.model),s.index,s.result,(s.result?'Cambio de dinero: '+tr(simDelta(guidedNet(s.model)-guidedNet(s.before)))+'. ':'')+tr(guidedCheckpoint(s)));
 }
 if(state.mode==='player'&&isGuidedRoom(state.room)){
  const r=state.room,p=r?.players?.[fb.uid];if(!p)return '';
  const v=liveGuidedView(r,p);
  if(section==='finances'){
   const start=guidedNet(GUIDED_START[r.game]),model=r.status==='lobby'?prepareCreditEvent(liveGuidedModel(r,p),liveGuidedEvent(r)):v?.model||liveGuidedModel(r,p);
   return spanishFinance({game:r.game,model,start,count:roundCount(r),history:Array.from({length:1+(p.guidedRounds||0)})});
  }
  if(r.status==='complete')return personalReportNarration(p.habitStats||{},r.game,guidedNet(GUIDED_START[r.game]),liveGuidedModel(r,p));
  if(!v)return 'Espera a que el anfitrión comience.';
  if(!v.result&&(r.status==='reveal'||!v.eligible||secondsRemaining(r)<=0))return 'Puedes participar en la próxima decisión.';
  return speakScene(v.scene,r.questionIndex,v.result,v.result?'Cambio de dinero: '+tr(simDelta(guidedNet(v.model)-guidedNet(v.before)))+'.':'');
 }
 let q,index,count,level,score,vault,revealed,mine;
 if(state.mode==='solo'&&state.solo){
  const s=state.solo;index=s.index;count=s.ids.length;level=s.level;score=s.score;vault=s.vault;revealed=s.revealed;q=getQuestion(state.game,s.ids[index],level);
 }else if(state.mode==='player'&&state.room){
  const r=state.room,p=r.players?.[fb.uid];index=r.questionIndex;count=roundCount(r);level=p?.level||'beginner';score=p?.score||0;vault=p?.vault||0;revealed=r.status==='reveal';q=getQuestion(r.game,r.questionIds?.[index],level);mine=r.answers?.[r.roundKey]?.[fb.uid];
 }else return '';
 if(section==='finances'&&state.game==='invest')return 'Ronda '+(index+1)+' de '+count+'. '+score+' puntos de práctica.';
 if(section==='finances')return 'Ronda '+(index+1)+' de '+count+'. Nivel '+tr(LEVELS[level])+'. '+score+' puntos de práctica. '+money(vault)+' posibles dólares protegidos.';
 if(!q)return '';
 if(revealed)return tr(q.why)+' '+tr(q.tip||'');
 if(mine)return tr(q.q)+' Tu elección: '+tr(q.choices[mine.choice]||'')+'. '+(mine.choice===q.correct?'¡Correcto! ¡Buen trabajo!':'¡Buen esfuerzo! El anfitrión explicará la respuesta.');
 return tr(q.q)+' Opciones: '+q.choices.map(x=>tr(x)).join('. ');
}
function installLanguageToggle(){
 const control=document.getElementById('language-switch');
 if(!control)return;
 control.value=wbLanguage;
 control.addEventListener('change',()=>{
  const next=control.value==='es'?'es':'en';if(next===wbLanguage)return;
  stopAllAudio();wbLanguage=next;const oldToast=document.getElementById('toast');if(oldToast)oldToast.classList.remove('show');
  try{localStorage.setItem('wealthbuilding-language',wbLanguage)}catch{}
  // Re-render the existing view, preserving selections and all ledger data.
  const joinLevel=state.mode==='join'?app.querySelector('[name=level]:checked')?.value:null;
  const inGuide=app.querySelector('.setup-steps');
  if(inGuide){renderGuide();applyLanguage()}else render();
  if(joinLevel){const radio=app.querySelector('[name=level][value="'+joinLevel+'"]');if(radio)radio.checked=true}
 });
}

// These are the user's own Yay and Aww recordings from the classroom behavior tracker.
// Inline MP3 audio keeps the update to two replacement files. No separate audio uploads needed.
const CLASSROOM_SOUNDS = {
  right: 'data:audio/mpeg;base64,SUQzBAAAAAAAf1RYWFgAAAASAAADbWFqb3JfYnJhbmQAZGFzaABUWFhYAAAAEQAAA21pbm9yX3ZlcnNpb24AMABUWFhYAAAAHAAAA2NvbXBhdGlibGVfYnJhbmRzAGlzbzZtcDQxAFRTU0UAAAAOAAADTGF2ZjYxLjcuMTAzAAAAAAAAAAAAAAD/+2DAAAAAAAAAAAAAAAAAAAAAAABJbmZvAAAADwAAAKkAAK14AAQHCgwPEhMWGRseISIlKCstMDM0Nzo8P0JDRklMTlFUVVhbXWBjZGdqbG9ydXZ5fH6BhIaJjI2Qk5aYm56foqWnqq2usbS2uby/wMPGyMvOz9LV19rd4OHk5+ns7/Dz9vj7/gAAAABMYXZjNjEuMTkAAAAAAAAAAAAAAAAkAkAAAAAAAACteBxkRNoAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD/+2DEAAPAAAGkAAAAIAAANIAAAARMQU1FMy4xMDBVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FMy4xMDBVVVVVVVVVVVVVVVVVVVVVVVVVVVX/+2LEeAPAAAGkAAAAIAAANIAAAARVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FMy4xMDBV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',
  wrong: 'data:audio/mpeg;base64,SUQzBAAAAAAAf1RYWFgAAAASAAADbWFqb3JfYnJhbmQAZGFzaABUWFhYAAAAEQAAA21pbm9yX3ZlcnNpb24AMABUWFhYAAAAHAAAA2NvbXBhdGlibGVfYnJhbmRzAGlzbzZtcDQxAFRTU0UAAAAOAAADTGF2ZjYxLjcuMTAzAAAAAAAAAAAAAAD/+3DEAAEPXZy+AaTHQi0zWaaWsABEREQAJR4UZRzkKBQYzSAwQBgRmgjb2zwGFsgYABh5NMyU6ACv9IIp3d62E07iIiIMlOI////7n0Qh6TbDELs9M+iEf2UQu9/7QWER7MCEIi7smn/acf////9yaf/7k6IR4xwdO7u7PVZiGfmBG3d2T2HIZ/4aMiPGWnoEADAL/XvJpPKjwtHogRyQ5yxOahIOD8SSMQQ9nN72D4XFA7x1nzUfC16RJcRCt9+bFqBocpjB7Of/7DQRUq0X/P/vKpthIHgmHEDF8oqPMGvt7ypv//BGYykx+OV/ymVVXRZ///MwWl32ylR+riGPHQ7+GNH15OLZl5KLbiOmk5hiay//ys3e99llqhCKBQKBIKhQIgwEgkAf96msoPCpj/goXBxmAjc9//tyxA6AE82DNbm6ABI9p6y3svAGHh/2gF8znT4856ws0AUIAOZkA4550rgDHANoSBCj8nC0Rc3AUDgZkaBjUYGrE/CysWgaAnAcsDIgxB5ByBm/5ukeN0jxMFYQjE5kCBCB/m5vTZSA0wbGxmhcCBoX/+h/kQD9A5QliLk+Fszb//pv5vrK4y46hkGYrk8/////9Ec9VkQAAchTJSQMdYQUloAcEEBAg1FVJ5/pZD7LcU9i30Th12UOjbq2KKfqVjUMWEfJoF/JAJYb0aDSNK9kfF9PE5idItNR3iqtthdPswp4Ns1+rYtrVs6+vVuZcWfQo2a1//1CzqZO0TzmrXtdfDW4p5r71dKKFaFGr/////nUben0bNdWzv/GdWrJqFaNXrBWAIKgEjy6gCTGGLihoypc6y06fgz/+3DECgORuRMcLTBTwjYoG4T2HnpvI2Lk1hAyJUFPBZWLIQEOVVfddMtdJ94pR0oSnYkll4QROCoQj9+tDJOII6koeUMJg1EAKiUfqWTkvH6m3s9ZqM5LLW5rSZuK21ZPRyWH11rSVS0ZMKmaPnqZ46TL3PrbemYTFxclPYmuXHYy/7sYKDIa5oOllSoqZIT0hJcVSug4gHYWoFiLEhyqel2HFHXQ3icuCuOY0nJSkFA7GciCACOpiYmK06PrWSiCPqYyMS8Iz7pWMhKPz71rBk9KYSnUoNSzJ0CQBi0cqWXWTFg+hXLniqBERTEkiSdPJUgJD8mJyV4egPH3lUGpN5oy/pmZmZ///9LKgjCUJwciYJh0KgAhlQWg5aoAIE/1uK+VqmSKnVDSqVUcpvGaeiIT6sZ3BaOk//tyxA4D0i1OiEe1nogEAEAAIAAElRMTNPxRsjnNPS/3qPMzIaT4mJUn4r4kFXHKSIdpASeIeyXbk6bxQmyfijcJ5t6+d63FZk6bxghEhPAuYnAtg5oT4NkKIPwk44CTKh2hygkoshcHGShTPOz/61K////62q8tMhxDoLRpHglnitEqPTpM24/ywDUAAWRxwFvMA3S5FoOMvjMyJ83CzJELiJYH4EEE3UmormrG+E+cFepF9icVGkDSLya5eC5l8O9FJUyE/GeSwortkZG+FNHiQ5IDU4rbI/krHgPnFbVivUiJQo8EIZ5ozgozcPU8ibnQn2yWE1sSyjFGwSyVtNfErcwq5ZS6gY7vH3ehqqbxe0MUNcDOBB2CQMy1XyeCI6Gimjl5ySMwNCIHhyWW+ZbmHxXMq1KBZ7T/+3DEVwPAAAGkAAAAIAAAAAAAAAQG/bRx4EgZvFqLDs8cFxm9b9pkDuMzVtmusmYqt9Xisa/2aNPciJ5TEpg914cp7EvdhYNLZIEeQXrTAUzXgxllTJVrrDwFOFmXiEMrmSg3R/ohRCEF4JAHQb6OFsUKoplcKjGmxUKxFlzVe8p+PcYA8CDo+huDgiTMJElCjNUYnI6T2T2F3zRpHROogcjICUEzfSYmRmChIwRtCiMijigGCRAnrGyQ1wsqNSHIThYlJWS9ngN68sWfHREiga4ALHWoCDhjilj7H+I+HXGcRJw6C2JVPD8V4ngBwOg/zLJ4jIanQ98rBJybvJn6IdQznMhkXZlm4jKIgXAx34fgJxKjfSz1Rtpb0fp+/T6jkPQXBYkTj1zgof1Y2FwVh0PHC5ZCCVap//tyxOkDnp2kWEe/E8Nks9IE9L8ZYUmOFwGhMWCQOlcleCZPIYA5PhEgmCQEgUGB5DGftLIX0IGgkLR0WksRyWI5mJYjgQAgIhMcJB4cGANy2dk+Q7LQNFFC+B8+PDuw1h+jA4Qy0WDt+jZ5KcnwLImgQCszfvjCwcC8H4qE+5C2GIr5HjPOwOn8isbFRpD36fQ8t6rruk0BgThcDoithc0PLeZajUcaI/TjI1IYoGA0HGEda4VEOMcjhDT7QnzTjLs60+aajIIJoZDxkUhyFsMg62d+/vjTGnzoiPILP/lsUc/y2IZRgiYLedaKNAlh0EIenQc6qcD/OMu5po5QGmQsW8vamLYNwhAgPEhA8SDsC4JiGiYZA+W7HQUUOxDLculuiQEB/YGROTLsqjwcI7AyljP+ykF3OpT/+3DElIAbCaC9JjHxw5ez2YD2PlhIYO0RtdALAsD3Zd44wzygwmRxCPiGC2PFe5th6nnMhd3li5mmTBGNUZDHtnBnU5/j7RqQRI9Zcy3j/VcY5y3tycJQHAWBhQscD4QgyEIeoWn12sE/FjLndncmARwp391Ro7CSKhkY1IPgnBsl7RbSrhYxvn+5MC4dLg5Cb27J4afN8W9AXblRAbzLUjAz7/UisUDyZCoQMwoh/o8vhOAjgciWXajbGSBuz96z7jzp9C+gAwuoAwHBiGE9FhwTw+EyYDAZNM8nlpzqCLnL1mU/97Z6e3b696xhDCCL14h91r8M27GVPzlg7R87yYsQgcW2ruZnVVJHIqRMcHSOPrkih6HOma5T3MsDAzhc5lIpB9BSP4o+aYhkwsJOUvWvsztA0G1X//tyxEcCT0lw8CeYc8H+GKGZh7Hoe24gAliY1ms4KGGgyMBOC2EIVFLxMv7Qd3jqcsCGEoMg0FQoE+/QxImW4FvIOS89CSJyLNy/0y45juPB5tFggB/l7r3qr7fML9JlgwV247fXksnh0vec1sPvEAYl05fetiw9N96z+huv9ncqAhRBOJEAEuCBAOYCTZxtWiU7MABU3ZqDoi0NULo1uhTOqTMxo8xmGzQ5nFBKJGAw0RCsVGGxuYHDKtiCBggjAqZuXOv/TSlQctey954srauoyiwyx4KBR1EPJRZYY8uDi6PBmAxiHQdDJH5xzIAlQsw5ES+W1pv3T0lJLNM7RDFQSlbCA4ZGVCgUIC4oxp0eRr4Dh7BiYSmzD8QdiQP3ElcOw1hdz/X30YIoALBGqx4FgfuRXDDX5fL/+3DEXIAbjU8LTmkRw6AqIcHcMnjKBYQkB4JTzE04TSb3nmX4ROEcQxAACGh2Pp93PvkisgdyUsvkEjEYFGUb6HUDqgMXApMzWzMITNMJzaOLT7NIznCBfMPiHMVBAMYC0NmALMGgUMIA8MWg+MIAYlrBlXobpOF2y4YwRHpdLXHoZ2ARga7OkAaCYMSSEHEHAkRghiSYaQxsgiQgNS/VI88ENosFD1BKXnm33rs5VI+z6Nq/YiAWrMY0ty0cMjIUL4bSNXWleri9D8on17pWNchbD2drXQKLYJqMQizN5PAUvhyPxCvL8a1FE3LizIJx/IQwdw8BRuGpXJBkJBEEdtef3XwGFO/2XztQyOZPWGIjxtIz1BIBMPOuhDM8mzv1gAAABYBQV+DhsjBq0ohCM/SMMzCoM04c//tyxAwAEtlNN6xpJQIqJ2bhpI8hFmQwMuhhAcDSuV46rqhQQM6QAEJFCMGIEjM4TRk8G1hxJg4KHEAKQQOWIP6ThP51Pu+oR1gwjjdzn4QmmnNVNHvrUkRxC2qmgwHMqGzk2J3uIx+0SYrNgmAYgUHSIjgziE4hE6b1CWuiNAIJFSMNNllo3y0SE+2JwL3kBUeQTwAAYDm1R9LgpKIwG1jg0Kbeme2qlWZi0LCXbNEAQ8MUmBSmWrdYg1GKM39lkZpGuuxA8zNTtSbl8Yd1MOGZdLXigeEIh0jH2w2J2PJKFSV85/LXYFpoTIUAxCccgo7UDC8y85+mGmFj0Is5k1PuZBmlHIjySyDH3wSv7JCMz7nCvuUzIu2IIgp4hZWAADNqqcZaLCCwczbYEJATDNubByYAIBYqY0D/+3DEDYGPhQE8rTBRifsfJ8W3reialqCRSN4Ysh1Ldd75xoRF4M2kKhhOtT5wSnkZGcVvj1doUq14eDoFJXmKcm+S5MzdjLndzAweGyht/JvpzoQG0iNdho53t3ZztaHtMKWWohnIFDRbJtQB+/9XyO1CABUDimxkRAy2jKxA14xAwqBVMwgfMQKzbo8IZ5aZA5PCXCCEx/zxOwx0kgG0xvAUiUa+2afnMhZ2DnUK6PpSqJbopkssmWeiGNmdOzSt8Mg0tW82TDEb3D+r/wxDi5LHTDINnqvZNs/v3v30cnhh+HdOUWpgx2smtVrxsVQMFki0LgAADACUio2neKgqBMmBU7roCwXoBURL0S6hoYPbGmOUES6Qz9HQUW++peIjb8s60vPw7pBafY6XuqcLcmY33aP3RY+s//tyxCICD11LUUywU8HdH+lFp6HpbvRh87XPIzusD/0YvB8K7Dyr6/V0lddeJY/jcOWl2P7pkWrvddy2EJyad2/unBae4oiCHsciDANSkI0lBA4+08IgAgWRDzTQS8YZgCVQoEFRBhyIOVpOpYnyT6Co4MCEubw6s2JYEZMp00CawHT984eSOu7sy+sO6RIc3I3QySKxdDHDuQfJHwKfkMjTJyIxcdGpUtw3T3/Fy09RXdTVyZXfdeR1rbzV/WCHWuvE1QCkoyPAq4wI8HBR7sZkoKXTgnDbxR2uXLIh5iAhgBJujaD6Cz0oAnZeUyS6XrNRLXnmTxoGZWJh2T5sYQDuPJySKE4yKLSdi33zYKGCgpM3POYqBh7yFRlH+8rCLL+J7eWsXUYXaKQIw6IpahK23mKzMWPqVFz/+3DEOwOPCMNKLTDRQeaeaYmmDilwqoGI+IAJmwplA8GhqwoUhSmZdEY96b3qZkYYgQaFkBDxijkNhFhZqE2MU59zZVWOwp6fj7g/nB2yR01nrkUSw3hSJEjlrmvUnKp+a4vyugwzHwehxBUEExdQ6KpCzHJP75JC3twSVLWECdyjF0LLnW1HEKALPJ42/PdWALIgEmfTkIMMrANkalAZBOboKSVEyDvojQEjGOyIEYkipajKoqmc99mjuwJl81eypcK9yJv0z6OMIt01ulk95iMPyxybMvy7utbFugcwwwGRifV/g14z5dmXSbipABJ9a/9SlpLKhd3cpyBXb+vmaxHJ0bqjHvDKIuDy9JclCsACATOQIcNosFxIGLnGRDVIq+gh2wQ3aQlVAoAFiZdOBVhoEdW2IDT6//tyxFQDj6E7TC0YWonepqnFpg44E4uhrjpVJwJnhTqw+yf+DYlMCNxCu9NsyGYJzD+7+wb2V2Lpg61FkbGV5O+bsbS9Z282yrnAfdBFSDFbzzi/DPM+UqfD7nYxdGE47GWAABS1VIe5q4EgxlmItjMq/Mw9DGBkRpjjAhHHkFGQNGeYgEERA1ut1k79dNDSGRAoSEjDtAA4LlOhLgVYBHREQBhMMyDeTSFGTTZueKdBSqQfCu8GJlRkBXGCcVTp16ZIikqF+1sbo+Iz1j72r///+P6i+x6PK7DFzmx7wAACAYuLICoFMAxok0ZMFKDhWTdHjWljQBjJNhEGMMJNcaC45rSezlSyHW0HOC0T23fsmPNYEgDBeLClh0m+fXQR1Eg+VH9OvKe8sWyjzN1zOTXpteeh6GG/NJ7/+3DEbACPkTtQrSURSfgpaqWmCjgpq1m5Frdb5uvvYK1SqW8rllq+6U/Uk5w5BbzUNMyq5HK0ZQAAMAAGNEgBHgCBHKAJpMI6Qs1psjIgF+5JhDBbY470KgBI4nUnPfmciXAmpRG/ViYkAqDwhGSkT2A/fHpZYLWD85cVsJy3D+d00nP2lvly/f6b64eViZQanCxN1rxbMH3bs5lP0ruCa0JSkb25CO3I5+szgJv4ssilhKhwP0xvZUqciBp0sxMOWCD5NTNjzAskxZ0u21IxUKJCMKZ8YuNpzUnADqhWh9p68eLlRgsHrj1ypIKkSYqFoyAK0lxxEMi3y58fJQyVx8XOxr2+YHAQuAIJyw2YX2qW/xr1s/9xHzS30+7esqP6h7zVruXteu4kaoAANXXmDABggJAtGgqH//tyxICCj8k/VS0wccnRnWrVphohc6oEm2nWNKiNCVcAZWHSamASGLEIThASWsaWW7NmodK7k7pMrQpxzaa1PtuOtOq6OozRbBH1E3QIekKVnzSMPOcuWN6EffDwTDOTHhJV7CWueWdvzfEP//rl/O6TCM9BgNZNjA5lDaD5cBB9xVWxkGCApgQxgIaKBDZPnAN4LMMOJkRIwGhpgrQlyMamR6cMOJTyZdE1tjhej+k0d9HMugxRNH8FieH/g3XjWUqiVyynDhQpqeJOihZx1u6qO1CqbTUyiMySLUFmLTQl//tu7mTDTmfs2/ax3SEijnjEPAYnw2tBQeBGCdiqAKbJA6PQYJToJAhLdK8JolZ02JUIGWTiIGbUsZUEYhPEV1DwV4vY92qK+ZmTeYUJSuiEmipjgW5FJGX/+3DEmYGPfOtWrTzPQe6daoGnmiACiLuX1WzqBWOJJYsNU6kmbpJ63tDW6NjQiW9wJAwJImoGSCCJGTrPuGet9pD7X9W4sI/kjn9f9ddq+f92k2AyC3T8k1MpjBph4sBC4dIBgiJhozotODNwoGGZiihhsQeXnCFAyMeFQImAWuW41WsyiX25Nem8JXGoZkrzwPNb3djbbTSyaGA6vFM1uNkdOZmnHkfa91hDyfhNGkawtRbmRYc0bqAlD/YOt851qb3c7EsRUnsXbTu6N6IZFL9UV7K/L3GqAakZgsOnQZUE0YEtQsnMjPN9yJEokFYWBgAjLmgBCYwwwAwbLhqYYrnSPlz3jC7oaJFl6ajfMW6GaOxIItPMZgD/S7mXtuqaqEF7wyWuo+Aswgo6oihUEjQxp7vnSzOG//twxK+Dj+TJVC08z4n8qepBswtQf/Kd4xWtP/YlH/dv3bv/uLCKHxk18S8ADhszQiHAY8xMMJNOOMuDAP826gzwFD8GLwz+BjgCME2ESDQdRzUFyyO2ZrDLHlDWn5Ez+H49hGbNexTUsshiVRSCpK3j1012sbykTnQOADOKOcVWSnhAPChkgt4oZ3UtWTRvw9rhOue03sIorsqKrfvZWUXmQeeDVQCn1E30EgcukimNdpm4gYo/m5F6FojEwqGBCYZAIiO7MIJ0NBwBZQzdyZTPVrH6xjVW9doYeeKIsOpr3dP7ZY1KWiS922TwdRQ7jTWi8MdUtsgVFpFN9Ffv6dtNQOC4K07MSmv6PMirjGR2h2oEUuyfRpn+Zy1S6tMZRamOSubNNLCA4NQwR2MKFBQuBx4YdomKnf/7csTCAc7dA1QtPG9J5Sfq4aGXUYQQhAaY8DAJTAJ6bKPEQ0DAYHASirXV/Kj8yW2bv9ISqhD+ciQbmJbvATjJCkVlIDB8WjFImWVqugS1j4hKpKFM6ws0BAQYxI4VH4PkN9/Ui/8VC2BsZZMsPLz/4vW/+9pB8Ah+tb1xFAMMDw8MUhfAgJmERdmDpDmjS1mDJnmX1jjxYiBHzEstzQ4owiszKBkTHUBTHcNTOMYBGAhhQCBgYDY0CyLSVShy+kyGdOSRDflIcGBCi1H3GCzUwBqJdx3BgwMFJDGgWcDrDxwG6JlrU9ImNKkCY7WnGaW/dRnk0+LIlLHXdBzHVgV2XNbm0yHmvwU769HCdZMdni1WsNyUlZi05AESV9cpp7W+0XJmbzkVqMTFVkF+V22sxtu8djIKgwWz//twxNwDj+k3Ui2YuonuJepFtg4hyJ03PNM7/XyBHBNwrW9knfpqFmSE2ifi9IYGJVBzimAoblURTFQVyYBzIExzGYiBYLjOo3hsNDJkWgsW5jyZZhmFohUQxVAIlDUxmBsDZhseMleuxlCtdp71HIo2ey0xNJeqD6qxaNNJTp3WUAqKrHtTEWU0AQqJEAoCGCYSJ0mFR5PDLGyT0FPg/7+um3R0L89GG57kFlbbjRCEPPG32CoMxqREwcCY1EaqC+L9XpZlO3eFqdqkvxkFK8UkMmDhKl56PZWP9MNX5mZnaPwQ/PzN3Y99mYtuv1M3GvtDNKpSshLkxxGcxoF0wWJgz2Doy/HczeHg2Be4y0G8ytMM1LF8x1R0xgNI6wFEy+A8xsJAwSBMOMYaEwwdAIOAMwDAAKAM7//7csTwg9tVUTwO4TPDBiloQdwx+UD2BZbju6vTNwRkpQMERAHxGsdC08SOaBJxraJNShGA6UJVHAgxoSGBno3xBTtE9OmGYu8C7c42viXQAkbDs23zqxOHHveV1mRwGylki70sJfHIHS8dtvILrSOgeCvEW2qSx0LXcpbaginvbt1b0Te+bfhjkDWoWpPdFPRgqjvYR4UEY4lPO7qc44BjEcFGYT2MMXjFYxowcIExzCkwsK4xOGExHKwyFHgywDUxU881SKYxFiExEQYMcQyVOQHNAFgOMnxaMDA4MPwXMSwcvs0QCF62erPTmTqZe+Beph5bkt4hKMeknAESQVFJDVE0qiLRpBlvINBxKcoSESXAkwAtGYEr1W90o80d2YSwpYCGX1XXGFdw8hOdh5XogyVu+1h+msvK//twxLSD2zVRPA7g08OUKidB3LJ4yqSsvTjV68bgM4gVGhwnTlbck/YMsdf+H52MVHfgaURh9XAu+wjj41IjPOpK8TmZQ1ZYP2OhovS5Rmbc90wllRNSq+qTnIeFgSx3NzEvSow4eTIoUfWAAAAABiSDgQYFAkA/ZjEZlBQEVmVXA5yZKqIQAsXMM5HSAABhFlDdgD1Pw/PJiQXKW/jG+7sRNu9eEU2eViNyGpIoIh6UzFIxSK4zWAJNdnx0800rPkUess+5PW+m90MuXhq/a67I1m2Zaqjv1stV/on32yvEyDjTL0swAJS6odHGwGbCGbHMuMXpB00w48w5oIJmIMAp0YdGCWKHNLlMC4dOWyOC7Cyu7ANLNA9Ltzigmrc1YXjk/QQas3PDYEd6xSC4OGj4HqRasOABzf/7csRnAY9tM1UtGFqJ7qaq3aYN6gC4W/dhOXfPOZ5gmJs7wx93YkhJGK9DIqrV6V1j1w4EeKtD6g7/MkwQgAAABovmCYIgpJTA4oTF0JjLcBDOEfjTaiTH47jE8NzTgaDFISzTMPjDgwTFo0zO07DKcXDHAKxEBitgQDshAXIYU2eyClNpXDTMV5GSSV6WoUkVWFvlRFs1OxKsWWGjwgUqQRnBMjl5AxC5ujyq5wahTw5QQ1F4SsdnEpdt6k/JE5cffRiN9n0dc5WB+lNi6SqiJsZmXShiAXEryuZbI/MehT8Onj8d0NbK656CRy8UDkMkrgUj639LY99TA5gu9yxx2kaus0lj23OX/ainjmzLbNS03/kgqGmbGUiYYHJgsETgiAN4hEx2oTrPgPRLkxGxTdOzMlHk80gz//twxH4B2zlDPs7hkcOdKOcBzT35KA2NicMy+EzRo0NalZIcDegEgGCidJaBdQICv6NCXaTHbAYA4XCQLNTLBA8CEkr0XywGXKRKiqCXaBRQwDGCBhjAiEgsOaIql8igXABwJsjdp6Mxx/JcsHRrsQ2V0hKYCrpAMrYlamkw3BBUuyluhCmoA1EyEIuQQjxNVMazCulk3R3FQV5+oYhSnaeqICVRWkMFQScXIbp1pp0SVC1Ab253xu4y1wGZSybZYu04uKN1PPNrNWdjgWiK/DKokLxDmbmuz9agMKlIz4ZzJxzM/RYwqHzfErPFAg/CUDZhqOOl4wgmDhJxMTqgchRg4viMbmGgOenG4aNqolYB48Ja9AFWtMrQa05CYgJSAioLKyMTYI2OQr8acpECiXwbRloA0qL7hP/7csQvg9h5SUAOYe9CfyaowbYPWJ0UDuDHMm+HJSNRyCbHUZKjjl9Rxko0mI5zkPsRtDRcWYVwbyTQ9qSTcuNOD1tbD81FKQl6OTbNduiX9GNPTODAkGcv8RRdxm+/6sflvWP9e82tY/1nf+5/FfNzBA1hm38ONoMeVqJhy0YuAmLUQCKR+kPAixUXPfgQLEGqvIBUBJ7F4QyFjNbFDCQUUF1+yovS11mskfGgdelwi0bXMxhS8BFjQnzXktRtFcMNknWcIEVloogoqUCdqOPvEjgrNfG0lKZ4dCRCx1T4HywkGJS6BBIwMxiJxlhsvHuyptgrsclRL32et2f0a+7dYWzs+O4siL9L1SsT7JZgls/HATSDEPqYlQCl4MAI8jg1dxcgxZQ6BkxEwwOIGGTfCDMCwKbMCFEU//twxBADz303UC0kWkJHJelBtgtZtfJdlwobXDNy+it2d8v5br0LTkqYBhUkgSQRF5J6KPu1GfTwttGjUzlQ+7L+wt4sQr26fRLk7ZxZmRqZYUBqh3MNi21OCOqkNVFYIToIqzf6NUnbv02RtCC0dELDgahAIUBgeJP5iIMRGxpS8RYpocgZgNGcFxrYiZCnEAUckQhw2YAHtKVNTpnPhPxmG5RqM14crRlH1LWiie7UDr7lj6wlBlyYafVMNeiZCY1JYidYzf8afDipAOoSCv8/WtrTXjGqp8xjvM0MXz6h1Zls/w6biWXm1653f3L6InVfncHvqv64lzd+4UgNnMqqskAAE+IjSpepppiGRMnJIBZkRUgzUbVoXMMibA3EsDjqlyYELFCFuZdFfCeskkem9qKyfJI8Uf/7csQbAc8o7VCtPG+CBJypgbyleBhoJVObc5MeYZ72GWSo0Drlrh7auKs0nhKKlXiB0MMBAncqGDM5ymCMBBGtOMlOn5cybmqGKIcFe9HL3QPBwedNAcVnhYkKA8xAwATMuYUKwsQHnH5lzEayTg65M1MDZgC45zFjMLWmvuOs2a+/9neEOT+FqAYuviki6+rzfTE3AVFNNs6leiRoT2Yu+8ZxyxJlJZFIoJkaSOI9TQpIW2UdX7RdRTa+QgoqwSt56jW+68o1a00maBEEfERpblZWE8iCRMK1AEAUoMCMU1EbI3IYyq4GvhHONSSOnmOaiChIw44mJBekChxhxqAhPGIQK5dWNXtSq9UhdDL4gye5LXgfPkTpqiEkcykBYCZJGA+FdBxPRvuv8qm4+/dlhBbwqqm7XXPk//twxDACj6TlTq0wdsH7HOnJp5nxzHXPxQkBgqMCvDuxUGcZaM0LMT0ZsavJSTg6XTaDFCQnUWQQiUzM2ZM2yDjx7GovRN0kMS2FuhijQZ4GRoAHAoCJmPkdzkmpGx5WjX3zUwHw4qUwTIaU82nar02wnE5qwe5dU9AkpWHSHJHgzsqw3Zji39UcaDQ5eZJXv8hDwfWqXrM//398dub7L56zDrXYJM2aBNWsfK+WLF1kAAXJ4CCHCMOfLepbA0Sa5qFDx41hew1YZCgwSYHKjIhDABwUCAgggdIEnaRld6m81P0ZBBwED00UpDAkCwORisFgCQ6XVXHNZeeyeZvlMsza9XrylzshpdLzQWJVjUsQrPUrkYykLK6rV+m8n9qtRVoHlXPgY81BgwoWqKiUgjXjTNHzm5xtWf/7csREA87lJ1BNME/J9ihpgaMPUI6YMGCYkFDwXTGZXCpQLB0JVTs+0+E1qk1uh5Z1k9LzMZflJOGHYXs+kCUmlA68cbAwmKsMnu0N24qjlgDTyeLKIukLiK1Xy/lrf7/pdmGGR1oNc37cnOjAvCtU175eZ+c6RbV/8rQBFph+4e0AAAqC4FxoiEQEABAMYQECyOZYeAdKN6EhUOEjcQkohMy/YWG2WjxaXI34SlpBbJoGOxa2UL8chfhSzyhYfKh+sK0YMFKEtMhI3YWqqi6J1CwfgJIFIQAIh3/ckuy+tFwT37l8vSCOLvfchiaV5yZ/yhOEXqDvwcUBhlIl8ewAA43Rh40sMCBVmAWuHTNJAi+ai8AmJcg3GzWiGXDdOTWIqWzZrhbTc/yluRevXj1p6p+XOEzebeKL//twxFwBj7VDUG28b0HzqGnlrI15TcCUNZmELbBA7/Py+sj/XcRWZmcYkaIYwsAAhDmCr1A2eTg6YcikMi8sv8icO23TyN/e3/vvSmxexMlexzq5pRQqVQCoEyjSCTCiAqoNDbMP0C0g+gc3kk4igGNTHiTWADfTzPkjdkyYQj8/7yv3BlJH3ipnBrUUNSOUyFdSolNot3FscJm3eLvKvSqcJrFhYCMzdD2R9lpA8PBMqqyTu6TCp4fSLSY6SFVM5yBlMRDG2Sio/crGn40YYK2EMrS1MNafuzZ5Qi//SxOXUE7JIgccExr8QAxEDBpAzwExiM9bExBM+xk5ihi5jJIiHnJbDA0cL05cU+1IqaCxq5gSDk/Ycvn5jo8XqsJgozvivNizu1CTAaqeLfrdbMg+1s7C4uOJ5f/7csRwg5Gg8UgtJNpJ+aipyaeh6NA6VoWrHKdK9WkxbusXP1r31N/KQ+c1cuyff/fdyR/f/s8xuPe75W/H3SoBqciQB4KFoERhAkZGTDBiaiaaaHGAzOjOx4mWzJQcADCdY8WAoLFfLy/OVXUUELuLU1n45ppQOZzHPRVtx3vjmYz9QwfISQmDxekx8SLt3G3XXkeV9QMJhVkGIkI1MxlCvURQtzy56E/m4I/VBqu39hawphs7QG/k+/hafMDGBjTCDxWHLJG6NGITmqfjvo2kkwgcFAzoEAsdKViCIUKRcMs6iDO37dAY8KqAwdsXa2zlee6PUeEIQpWvRcCREgI8R2IZaMbIUA4q0y4JDA6z5cqqyIGU9tCfCLEDoQ1bSLbvrl4mWFrmC2v0656+f65eIn4X304E7xXz//twxH0Dj6zrTi28b5n5KGnJp6HoHk0BsA4YpkW1XUFiJlhpmYRgig6jJBRQJKI5QRDIAGZF4xoEbq1FQe4avjabm2OtM7KeJdEchivVUQqmBQxVWN8oTFB2MJ4OtRYmmW1J3CnU9NqXaxOMJc0Yij07J536bZ/9Omh+TtCuZEKsOlb0j8k2uqLufiU9BDY0UeAJkkCCRwdEgIKCxCTbZq8OZPAmJAphYwaOFiSkBsQVuZBhYyPLzwuA53GtDlacp4narStvUJj3wLD6gMYcukga8zllSXijCpGgMvm6PdljBIJFKHEtiGYDBBAByoSFKw46mOCPhI6tAs/sjtVwY+WCXzK5/mXkc//PnzUalWid7bWAABAARx+W7iwQmOjAwCABC7MQpNgvAX8IilSCDDBhk4cFAokZGP/7csSRA48ZL1AtPG+aCyWphbwNsZVgcDklJJaKqYuc4iLDhGOQgx+p9VIU2Hjy8v50o3FYBDcyuvJmODrsqtjQZF2zeUu2iCd1NEK+5bMyLlUfyZ3MuK8Iq/o3/6c+6O89/RQgsJT6Uy2LFKIyr2oBhwAYRIYSOYF8Zp4ItYL2AUGcoGaVKNAgKYUEGAIyznREa56v387HNRYkRo7TSOZaQKKONJMe4yGJktgkkA8tYmubJA44EQlUI8EQMAhB/SLH9yhTcTO5aGWdsaOsfG1ri9/p6/PXZO555J5qN3NPU2oAAYdAiOFUMag2BAgyeGBQ83ObbNiiNoqR7Jtp0DTJxZGgFM4HXWp3SPe0aLVL16BpNF4fwiObJpDLXabHHHfeh5pIu6aYso0ogothEt75DowFgFMwqkIn//twxKWAj2S9US08z0ndJinJp42xhcMfJ+7c97PGH4sfCqxdKv7acULARmuWcvYWe51vPd3NjpG9cFD4VfQK+YSRCAEIBUwsUCgEZaQBjKbwDHHoppAyVRNeAGfhUPAyeEBSHcWB0JztSOKUEawqUT1TedmLRHBG+B1/MiW0/6qTtYurp2gqDraXDVxiOs1ZIYZKAtfFqLk9irmhsnUeJytuqKFKakCI8+SxrDYunSL/+S8/2LLOfD5mLadPxDUAAYiI4PBAoLOhUIOBjQ1zBmAHuMu0MwmMYhMePMCXEAcGFlQpNl7mXy2SwDKJqnh97YxjAvMZRTvk8aznonYQueDom/iS0AgYFUh+VU9SQ7MdsMQL592meQGAlFd4s5bKH6j8+OHVCV+8v0iKhVyp7tyEfMvhLP25PP/7cMS+A5AlLUxNGHpCASXphbQPSfTkCKlRJ+xWV4kAYCiACCSaZhCyZGjnFSxgiOYgaqVGViZlBMISa0VBhnRMNp0NzX28UTwxisHV/lMkoYW/T8qxtevs7vLhb52GBpGNjLcrtqUD3xe/akGN9ETSSVOiaFBnJESikWdm3U77lsK6jKOvfKlVuR6EOpcARuj9Vq/RrUXWdiQpTvqYLgABiDGKEAQ15kRBioMBC4zagI/Hp4HTUkC4SJmkSEAgFl1/t8pu4fw3Ca0u3Q1ZVGKmq22+ZdYhl63CgqH7DyuXBV5GCETXa0tq7eavyFMkfOD46B2roml9iJ8ISYIYoDCkb7x+5G/UwRoZZZXM1KkGxH1aNoqsUyU1ljJt6QERxwCGVgCAgcAkuYxQRgAWmAIABCCaBGJhRRD/+3LEzwOQGS1MTRh6Sgyl6UWzC1E5abqOECzdgzNnF6Bxp5GIx+WVotWhud3cbNVk62mbzMMsQliodr2Zq/Ci6BsqU3VvThgORs2hEiTccRA5omHjNBEU4xMyNJytRxrkrVVGub3OxE/ZSeX8KzzzXWVEsi+73msfHhvZfe3/a9o4bNz2KnDMUD0wSOEsgcSiIjmmy6aEFRmYbmR6iZzCBhEEm0CHKPGSTgrOYsKZwgk2gHUXXi/77yV87MpgWAn5ktGvSBGvMqQdVaPAoAJiMfTXbKtIvymq0J/GUS9ucxIPDiN5CVJyye1La9z3U79/OUM4hgRpq4cpV1rr7n6WU+qWo4NpL/Q2eqxe5dfhdco5T71/5/5WWtbefp1/2f5zZmdchAwmVgWMwqUUONuqHgpyUBBfN6TM3//7cMTfg4+ZB05NGHpKNiGpAc0ZeUBTAwA0Oag0wVzzBLFdA0EDgCSi3Ja/85DMunZuWUMorx+QVHNUdo2TSOQticeQs3hcqd10Gvt5AU7KOV89va9XSZTNxRBs5eH5npoCcplMGppkSM675JEoCGckcFjN5dO55Tz5N+++SKCFbEmY1YFCDIMCHsSmGLgrcYFwaFYCBhnOJjloa2MWKN/lNWIPWWITJjjRdsmGhPgVVjcY9HHjeVkKikZgRc6OL0oIViDhXeFh8CRMZdovq96xyEBpe5SwL+tbisSRBbGViZZGmwsLNHkZ8hUmqKgkvJBSS6ngWQxycJF+bbbTVEdztKpKXFaLDaTlTGrteSV1GXhuJ/5X1b//ftYgx5uYkUfMnKTASYCKo0HGIHhkZobiqmFax7JuB7P/+3LE7AOUSS1EDmmLyf+lqYmjD0k4gXMTITd0IFDwmYAgKAxMk2kww1TaW2Hjlz7t0lDYnQdVnPFN4SXZbkzusVTw+wFsKnMBiMiSwWEgNt0WdSlJjynB4CYgsEEr5g3DT0jxRAkbDRRqYOYKjGFhXQPRi4y+6/b+aHkGWXaqzwVqu2fP5VuZhT97fJyiWzKHFZ6VAJ9jLgwwkKM3KAUHNYEbIYUXGDDxj30MDxlbgMF4INDHCMMZy/hloWl8PBq8pWwSApr4Agu3yNQRDDTlmwt9mhRdWGhFgB6YYza0ttdpatirO5x9b1weNSsUkEnGYPMXwvVwVhVKEB5spiDw4JajSA1KNdRykQalpN4fO8nCpHFff8/Xcw18V8wlVkmWyBEEumoKNHCEiBoVhdg14gRUh1uKKTX9w//7cMTtA5NxMUINYS9KXybohbwZ6TaBg+zhCDIrS5LIjKAwwCFlEpDJO9WqlS5VZ3OmDkDJAGrZyTD4NdjDbU48UULeZB4C+Vy0cySrHuSJD0ZZxRlKaGqHHwNMCNia3LOh5dC6ankYI52PJ64Zm7aiZWYxsTM9HTnfeW2tOLBsIb6LKbgvKQJpkgkcwUjySby7GAwBoQEarpmShJnKibCNgw0OMNjcj02YsMPBDAyAMORSguka012OwmVTPJcpJNCHUYVA0wnzXU4S/WxiIkcSvZ0JCWsYayWNLsjcGzkVgRTUHC4ni2V1ZCKCwOht4jOyXvpBrrA+1hCSo2zpOmggnzZVZeDGeaJ1zWz2jwkdaqTW+G0vb/2ZfuyT/VJP1aVR3163/s7hYggVC40YcRlUWAgOYQbHAvb/+3LE5QPSOStILZkaWhCd6QGnoekBkzVjAdAjKhMwEtMwFBY7AgSYQIDQUlkuiUUjQtXqkeu0051xneeNwKCH6XrJoLTNfCRVFbnTSEVtgZ18JNLdagzjzaU1PRQTunYbd3DfvutO7ssgYjF0JxTn7oZUVboqDGef+ps5Gply+c7ba9OZfcoPamtJ0GNmQs4GRkRhwgacQm6oRkO6bc8hYUDrEwyqAxWe/CnQioyNiSOVLJYSdsiwVh+MIm499DlxkcqWkwJ5WvQw2UrG5YcReEpXy6agIckKqWHtQJOV5DIVWSNOxGGnRdBpNGjVpMoEiCa6aQq2kNHEEyIMkdxMtBbxgvSb0ru8iZQ3M4SJfpullss45iOr/pfPqXz01rMP++eSJ9hQHAUJGMRwAQyVCEMAcHL0QDE6+v/7cMTsg5RRQUIN4S9CEyhpRbMPUoACDDGwHMiiQwKVyiNAggmEQCGAdOqA4k6cOXYYlrqwTqgqRCCGlw2+LtS5hbmw6hC6Dty1nDsL9QBxt34dztxBjFWW7GJkbCfi4mxZ92Sqy3ZwRMQwliwlkAiwe84zUvJp0+DvFIZVkhQUV6F+njc+H30KAjjPR7nt4hiQVACgwZFSQBhcQmBgiYBFZIBDH50GCgcoDgkhTDA8BkAzMEGADL3IoYsyoKjQ4MOPvH4asxqnrx+U1Xr6uVRNx1/Wdrvijr7eZoCyV+uI0iLvFZvVuxyTrMVsQ9whwrrHbOlOiZYyIoSDh9QtH7N26SKvQbiHRxhejIV3EDckHyLxYchjWQmGweGGUZCgyXBgZGaAeYHRhr5unrD2YgC4IQBipGAI6mD/+3LE6oOTXTNCDeEvQlCoaMXEj1qAoZ0V6yjGwqNhQqku8wFVJxU42syWVRCXOy88G0CuUalrSNKqDFbJQTXU5SKR4RUC3RxiZaZC5cWxy8mmfFnkgn0vFVg6wTk4LrPQFs8ELBbqntUjCV6MjtsqITKdzCsT7NoqoEW3RVUbXxDvSZixTfnuPZzp17Vh72eN+E6uGRu/3wCbAZMTGKA5j44BQIGqYOZApBmPQ5roqZUjGDHAEJRQQYiMFyg4kDwavZY7xRRVB94lMS34x77x2GFHGTUsIguKL1j7/QvJiLWSqBqsTUa24VJdqJacmTpJ8ZPlBU4be9p8duvT8utKegWfZU3uz3g/M48SqXzXrEfM5UPbd82iPWdnkc6AvZpo4aGjmNIJiQ2Qn4AeSJhNx4xa8NliTFDQxf/7cMTlg5Bo7UouaQvClqhoAcwl6IyNWMTQgY00vJSMRgqeiaaLCFSjSv2ZUsMyzCB2dTrquVArpJjt/Ar8LGSqXaJALrtaWCTMSZUufWGV93Kk/j2RqBe2kCjbckLVImjqjd6s/Nb0303KyQyYIZ+Mp7nm+OSWaG0lMVfLz0p1iu7QsR/DQT31qME1zr/prmiBJhSSaUTEpWZXTmaCprm6aZqHyexuBgYuhmzABphmYigAgCM9AzCQAFA2aS0IeK1O9gGC60Ra2z5WKGHaUig+zVbUoIQdfrJnfay7zEEOZeeGSsIdSnh+RWwXRA2NyXbQQFA6UYgQH0BULXOpNMTk+oHUnMrioUtVBOUziDrQw9GaE4TxS19TnGJ4i6FlWXs6pHDPUGspQ2/aRUJlI2VQswgoGFAGAYP/+3LE4wORETdILZhayk0jaIG0j1mbxipN+8DqFQ1gzMbVRGatZMoNwKGjIqyJH+Hmp3X1rxGzuloLT6UcDUd/JjMDwE/LqPsxFrcaiDElZWZLTeyF24Ft0oe0kbyJ6rWZQqIHsTQjmS1OzeYwm8agrZC0QsSKJtcTGA5iJRk9+7/2yeyoqoVBacWG1V4g5sQDAE5MLQhQ/CHgzd7MVMjr3UwwfMoTjC3sykbNXAghnFFAxEdKgW1sYBbLtuAymzR90zdYjbOU5FHBCkk1WSM4HQSIqZTLxv44CDZMCLpQca0xS1Uu2mOkAWXdcR05WtMNSGuM+YXfXRkVOsJ6IGmkBgEmme2HLKp40SVulkx1G1GE69e0vbyqkj/HfjlU1ln9KMwqFjDoCIR2ZZI5lwuGNDqYoh5lOQnT1//7cMTng5OJK0INpHrKECZpBbSXSEbKA5igImEFCDjOZwDxgIhCx2CMCKxVoLDNcemPvPCr0Nza1mfZOGtBRdQVIFdjkEoCtLXIhD0ZYKm6WrQHo4OBNuFaOymolxFR3k56sXBWQF5KUwH9KbqmXKZZUzzMbkJILfwSnYn61deRWxYlK6AhSsivm9vQzmVdfniF95B7iQ4BSKoArgBNJKAUsYQubk4Zk0bbaCzJ5DZwFZ7h4otMUAMS7bdKsAgx3DXLwmDlT6sZWRegxkcYU6w3Hi0o8tx1lU4ukBpC4hVhyFsEmmb4TiOEIaxqllvJYw6JDdC9xBW9IeeNm45kaSqpc8S0Jj7984sHy1xcyKDKLlaAyfQULpoj4QJQQHzDo4NXBIxuZTKAvNMzMzRYDGxjMVmIzmZiAKj/+3LE6QPSrQNCDbDaSnMgqAHMsbDUxMSHwyAODAQBMDBhL5IEMBUbqUzDY5EYndsQDKDBYBUOaky9gbN66yH2BwGjCN8txZOQAUskWsMBgFmjtSOVtPD9NHRGOY2eosHFKqCGF8unVawrXGoLuOrFOUt7CKN5Oudh3eKVDjjzIhGhTpio5TpF1yPjpm+O4Y/v5DXyyjMgxyMAqUCohkguBRMzZKMJHjZRgGD4KCzSYAaHiErBBGIy0wEbSRDkAVA2nr0d2XzE3PX62UMxmMu7FZO3ypm7P1TPU5JIDxd/pYsm6nI6y7Worki2pd4ooLkSFXeZTDygmIkBzGq/8sq14VdPl4H3yVil/VUWSu4yWLsznurXSuZqSp+DVP1dfIgk1kH1FT8FFJC2mEthfc1htCFc8AvM2BzMwv/7cMTiA4/I30gtPQ9SkqcnwcYPWI0sREI6Dw8xMNOq8KgBASxmAuTD0xDd+Ubzg9uk20t+y8cMy6zXafBD8rArWX1CFkNbZOUEDwrMn9pbUZ8qKKSQZig5iHQRDPAQMdjF7rITwY09ezp0MahDznlVZPukV6Wpg4WFKiIoseI9rZMKA83SbmBgIiJgStmIPBhwSCl4zQ7MvDTUNAaGDojgqCA2gAIhBCcmcrQneJLWS4UNP1HXJe6GJmMKpLzHRNVRxm0gYClL21W7jRoYX6tRCai+XbmHUcqnfuCIjRGwIRUBvYpIZ6gBwUDxVUeciWTRX7XxGY1FEP3rOG1s9J7dGCJBtM05ZnoWal9gjzF2TIWOGR3qxdw7wft+5QYwJmHjBVWAh+EsYxg2N0ujXgAzN5CxYaeWnT3/+3LE4oOROTNELaRawiCdaEG8mbAb0hVxGsyyA0G5Ctai0IXdA6vr7/Ur6S+PMhBBqzmhVV30ShLS0mk/VKIda28UhQVTDJUS3iwHXwi7hG0IUhUifNKBCraEZIUai7aFZZ6cDuPUgaaZU6izr1pikMlt1Cr61p6I0iqbfru3XTFEpelneKpfbG7uVa5m6yQFRjA8aGiGklhjFcaIdGVvJrjiJBBqygNezHSA4Sc5CZMSQB1KG/k8gfd53CcmTxSSXJS4btqM0LKYGlTJ3NL4SESSs6RrXEXzUBT6SNUEWY70xImbHWyYRFHoUm71mZZOJAWa60/NHWZc2jGJzxuMVKulNtbBq/NNhDik1KLZ6+d3n98MubqmbuSp/ngUEmXjWFxkYRGwKrhgQGmH0YZkippYlBiZMdlI0f/7cMTsA9LI/z4N4S9KS5+nwbylechQc+TCSZLLmoz4JE8ChZkpwI6gKfF3aeCKwM/NxxJlu6IzdQSROJaTO25o5CyizBnQ0CBMCASygcV/Ae1BR234sI2gZUCJ5R7rYgikIlBQuJ3OyDaBzLKOkxLIE1hQfwsqpVSqEpxgUPdNJaO5O1lXfM8I1NT4vcLVrYuuMlqQ9Nx00n7VAJ+gawJg4oBCgUQKwasM8rPmTGDxi4BqlhsSQhWB3szAYFH0CaKQpOjmhOC6fTU24OSdJEsECVJ7NxuRw+ZR7vR9KQo9Av1GE+Qsylfkg8QWGDL70YZQAxa0v8aNC04+xqOr5Z07A/aRJJ14Xn5ZT5+3/5UiMpoLo4IMk14GKNhgY+YgSmIBxkUoDSo1fqMmqjJhIwpYFoM1h/MVCQH/+3DE6QPSNRE+Dekryoakp0HMJek2l3yEiC4K10ZEwyBFQW3AaHlVhiZttdYauF+W1eB1E0sRwCWYhEnmSBYgKMVhNEGUAYjAoOtTzYkDcCI4cLN3JaAsTGAu+aGv7VthHy9ajU5M+aB5ZBnTb6SpxRpJclXg6TKcFZ+CLyht3kX34Rn5eVb0v99ZCCkkgCqMGtKsJMSNMeJMe7ACkzWg/0c1F8KhDT7yqQDhANZGRFhciKhgNRdppBpo/oLHInok7U1oeeJwJc4S0bCdkCAtmYCXbhqJAV0GEKQfgSmxiWKFUBLJQsIej6RsvCnXitvWlHa3SVnJvLkHLubSukUb750jee2YyQcX1nRQc1T3+cYMyck57X7VlMEQzBgIRNJmJ0Y5NBlIY36mMgpjQ0ROQhKjQyE01UAQ//tyxOEDj4EzRC08b1JypmeBvCXoMbISCMGKAMBBS+UOnGV7WEvwqGbD74P8wWP069qzfzIc5+xCZc43KLpizRrCCQCFI4RS1PiW6k03emqXO7SV94Si5GsAiB4fMs+FyQYnab9MM5pZHJJbJCfA0SSFJFY7tZLScXm7k8vHy8PxruciWSaA0Ti3dnvGzud/zdp0wIKmACAhQyoKnAs5pwwat0nRIgpYDoqa0xAINC6QCgpsBiUZyJjIjU0QdSKS9YWOvtYpZROtCLBZ5mL1sMh0SLBoMW65RB5ljKojplgzHJLRAnDrbw5m9dPWsV5u5GtWarPLQiYXP1jl0CppBSj2TMpQlFozK53k6/hSMZ2tLYgg0ui8fL9/vISrqN1sbrPcbyO/WrReGMmocpjpIJERWMCJQRGaKYz/+3DE5wPQ6O9ADTzPSnkpp4G8GfALGGV4G3gKWFaAY6MCtg8BE4Yq6xeJgjv0zYLExfmJ/OluVZE3zxxCA5mURN9mLsIGjw0mfBqlq5ShgwtAx23Ilc7BtblJ7cen9JYXRXcPMQAc37/e5mlU8xzJh2/SncGQy83WrP+zZn3d+t839sbSsblseaB28ZWAAQByZLA4ImLwaFDUZQGhjCHiIPGKSEZOCBiAiGYQEY9BIKAgOQXnKxKYI2M1Y7Oxd5oYwduH7d9ubXaIaA1Gq/qjzxDgoKMOEzApBh6T6gABSiiYIv8iC+sHtOHlk4tEMJftwXM6bOq9UtBmcTKb6jGHpQlJlXKFDEPkaa6W6sOqqqM7KNR8Pd7OVbefbhLYR2ewd7qOp2dEeRFRmBCjxcEHQqMMOwPoKM7N//tyxOYD03E5PA3hLcIPpWhBvBl5NdwNCOMePMCtOmOMQfNqDMaVEiKMal7WW7MSitBFIZry2Me6Nhu7eQexGzKnTiDhK9hCOCmRetlK6yUHMKyr2uT0TooR0kPaP3+axyBFpS2PpbE5NulU1+Nz6ZArJ7u6kFFYWlEJbTmfK9kSbbkHKgVw4ezKgMiUDE0kkJwk0MqRDpi8zdiPGZwoQmoiAUejqkIHIhnKQZUomGjrYR4NQZXuslx4Ii8xKLzzYS5+2crqIAF0FbV7TiVjgDxAOhQ8erCKLNZMQAgYCgZQtjQo7r/QBDkkkGTKkqJ8SH9RoHyVJtJKK0mtWo8qWs6gm0vFAfuCbzhjhYEBIYsFBRRM8HSQ5MpllulcTGPOsJgPxkxF0AKEjSxsw8HGukhTDcV8VRjPXEj/+3DE6IOTcTE8DmEtghSmKAWkC1CNETDDRsCzL3mDnZFMdgsOgOXJBDlwzNurKIlMUPICkbAXIS1kzIW5QElSypMNQwSGuwEFaGWzGkNnIkRVJh5ZQJhhSBEMZKHtHoYTFmNMC2vVw8QgpM0JpJquJafW4tRHSKMGKttH8G/H+v//KWzS1m2S6HbqlH1JAWYWExiMbGYhuYlBJ0MQDRVMGwYwQZjWoTMKD0yS6jAAbMrCQ3UQI2FiAwV1mdxORONA09G4bvO1GXVkzL2jqaQM9z5NsRBiCEuA4Q8oysuo5gGpLogwdm6mbbRsCFCw8lcoRbQ/0gOVgwwzGtI+GFy9RFD8eKmixzFCGKVD3xSQQoeoLkCPDT135XPFev8Ul1TwIndH8cv3NZEKCxJFM0AhFlY4MlARudQ6//tyxOoD04U1OA2keoorpmeBvCGxBwEZYimWmIQugAaNREwcoAxsLioLl6VdSyXM2jECU/xlkW1HZW3KHId5K5FB8sh2VJ3jyo1xCW1gcCVMwUBI0K4YvBdZ8bPCBxHl4b3/650IW2vRe1v9aiPk6KTY0/UUNjdbxPR2tKgjyZf9HRz3OjUf2Vw5XVpTghQ9RuIBAKeS1FAwzMPNfViU0MVpzGjQxO0NLCjFT4RpBi7qYwBGCigkGXjVG7I0w5HoOhq07OnZuwa901ANZgDyOJFmJPaQjiwhQ1YsFkEpUAfxSl4khrDdZYHA8QeHyCTtVsrFuhbleLGUyTRljCwTMHqGqVYsdTxCpkcazd+h917aPUdGHGikfpwC/6X+MBBgaeABD4OypiIZAWBAgbmYSqCmONAwwYMjEqn/+3DE6QOTxUM2DmUNijMmpwWzC1nCA2BgGnKmKDFoRF+pAzuHXpn4XGpx+JW+0enqZmccYJCIYVAuVbQwA1pWBB0k+BE1UxCwtmnArS2F8gyIgijFoPZ8of4yyRujRrcDoUqU7GQKWJwmEYeIcM139NRCFUzCh3Rw75vp9qllmI+LilWDpNmlWBxeLnZMDiwhGpn0RGLziIA4YTnYWAxmp8lDDMUpMwcXjNr7MGB4VEIbMmGOBK+a3Gk53mglv4LsvBAd1pN9fahDAaaDJKvBdsYCxKqwAEZSFp2cjAY0mFwBrtfa+UJbjhYJEIlwwtLemxvo2S71lZR3ZWWycbcXYk3hIG2TSN8WmIvzXUvFNmESg9Caue//qJj5uyvUP2XyuW2HUpLbzXn9Dp1HwFWYZVmaiiGxglIp//tyxOWDkRktOi3grYpUpqbBzCGwWbVrDIEY0rmSiBnp2dUIBYJR7La0KVjXoVAc9HX8pYpWcKLQxjE3adBPtuDQ9KDeMKdwhIzVNGGlkl6HcVQoUymaOYEIqEFnVjL6atriKivREqFiaHS9wKGiikj0GV3XUykEHxjhGpFrmvuqG3Kp7d8/2hSLbbBI3dWXGBQ+qEHJIy8JjBQTNemcxIEjE90Muj1MUECMzIEDYQARtAzTO4vsu1QR2G5PRJnlk8/aUNmoGmaWArMocWCHPWi1wQgRZRSMoS+IKKW3ERWnJGjRGps7YKKBg6sNSK1vvP01pTclt5sMmvUbcICBhptLYLrMqkKz7f8ThPgkkvp8fzJP+b7Tn4P/z+q//rxj561BrKh31tuySgATmFieBgsZlHYjDJoptmT/+3DE6QPT4TcyDmUtih6k5wG8IbGQSZPOhzUFjIBBxKMRoI2aUQMXwIIFYU2lYy3EESaVdaFSPjSTFSfi74r9r00DySD6JfisxvGycwKh8ucrcghirIlAVpOA5oOiMFWGHW1//Q2G4/QglUO9CwbDEkcDcsTCXFXuSWlTBVXsTPRIeJrxM/U2S3/9cG+8uwhHqHS8f4oAqUYCgiDJkIJGUgUYRABjCgGKwIYRKJu8LslMABMAB80UlgADlCECLISb8JaG98KdaH6WZxoKLbaPoz7SVkXqQqHnLiafEOCslJ0JQtrYCSkIgmhhpdKJhw8G87JX/3UGDUvxtREM+xoQiMpRQnsPGEUlFvnRoEnRlLBNU/kqP+bpf6/47+kYYdHj1GQWvBlCIwHGTKATMchVzjNJmM8Akxck//tyxOeD0zlDNA5hLYJJJWaBzCHpzlYAMLgIw4A2OmKkyFgUhClY0sSfx8ILxt15FE6Gw28vhctlr2tisZOQ+y5G6Oot9CQSmYGQKbmOIXSoI5jiRkuIwRMEgtGrf9B08n20MLqcTB0e7FBKYmXc5xr1NS7CkYuwPmN5iktKP/zfSWPZUPOsPuy6ZEYIA8Y7gwZ7iiYcAeYchOYJMuZaC2YQg6cmhsOhsCSiMDwUBAyCQrCxGl01omys/DX1jMSj1C20gXNBLBXWfVZr1rLThYC3da6nBYAZupI5yHUECIsK9QtIrCpSkJAydCXSe07LnSfWVxXf///Kyh5JVTln8GBpnESMaJHR4LySNZ1cjkGs1/O3Ipw1GEnT7SdFxuThxRLIj93P//CC6aSjEV4qH1xUKPoGDwtamXP/+3DE5AOR/Ts0LmENiiAnJoHMHbEgEMghGM8vzODk1i2NEwDJCMyMGM1JTAQQISi2SdrtyGCWjy2UtSfp2YrM0Vlxq1O7a2FHF4vPBDx1IyPATyDwzQo+p7BcASRiQsNv+g6pWqWiklLE7FJjzD//2Tk359KKeKcORHYecECi9mmFlp1/0eUENscPmOpgYxTPRv/91IOvDa+8vQBAiCU0TE4nBBRAwyMsAIwoQTRAQMOng4cjxGVAEMTCZQMEgUwKCHjBACSHLOtIa2xyGaD5UGkqEMcEoh6vPUqDZPtrmMZQHyEuSwVQEsYw1zZFGOsdZTF/V6tc2Fm2nYrVav/MpxI5NZD1R+AIKAwAiosLiYDqUxj/PGA6nFRVmspqDhFv//ZypERSEL+wRwBn3GR8Qmi0zM/czM3M//tyxOoD1R1FKg7lb4I0pSXBtAuReMDoikUPgtPGgnA9uGegwqMmxGQRAwDh9EFmEIa3EHAuU8NQ6y6jjzOnxYrJ1wMucd/YHX2po3QkHI26Cy2qtaYWxtrMbXKrYA0OCUWHkSCKbI//y3Wuf4ubtq8GjnokRcogtIEkQ5kVc/SpxTUs4g2u5hzrprP////qGrAUFarV1QABKnMyKDMV0wxMNg+T3yUw+yO1ZzMUExFKN+KjWbExhKNAATDAso1SICAR4w0wEJsNJk0FM3gSfXvAsula+ZBknonVA0cVM1Np4gA4U5QKJ0/C5T2pSvQvlA6HHCc4eR2TjyYn6kRXVlZmZmdj2nzO/kWwvnVKLIj1OxzA0p+PHtXfM3iw1gLl2qwJM8mopQj//5xoUb7P/9QQMKJUAATgYDL/+3DE4YMSCS0uTjyxSjukpUW8LbAhkAIAMNGMRgYfSwkQSRMG4AOYGBJg4yoRmNTSclO2KlHkxRqbD4o57NJZCFybcmRVqSdSPX6yyegWI7XKXwyRNDoQ6l605rdA406+ztBKOigNCIE4iDAwb/Q/9igy7SwnY40KjIQnisKi9h8mOlqSsoyCIYzkyT15jj///K/1ql+GLxgYhXYXGRjQBHwwoEFo3WnQqNBAXDwQvZkYZYTiEQMMgACIDwUFCJKmxSY7EpkS7L+cJ2nA2sqFo83ioYS2KtDTjFwAdziEJVB5q0GKLaQxJPmMxk6Y6ZRaEmmoZr//RPoolY8gmIEwkKKLhLKjcfD0LGmpWbOFKASPUTTunnf/9nyDeWAAYUXCwJMAi0xoxDDYyMDHU6iZBgamXI+aVEJh//tyxOODEz0lJE2wWsIhI+TFzB2w8Fm8WmLF8wYnjTQMJAoYsFKEwRggEAFI1Wiem2ZsGSGb6QPPBP15mVN+3YrAR0pA4qDmQYMYTINIrAPghIjJ6kQFgSQ9GNeOZoOaNJAdV1///jWI3/0xMussN55mtG87lcrmNXWWsrlG4/tlvnskmB6V79EO9aygefh3//Qws6Bbf///i6B3O/68ED7/xMPDW40AAxdkgWZv03mNBeZRNpuBcFoDHCfE+cYXT55CdBAaMQrIzqmwULgMWKlNLa2lwKFkwl1SlzsotkrivSsZlMpVwudqSasO4ZPGpshYhmRhqUqZoOM1Wg2REB13EIIjg8CUaGzzBb////+HpebQaoimsUBrRBgnJEo2VPX/7BhkAQjQ0PCoBt/Lf50Rf/f2d9vtdLD/+3DE5IMQ8SciDjzvgrozpA3HluiAEC0QjEBVNiLswWYxwaGVnWDAMYcAh/0DGJSObbrBwQPM+OFtBrQjoQmXpgXNWCSjnfmPzrPfSe9Nl2Eqksnfi+6fKCy8CElCaBFphMmUXYJBaQUoUUYoJYVAXADyz0b//vVrcUOcIc0YjY2dN/IhexEBwgApGCsC1R/6Zb+pkz8c72QScZoAQBgIl8YIWRlioGKyQYODJreYGCAcJDg4OdDFhDMVM8/0TA4qGuHGCASYBwS2nBMhAhdGURWGaWp92bq8xzdOH7DdLle5xsqPwGSBw6LoGlRPEIIcK4TCkuHgZgE8E+E4JJJ/1v/1W/UMO5oEOcHYQmof6kjU4JiZF8OBZd/+s4pDWzKrUvHUq2HnoBd+t2hAQUgqvjIbINFFAwiA//tyxNuCElTpHE5lbYIbnWOZzCmwDTUfMBhwKi83YwQSZzEppPRL8AhE/xbABEJeqwzBMa1iclEu7/LtL//p1Idk7DaXjVuKPioCwQJgKNWdl9kARc4ttE1wpawEPgrhpOf+YqN+nMR88QCiQF9EETWVlf0PdiIGo8RIFoTehKv+q9FibIg8l7rGiXkVLZUAQBAKmkYNQBuuumqCKZIFxpucGLAoJD05qrDGwBMFGk2uBTBQZMJBoDQkGBMCAVChaRCA04JL92rj+4xv/xc9Qx43lvxxt8l4peskSiLV10jQMAIc4py5Smq1i7Kwc5f/////+k5rbz+30NvvY7+oIXD7OIzflBI3d1/4wxMlwoP7/9Mr0Xf3Tkk/JZDa2dTpqfzPeXsdK9b1Tl1d6htAAYAAcABrScjjwmL/+3DE4QMSFOkYzmWtghccosXMqXhUJioeXxBCaAgv2jgBVKWhoC3K2Ez3ihmU3m6Z1H+JacsNjQmeSqYIgbCUZE48MuNyE4oKxx/92sip2LsSoY5+qi0lQlVShJ/erUxZpZVper2gu8SvAdXXHuE63mHsrnGWC9AAYFl+DCImOAOcD38VCxnhIAZdI7GAAqYOHpiQJGTySQAIDC4mPwJCJeVG0aAEAt3GgDJsMOVqMDdJcHUPs8B8VlVMGY4Rup0c5MihFJIo4jmIMmzdKl6UVNUp82186xneaYtP+elrFAuI/xZ9KdT2Jm+fs9KTP498xLm5H73WDZiTSZ1ITzd6aKPumu3qvaY3pB+e+42Buw2NUmKRJv5SRkdcSt+UzPtCi1os8loEJdkwGWDQGoN5gxNwzKjAeQpE//twxOeAE/WZEs4kXIm5HKR1vByokkBzKURZJh5pEIJE/h0tcyQjXViNv+/yt0DR+fwqCS8M1+ITIwgBuAjBzZLNS5dYfyHHefIJsVVd9RM8Nnt00SizFw7P/cO3iXcSYDhlM2S8luqWvHc4915RNGQ3T5t///y7D4Jjr137vjM1lxG6JeOQW/t95Z0BACsJoVTUqjwzDXjBwQbKYqOJtAp1Eo4GaLFKAtBgqJvUpiw2PteVtbFSiCH96y6YHqYaCMkkQ4KfF2mERKOT1EECL9kpcHKBQm1RZrZbbvViue9Mg3tsejKPaibXEcwoXGTo4PFqphJ8/RSV0/mdNv3G1cRwL57w3pB4jbp2/KP7tZ5trAvEu3YsNa/rCJIhNRt02HBg2ZODQyVDGIKBQgLOhgnGBeFQICAOYv/7csTygpXFlwyuPRPCJh6iFcysuZEzzMMLIEoJJsHSJMjRonl6RXhkzTR0xFrOr4/8d6f6uGohztHromqotlwZgclgjvKkiacUiYhrSy/fztOsbA7jsf7p2cteYnXTMhWWMVQRNnKLpMh2sceft21uq15PSRH+oy/pV7KzixOlqkEZr56mrunOUvmFTvDX2/Uhytuhjd3MNVtZkqLylapehKGNHpP8JAKQ3Rbhl2JWsQ/D6FF0sL6xFvMdUNW7AUYabR4VCGEs8BimPWYScQQugdDAoWIQr0Pp8OR9WK28fpAhIVUzN4YD6CmpXmtIhueyRHt2ZD5rLuDxjTCzzUXdJcskiAHuZcDUlK0SEdZt5eGH/LrXo0t6tNLFzE/V8tGPeMsYnRKQCpwgKM1nA0UwGLbuELAMQRAq//twxOkAEcz1Ey5lZUqjM6EBx63oWq1pEIHMGhxI1ShnSg9BFCA8TkSgGjFgOEV2emGq6g+aHpgRiCIaw1XDCBayOao+5wPFIRS4SzghidV5qnTj7ck7q4L7jW80Nqf/8RcrPEV58tvZvFssnjrlKlDPgdLP34Gv91uNhT8iK0Pmv/IeUGADA9MsEBHgwJTEiGEFxuLqatyWaQBDAgGCjyII7hCgOEcKYL0dHGnMFDzM0VLHSc6bB0KhmIYWUXW6GSXLIemSdOMr2psvipCzFSGRdojYpBXbbjlzlFVO885tFJrTuP6EvZIunT+lPU3P2nrY2lJjxLD33f8fKE9x6726MUq2m0nbmHPQPumIQm3BqFeOfyWy6JLKNf0aACnHeQ1uUt4vxBKFQJOImOC1VmK4XEfUHTnaV//7csTfA1DtgQwNYQPKAqbhiawgcaX+R0tqoYC6aMwgMGyRXKOG6PniYSoW3EC6NZa4pp9PXbOo581bZR9J+fAKDqh0HnLzllxSUm27lczEMkXbgxRnT05IdDcmjkzOajuy9Qk2f1RaOd2PulM+962ZebnGb84kdpVdi22IYK+bxioAUnDGDqURmi2ktRAuSOOkYQCUQpyL8DCAERpnUcyivFX1IaE1oUVUXLywoGSoGJFJThxJ5felWlo5vNz/m5jFLKqvp3mUZb1tbk4Wa33zIlFBKylzpFRxJbyojMlWj6S/L8ySTw6qJJf9875s6axJKvUvnnvMtOuRRryVhLdnHko1HEkkXzW1kOYDMYxOjuOIuzSH6BCJ+LCXZBkFAlDiJM4TNLtoORiYoo3UIQgPFramKlpcldtj//twxO2D0yF9BAyxLkolLSBBhJox1dOTF2rL1aHQlPNE5dU5Z75Wkk9Oj57e1c+kEF2pzFVptbH7FWapXUnfkBaaAUA5WuOjotMtuylXJXWrWZo9fq1tbHt9lat6vS1FGclk5d7Wj0yteFTSz2TPf6GYmPu91b5WCez8aeeC9JP7CKsNVU64JkQlDFWsFyfrlZth9uC9e2zX+2avbZ19Qn0tfH1cNjnj14pbsesKtwiaVwsaKkuSCw8QouWFSKYpFIVFS9PZrVwCmhCwFiYmOgigQkJ4VGmfJWKAVEzQyJeqimAopZWIiaJUM+0MdQs3GSrOXhZR4pET0KiJraCw8QsIibf0gsCRpOEkMYBgCCwK0pU//+UOtFiuhECwquY2GFKpW9AJv6foGfWzMzjetNBUf6zWOr83Of/7csTuAxEVhPpHpNBKei7bQPSxiaRR/7z5z+Z7kiVPOeWzyxLZItzYJbWtRwCS00Ao0cCo08mzIoAoyjFc5LuRRlqdF4BkublcFGs8+vXcok8uRI1KVigLPlb/+YreVAJlTEFNRTMuMTAwVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV//twxOyAEqmavAekt8mtNBYYIwr8VVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVU4aBVMQU1FMy4xMDBVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVf/7csRug8BQAgANgAAgAAAAAAAABFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVTEFNRTMuMTAwVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV//twxG2DwAABpAAAACAAADSAAAAEVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FMy4xMDBVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVf/7csRtA8AAAaQAAAAgAAA0gAAABFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVTEFNRTMuMTAwVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV//twxG2DwAABpAAAACAAADSAAAAEVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVQ=='
};
let soundEnabled=true;
let reactionMotion=true;
try{reactionMotion=localStorage.getItem('wealthbuilding-reactions')!=='off'}catch{}
let reactionSerial=0;
const seenReactions=new Set();
function reactionMark(icon,key,mood='calm'){
 const fresh=!!key&&!seenReactions.has(key);
 if(fresh){seenReactions.add(key);if(seenReactions.size>500)seenReactions.delete(seenReactions.values().next().value)}
 return '<span class="wb-reaction '+(fresh&&reactionMotion?'wb-reaction-animate ':'')+'wb-reaction-'+mood+'" aria-hidden="true">'+icon+'</span>';
}
function reactionSetting(){return checkboxSetting('reaction-motion',reactionMotion,'Animate reactions')}
function playDecisionSound(o){if(decisionQuality(o)===1){stopAllAudio();return}playAnswerSound(decisionQuality(o)===2)}

let soundContext=null;
let soundPlayers={};
const activeTones=new Set();
let feedbackEpoch=0, speechEpoch=0, reading=false, readingSection=null;
try{soundEnabled=localStorage.getItem('wealthbuilding-sound')!=='off'}catch{}
function unlockAudio(){
 if(!soundEnabled)return;
 try{const A=window.AudioContext||window.webkitAudioContext;if(!A)return;soundContext=soundContext||new A();if(soundContext.state==='suspended')void soundContext.resume().catch(()=>{});}catch{}
}
function stopFeedbackAudio(){
 feedbackEpoch++;
 for(const a of Object.values(soundPlayers)){try{a.pause();a.currentTime=0}catch{}}
 for(const osc of activeTones){try{osc.stop()}catch{}}activeTones.clear();
}
function refreshReadButtons(){
 document.querySelectorAll?.('[data-act="read-aloud"]').forEach(b=>{
  const active=reading&&readingSection===b.dataset.readSection;
  b.textContent=tr(active?'⏹ Stop reading':readLabel(b.dataset.readSection));
  b.setAttribute('aria-pressed',String(active));
 });
}
function stopReadAloud(){
 speechEpoch++;reading=false;readingSection=null;
 try{window.speechSynthesis?.cancel()}catch{}refreshReadButtons();
}
function stopAllAudio(){stopFeedbackAudio();stopReadAloud()}
function soundPlayer(key){
 if(!soundPlayers[key]){const a=new Audio(CLASSROOM_SOUNDS[key]);a.preload='auto';a.volume=.9;soundPlayers[key]=a;try{a.load?.()}catch{}}
 return soundPlayers[key];
}
function preloadFeedback(){try{soundPlayer('right');soundPlayer('wrong')}catch{}}
function tone(freq,start,duration,volume=.075,type='sine'){
 if(!soundEnabled)return;
 try{unlockAudio();if(!soundContext)return;const osc=soundContext.createOscillator(),gain=soundContext.createGain();const t=soundContext.currentTime+start;osc.type=type;osc.frequency.setValueAtTime(freq,t);gain.gain.setValueAtTime(.001,t);gain.gain.exponentialRampToValueAtTime(Math.max(.002,volume),t+.018);gain.gain.exponentialRampToValueAtTime(.001,t+duration);osc.connect(gain).connect(soundContext.destination);activeTones.add(osc);osc.onended=()=>activeTones.delete(osc);osc.start(t);osc.stop(t+duration+.025)}catch{}
}
function playClassroomSound(kind){
 if(!soundEnabled)return;
 // Start directly inside the answer tap, not after a timer or Firebase request.
 stopAllAudio();const epoch=feedbackEpoch,key=kind==='right'?'right':'wrong';
 const fallback=()=>{if(epoch!==feedbackEpoch||!soundEnabled)return;if(key==='right'){tone(523,0,.14);tone(784,.14,.19)}else{tone(280,0,.24,.06,'triangle')}};
 try{const a=soundPlayer(key);a.currentTime=0;const promise=a.play();if(promise?.catch)void promise.catch(fallback)}catch{fallback()}
}
function playAnswerSound(correct){playClassroomSound(correct?'right':'wrong')}
function timeWarning(){if(!reading&&!Object.values(soundPlayers).some(a=>a.paused===false))tone(700,0,.11,.04)}
function readLabel(section){
 if(section==='finances'&&state.game==='invest'&&(state.mode==='guided'||state.mode==='player'&&isGuidedRoom(state.room)))return '🔊 Read portfolio';
 if(section==='finances')return state.mode==='guided'||state.mode==='player'&&isGuidedRoom(state.room)?'🔊 Read my finances':'🔊 Read my progress';
 if(state.mode==='guided'&&state.guided?.finished)return '🔊 Read reflection';
 if(state.mode==='player'&&isGuidedRoom(state.room)&&state.room?.status==='complete')return '🔊 Read results';
 if(state.mode==='player'&&isGuidedRoom(state.room)&&liveGuidedView(state.room,state.room.players?.[fb.uid])?.result)return '🔊 Read explanation';
 if(state.mode==='guided'&&state.guided?.result||state.mode==='solo'&&state.solo?.revealed||state.mode==='player'&&state.room?.status==='reveal')return '🔊 Read explanation';
 return '🔊 Read question';
}
function readButton(section='question'){
 const active=reading&&readingSection===section;
 return `<button type="button" class="btn btn-ghost guided-read" data-act="read-aloud" data-read-section="${section}" aria-pressed="${active}">${active?'⏹ Stop reading':readLabel(section)}</button>`;
}
function readAloudText(section='question'){
 if(state.mode==='guided')return section==='finances'?guidedFinanceNarration():guidedQuestionNarration();
 if(state.mode==='player'&&isGuidedRoom(state.room))return liveGuidedNarration(section);
 if(state.mode==='solo'&&state.solo){
  const s=state.solo,q=getQuestion(state.game,s.ids[s.index],s.level);
  if(section==='finances'&&state.game==='invest')return 'Round '+(s.index+1)+' of '+s.ids.length+'. '+s.score+' practice points.';
  if(section==='finances')return 'Round '+(s.index+1)+' of '+s.ids.length+'. '+LEVELS[s.level]+' level. '+s.score+' practice points. '+money(s.vault)+' potential dollars protected.';
  if(!q)return '';
  return s.revealed?q.why+'. '+(q.tip||''):q.q+' Choices: '+q.choices.join('. ');
 }
 if(state.mode==='player'&&state.room){
  const r=state.room,p=r.players?.[fb.uid],q=getQuestion(r.game,r.questionIds?.[r.questionIndex],p?.level||'beginner');
  if(section==='finances'&&r.game==='invest')return 'Round '+(r.questionIndex+1)+' of '+roundCount(r)+'. '+(p?.score||0)+' practice points.';
  if(section==='finances')return 'Round '+(r.questionIndex+1)+' of '+roundCount(r)+'. '+(LEVELS[p?.level]||'Beginner')+' level. '+(p?.score||0)+' practice points. '+money(p?.vault)+' potential dollars protected.';
  if(!q)return '';
  const mine=r.answers?.[r.roundKey]?.[fb.uid];
  if(r.status==='reveal')return q.why+'. '+(q.tip||'');
  if(mine)return q.q+' Your choice: '+(q.choices[mine.choice]||'')+'. '+(mine.choice===q.correct?'Correct! Great work. Wait for your host.':'Good effort. Your host will explain the answer.');
  return q.q+' Choices: '+q.choices.join('. ');
 }
 return '';
}
function readAloud(section='question'){
 if(reading&&readingSection===section){stopReadAloud();return}
 const text=wbLanguage==='es'?spanishRead(section):readAloudText(section),Speech=window.SpeechSynthesisUtterance||globalThis.SpeechSynthesisUtterance;
 if(!text)return;if(!window.speechSynthesis||!Speech){toast('Read aloud is not available on this device. The text is still visible.');return}
 stopAllAudio();const epoch=speechEpoch;
 try{const u=new Speech(text);u.lang=wbLanguage==='es'?'es-US':'en-US';u.rate=.90;reading=true;readingSection=section;refreshReadButtons();u.onend=u.onerror=()=>{if(epoch===speechEpoch){reading=false;readingSection=null;refreshReadButtons()}};window.speechSynthesis.speak(u)}catch{reading=false;readingSection=null;refreshReadButtons();toast('Read aloud could not start.')}
}

function now(){return Date.now()+Number(fb.clockOffset||0)}
function secondsRemaining(room){if(room?.timerSeconds===0)return Infinity;return Math.max(0,Math.ceil((Number(room?.startedAt||0)+(Number(room?.timerSeconds)||DEFAULT_TIMER_SECONDS)*1000-now())/1000))}
function timerHtml(room){if(room?.status!=='playing'||!room.startedAt)return '';const left=secondsRemaining(room);if(!Number.isFinite(left))return '<span class="game-timer">Untimed</span>';return `<span class="game-timer ${left===0?'urgent times-up':''}" data-time-display aria-label="Time remaining"><span data-time-label>${left===0?'⌛ Time up':'⏱'}</span> <strong data-seconds-left>${left}</strong>s</span>`}
function totalHtml(room){return `${room?.timerSeconds===0?'Untimed':(Number(room?.timerSeconds)||DEFAULT_TIMER_SECONDS)+'s per '+(isGuidedRoom(room)?'decision':'question')} · ${roundCount(room)} ${isGuidedRoom(room)?'decisions':'questions'}`}
function soundButtonRefresh(){const el=document.getElementById('sound-switch');if(el){el.textContent=tr(soundEnabled?'🔊 Sound on':'🔇 Sound off');el.setAttribute('aria-pressed',String(soundEnabled))}const test=document.getElementById('sound-test');if(test)test.disabled=!soundEnabled}
let toastTimeout;
function toast(s){const e=$('#toast');e.textContent=tr(s);e.classList.add('show');clearTimeout(toastTimeout);toastTimeout=setTimeout(()=>e.classList.remove('show'),4400)}
function setRoute(query=''){history.replaceState({},'',location.pathname+query)}
function scrollTop(){window.scrollTo({top:0,behavior:'auto'})}
function render(){
  const compactQuiz=state.mode==='solo'&&state.solo&&!state.solo.finished&&state.solo.index<state.solo.ids.length||state.mode==='player'&&state.room&&!isGuidedRoom(state.room)&&['playing','reveal'].includes(state.room.status);
  const compactPlay=compactQuiz||state.mode==='guided'&&state.guided&&!state.guided.finished||state.mode==='player'&&isGuidedRoom(state.room)&&['playing','reveal'].includes(state.room.status);
  document.body?.classList.toggle('compact-quiz',!!compactQuiz);
  document.body?.classList.toggle('compact-gameplay',!!compactPlay);
  document.body?.classList.toggle('reduce-reactions',!reactionMotion);
  const previousHelp=app.querySelector?.('.math-help[open],.guided-hint[open]')?.dataset?.helpKey;
  const previousCompare=app.querySelector?.('.decision-compare[open]')?.dataset?.compareKey;
  const joinOpen=!!app.querySelector?.('.sim-live-join[open]'),rankOpen=!!app.querySelector?.('.sim-live-rank-details[open]');
  const joinName=state.mode==='join'?app.querySelector?.('#nick')?.value:null;
  const joinCode=state.mode==='join'?app.querySelector?.('#room-code')?.value:null;
  if(state.mode==='home')renderHome();
  else if(state.mode==='player-games')renderPlayerGames();
  else if(state.mode==='solo')renderSolo();
  else if(state.mode==='guided')renderGuided();
  else if(state.mode==='challenge')renderChallengeIntro();
  else if(state.mode==='host')renderHost();
  else if(state.mode==='player')renderPlayer();
  else if(state.mode==='join')renderJoin();
  else if(state.mode==='game')renderGameIntro();
  else if(state.mode==='host-setup')renderHostSetup();
  cloudPill.textContent=state.assignedGame?'Solo lesson ready':fb.ready?'● Live rooms ready':cloudConfigured?'Connecting Firebase…':'Solo play ready';
  cloudPill.classList.toggle('off',!fb.ready);
  const logoLink=document.querySelector('.brand');
  if(logoLink)logoLink.href=state.assignedGame?assignmentQuery(state.assignedGame):state.playerOnly?'?play=solo':'./';
  const hubButton=document.querySelector('.top-right [data-act=home]');
  if(hubButton)hubButton.textContent=state.assignedGame?'↩ Game setup':state.playerOnly?'⌂ Solo games':'⌂ Game hub';
  if(previousHelp){const help=app.querySelector?.('.math-help,.guided-hint');if(help?.dataset.helpKey===previousHelp)help.open=true;}
  if(previousCompare){const el=app.querySelector?.('.decision-compare');if(el?.dataset.compareKey===previousCompare)el.open=true;}
  if(state.assignedGame){const home=app.querySelector?.('.backlink[data-act=home]');if(home)home.textContent='← Game setup';}
  if(joinOpen){const el=app.querySelector?.('.sim-live-join');if(el)el.open=true}if(rankOpen){const el=app.querySelector?.('.sim-live-rank-details');if(el)el.open=true}
  if(joinName!=null){const el=app.querySelector?.('#nick');if(el)el.value=joinName}if(joinCode!=null){const el=app.querySelector?.('#room-code');if(el)el.value=joinCode}
  soundButtonRefresh();
  cloudPill.textContent=tr(cloudPill.textContent);if(hubButton)hubButton.textContent=tr(hubButton.textContent);
  applyLanguage();
}
const welcomeGames={credit:{title:'Credit Utilization',desc:'Learn how much of your credit to use.'},pause:{title:'48-Hour Pause',desc:'Practice thoughtful spending choices.'},emergency:{title:'Emergency Fund & HYSA',desc:'Build savings for unexpected expenses.'},budget:{title:'50/30/20 Budgeting',desc:'Balance needs, wants and savings.'},invest:{title:INV.title,desc:INV.desc}};
function gameCard(id,soloOnly=false){const g=games[id],w=welcomeGames[id];return `<article class="game-card welcome-card ${id}"><div class="game-card-content"><div class="game-card-heading"><span class="game-symbol" aria-hidden="true">${g.theme}</span><div><h3>${safe(w.title)}</h3><p>${safe(w.desc)}</p></div></div><div class="button-row"><button class="btn btn-primary" data-act="game" data-game="${id}">Play solo</button>${soloOnly?'':`<button class="btn btn-ghost" data-act="host-setup" data-game="${id}">Host room</button>`}</div></div></article>`}
function playerGameCard(id){return gameCard(id,true)}
function renderPlayerGames(){app.innerHTML=`<div class="welcome-shell"><section class="welcome-heading"><div class="section-kicker">Learn at your own pace</div><h1>Welcome to Wealthbuilding.</h1><p>Pick a game. No host or room code needed.</p></section><section class="games-grid">${Object.keys(games).map(playerGameCard).join('')}</section><p class="quiet-note">Practice with simulated money and build real-life skills.</p></div>`}
function renderHome(){app.innerHTML=`<div class="welcome-shell"><section class="welcome-heading"><div class="section-kicker">Your financial game hub</div><h1>Welcome to Wealthbuilding.</h1><p>Build money confidence, one game at a time.</p><div class="button-row"><button class="btn btn-primary" data-act="solo-catalog">Play solo</button><button class="btn btn-ghost" data-act="join-screen">Join live game</button></div></section><div id="solo-games" class="welcome-section"><h2 class="section-title">Choose a money skill</h2><p class="section-sub">Start with guided play or choose a challenge.</p></div><section class="games-grid">${Object.keys(games).map(id=>gameCard(id)).join('')}</section><details class="welcome-tools"><summary>Solo QR codes &amp; classroom help</summary>${assignmentQRPanel()}<section class="permanent-qr-panel" aria-label="Permanent QR code for solo games"><div id="permanent-qr" class="qr-wrap qr-home"><span class="footnote">Generating QR…</span></div><div class="qr-home-text"><h2 class="section-title">All-games solo QR</h2><p>Optional: opens the full five-game solo picker. For live games, use the direct-room QR from the host screen.</p><p class="join-url"><a href="${safe(entryUrl())}">${safe(entryUrl())}</a></p><div class="button-row"><button class="btn btn-primary btn-sm" data-act="download-permanent-qr">Download QR (PNG)</button><button class="btn btn-ghost btn-sm" data-act="copy-permanent-link">Copy link</button><button class="btn btn-ghost btn-sm" data-act="guide">Live game help</button></div></div></section></details><p class="quiet-note">All money and scores are simulated for learning. Use nicknames in live games.</p></div>`;renderPermanentQR();for(const id of Object.keys(games))renderAssignmentQR(id)}
function levelPicker(current,action='solo-level') {return `<div class="level-grid" role="group" aria-label="Choose your level">${Object.entries(LEVELS).map(([val,label])=>`<button class="level-option ${current===val?'chosen':''}" data-act="${action}" data-level="${val}" aria-pressed="${current===val}"><strong>${label}</strong><small>${val==='beginner'?'Plain language + easy numbers':val==='intermediate'?'Apply the ideas to real scenarios':'More steps + deeper decisions'}</small></button>`).join('')}</div>`}
function renderGameIntro(){const g=games[state.game];app.innerHTML=`<div class="screen guided-screen">${state.assignedGame?'':'<button class="backlink" data-act="home">← All games</button>'}<section class="panel"><div class="guided-panel"><div class="guided-intro-title ${state.game}"><span class="game-symbol" aria-hidden="true">${g.theme}</span><div><h2>${safe(welcomeGames[state.game].title)}</h2><p>${safe(welcomeGames[state.game].desc)}</p></div></div><h3 class="guided-pick-title">How would you like to play?</h3><div class="path-card recommended"><div class="path-card-heading"><span class="path-icon" aria-hidden="true">🌱</span><div><h3>Learn by Doing</h3><p>${state.game==='invest'?safe(INV.phrases.intro):'Real-life money decisions. No math required. Try to preserve or grow your money while covering your needs.'}</p><span class="path-note">Start here · Your pace</span></div></div>${guidedSetup()}<button class="btn btn-primary btn-wide" data-act="guided" data-game="${state.game}">Start guided play →</button></div><div class="path-card"><div class="path-card-heading"><span class="path-icon" aria-hidden="true">🏆</span><div><h3>Challenge Yourself</h3><p>Practice with quiz questions at your level.</p></div></div><button class="btn btn-ghost btn-wide" data-act="challenge" data-game="${state.game}">Choose a level →</button></div></div></section></div>`}
function renderHostSetup(){
 const game=state.game;
 app.innerHTML=`<div class="screen guided-screen"><button class="backlink" data-act="home">← All games</button><section class="panel"><div class="guided-panel"><div class="guided-intro-title"><span class="game-symbol" aria-hidden="true">${games[game].theme}</span><div><h2>Host ${safe(welcomeGames[game].title)}</h2><p>Choose a live game for your group.</p></div></div><div class="path-card recommended"><div class="path-card-heading"><span class="path-icon" aria-hidden="true">🌱</span><div><h3>Learn by Doing · Live</h3><p>Everyone manages their own practice money. See account changes, helpful choices, and live rankings together.</p></div></div><button class="btn btn-primary btn-wide" data-act="create" data-game="${game}" data-play-mode="guided">Host Learn by Doing →</button></div><div class="path-card"><div class="path-card-heading"><span class="path-icon" aria-hidden="true">🏆</span><div><h3>Challenge Yourself · Live</h3><p>Mixed-level quiz competition, just as before.</p></div></div><button class="btn btn-ghost btn-wide" data-act="create" data-game="${game}" data-play-mode="challenge">Host quiz challenge →</button></div></div></section></div>`;
}
function renderChallengeIntro(){const g=games[state.game];app.innerHTML=`<div class="screen"><button class="backlink" data-act="game" data-game="${state.game}">← Choose how to play</button><section class="panel"><div class="panel-header"><div><span class="tiny">${safe(g.tag)}</span><h2>${safe(g.title)}</h2></div><span style="font-size:39px">${g.theme}</span></div><div class="panel-body"><p class="intro-copy">${safe(welcomeGames[state.game].desc)} Choose your starting level and customize your game.</p>${state.game==='invest'?investToggle():`<h3 class="compact-title">Your level</h3>${levelPicker(state.soloLevel)}`}${settingsIntro()}<div class="guided-setup"><label for="solo-count">Number of questions (5–30)<select id="solo-count" data-setting="solo-count">${SOLO_COUNTS.map(n=>`<option value="${n}" ${n===state.soloCount?'selected':''}>${n} questions</option>`).join('')}</select></label><label for="solo-minutes">Total time limit<select id="solo-minutes" data-setting="solo-minutes">${timeOptions(state.soloMinutes)}</select></label></div>${state.game==='invest'?'':checkboxSetting('solo-adaptive',state.soloAdaptive,'Adjust difficulty as I learn')}${reactionSetting()}<div class="button-row"><button class="btn btn-primary" data-act="solo" data-game="${state.game}">▶ Start ${state.game==='invest'?'':safe(LEVELS[state.soloLevel])+' '}solo</button></div></div></section></div>`}

/* The 40-event decks are grouped into eight short chapters. After the first
   five decisions, each chapter begins with a paycheck; its remaining events
   are shuffled using the journey's seed, so a replay is the same journey. */
const E=(kind,name,amount=0,extra=0)=>({kind,name,amount,extra});
// Calendar is hypothetical: a simplified issuer reports on the fifth and requires payment on the 27th.
const CREDIT_MONTHS=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug'];
const CREDIT_MONTH_NAMES=['January','February','March','April','May','June','July','August'];
const LEGACY_CREDIT_DECK=[
  E('creditWant','a new television',300),E('creditPay','extra card payment',100),E('creditNeed','groceries',100),E('payday','paycheck',225,100),E('creditWant','a phone upgrade',200),
  E('payday','paycheck',450,150),E('creditNeed','required bus pass',65),E('creditWant','designer sneakers',125),E('creditPay','extra card payment',110),E('creditNeed','unexpected tire replacement',150),
  E('payday','paycheck',420,125),E('creditWant','a game console',240),E('creditNeed','electric bill',90),E('creditPay','extra card payment',120),E('creditWant','a new watch',80),
  E('payday','paycheck',480,150),E('creditNeed','an essential car repair',190),E('creditWant','concert tickets',160),E('creditPay','extra card payment',175),E('recover','outstanding bills',100),
  E('payday','paycheck',460,150),E('creditWant','a premium headset',110),E('creditNeed','school supplies',75),E('creditWant','a new tablet',260),E('creditPay','extra card payment',150),
  E('payday','paycheck',500,175),E('creditNeed','home internet bill',85),E('creditWant','an unplanned weekend trip',220),E('creditPay','extra card payment',200),E('creditNeed','a broken work shoe replacement',85),
  E('payday','paycheck',440,125),E('creditWant','a luxury jacket',180),E('creditNeed','a plumbing repair',140),E('recover','outstanding bills',125),E('creditPay','extra card payment',125),
  E('payday','paycheck',520,200),E('creditWant','an expensive speaker',145),E('creditNeed','your monthly transport pass',95),E('creditPay','extra card payment',225),E('creditWant','an optional furniture upgrade',180)
 ];
function creditCalendarDeck(){
 const cases=[
  ['creditWant','a new television',300,250,225,100],
  ['creditNeed','groceries and a bus pass',145,175,360,125],
  ['creditWant','designer sneakers',180,300,390,125],
  ['creditNeed','a necessary car repair',380,200,420,125],
  ['creditWant','a phone upgrade',260,250,440,150],
  ['creditNeed','an essential utility bill',185,180,460,150],
  ['creditWant','a weekend getaway',340,350,480,150],
  ['creditNeed','an urgent household repair',425,250,520,175]
 ];
 return cases.flatMap(([kind,name,amount,reserve,pay,extra],i)=>{
  const month=i+1,dated=(event,day)=>({...event,creditMonth:month,creditDay:day,creditReserve:reserve});
  return [dated(E(kind,name,amount),1),dated(E('creditEarly','before closing'),4),dated(E('creditClose','statement closes'),5),dated(E('payday','paycheck',pay,extra),18),dated(E('creditDue','payment due'),27)];
 });
}
const GUIDED_DECKS={
 credit:creditCalendarDeck(),
 pause:[
  E('pauseWant','sneakers after a stressful day',40),E('pauseWant','a sale item you never planned to buy',30),E('pauseNeed','a required bus pass for work',20),E('payday','paycheck',120,25),E('pauseSave','future goals',20),
  E('payday','paycheck',250,50),E('pauseWant','a takeout delivery when dinner is ready',35),E('pauseWant','a flash-sale jacket',75),E('pauseNeed','basic groceries',60),E('pauseSave','a future trip',40),
  E('payday','paycheck',270,60),E('pauseWant','new headphones promoted online',80),E('pauseWant','an extra streaming bundle',28),E('pauseNeed','a necessary phone bill',45),E('pauseSave','an emergency cushion',50),
  E('payday','paycheck',240,40),E('pauseWant','a discounted kitchen gadget',55),E('pauseNeed','new work shoes you actually need',70),E('pauseWant','a premium dessert order',22),E('recover','outstanding bills',50),
  E('payday','paycheck',310,75),E('pauseWant','a limited-edition game',65),E('pauseWant','a clothing bundle because a friend bought one',95),E('pauseNeed','a household utility bill',75),E('pauseSave','a savings goal',50),
  E('payday','paycheck',280,50),E('pauseWant','a product bought just to qualify for free shipping',35),E('pauseNeed','a necessary school supply',30),E('pauseWant','an unnecessary phone case',25),E('pauseSave','future bills',55),
  E('payday','paycheck',260,60),E('pauseWant','a luxury candle advertised as a reward',42),E('pauseWant','an automatic bulk refill while you have enough',48),E('pauseNeed','a needed transit pass',65),E('recover','outstanding bills',60),
  E('payday','paycheck',320,80),E('pauseWant','a new water bottle even though yours works',38),E('pauseWant','a last-minute VIP upgrade',100),E('pauseNeed','household essentials',75),E('pauseSave','your next savings milestone',75)
 ],
 emergency:[
  E('emergencySave','your emergency fund',50),E('account','a place to keep emergency savings'),E('shock','a necessary car repair',120),E('payday','paycheck',200,60),E('planned','a regular annual bill',50),
  E('payday','paycheck',350,75),E('shock','a plumbing repair after a leak',150),E('emergencySave','next month’s reserve',55),E('planned','a regular internet bill',60),E('emergencyWant','an optional concert ticket',85),
  E('payday','paycheck',380,90),E('shock','a tire replacement needed for work',130),E('emergencySave','a larger cash cushion',80),E('planned','a planned transportation pass',65),E('emergencyWant','an unplanned new phone',180),
  E('payday','paycheck',340,75),E('shock','a broken essential appliance',175),E('emergencySave','rebuilding after the repair',70),E('recover','outstanding bills',100),E('planned','a recurring utility bill',70),
  E('payday','paycheck',400,100),E('shock','a small urgent home repair',145),E('emergencySave','your next safety-net milestone',90),E('planned','a scheduled household purchase',55),E('emergencyWant','a designer bag',160),
  E('payday','paycheck',370,85),E('shock','a necessary laptop repair for work',125),E('emergencySave','a reserve for unexpected costs',75),E('planned','a routine insurance bill',80),E('emergencyWant','an optional entertainment upgrade',95),
  E('payday','paycheck',410,100),E('shock','an urgent window repair',160),E('emergencySave','restoring your reserve',95),E('recover','outstanding bills',110),E('planned','a scheduled transport renewal',70),
  E('payday','paycheck',450,125),E('shock','an unexpected heating repair',200),E('emergencySave','your long-term cushion',100),E('planned','a known monthly bill',95),E('emergencyWant','a last-minute weekend getaway',175)
 ],
 budget:[
  E('planNeeds','rent, food and required bills',500),E('planWants','fun and optional purchases',300),E('planSavings','future goals',200),E('payday','paycheck',450,85),E('budgetBill','your required rent contribution',350),
  E('payday','paycheck',450,90),E('planNeeds','next essential bills',180),E('budgetWant','an optional shopping trip',100),E('budgetBill','the electric bill',100),E('planSavings','a savings goal',70),
  E('payday','paycheck',480,96),E('planWants','planned entertainment',120),E('budgetBill','required groceries',135),E('budgetWant','an unplanned phone accessory',55),E('planNeeds','a coming essential payment',110),
  E('payday','paycheck',500,100),E('budgetBill','an unexpected transport repair',155),E('planSavings','your emergency fund',80),E('budgetWant','concert tickets',120),E('recover','outstanding bills',100),
  E('payday','paycheck',460,92),E('planNeeds','the next rent contribution',210),E('budgetBill','the required utility bill',85),E('budgetWant','an unnecessary delivery',45),E('planWants','fun for the next weekend',100),
  E('payday','paycheck',520,104),E('planSavings','future expenses',95),E('budgetBill','essential replacement work shoes',80),E('budgetWant','a premium gadget',150),E('planNeeds','basic food and transport',160),
  E('payday','paycheck',490,98),E('budgetBill','a necessary household repair',145),E('planWants','a planned celebration',90),E('budgetWant','an unplanned upgrade',110),E('recover','outstanding bills',115),
  E('payday','paycheck',550,110),E('planNeeds','upcoming essentials',200),E('budgetBill','a required family grocery bill',130),E('budgetWant','a flash-sale bundle',130),E('planSavings','your next financial goal',120)
 ]
};
GUIDED_DECKS.invest=INV.deck;
const GUIDED_COUNTS=[5,10,15,20,25,30,35,40],GUIDED_TIMES=[0,5,10,15,20,30,45,60];
const SOLO_COUNTS=[5,10,15,20,25,30];
const GUIDED_START={
 credit:{cash:1000,savings:0,card:100,owed:0,needs:0,wants:0,limit:1000,target:0,place:''},
 pause:{cash:1000,savings:0,card:0,owed:0,needs:0,wants:0,limit:0,target:0,place:''},
 emergency:{cash:500,savings:200,card:0,owed:0,needs:0,wants:0,limit:0,target:500,place:''},
 budget:{cash:1000,savings:0,card:0,owed:0,needs:0,wants:0,limit:0,target:0,place:''},invest:INV.start
};
const GUIDED_HABIT={credit:'Pay on time, keep reported utilization low, and avoid interest when possible.',pause:'Pause before optional spending; handle essentials when needed.',emergency:'Build a separate, accessible reserve for surprises.',budget:'Give essential bills, savings and everyday spending a place in your plan.',invest:INV.phrases.action};
const GUIDED_TITLE={credit:'Watch your credit change',pause:'Pause before spending',emergency:'Build a safety net',budget:'Give your paycheck a plan',invest:'Grow your practice portfolio'};
const HABITS={
 credit:'Using credit responsibly',pause:'Pausing before optional purchases',bills:'Covering necessary expenses',payoff:'Reducing debt and unpaid bills',save:'Setting aside savings',protect:'Protecting an emergency fund',plan:'Planning where money goes',investResearch:INV.phrases.habit,investDiversify:INV.phrases.diversity,investGoals:INV.phrases.patience
};

const GUIDED_PROFILES={general:'Everyday life',young:'Young adults',work:'Working adults',family:'Parents & families'};
const PROFILE_SCENARIOS={
 young:{
  creditWant:['a new gaming monitor','a music festival ticket','an upgraded phone'],
  creditNeed:['required textbooks and supplies','a necessary laptop repair','your transit pass'],
  pauseWant:['a trending pair of shoes after a hard day','a late-night gaming purchase','a sale item promoted by an influencer'],
  pauseNeed:['your transportation pass','required school supplies','a necessary phone bill'],
  pauseSave:['a future move','your tuition reserve','a future training course'],
  emergencyWant:['a festival ticket','an optional phone upgrade','a new gaming accessory'],
  shock:['an urgent laptop repair','a broken phone needed for work','an unexpected medical copay'],
  planned:['a scheduled tuition payment','a regular phone bill','a monthly transit pass'],
  emergencySave:['a cushion for unexpected school costs','your first emergency reserve','your next rent cushion'],
  budgetWant:['a concert ticket','an optional gaming accessory','a trendy clothing purchase'],
  budgetBill:['your share of rent','required school supplies','a necessary transportation expense'],
  planNeeds:['rent and transport','upcoming school expenses','basic groceries and bills'],
  planWants:['a planned outing with friends','fun and hobbies','a planned entertainment purchase'],
  planSavings:['moving costs','future tuition','a future emergency cushion']
 },
 work:{
  creditWant:['an upgraded home office monitor','a weekend spa visit','a premium smartwatch'],
  creditNeed:['a necessary commute repair','required work shoes','an essential utility bill'],
  pauseWant:['a takeout order after a stressful shift','an unplanned office gadget','a premium coffee subscription'],
  pauseNeed:['a required commuter pass','replacement work clothes you need','a basic grocery bill'],
  pauseSave:['a future vacation','a professional training course','your next financial goal'],
  emergencyWant:['an optional weekend trip','a luxury work bag','a premium entertainment package'],
  shock:['an urgent car repair for work','a necessary computer repair','an unexpected dental bill'],
  planned:['a scheduled insurance premium','a regular internet bill','a commuter pass renewal'],
  emergencySave:['your income interruption reserve','a cushion for unexpected travel costs','your next emergency milestone'],
  budgetWant:['an unplanned dinner out','a premium desk accessory','a weekend entertainment upgrade'],
  budgetBill:['your required housing payment','a necessary commute expense','your monthly utility bill'],
  planNeeds:['housing and commuting bills','upcoming insurance costs','basic expenses'],
  planWants:['a planned dinner out','a weekend outing','a planned hobby purchase'],
  planSavings:['future training costs','your next vacation goal','your emergency reserve']
 },
 family:{
  creditWant:['a new living room television','an optional family getaway','a premium tablet'],
  creditNeed:['family groceries','a necessary car repair','an essential childcare bill'],
  pauseWant:['a toy on sale that was not planned','a takeout order after a tiring day','an extra family streaming subscription'],
  pauseNeed:['needed diapers and supplies','basic family groceries','a necessary school item'],
  pauseSave:['a family savings goal','future back-to-school costs','a family emergency cushion'],
  emergencyWant:['an optional amusement park trip','a new entertainment system','a premium family photo package'],
  shock:['an urgent household appliance repair','an unexpected medical bill','a necessary plumbing repair'],
  planned:['a regular childcare bill','a scheduled school expense','a monthly family utility bill'],
  emergencySave:['your family safety net','a cushion for household emergencies','your next family reserve goal'],
  budgetWant:['an unplanned family restaurant meal','an optional toy bundle','a premium family outing'],
  budgetBill:['your housing payment','a required childcare bill','essential family groceries'],
  planNeeds:['family food and housing','school and childcare expenses','upcoming household bills'],
  planWants:['a planned family outing','family entertainment','a planned birthday celebration'],
  planSavings:['future family expenses','a school expense reserve','your family emergency fund']
 }
};
const PROFILE_KIND_FAMILY={creditWant:'wants',pauseWant:'wants',emergencyWant:'wants',budgetWant:'wants',creditNeed:'bills',pauseNeed:'bills',planned:'bills',budgetBill:'bills',shock:'shock',planNeeds:'plan',planWants:'plan',planSavings:'save',pauseSave:'save',emergencySave:'save',account:'account',payday:'payday',recover:'recover',creditEarly:'early',creditClose:'close',creditDue:'due',creditPay:'early'};
const GUIDED_SUPPORT={
 wants:['Look at the money available before spending.','Which choice keeps room for your other goals?'],
 bills:['Look at your available money and what you owe.','How can you cover the need while protecting your other bills?'],
 shock:['Your emergency money is there for unexpected needs.','How can you cover this surprise and plan to rebuild?'],
 plan:['Money in a bucket is still your money until you spend it.','Which plan leaves enough for your other priorities?'],
 save:['Moving money to savings keeps it yours.','How can you save while leaving enough for bills?'],
 account:['Think about access to money during an emergency.','Which account balances safety, access and separation?'],
 payday:['Your paycheck is new money. Think about bills first.','How can this paycheck support both today and the future?'],
 recover:['Check unpaid bills and available money.','Which step moves you forward without ignoring necessities?'],
 early:['Check your balance, closing date and upcoming bills.','How can you lower reported credit use without risking essential bills?'],
 close:['The statement records the balance on closing day.','How will you plan for the due date now that the balance has been reported?'],
 due:['Look at the minimum still due and the statement balance.','How can you protect your payment history while covering essentials?']
};
function profileEvent(s,event){
 const choices=PROFILE_SCENARIOS[s.profile]?.[event.kind];
 if(!choices)return event;
 const number=s.deck.slice(0,s.index).filter(e=>e.kind===event.kind).length;
 return {...event,name:choices[number%choices.length]};
}
// Levels change only between decisions; retry always uses the same set of choices.
function nextAdaptive(level,history,successKey){
 const recent=history.slice(-2).map(h=>h[successKey]);
 if(history.length%2===0&&recent.length===2&&recent.every(Boolean))return Math.min(2,level+1);
 if(history.length%2===0&&recent.length===2&&recent.every(v=>v===false))return Math.max(0,level-1);
 return level;
}
function soloGuidedScene(s,model){
 const event=profileEvent(s,s.deck[s.index]),scene=guidedScene(s.game,event,model);
 scene.review=recentGuidedReview(s,event);
 if(scene.review&&scene.hint)scene.hint='Try the skill again in this new situation. '+scene.hint;
 if(!s.adaptive)return scene;
 const family=PROFILE_KIND_FAMILY[event.kind],support=GUIDED_SUPPORT[family];
 // Keep all calendar actions. Never hide a payment or other meaningful option.
 // First steps supply a short account cue; the next stage removes the cue.
 // The independent stage asks a trade-off question with the same financial model.
 if(s.stage===0&&support)return {...scene,nudge:support[0]};
 if(s.stage===2&&support)return {...scene,question:support[1]};
 return scene;
}
function settingsIntro(){return '<div class="settings-heading"><strong>⚙ Customize your game</strong><small>Change both before you start.</small></div>'}
function timeOptions(current){return GUIDED_TIMES.map(n=>'<option value="'+n+'" '+(current===n?'selected':'')+'>'+(n?n+' minutes':'No time limit')+'</option>').join('')}
function checkboxSetting(id,checked,label){return '<label class="adaptive-setting"><input type="checkbox" data-setting="'+id+'" '+(checked?'checked':'')+'><span>'+label+'</span></label>'}

// Randomize scenarios without changing the educational sequence of the accounts.
// A credit cycle is always purchase, before-close payment, statement close,
// payday, due date. Shuffle complete cycles, then assign sequential month numbers.
function guidedDeckIds(game,seed,avoid=-1){
 const deck=GUIDED_DECKS[game];let x=seed>>>0;
 const rnd=()=>{x=(Math.imul(x,1664525)+1013904223)>>>0;return x/4294967296};
 const mix=items=>{const a=items.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(rnd()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
 // Avoid the same opening scenario even with personalized wording, where
 // distinct original events of the same type and dollar amount could look alike.
 const repeated=id=>id===avoid||(deck[avoid]&&deck[id].kind===deck[avoid].kind&&deck[id].amount===deck[avoid].amount);
 const preventRepeat=(a,idOf=value=>value)=>{
  if(a.length>1&&repeated(idOf(a[0]))){const alternatives=a.map((v,i)=>i).filter(i=>!repeated(idOf(a[i])));if(alternatives.length){const j=alternatives[Math.floor(rnd()*alternatives.length)];[a[0],a[j]]=[a[j],a[0]]}}return a;
 };
 if(game==='invest'){const ids=mix(Array.from({length:deck.length},(_,i)=>i));if(ids[0]===avoid)[ids[0],ids[1]]=[ids[1],ids[0]];return ids}
 if(game==='credit'){
  const groups=preventRepeat(mix(Array.from({length:deck.length/5},(_,i)=>i)),i=>i*5);
  return groups.flatMap(i=>Array.from({length:5},(_,j)=>i*5+j));
 }
 // Each chapter keeps its original mixture of paychecks, bills and habits.
 // Draw matching scenarios from the whole bank without replacement.
 // Budget retains the first 3 allocations of the $1,000 starting paycheck.
 const locked=game==='budget'?3:0,pools={};
 for(let id=locked;id<deck.length;id++)(pools[deck[id].kind]||=[]).push(id);
 for(const kind of Object.keys(pools))pools[kind]=mix(pools[kind]);
 const ids=[];
 for(let i=0;i<deck.length;i++)ids.push(i<locked?i:pools[deck[i].kind].pop());
 if(game==='budget')ids.splice(0,3,...preventRepeat(mix(ids.slice(0,3))));
 else ids.splice(0,5,...preventRepeat(mix(ids.slice(0,5))));
 for(let i=5;i<ids.length;i+=5)ids.splice(i+1,4,...mix(ids.slice(i+1,i+5)));
 return ids;
}
function guidedEventFromId(game,id,index,calendar=true){
 const deck=game==='credit'&&!calendar?LEGACY_CREDIT_DECK:GUIDED_DECKS[game],event=deck?.[id];
 if(!event)return undefined;
 return game==='credit'&&calendar?{...event,creditMonth:Math.floor(index/5)+1,sourceId:id}:event;
}
function guidedDeck(game,seed,avoid=-1){
 return guidedDeckIds(game,seed,avoid).map((id,i)=>guidedEventFromId(game,id,i));
}
function guidedNet(m){return m.cash+m.savings+m.needs+m.wants+(m.investGame?Number(m.investment||0):0)-m.card-m.owed}
function guidedAssets(m){return m.cash+m.savings+m.needs+m.wants+(m.investGame?Number(m.investment||0):0)}
function fundMove(m,from,to,n){const x=Math.max(0,Math.min(n,m[from]));return {model:{...m,[from]:m[from]-x,[to]:m[to]+x},amount:x}}
function fundFrom(m,fields,to,n){let model={...m},left=n;for(const k of fields){const r=fundMove(model,k,to,left);model=r.model;left-=r.amount}return {model,amount:n-left}}
function drawFunds(m,amount,fields){let left=amount;const model={...m};for(const k of fields){const n=Math.min(left,model[k]);model[k]-=n;left-=n}return {model,short:left,paid:amount-left}}
function requiredPayment(m,amount,fields,allowCard=false){
 const r=drawFunds(m,amount,fields);let left=r.short,card=0;
 if(allowCard){card=Math.min(left,Math.max(0,r.model.limit-r.model.card));r.model.card+=card;left-=card}
 r.model.owed+=left;return {...r,short:left,card};
}
function optionalBuy(m,amount,fields){
 if(fields.reduce((s,k)=>s+m[k],0)<amount)return {model:{...m},why:'There is not enough in the money available for this purchase. It was not made.'};
 return {model:drawFunds(m,amount,fields).model,why:'You spent '+money(amount)+'. That money is no longer available for other goals.'};
}
function cardCharge(m,amount){const available=m.limit-m.card;if(amount>available)return {model:{...m},why:'The purchase exceeds your available credit. It was not made.'};return {model:{...m,card:m.card+amount},why:'You borrowed '+money(amount)+' more. The card balance increased; that money still has to be repaid.'}}
function settleBalance(m,n,field){let amount=Math.min(n,m.cash,m[field]);return {model:{...m,cash:m.cash-amount,[field]:m[field]-amount},amount}}
const choice=(label,good,model,why,habit)=>({label,good,model,why,habit});
function guidedSceneBase(game,event,m){
 const {kind,name,amount:a,extra}=event;const price=money(a),skip=()=>({...m});
 const spendFields=game==='budget'?['wants','cash']:['cash'];
 const spend=()=>optionalBuy(m,a,spendFields);
 if(kind==='creditWant'){
  const c=cardCharge(m,a);
  return {prompt:'You are tempted by '+name+' for '+price+'. It is optional.',options:[choice('Wait and keep my current money',true,skip(),'You avoided adding '+price+' of optional debt. Available credit is not income.','credit'),choice('Charge '+price+' to my credit card',false,c.model,c.why,'credit')]};
 }
 if(kind==='creditNeed'){
  const cash=requiredPayment(m,a,['cash','savings'],true);
  const charge=requiredPayment(m,a,[],true);
  const goodCharge=m.cash<a&&charge.short===0;
  const extraCash=cash.short?' An unpaid '+money(cash.short)+' remains.':cash.card?' '+money(cash.card)+' had to go on the card.':' You covered the expense without new card debt.';
  return {prompt:'You need to pay '+price+' for '+name+'.',options:[choice('Use available money first',true,cash.model,'You covered what you could from cash or savings.'+extraCash,'bills'),choice('Use the credit card first',goodCharge,charge.model,charge.short?'Your card could not cover everything. '+money(charge.short)+' is still owed.':'You added '+money(charge.card)+' to the card balance. Borrowing for a need may be necessary, but plan repayment.','credit')]};
 }
 if(kind==='creditPay'){
  const r=settleBalance(m,a,'card'),can=r.amount>0;
  return {prompt:can?'After other planned expenses, you can pay up to '+money(r.amount)+' toward your card.':'There is no extra card payment to make from your available cash right now.',options:[
   choice(can?'Pay '+money(r.amount)+' toward my card':'Keep money available for the next bill',true,r.model,can?'Your debt fell by '+money(r.amount)+'. Because you paid back money already borrowed, your overall money position stayed the same.':'You have no extra payment to make right now.','payoff'),
   choice(can?'Keep the cash and skip this extra payment':'Set aside extra money for future bills',!can||m.cash<a,can?skip():fundMove(m,'cash','savings',Math.min(25,m.cash)).model,can?'Your balance stays the same. Keeping cash for essential bills may make sense; carrying debt may cost interest.':'Keeping a little money aside can help later.','payoff')]};
 }
 if(kind==='pauseWant'){
  const b=spend();return {prompt:'You see '+name+' for '+price+'. It is not essential.',options:[choice('Pause for two days and leave it for now',true,skip(),'You did not spend '+price+' on this purchase today. Waiting gives you time to decide.','pause'),choice('Buy it now for '+price,false,b.model,b.why,'pause')]};
 }
 if(kind==='pauseNeed'||kind==='planned'||kind==='budgetBill'){
  const fields=game==='budget'?['needs','cash','wants','savings']:['cash','savings'];
  const paid=requiredPayment(m,a,fields);
  if(kind==='planned'){
   const reserve=requiredPayment(m,a,['savings','cash']);
   return {prompt:'A predictable expense is due: '+name+' costs '+price+'.',options:[
    choice('Pay from everyday money first',true,paid.model,paid.short?'You paid what you could. '+money(paid.short)+' is still owed.':'You covered the planned expense. Keeping predictable bills separate can protect your reserve.','bills'),
    choice('Use emergency savings first',m.cash<a,reserve.model,'You used your emergency reserve for part or all of a predictable cost. '+(reserve.short?money(reserve.short)+' remains unpaid.':'Try to plan regular bills in advance when you can.'),'protect')]};
  }
  return {prompt:'An essential expense is due: '+name+' costs '+price+'.',options:[choice('Handle this necessary expense now',true,paid.model,paid.short?'You paid what you could. '+money(paid.short)+' remains unpaid; a real bill does not disappear.':'You covered an essential expense. That is healthy spending, not a mistake.','bills'),choice('Put the bill off',false,{...m,owed:m.owed+a},'You kept cash today, but now '+price+' is still owed. Your overall money position reflects the unpaid bill.','bills')]};
 }
 if(kind==='pauseSave'||kind==='emergencySave'||kind==='planSavings'){
  const r=kind==='planSavings'?fundFrom(m,['cash','wants'],'savings',a):fundMove(m,'cash','savings',a);
  const b=optionalBuy(m,a,spendFields);
  return {prompt:(kind==='planSavings'&&a===200?'Try to set aside $200 of your starting paycheck for savings and future goals.':'You want to set aside '+price+' for '+name+'.'),options:[choice(r.amount?'Move '+money(r.amount)+' into savings':'Wait for money to become available',true,r.model,r.amount?'You moved available money into savings. Your total money did not shrink; your future goal is better protected.':'There is no available cash to move right now. Keep your goal for the next paycheck.','save'),choice('Use '+price+' for an optional purchase',false,b.model,b.why,'save')]};
 }
 if(kind==='account'){
  return {prompt:'You have money reserved for emergencies. You want to keep it safe and easy to reach.',options:[choice('Separate, insured and accessible savings',true,{...m,place:'Separate savings'},'An accessible, insured savings account can help keep emergency money apart from everyday spending. A high-yield savings account may earn interest.','protect'),choice('Mix it with everyday spending money',false,{...m,place:'Mixed with spending money'},'Mixing the money makes accidental spending easier. A separate reserve can help you protect it.','protect')]};
 }
 if(kind==='shock'){
  const paid=requiredPayment(m,a,['savings','cash']);const saveSpent=m.savings-paid.model.savings;
  return {prompt:'Life happens: '+name+' costs '+price+'. It is an unexpected necessary expense.',options:[choice('Use my emergency money first',true,paid.model,(saveSpent?'Your reserve covered '+money(saveSpent)+'. ':'Your reserve is empty. ')+(paid.short?money(paid.short)+' remains owed; you can rebuild when more money comes in.':'You used the safety net for its purpose. Rebuild it over time.'),'protect'),choice('Keep savings untouched and owe the repair bill',false,{...m,owed:m.owed+a},'Your savings did not fall yet, but '+price+' is still owed. A reserve is there to help with necessary surprises.','protect')]};
 }
 if(kind==='emergencyWant'){
  const b=optionalBuy(m,a,['cash']);
  return {prompt:'You see '+name+' for '+price+'. It is optional.',options:[choice('Keep my emergency money protected',true,skip(),'You did not need to use your safety net for an optional purchase.','protect'),choice('Buy it from everyday cash',m.cash>=a&&m.savings>=m.target,b.model,b.why+' Your emergency fund stays separate.','protect')]};
 }
 if(kind==='planNeeds'||kind==='planWants'){
  const field=kind==='planNeeds'?'needs':'wants',sources=kind==='planNeeds'?['cash','wants']:['cash'],r=fundFrom(m,sources,field,a),lower=fundFrom(m,sources,field,Math.floor(a/2));
  return {prompt:(kind==='planNeeds'&&a===500?'Of your $1,000 starting paycheck, plan $500 for needs.':kind==='planWants'&&a===300?'Try $300 of your starting paycheck for wants.':'Plan '+price+' for '+name+'.'),options:[choice(r.amount?'Set aside '+money(r.amount)+' now':'Keep my existing plan for now',true,r.model,r.amount?'You assigned money to '+field+'. It is still your money until you spend it.':'No available cash is left to assign. Review your existing buckets or wait for the next paycheck.','plan'),choice(r.amount===lower.amount?'Review the plan at the next paycheck':'Set aside only '+money(lower.amount)+' for now',field==='wants'||r.amount===lower.amount,r.amount===lower.amount?skip():lower.model,r.amount===lower.amount?'Keep the plan flexible until you have money available.':field==='needs'?'You planned less for essentials. Check whether your required bills will be fully covered.':'A smaller wants bucket leaves money available for other goals.','plan')]};
 }
 if(kind==='budgetWant'){
  const b=optionalBuy(m,a,['wants','cash']),within=m.wants>=a;
  return {prompt:'You want '+name+' for '+price+'. Your wants bucket has '+money(m.wants)+'.',options:[choice('Keep the money for later',true,skip(),'You kept room in the budget for other priorities.','plan'),choice('Buy it using available wants or unassigned money',within,b.model,within?'You paid from money already planned for wants. Optional spending can fit a healthy budget.':b.why+' Check essentials and savings before using unassigned money.','plan')]};
 }
 if(kind==='payday'){
  const incoming={...m,cash:m.cash+a};let helpful={...incoming},n=0,habit='save',label='',why='';
  if(m.owed>0){let r=settleBalance(incoming,Math.max(extra,100),'owed');helpful=r.model;n=r.amount;label='Put '+money(n)+' toward unpaid bills';why='You received '+price+' and reduced unpaid bills by '+money(n)+'.';habit='payoff'}
  else if(game==='credit'&&m.card>0){let r=settleBalance(incoming,extra,'card');helpful=r.model;n=r.amount;label='Put '+money(n)+' toward my card';why='You received '+price+' and reduced card debt by '+money(n)+'.';habit='payoff'}
  else if(game==='budget'){let r=fundMove(incoming,'cash','needs',extra);helpful=r.model;n=r.amount;label='Set aside '+money(n)+' for essentials';why='The paycheck added '+price+'. You gave part of it a job before spending.';habit='plan'}
  else {let r=fundMove(incoming,'cash','savings',extra);helpful=r.model;n=r.amount;label='Save '+money(n)+' from this paycheck';why='The paycheck added '+price+'. You set aside money before spending.'}
  const b=optionalBuy(incoming,extra,['cash']);
  return {prompt:'Payday! You receive '+price+' after tax.',options:[choice(label,true,helpful,why,habit),choice('Spend '+money(extra)+' on an unplanned treat',false,b.model,'You received '+price+' and spent '+money(extra)+' on something optional. Check whether bills and goals are covered first.',habit)]};
 }
 if(kind==='recover'){
  const r=settleBalance(m,a,'owed'),s=fundMove(m,'cash','savings',a);
  return {prompt:m.owed?'You still owe '+money(m.owed)+' on unpaid bills. You have a chance to catch up.':'You have no unpaid bills. You can build a little more savings.',options:[choice(m.owed?(r.amount?'Pay '+money(r.amount)+' toward what I owe':'Make a plan to catch up at payday'):(s.amount?'Move '+money(s.amount)+' into savings':'Wait for my next paycheck'),true,m.owed?r.model:s.model,m.owed?'You reduced the unpaid amount by '+money(r.amount)+'. A repayment does not reduce your overall money position twice.':'You preserved the money for future needs.','payoff'),choice('Leave the money available for now',!m.owed,skip(),m.owed?'The amount owed is still there. Keeping cash for necessities may help, but make a plan to catch up.':'You kept your cash available. Choose a goal when you are ready.','payoff')]};
 }
 throw Error('Unknown guided event: '+kind);
}

// Each event has a scenario, a direct question, and 3–4 distinct actions.
// Existing choices retain their ledger effects and grading.
const GUIDED_QUESTIONS={
 creditWant:'What will you do about this purchase?',creditNeed:'How will you pay for this need?',creditPay:'What will you do about your credit card?',
 pauseWant:'What will you do before spending?',pauseNeed:'How will you handle this necessary expense?',pauseSave:'What will you do with your available money?',
 emergencySave:'How will you work toward your savings goal?',account:'Where will you keep your emergency money?',shock:'How will you cover this surprise expense?',
 planned:'How will you pay this planned bill?',emergencyWant:'What will you do about this optional purchase?',planNeeds:'How much will you set aside for needs?',
 planWants:'How much will you set aside for wants?',planSavings:'What will you do with money for future goals?',budgetBill:'How will you pay this bill?',
 budgetWant:'How will you handle this purchase?',payday:'What will you do with this paycheck?',recover:'What will you do to improve your money situation?'
};
const EVENT_LABELS={
 creditWant:['🛍','Spending choice','spend'],pauseWant:['🛍','Spending choice','spend'],emergencyWant:['🛍','Spending choice','spend'],budgetWant:['🛍','Spending choice','spend'],
 creditNeed:['🧾','Essential expense','bill'],pauseNeed:['🧾','Essential expense','bill'],planned:['🧾','Planned bill','bill'],budgetBill:['🧾','Essential expense','bill'],
 creditPay:['💳','Credit payment','plan'],recover:['↗','Getting back on track','plan'],pauseSave:['🌱','Savings opportunity','save'],emergencySave:['🌱','Savings opportunity','save'],planSavings:['🌱','Savings opportunity','save'],
 account:['🛡','Protect your savings','save'],shock:['⚠','Unexpected expense','bill'],payday:['💵','Payday','save'],planNeeds:['🗂','Budget planning','plan'],planWants:['🗂','Budget planning','plan']
};
// Calendar fields intentionally stay separate from the actual money ledger.
const CREDIT_CLOCK_START={creditCalendarActive:true,creditMonth:1,creditDay:1,creditStatementMonth:0,creditReported:-1,creditPreviousReported:-1,creditStatement:0,creditRemaining:0,creditMin:0,creditMinRemaining:0,creditDueRecorded:0,creditOnTime:0,creditCycles:0,creditStreak:0,creditFull:0,creditMissed:0,creditCarry:0,creditDueStatus:'not-issued',creditJoinedMonth:1};
function creditDate(month,day,long=false){return (long?CREDIT_MONTH_NAMES:CREDIT_MONTHS)[Math.max(0,Math.min(7,(month||1)-1))]+' '+day}
function creditUtil(balance,limit){return Math.round(balance/limit*1000)/10}
function creditTarget(m){return Math.floor(m.limit*.10)}
function creditTargetPayment(m){return Math.max(0,m.card-creditTarget(m))}
function prepareCreditEvent(model,event){
 if(!event?.creditMonth)return model;
 const m={...CREDIT_CLOCK_START,...model};
 if(!model.creditCalendarActive)m.creditJoinedMonth=event.creditMonth;
 m.creditCalendarActive=true;m.creditMonth=event.creditMonth;m.creditDay=event.creditDay;
 // A snapshot is taken exactly once on closing day. For a late arrival after closing,
 // the player's starting balance becomes that month's illustrative opening statement.
 if(event.creditDay>=5&&m.creditStatementMonth!==event.creditMonth){
  m.creditStatementMonth=event.creditMonth;
  m.creditPreviousReported=m.creditReported;m.creditReported=m.card;m.creditStatement=m.card;m.creditRemaining=m.card;
  m.creditMin=Math.min(m.card,Math.max(25,Math.ceil(m.card*.03)));
  m.creditMinRemaining=m.creditMin;m.creditDueStatus=m.card>0?'pending':'no-bill';
 }
 return m;
}
function creditUpdateOutcome(before,event,outcome){
 if(!event?.creditMonth)return outcome;
 const m={...before,...outcome.model};
 const payment=Math.max(0,before.card-m.card);
 if(payment>0){
  // In this simple simulator all payments are credited toward the remaining statement first.
  m.creditRemaining=Math.max(0,before.creditRemaining-payment);
  m.creditMinRemaining=Math.max(0,before.creditMinRemaining-payment);
 }
 let why=outcome.why;
 if(payment>0&&event.creditDay>5&&m.creditStatementMonth===event.creditMonth&&m.creditReported>=0)why+=' The last reported balance remains '+money(m.creditReported)+' until the next reporting date.';
 if(event.kind==='creditDue'&&m.creditDueRecorded!==event.creditMonth){
  m.creditDueRecorded=event.creditMonth;
  if(m.creditStatement>0){
   m.creditCycles++;
   if(m.creditMinRemaining===0){
    m.creditOnTime++;m.creditStreak++;
    if(m.creditRemaining===0){m.creditFull++;m.creditDueStatus='full';why+=' Your statement was paid in full on time.'}
    else {m.creditCarry++;m.creditDueStatus='minimum';why+=' You met the minimum on time. The remaining statement balance may cost interest.'}
   }else {
    m.creditMissed++;m.creditStreak=0;m.creditCarry++;m.creditDueStatus='missed';
    why+=' The minimum was not met by the deadline. Late fees and interest may apply.';
   }
  }else {m.creditDueStatus='no-bill';why+=' No statement payment was required this month.'}
 }
 return {...outcome,model:m,why};
}
function creditCalendarChoices(event,model){
 const m=prepareCreditEvent(model,event),month=event.creditMonth,reserve=event.creditReserve||0;
 const close=creditDate(month,5),due=creditDate(month,27),target=creditTarget(m),need=creditTargetPayment(m);
 const options=[],used=new Set();
 const add=(label,good,model,why,habit='credit')=>{if(options.length<4)options.push(choice(label,good,model,why,habit))};
 const keep=()=>({...m});
 const pay=(amount,label,why,good=true)=>{
  const n=Math.min(Math.max(0,amount),m.cash,m.card);
  if(!n||used.has(n)||options.length>=4)return false;
  used.add(n);const r=settleBalance(m,n,'card');
  add(label(n),good,r.model,why(n),'payoff');return true;
 };
 const cashSafe=Math.max(0,m.cash-reserve),maxPay=Math.min(m.cash,m.card);
 let prompt='',question='';
 if(event.kind==='creditEarly'){
  prompt='Your statement closes '+close+'. You owe '+money(m.card)+'. Aim to keep '+money(reserve)+' available for upcoming essentials.';
  question='What payment, if any, will you make before your statement closes?';
  if(need>0)pay(need,n=>'Pay '+money(n)+(n>=need?' to reach 10%':' toward the 10% target'),n=>(n>=need?'You reduced your current balance to '+money(m.card-n)+' before closing day. If nothing changes, reported utilization will be 10% or lower.':'Your balance fell, but you still need '+money(need-n)+' to reach the target.')+(n>cashSafe?' This leaves less than your planned cushion for essential bills.':' You protected your planned cash cushion.'),Math.min(need,maxPay)<=cashSafe);
  pay(maxPay,n=>'Pay '+money(n)+(n===m.card?' to clear the card':' (as much as I can)'),n=>n<=cashSafe?'Your card balance fell, and you kept money for essentials.':'Your card balance fell, but you may have too little cash left for essential expenses.',maxPay<=cashSafe);
  pay(cashSafe,n=>'Pay '+money(n)+' and keep '+money(m.cash-n)+' for bills',n=>'You made progress while keeping a cash cushion. The 10% goal is not worth missing essential bills.',true);
  add('Wait and plan a payment by '+due,need===0||cashSafe===0,keep(),need===0?'Your current utilization is already at or below the practice target. Remember the due date.':'Waiting preserves cash, but the higher balance may be reported on '+close+'. A low target is helpful, not a reason to skip essentials.');
 }else if(event.kind==='creditClose'){
  prompt='Your statement closed today. The reported balance is '+money(m.creditReported)+' ('+creditUtil(m.creditReported,m.limit)+'%). The bill is due '+due+'.';
  question='How will you prepare to pay this statement?';
  if(m.creditRemaining>0)pay(m.creditRemaining,n=>'Pay '+money(n)+(n===m.creditRemaining?' to cover the statement now':' toward the statement now'),n=>'You reduced the statement amount still owed. Your reported balance stays the same until the next reporting date.'+(n>cashSafe?' Make sure there is enough cash left for essentials.':''),Math.min(m.creditRemaining,maxPay)<=cashSafe);
  if(m.creditMinRemaining>0)pay(m.creditMinRemaining,n=>'Pay '+money(n)+(n>=m.creditMinRemaining?' toward the required minimum':' as a partial payment'),n=>'You made a payment toward the bill. Paying only the minimum does not necessarily avoid interest.',Math.min(m.creditMinRemaining,maxPay)>=m.creditMinRemaining);
  add('Check my bill and plan to pay by '+due,true,keep(),'You have until '+due+' to meet your minimum, and ideally pay the full statement when possible. Today’s reported balance is already recorded.');
  if(options.length<4){const b=cardCharge(m,40);add('Charge another $40 for an optional purchase',false,b.model,b.why+' New charges do not change the statement that already closed. They increase the current balance.')}
 }else if(event.kind==='creditDue'){
  prompt='Payment is due today, '+due+'. Remaining statement balance: '+money(m.creditRemaining)+'. Minimum still due: '+money(m.creditMinRemaining)+'.';
  question='How will you handle today’s credit card payment?';
  if(m.creditRemaining>0)pay(m.creditRemaining,n=>'Pay '+money(n)+(n===m.creditRemaining?' (remaining statement)':' toward the statement'),n=>n===m.creditRemaining?'You covered the rest of the statement. With an applicable grace period, paying in full on time generally avoids purchase interest.':'You paid what was available. Check the remaining minimum and balance.',Math.min(m.creditRemaining,maxPay)>=m.creditMinRemaining);
  if(m.creditMinRemaining>0)pay(m.creditMinRemaining,n=>'Pay '+money(n)+(n===m.creditMinRemaining?' (required minimum)':' toward the minimum'),n=>'Paying at least the minimum on time protects your payment record, but any remaining balance may incur interest.',Math.min(m.creditMinRemaining,maxPay)>=m.creditMinRemaining);
  if(m.savings>0&&m.creditRemaining>m.cash&&options.length<3){
   const n=Math.min(m.savings,m.creditRemaining-m.cash);
   const amount=Math.min(m.creditRemaining,m.cash+n);
   if(amount>0&&!used.has(amount)){used.add(amount);const transfer=fundMove(m,'savings','cash',n),r=settleBalance(transfer.model,amount,'card');add('Use available cash and '+money(n)+' from savings',amount>=m.creditMinRemaining,r.model,'You used savings to help cover your bill. Rebuild your savings when you can.','payoff')}
  }
  if(m.creditRemaining===0&&m.card>0)pay(maxPay,n=>'Pay '+money(n)+' toward newer charges',n=>'Your last statement was already paid. Reducing newer charges can help the next reported balance.',true);
  add(m.creditMinRemaining?'Keep the cash and miss the minimum':'Keep cash; required payment already covered',m.creditMinRemaining===0,keep(),m.creditMinRemaining?'The required amount is still unpaid. If you cannot pay, ask your issuer about assistance before the deadline.':'No further minimum payment is required today. If a statement balance remains, interest may apply.');
 }
 // Meaningful non-payment choices for low cash or already-paid accounts.
 if(options.length<3){
  const r=fundMove(m,'cash','savings',Math.min(25,m.cash));
  if(r.amount>0)add('Set aside '+money(r.amount)+' for future bills',event.kind!=='creditDue'||m.creditMinRemaining===0,r.model,'You moved money into savings, not toward your credit card. A savings transfer does not satisfy a card payment.','save');
  else add('Review my next paycheck and contact the issuer if needed',event.kind!=='creditDue'||m.creditMinRemaining===0,keep(),'A plan helps when cash is limited, but contacting the issuer alone does not make a payment.');
 }
 if(options.length<3){
  const b=cardCharge(m,25);add('Put a $25 optional purchase on the card',false,b.model,b.why+' Protect your existing payment plan first.');
 }
 return {prompt,question,options:options.map(o=>creditUpdateOutcome(m,event,o))};
}
function guidedSceneOriginal(game,event,m){
 if(game==='credit'&&event.creditMonth){
  m=prepareCreditEvent(m,event);
  if(['creditEarly','creditClose','creditDue'].includes(event.kind))return creditCalendarChoices(event,m);
 }
 const scene=guidedSceneBase(game,event,m),{kind,amount:a,extra}=event;
 const add=(label,good,model,why,habit)=>scene.options.push(choice(label,good,model,why,habit));
 const keep=()=>({...m});
 const saveSome=(n=Math.floor(a/2),sources=['cash'])=>fundFrom(m,sources,'savings',n);
 const partialBill=(fields,allowCard=false)=>{
  // Spend at most half the bill from available funds; the rest remains a liability.
  const r=drawFunds(m,Math.floor(a/2),fields);
  let left=a-r.paid,card=0;
  if(allowCard){card=Math.min(left,Math.max(0,r.model.limit-r.model.card));r.model.card+=card;left-=card}
  r.model.owed+=left;return {model:r.model,paid:r.paid,short:left,card};
 };
 if(kind==='creditWant'){
  const b=optionalBuy(m,a,['cash']);
  add('Pay cash instead of using credit',m.cash>=a,b.model,b.why+' You did not add card debt. Check that essential bills are covered.','credit');
  const r=saveSome();if(r.amount>0)add('Wait and set aside '+money(r.amount)+' for later',true,r.model,'You saved part of the purchase price without borrowing.','save');
 }else if(kind==='creditNeed'){
  const r=partialBill(['cash','savings'],false);
  add(r.paid?'Pay '+money(r.paid)+' now and arrange the rest':'Ask about a payment plan',false,r.model,'You paid '+money(r.paid)+' from available money. '+money(r.short)+' remains owed. Arrange the remaining payment.','bills');
 }else if(kind==='creditPay'){
  const n=Math.min(a,m.cash,m.card),r=settleBalance(m,Math.max(1,Math.floor(n/2)),'card');
  if(r.amount>0&&r.amount<n)add('Make a smaller '+money(r.amount)+' extra payment',true,r.model,'You lowered your balance and kept some cash for other bills.','payoff');
  else add('Check my due date and plan my next payment',true,keep(),'Knowing when payment is due helps you avoid missed payments. Your balance has not changed yet.','credit');
 }else if(kind==='pauseWant'){
  const r=saveSome();
  add(r.amount?'Wait and save '+money(r.amount)+' instead':'Check whether I already own something similar',true,r.model,r.amount?'You kept the purchase on hold and moved money toward future goals.':'You avoided an impulse purchase by considering what you already have.','pause');
 }else if(['pauseNeed','planned','budgetBill'].includes(kind)){
  const r=partialBill(game==='budget'?['needs','cash','wants','savings']:['cash','savings']);
  add(r.paid?'Pay '+money(r.paid)+' now and arrange the rest':'Contact the bill provider about a payment plan',false,r.model,(r.paid?'You paid '+money(r.paid)+'. ':'You have not paid this bill yet. ')+money(r.short)+' is still owed. Make sure the remaining payment is arranged.','bills');
 }else if(['pauseSave','emergencySave','planSavings'].includes(kind)){
  const sources=kind==='planSavings'?['cash','wants']:['cash'],r=saveSome(Math.floor(a/2),sources),full=Math.min(a,sources.reduce((n,k)=>n+m[k],0));
  if(r.amount&&r.amount<full)add('Start smaller: save '+money(r.amount),true,r.model,'Small contributions still build a savings habit.','save');
  else add('Set a reminder to save at the next payday',true,keep(),'A reminder creates a plan, but nothing has been saved on this decision.','save');
 }else if(kind==='account'){
  add('Keep it in a separate insured checking account',true,{...m,place:'Separate checking'},'It can stay separate and accessible there, though it may earn less interest than savings.','protect');
 }else if(kind==='shock'){
  const r=requiredPayment(m,a,['cash','savings']);
  add('Use everyday cash first, then my emergency fund',true,r.model,'You used available cash before reaching into savings. '+(r.short?money(r.short)+' is still owed.':'The unexpected expense is covered.'),'protect');
 }else if(kind==='emergencyWant'){
  const r=saveSome();
  add(r.amount?'Wait and save '+money(r.amount)+' for emergencies':'Wait until I can budget for it',true,r.model,'Waiting protects your reserve and makes room for future priorities.','protect');
 }else if(kind==='planNeeds'||kind==='planWants'){
  const field=kind==='planNeeds'?'needs':'wants',sources=field==='needs'?['cash','wants']:['cash'];
  const full=scene.options[0].model[field]-m[field],half=scene.options[1].model[field]-m[field];
  const r=fundFrom(m,sources,field,Math.floor(a*.75));
  if(r.amount>half&&r.amount<full)add('Set aside '+money(r.amount)+' and review later',field==='wants',r.model,field==='needs'?'You reserved some essential money. Check that your full bills will be covered.':'You kept some money available for other priorities.','plan');
  else {
   const r=saveSome(Math.min(25,m.cash));
   add(r.amount?'Set aside '+money(r.amount)+' for savings before assigning more':'Review upcoming bills before moving money',field==='wants'||!r.amount,r.model,r.amount?'Savings increased. Check that essential bills are protected first.':'Reviewing upcoming bills helps you adjust your budget.','plan');
  }
 }else if(kind==='budgetWant'){
  const r=saveSome(Math.floor(a/2),['wants','cash']);
  add(r.amount?'Wait and move '+money(r.amount)+' into savings':'Wait and compare prices',true,r.model,'You postponed optional spending to protect your plan.','save');
 }else if(kind==='payday'){
  const incoming={...m,cash:m.cash+a};
  add('Keep the paycheck available for upcoming bills',true,incoming,'You received '+money(a)+' and held it for upcoming expenses. Make a plan before spending.','plan');
  if(scene.options[0].habit!=='save'){
   const r=fundMove(incoming,'cash','savings',extra);
   if(r.amount)add('Move '+money(r.amount)+' into savings',true,r.model,'Your paycheck arrived and you reserved some money for the future. Remember to cover bills and payments too.','save');
  }
 }else if(kind==='recover'){
  const n=m.owed?Math.min(a,m.cash,m.owed):Math.min(a,m.cash);
  if(n>1){
   const r=m.owed?settleBalance(m,Math.floor(n/2),'owed'):saveSome(Math.floor(n/2));
   add('Start with '+money(r.amount)+(m.owed?' toward unpaid bills':' in savings'),true,r.model,'A smaller step still moves you toward your goal.','payoff');
  }else add('Write down a goal for the next payday',true,keep(),'A plan helps you decide what to prioritize when more money arrives.','plan');
 }
 return {...scene,question:GUIDED_QUESTIONS[kind],options:event.creditMonth?scene.options.map(o=>creditUpdateOutcome(m,event,o)):scene.options};
}
// A 2-point helpful move, 1-point reasonable trade-off, or a 0-point learning moment.
// Financial hardship itself is never scored. Only the modeled action is evaluated.
function decisionQuality(o){return Number.isInteger(o?.quality)?o.quality:o?.good?2:0}
function guidedTopic(event){if(event?.kind==='invest')return 'invest-'+event.group;return PROFILE_KIND_FAMILY[event?.kind]||'plan'}
function guidedScene(game,event,m){
 if(game==='invest')return INV.scene(event,m);
 m=prepareCreditEvent(m,event);
 const scene=guidedSceneOriginal(game,event,m),{kind,amount:a,extra}=event;
 const available=m.cash+m.savings+m.needs+m.wants;
 let context='';
 if(m.owed>0&&kind!=='recover')context='Still owed from earlier decisions: '+money(m.owed)+'.';
 else if(game==='credit'&&m.creditDueStatus==='missed'&&['creditNeed','creditWant'].includes(kind))context='An earlier minimum payment was missed. Review the debt before adding more. ';
 else if(kind==='shock'&&m.savings<m.target)context='Your emergency reserve is below your goal.';
 else if(kind==='payday'&&game==='credit'&&m.creditRemaining>0)context='Your earlier card purchases still need to be repaid.';
 else if(kind==='budgetBill'&&m.needs<a)context='Your needs bucket cannot cover the whole bill on its own.';
 else if(kind==='emergencySave'&&m.savings<m.target)context='This is a chance to build or restore your reserve.';
 const support=GUIDED_SUPPORT[guidedTopic(event)];
 scene.context=context;scene.hint=support?.[0]||'Consider the money available and your other responsibilities.';
 // Add a real delayed purchase, not just "never buy." This is a two-day
 // simulated wait within the scenario, not a change to the room timer.
 if(kind==='pauseWant'&&scene.options.length<4){
  const can=m.cash>=a&&m.owed===0;
  const paid=can?optionalBuy(m,a,['cash']):null;
  scene.options.push({...choice(can?'Wait 48 hours, then buy after reviewing my plan':'Wait 48 hours and revisit when bills are covered',true,can?paid.model:{...m},can?'You waited, reviewed your plan and chose to spend. '+paid.why+' A pause helps you buy intentionally; make sure upcoming essentials are covered.':'You delayed the purchase because other obligations need attention.','pause'),quality:2});
 }
 if(kind==='shock'&&scene.options.length<4&&available<a&&available>0){
  const paid=requiredPayment(m,Math.min(a,Math.max(1,Math.floor(available/2))),['cash','savings']);
  const remainder=a-paid.paid;paid.model.owed=m.owed+remainder;
  scene.options.push({...choice('Pay '+money(paid.paid)+' and arrange the remaining bill',false,paid.model,'You paid '+money(paid.paid)+' and kept some money for other needs. '+money(remainder)+' remains owed. Confirm the arrangement with the provider.','bills'),quality:1});
 }
 if(kind==='payday'&&m.owed>0&&scene.options.length===4){
  // A split recovery plan replaces the generic savings-only fourth option.
  const incoming={...m,cash:m.cash+a},debt=settleBalance(incoming,Math.min(m.owed,Math.max(1,Math.floor(extra/2))),'owed');
  const save=fundMove(debt.model,'cash','savings',Math.max(0,extra-debt.amount));
  if(debt.amount>0&&save.amount>0)scene.options[3]={...choice('Pay '+money(debt.amount)+' toward bills and save '+money(save.amount),true,save.model,'You reduced outstanding bills and kept building savings. '+money(save.model.owed)+' remains owed. Check the next due date.','payoff'),quality:save.model.owed>0?1:2};
 }
 scene.options=scene.options.map(o=>{
  let q=decisionQuality(o);
  if(!o.good&&q===0){
   // A partial payment that helps when full payment is not feasible.
   if(['creditNeed','pauseNeed','planned','budgetBill'].includes(kind)&&o.model.owed>m.owed&&o.model.owed-m.owed<a&&available<a)q=1;
   if(['creditEarly','creditDue','creditClose'].includes(kind)&&o.model.card<m.card)q=1;
   if(['planNeeds','planWants'].includes(kind)&&o.model.needs+o.model.wants>m.needs+m.wants)q=1;
  }
  // Using cash for an optional credit purchase may leave essentials exposed.
  if(kind==='creditWant'&&o.model.cash<m.cash&&event.creditReserve&&o.model.cash<event.creditReserve)q=1;
  return {...o,quality:q,good:q===2};
 });
 return scene;
}
function recentGuidedReview(s,event){
 const topic=guidedTopic(event),prior=s.history.slice(1,-(s.result?1:0)||undefined).filter(h=>h.topic===topic);
 return prior.length>0&&decisionQuality(prior.at(-1))<2;
}
function guidedEventBadge(event,includeDate=true){
 const [icon,label,color]=({invest:['📈','Investment opportunity','plan'],creditEarly:['📆','Before statement closes','plan'],creditClose:['📋','Statement closing day','plan'],creditDue:['⏰','Payment due today','bill']})[event.kind]||EVENT_LABELS[event.kind];
 return `<div class="sim-event sim-event-${color}"><span aria-hidden="true">${icon}</span> ${safe(label)}${includeDate&&event.creditMonth?' · '+creditDate(event.creditMonth,event.creditDay):''}</div>`;
}
function guidedMilestones(s,before,after){
 const seen=new Set(s.history.flatMap(h=>(h.milestones||[]).map(x=>x.id))),out=[];
 const cross=(id,condition,label)=>{if(condition&&!seen.has(id))out.push({id,label})};
 cross('card',before.card>0&&after.card===0,'Credit card paid off!');
 if(s.game==='credit'&&after.creditCalendarActive){cross('credit-report-target',after.creditDay===5&&after.creditReported>=0&&after.creditReported<=creditTarget(after)&&(after.creditPreviousReported<0||after.creditPreviousReported>creditTarget(after)),'Reported utilization at target!');cross('credit-streak3',before.creditStreak<3&&after.creditStreak>=3,'3 on-time payments in a row!');}
 cross('owed',before.owed>0&&after.owed===0,'Unpaid bills cleared!');
 if(s.game==='emergency')cross('target',before.savings<after.target&&after.savings>=after.target,'Emergency savings goal reached!');
 else for(const goal of [100,250,500,1000])cross('save'+goal,before.savings<goal&&after.savings>=goal,money(goal)+' saved!');
 cross('recovered',guidedNet(before)<s.start&&guidedNet(after)>=s.start,'Back to your starting money!');
 return out;
}
function guidedMilestoneHtml(result){
 return result.milestones?.length?`<div class="sim-milestones">${result.milestones.map(x=>`<span class="sim-milestone">🏅 ${safe(x.label)}</span>`).join('')}</div>`:'';
}
const GUIDED_CHECKPOINTS={
 credit:['Pay at least the required minimum by the payment due date.','The statement closing date and payment due date are different.','Aim for low reported utilization, but always protect essential bills and pay on time.'],
 pause:['A pause can help you tell a want from a need.','Necessary spending is part of a healthy plan.','Even small decisions can protect tomorrow’s money.'],
 emergency:['Emergency savings are for necessary surprises.','After an emergency, rebuild a little at a time.','Keep emergency money separate and easy to reach.'],
 budget:['Assigning money to a bucket does not spend it.','Cover essential bills before optional wants.','A budget is a guide you can adapt when life changes.'],invest:INV.checkpoints
};
function guidedCheckpoint(s){return (s.index+1)%5===0?GUIDED_CHECKPOINTS[s.game][(Math.floor((s.index+1)/5)-1)%3]:''}
const journeyBestKey='wealthbuilding-journey-bests-v15';
let journeyBests={};
try{journeyBests=JSON.parse(localStorage.getItem(journeyBestKey)||'{}')||{}}catch{}
function recordJourneyBest(s){
 if(s.history.length-1!==s.count)return;
 // Compare only the same game, event sequence, decision count, and time limit.
 const key=[s.game==='credit'?'credit-calendar-v23':s.game+'-v23',s.count,s.minutes,...(s.profile==='general'&&!s.adaptive?[]:[s.profile||'general',s.adaptive?'adaptive':'steady']),...s.deck.map(e=>e.sourceId??GUIDED_DECKS[s.game].indexOf(e))].join(':');
 const n=guidedNet(s.model),prior=Object.hasOwn(journeyBests,key)&&Number.isFinite(journeyBests[key])?journeyBests[key]:null;
 s.previousBest=prior;s.personalBest=prior===null||n>prior;
 if(s.personalBest){journeyBests[key]=n;const entries=Object.entries(journeyBests).slice(-100);journeyBests=Object.fromEntries(entries);try{localStorage.setItem(journeyBestKey,JSON.stringify(journeyBests))}catch{}}
}
function journeyBestText(s){
 if(s.history.length-1!==s.count)return '';
 if(s.previousBest==null)return 'First completed run of this journey on this device. Replay to compare your results.';
 const n=guidedNet(s.model);
 return (s.personalBest?'New personal best! ':n===s.previousBest?'Matched your personal best! ':'')+'Previous best: '+simMoney(s.previousBest)+'. This run: '+simMoney(n)+'.';
}

function guidanceRoute(game){return state.assignedGame?assignmentQuery(state.assignedGame):state.playerOnly?'?play=solo&game='+encodeURIComponent(game):'?game='+encodeURIComponent(game)}
function guidedSetup(){
 if(state.game==='invest')return settingsIntro()+`<div class="guided-setup"><label for="guided-count">Questions / decisions (5–40)<select id="guided-count" data-setting="guided-count">${GUIDED_COUNTS.map(n=>`<option value="${n}" ${state.guidedCount===n?'selected':''}>${n} decisions</option>`).join('')}</select></label><label for="guided-minutes">Total time limit<select id="guided-minutes" data-setting="guided-minutes">${timeOptions(state.guidedMinutes)}</select></label></div>${investToggle()}${reactionSetting()}<p class="guided-foot settings-note">Start with $1,000: $700 in cash and $300 in a broad-market index ETF.</p><p class="guided-foot settings-note">${safe(INV.phrases.setup)}</p>`;
 return settingsIntro()+`<div class="guided-setup"><label for="guided-count">Questions / decisions (5–40)<select id="guided-count" data-setting="guided-count">${GUIDED_COUNTS.map(n=>`<option value="${n}" ${state.guidedCount===n?'selected':''}>${n} decisions</option>`).join('')}</select></label><label for="guided-minutes">Total time limit<select id="guided-minutes" data-setting="guided-minutes">${timeOptions(state.guidedMinutes)}</select></label><label class="profile-select" for="guided-profile">Choose your life situation<select id="guided-profile" data-setting="guided-profile">${Object.entries(GUIDED_PROFILES).map(([k,label])=>`<option value="${k}" ${state.guidedProfile===k?'selected':''}>${label}</option>`).join('')}</select></label></div>${checkboxSetting('guided-adaptive',state.guidedAdaptive,'Gentle guidance that adjusts as you learn')}${reactionSetting()}${state.game==='credit'?'<p class="guided-foot settings-note">Every five decisions represents one practice month.</p>':''}`;
}
function startGuided(game,replay=false){
 game=state.assignedGame||game;if(!Object.hasOwn(GUIDED_START,game))return;
 const last=state.guided,repeat=replay&&last?.game===game;
 const count=repeat?last.count:GUIDED_COUNTS.includes(state.guidedCount)?state.guidedCount:5;
 const minutes=repeat?last.minutes:GUIDED_TIMES.includes(state.guidedMinutes)?state.guidedMinutes:0;
 const seed=repeat?last.seed:(Math.floor(Math.random()*4294967296)>>>0);
 const profile=game==='invest'?'general':repeat?last.profile:state.guidedProfile,adaptive=game==='invest'?false:repeat?last.adaptive:state.guidedAdaptive;
 const deck=(repeat?last.deck.slice():guidedDeck(game,seed,lastOpener('guided-solo',game))).slice(0,count);
 if(!repeat)rememberOpener('guided-solo',game,deck[0].sourceId??GUIDED_DECKS[game].indexOf(deck[0]));
 const model=prepareCreditEvent({...GUIDED_START[game]},deck[0]),start=guidedNet(model);
 stopAllAudio();leaveRoom();state.mode='guided';state.game=game;
 state.guided={game,index:0,count,minutes,seed,deck,profile,adaptive,stage:0,model,start,result:null,before:null,animateFrom:null,history:[{value:start}],startedAt:Date.now(),deadline:minutes?Date.now()+minutes*60000:0,finished:false,expired:false};
 setRoute(guidanceRoute(game));render();scrollTop();focusGuided();
}
function guidedSeconds(s){return s.deadline?Math.max(0,Math.ceil((s.deadline-Date.now())/1000)):null}
function timeString(s){const n=guidedSeconds(s);return n===null?'Untimed':Math.floor(n/60)+':'+String(n%60).padStart(2,'0')}
function finishGuided(expired=false){
 const s=state.guided;if(state.mode!=='guided'||!s||s.finished)return;
 stopAllAudio();s.finished=true;s.expired=expired&&s.history.length-1<s.count;s.animateFrom=null;recordJourneyBest(s);
 render();scrollTop();focusGuided();
}
function guidedExpired(){
 const s=state.guided;if(state.mode!=='guided'||!s||s.finished)return true;
 if(s.deadline&&Date.now()>=s.deadline){finishGuided(true);return true}return false;
}
function tickGuided(){
 const s=state.guided;if(state.mode!=='guided'||!s||s.finished||!s.deadline)return;
 if(guidedExpired())return;
 const el=document.getElementById('guided-time');if(el&&el.textContent!==timeString(s))el.textContent=timeString(s);
}
const DELTA_LABELS={cash:'Spending money',savings:'Savings',card:'Card debt',owed:'Unpaid bills',needs:'Needs money',wants:'Wants money',investment:'Invested amount'};
function decisionChanges(before,after){
 return Object.keys(DELTA_LABELS).filter(k=>Number(after[k]||0)!==Number(before[k]||0)).map(k=>({label:k==='cash'&&before.investGame?'Cash available':DELTA_LABELS[k],delta:Number(after[k]||0)-Number(before[k]||0)}));
}
function compactChanges(before,after){
 const changes=decisionChanges(before,after);
 return `<div class="decision-changes"><span class="decision-change"><small>${before.investGame?'Portfolio gain/loss':'Money after debt'}</small><b>${safe(simDelta(guidedNet(after)-guidedNet(before)))}</b></span>${changes.slice(0,2).map(x=>`<span class="decision-change"><small>${safe(x.label)}</small><b>${safe(simDelta(x.delta))}</b></span>`).join('')}</div>`;
}
function comparableChoice(scene,result,before,after){
 const chosen=scene.options.findIndex(o=>o.label===result.label),baseline=decisionQuality(result);
 return scene.options.map((o,i)=>({o,i})).filter(({o,i})=>i!==chosen&&o.label!==result.label&&Object.keys(DELTA_LABELS).some(k=>o.model[k]!==after[k])).sort((a,b)=>decisionQuality(b.o)-decisionQuality(a.o)||guidedNet(b.o.model)-guidedNet(a.o.model))[0]?.o||null;
}
function compareDecisionHtml(scene,result,before,after,key){
 if(result.label==='No choice submitted')return '';
 const alternative=comparableChoice(scene,result,before,after);if(!alternative)return '';
 return `<details class="decision-compare" data-compare-key="${safe(key)}"><summary>Compare another choice</summary><div><b>${safe(alternative.label)}</b><p>${safe(alternative.why)}</p>${compactChanges(before,alternative.model)}<p class="guided-foot">Just a comparison. Your selected decision has not changed.</p></div></details>`;
}
function priorHelpfulStreak(history){
 let streak=0;for(let i=history.length-1;i>=0&&decisionQuality(history[i])===2;i--)streak++;return streak;
}
function guidedResultHtml(scene,result,before,after,key,extra=''){
 const q=decisionQuality(result),missed=result.label==='No choice submitted';
 const icon=missed?'⏳':result.milestones?.length?'🏆':result.streak===3?'🔥':q===2?(result.habit==='protect'?'🛡️':'🎉'):q===1?'🤔':'💡';
 const title=missed?'Decision missed':q===2?'Helpful choice':q===1?'Reasonable trade-off':'Learning moment';
 return `<div class="guided-result ${q===2?'positive':'learning'}" id="guided-result" tabindex="-1" role="status"><div class="decision-reaction">${reactionMark(icon,key,q===2?'joy':'calm')}<strong>${title}</strong></div><p>${safe(result.why)}</p>${compactChanges(before,after)}${guidedMilestoneHtml(result)}${result.streak===3?'<p class="streak-message">🔥 Three helpful choices in a row!</p>':''}${extra}</div>${compareDecisionHtml(scene,result,before,after,key)}`;
}
function guidedChoose(i){
 const s=state.guided;if(guidedExpired()||s.result||s.index>=s.count)return;
 const scene=soloGuidedScene(s,s.model),o=scene?.options[i];if(!o)return;
 stopAllAudio();s.before={...s.model};s.animateFrom=s.before;s.model={...o.model};s.result={good:o.good,quality:decisionQuality(o),why:o.why,label:o.label,habit:o.habit,milestones:guidedMilestones(s,s.before,s.model),streak:decisionQuality(o)===2?1+priorHelpfulStreak(s.history.slice(1)):0,reactionKey:'guided:'+ ++reactionSerial};
 s.history.push({value:guidedNet(s.model),label:o.label,habit:o.habit,topic:guidedTopic(s.deck[s.index]),quality:decisionQuality(o),good:o.good,milestones:s.result.milestones,delta:guidedNet(s.model)-guidedNet(s.before)});
 playDecisionSound(o);render();scrollTop();focusGuided(true);
}
function guidedRetry(){
 const s=state.guided;if(guidedExpired()||!s.result||!s.before)return;
 stopAllAudio();s.animateFrom={...s.model};s.model={...s.before};s.result=null;s.before=null;s.history.pop();render();focusGuided();
}
function guidedNext(){
 const s=state.guided;if(guidedExpired()||!s.result)return;
 stopAllAudio();if(s.adaptive)s.stage=nextAdaptive(s.stage,s.history.slice(1),'good');s.index++;s.result=null;s.before=null;s.animateFrom=null;
 if(s.index>=s.count){finishGuided(false);return}s.model=prepareCreditEvent(s.model,s.deck[s.index]);render();scrollTop();focusGuided();
}
function focusGuided(result=false){
 const target=app.querySelector?.(result?'#guided-result':'#guided-heading');try{target?.focus({preventScroll:true})}catch{}

}
function simMoney(n){return n<0?'−'+money(-n):money(n)}
function simDelta(n){return n>0?'+'+money(n):n<0?'−'+money(-n):'No change'}
function simAmount(n,old=n){
 if(!Number.isFinite(old)||old===n)return simMoney(n);
 return `<span class="sim-sr-only">${simMoney(n)}</span><span class="sim-count" aria-hidden="true" data-count-from="${old}" data-count-to="${n}">${simMoney(n)}</span>`;
}
let moneyAnimationFrame=0,moneyAnimationEpoch=0;
function animateMoneyCounters(){
 const epoch=++moneyAnimationEpoch;
 if(moneyAnimationFrame&&window.cancelAnimationFrame)window.cancelAnimationFrame(moneyAnimationFrame);
 const nodes=Array.from(app.querySelectorAll?.('[data-count-from]')||[]);
 if(!nodes.length||!window.requestAnimationFrame||window.matchMedia?.('(prefers-reduced-motion: reduce)').matches)return;
 let started;
 const frame=t=>{
  if(epoch!==moneyAnimationEpoch)return;
  if(started===undefined)started=t;
  const progress=Math.min(1,(t-started)/550),ease=1-Math.pow(1-progress,3);
  for(const node of nodes)if(node.isConnected){const a=Number(node.dataset.countFrom),b=Number(node.dataset.countTo);node.textContent=simMoney(Math.round(a+(b-a)*ease))}
  if(progress<1)moneyAnimationFrame=window.requestAnimationFrame(frame);
 };
 for(const node of nodes)node.textContent=simMoney(Number(node.dataset.countFrom));
 moneyAnimationFrame=window.requestAnimationFrame(frame);
}
function metric(label,value,old=value){return `<div class="guided-metric"><span class="sim-metric-label">${safe(label)}</span><strong>${simAmount(value,old)}</strong></div>`}

// Widths and left offsets animate from the previous model after each choice or undo,
// even though the application re-renders its HTML. Reduced-motion users get the final value.
function guidedBar(segments,oldSegments=null,showLegend=true){
 const total=segments.reduce((sum,x)=>sum+x.value,0)||1,oldTotal=oldSegments?.reduce((sum,x)=>sum+x.value,0)||1;
 let x=0,oldX=0;
 const bars=segments.map((seg,i)=>{const start=oldSegments?oldX/oldTotal*100:x/total*100;const oldWidth=oldSegments?oldSegments[i].value/oldTotal*100:seg.value/total*100;
  const end=x/total*100,width=seg.value/total*100;x+=seg.value;if(oldSegments)oldX+=oldSegments[i].value;
  return `<span class="sim-segment ${seg.color} ${oldSegments?'sim-animate':''}" style="--left-start:${start.toFixed(4)}%;--left-end:${end.toFixed(4)}%;--width-start:${oldWidth.toFixed(4)}%;--width-end:${width.toFixed(4)}%"></span>`}).join('');
 return `<div class="guided-bar sim-stacked" aria-hidden="true">${bars}</div>${showLegend?`<div class="guided-legend">${segments.map((x,i)=>`<span><i class="${x.color}" aria-hidden="true"></i>${safe(x.label)} <b>${simAmount(x.value,oldSegments?.[i]?.value??x.value)}</b></span>`).join('')}</div>`:''}`;
}
function guidedNetMeter(s,from){
 const n=guidedNet(s.model),old=from?guidedNet(from):n,delta=n-s.start;
 const max=Math.max(1,s.start*1.35,...s.history.map(h=>h.value*1.10),old*1.10,n*1.10);
 const pos=v=>Math.max(0,Math.min(100,100*v/max));
 const status=delta>0?'up':delta<0?'down':'even';
 return `<div class="sim-position"><div class="sim-net-head"><div><span class="sim-label">${s.game==='invest'?'Portfolio value':'Money after debt'}</span><strong class="sim-net-number">${simAmount(n,old)}</strong></div><div class="sim-net-start"><span>Started with</span><b>${simMoney(s.start)}</b></div></div><div class="sim-net-track" aria-hidden="true"><span class="sim-net-fill ${status} ${from?'sim-animate':''}" style="--width-start:${pos(old).toFixed(4)}%;--width-end:${pos(n).toFixed(4)}%"></span><i class="sim-start-marker" style="left:${pos(s.start).toFixed(4)}%" title="Starting money"></i></div><div class="sim-net-footer"><span class="sim-delta ${status}">${delta===0?'At your starting amount':simDelta(delta)+' since start'}</span><span class="sim-explain">${s.game==='invest'?'Cash available + investments':'All money you own − money you owe'}</span></div>${from&&old!==n?`<p class="sim-this-move">This decision: <b>${simDelta(n-old)}</b></p>`:''}</div>`;
}
function guidedSegments(game,m){
 if(game==='credit')return [{label:'Borrowed',value:m.card,color:'g-blue'},{label:'Available credit',value:m.limit-m.card,color:'g-muted'}];
 if(game==='emergency')return [{label:'Saved',value:m.savings,color:'g-green'},{label:'Still to goal',value:Math.max(0,m.target-m.savings),color:'g-muted'}];
 if(game==='budget')return [{label:'Needs',value:m.needs,color:'g-green'},{label:'Wants',value:m.wants,color:'g-gold'},{label:'Savings',value:m.savings,color:'g-blue'},{label:'Unassigned',value:m.cash,color:'g-muted'}];
 return [{label:'Spending money',value:m.cash,color:'g-green'},{label:'Savings',value:m.savings,color:'g-blue'}];
}
function accountCard(icon,label,n,old,caption,color='cash',extra=''){
 return `<div class="sim-account sim-account-${color}"><div class="sim-account-title"><span aria-hidden="true">${icon}</span><span>${safe(label)}</span></div><strong class="sim-account-value">${simAmount(n,old??n)}</strong><span class="sim-account-caption">${safe(caption)}</span>${extra}</div>`;
}
function creditCalendarHtml(m,from=null){
 if(!m.creditCalendarActive)return '';
 const month=m.creditMonth,day=m.creditDay,isIssued=m.creditStatementMonth===month,recorded=m.creditDueRecorded===month;
 const report=m.creditReported>=0?creditUtil(m.creditReported,m.limit)+'%':'Not yet reported';
 const dueLabel=recorded?({full:'Paid in full on time',minimum:'Minimum paid on time',missed:'Minimum missed','no-bill':'No payment required'})[m.creditDueStatus]:isIssued?'Pay by this date':'New bill not issued yet';
 const dueStyle=recorded&&m.creditDueStatus==='missed'?'cc-warn':recorded?'cc-ok':'';
 const targetText=creditTargetPayment(m)>0?'Pay '+money(creditTargetPayment(m))+' to reach 10% if affordable.':'At or below your 10% practice target.';
 const age=month-(m.creditJoinedMonth||1)+1;
 return `<section class="cc-calendar" aria-label="Credit calendar and payment history">
 <div class="cc-today"><span>📅 <b>Game date: ${creditDate(month,day,true)}</b></span><span>Month ${month}</span></div>
 <div class="cc-dates"><div class="cc-date ${day===4?'cc-soon':''}"><span>Statement closes</span><b>${creditDate(month,5)}</b><small>${isIssued?'✓ Balance reported':'Lower the balance before closing'}</small></div><div class="cc-date ${dueStyle} ${day===27&&!recorded?'cc-soon':''}"><span>Payment due</span><b>${creditDate(month,27)}</b><small>${safe(dueLabel||'Payment recorded')}</small></div></div>
 <div class="cc-util"><div><span>Current credit used</span><b>${creditUtil(m.card,m.limit)}%</b></div><div><span>Last reported credit used</span><b>${safe(report)}</b></div></div>
 <div class="cc-meter" role="img" aria-label="${creditUtil(m.card,m.limit)} percent current utilization; goal ten percent"><span class="${m.card<=creditTarget(m)?'cc-low':'cc-high'} ${from&&from.card!==m.card?'cc-animate':''}" style="width:${Math.min(100,creditUtil(m.card,m.limit))}%;--cc-start:${Math.min(100,creditUtil(from?.card??m.card,m.limit))}%;--cc-end:${Math.min(100,creditUtil(m.card,m.limit))}%"></span><i style="left:10%" title="10% practice target"></i></div>
 <p class="cc-target">${safe(targetText)}</p>
 <div class="cc-bill"><div class="cc-bill-head"><b>${isIssued?'This month’s statement':m.creditStatementMonth?'Previous statement':'Statement balance'}</b><span>${m.creditStatementMonth?money(m.creditStatement):'Not issued'}</span></div>${m.creditStatementMonth?`<div><span>Statement amount left</span><b>${simAmount(m.creditRemaining,from?.creditRemaining??m.creditRemaining)}</b></div><div><span>Minimum still due</span><b>${simAmount(m.creditMinRemaining,from?.creditMinRemaining??m.creditMinRemaining)}</b></div>`:''}</div>
 <div class="cc-history"><div><span>On-time payments</span><b>${m.creditOnTime} of ${m.creditCycles}</b></div><div><span>On-time streak</span><b>${m.creditStreak} ${m.creditStreak===1?'bill':'bills'}</b></div><div><span>Practice account age</span><b>${age} ${age===1?'month':'months'}</b></div><div><span>Paid in full</span><b>${m.creditFull} ${m.creditFull===1?'bill':'bills'}</b></div></div>
 <details class="cc-help"><summary>What do these dates mean?</summary><p>In this game, your balance is reported when your statement closes. In real life, reporting dates vary. Aim for low utilization, but always meet your minimum by the due date and pay the statement in full when affordable. A grace period may let you avoid purchase interest. The minimum shown is a practice amount; real card minimums vary. Fees, APR and actual credit scores are not simulated. Months with no payment due do not count toward the payment record.</p></details>
 </section>`;
}
function creditCalendarNarration(m){
 if(!m.creditCalendarActive)return '';
 const isIssued=m.creditStatementMonth===m.creditMonth;
 const age=m.creditMonth-(m.creditJoinedMonth||1)+1;
 return ' Today is '+creditDate(m.creditMonth,m.creditDay,true)+'. Statement closes '+creditDate(m.creditMonth,5,true)+'. Payment due '+creditDate(m.creditMonth,27,true)+'. Current utilization '+creditUtil(m.card,m.limit)+' percent. Last reported utilization '+(m.creditReported<0?'not reported yet':creditUtil(m.creditReported,m.limit)+' percent')+'. '+(creditTargetPayment(m)>0?'Pay '+money(creditTargetPayment(m))+' to reach the ten percent practice target if affordable.':'At or below the ten percent practice target.')+' '+(m.creditStatementMonth?(isIssued?'This month’s':'Previous')+' statement balance '+money(m.creditStatement)+'. Remaining statement '+money(m.creditRemaining)+'. Minimum still due '+money(m.creditMinRemaining)+'. ':'Statement not yet issued. ')+' On-time payments '+m.creditOnTime+' of '+m.creditCycles+'. Streak '+m.creditStreak+' on-time bills. Practice account age '+age+' months. Paid in full '+m.creditFull+' bills.';
}
function guidedVisual(game,s,from=null,withRead=true){
 const m=s.model;
 if(game==='invest')return guidedNetMeter(s,from)+investHoldings(m)+(withRead?`<div class="sim-read-finances">${readButton('finances')}</div>`:'');
 let headline='',cards='',foot='';
 const cash=accountCard('💵','Spending account',m.cash,from?.cash,'Money you can spend','cash');
 const savings=accountCard('🌱','Savings account',m.savings,from?.savings,'Money set aside','save');
 if(game==='credit'){
  headline='Credit used: '+creditUtil(m.card,m.limit)+'%';
  cards=cash+savings+accountCard('💳','Credit card account',m.card,from?.card,'Balance owed · borrowed money','credit',`<div class="sim-credit-details"><span>Available credit <b>${simAmount(m.limit-m.card,from?from.limit-from.card:m.limit-m.card)}</b></span><span>Credit limit <b>${money(m.limit)}</b></span></div>`);
  foot='Available credit is not your money. It is how much more you can borrow.';
 }else if(game==='emergency'){
  headline='Emergency savings goal: '+money(m.target);
  cards=cash+accountCard('🛡','Emergency savings account',m.savings,from?.savings,'Money reserved for surprises','save');
  foot=m.place?'Kept in: '+m.place:'';
 }else if(game==='budget'){
  headline='Your budget: money assigned to each purpose';
  cards=accountCard('💵','Unassigned spending account',m.cash,from?.cash,'Not yet given a job','cash')+accountCard('🏠','Needs bucket',m.needs,from?.needs,'Money for essential bills','needs')+accountCard('🛍','Wants bucket',m.wants,from?.wants,'Money for optional spending','wants')+accountCard('🌱','Savings bucket',m.savings,from?.savings,'Money for future goals','save');
  foot='The buckets are portions of your money, not extra income.';
 }else{
  headline='Your spending and savings';
  cards=cash+savings;
 }
 return guidedNetMeter(s,from)+`<div class="guided-money sim-accounts"><h3 class="sim-account-heading">${game==='budget'?'Your budget accounts':'Your accounts'}</h3><div class="sim-account-grid">${cards}</div>${game==='credit'&&m.creditCalendarActive?'':`<div class="guided-meter-label"><strong>${safe(headline)}</strong></div>`}${game==='credit'&&m.creditCalendarActive?creditCalendarHtml(m,from):guidedBar(guidedSegments(game,m),from?guidedSegments(game,from):null,false)}${m.owed||from?.owed?`<div class="sim-owed"><span>🧾 Unpaid bills · still owed</span><b>${simAmount(m.owed,from?.owed??m.owed)}</b></div>`:''}${foot?`<p class="guided-foot">${safe(foot)}</p>`:''}${withRead?`<div class="sim-read-finances">${readButton('finances')}</div>`:''}</div>`;
}
// The game uses a brief, always-visible decision dashboard. The full account
// breakdown (including all prior metrics and credit history) is one disclosure.
function compactAccountSummary(game,s,from=null){
 const m=s.model,n=guidedNet(m),old=from?guidedNet(from):n,delta=n-s.start;
 const max=Math.max(1,s.start*1.35,...s.history.map(h=>h.value*1.10),old*1.10,n*1.10);
 const pos=v=>Math.max(0,Math.min(100,100*v/max));
 const trend=delta>0?'up':delta<0?'down':'even';
 const cell=(label,value,previous=value)=>`<div class="mini-account"><span>${safe(label)}</span><b>${simAmount(value,previous)}</b></div>`;
 let cells='',additional='';
 if(game==='credit'){
  cells=cell('Spending',m.cash,from?.cash??m.cash)+cell('Card owed',m.card,from?.card??m.card)+cell('Savings',m.savings,from?.savings??m.savings);
  const util=creditUtil(m.card,m.limit),beforeUtil=from?creditUtil(from.card,m.limit):util,calendar=m.creditCalendarActive;
  const reported=calendar&&m.creditReported>=0?creditUtil(m.creditReported,m.limit)+'%':'Not yet';
  additional=`<div class="mini-credit"><div class="mini-credit-head"><b>Credit used: ${util}%</b><span>Goal ≤ 10%</span></div><div class="cc-meter mini-credit-meter" role="img" aria-label="${util}% currently used; ten percent practice target"><span class="${util<=10?'cc-low':'cc-high'} ${from&&from.card!==m.card?'cc-animate':''}" style="width:${Math.min(100,util)}%;--cc-start:${Math.min(100,beforeUtil)}%;--cc-end:${Math.min(100,util)}%"></span><i style="left:10%"></i></div><div class="mini-credit-facts"><span>Limit <b>${money(m.limit)}</b></span><span>Available <b>${money(m.limit-m.card)}</b></span>${calendar?`<span>Reported <b>${safe(reported)}</b></span>`:''}</div>${calendar?`<div class="mini-dates"><div><span>Today</span><b>${creditDate(m.creditMonth,m.creditDay)}</b></div><div><span>Closes</span><b>${creditDate(m.creditMonth,5)}</b></div><div><span>Due</span><b>${creditDate(m.creditMonth,27)}</b></div></div>${m.creditStatementMonth===m.creditMonth?`<div class="mini-due-facts"><span>Statement left <b>${money(m.creditRemaining)}</b></span><span>Min. due <b>${money(m.creditMinRemaining)}</b></span></div>`:''}`:''}</div>`;
 }else if(game==='budget'){
  cells=cell('Unassigned',m.cash,from?.cash??m.cash)+cell('Needs',m.needs,from?.needs??m.needs)+cell('Wants',m.wants,from?.wants??m.wants)+cell('Savings',m.savings,from?.savings??m.savings);
 }else if(game==='emergency'){
  cells=cell('Spending',m.cash,from?.cash??m.cash)+cell('Emergency savings',m.savings,from?.savings??m.savings);
  const pct=Math.min(100,Math.round(100*m.savings/m.target));
  additional=`<div class="mini-goal"><span>Emergency goal: ${money(m.target)}</span><b>${pct}% funded</b></div>${guidedBar(guidedSegments(game,m),from?guidedSegments(game,from):null,false)}`;
 }else if(game==='invest'){cells=cell('Cash available',m.cash,from?.cash??m.cash)+cell('Invested',m.investment,from?.investment??m.investment);additional=`<p class="invest-disclaimer">${safe(INV.phrases.disclaimer)}</p>`;}else cells=cell('Spending',m.cash,from?.cash??m.cash)+cell('Savings',m.savings,from?.savings??m.savings);
 return `<aside class="mini-dashboard" aria-label="Your money at a glance"><div class="mini-net-head"><div><span>${game==='invest'?'Portfolio value':'Money after debt'} </span><b>${simAmount(n,old)}</b></div><span class="sim-delta ${trend}">${delta===0?'At start':simDelta(delta)+' since start'}</span></div><div class="sim-net-track mini-net-track" aria-hidden="true"><span class="sim-net-fill ${trend} ${from?'sim-animate':''}" style="--width-start:${pos(old).toFixed(4)}%;--width-end:${pos(n).toFixed(4)}%"></span><i class="sim-start-marker" style="left:${pos(s.start).toFixed(4)}%" title="Starting money"></i></div><div class="mini-accounts mini-accounts-${game}">${cells}</div>${additional}${m.owed||from?.owed?`<div class="mini-owed">Unpaid bills <b>${simAmount(m.owed,from?.owed??m.owed)}</b></div>`:''}</aside>`;
}
function compactReadControls(){return `<div class="mini-read-controls">${readButton('finances')}${readButton()}</div>`}
function compactQuestion(event,scene){
 if(scene.invest)return `<div class="mini-question invest-question">${investToggle()}<p class="guided-scenario">${safe(investPrompt(scene))}</p>${investFacts(scene)}${scene.context?`<p class="connected-context">${safe(scene.context)}</p>`:''}<h3 class="guided-prompt" id="guided-heading" tabindex="-1">${safe(investQuestion(scene))}</h3><details class="guided-hint"><summary>💡 Need a hint?</summary><p>${safe(scene.hint)}</p></details><details class="invest-terms"><summary>${safe(INV.phrases.terms)}</summary><p>${safe(INV.phrases.termsText)}</p></details></div>`;
 const key=state.mode==='guided'?'guided:'+state.guided?.index:'live:'+state.roomCode+':'+state.room?.roundKey;
 return `<div class="mini-question">${guidedEventBadge(event,false)}<p class="guided-scenario">${safe(scene.prompt)}</p>${scene.context?`<p class="connected-context">${safe(scene.context)}</p>`:''}<h3 class="guided-prompt" id="guided-heading" tabindex="-1">${safe(scene.question)}</h3>${scene.hint?`<details class="guided-hint" data-help-key="${safe(key)}"><summary>${scene.review?'💡 Practice this skill again':'💡 Need a hint?'}</summary><p>${safe(scene.nudge||scene.hint)}</p></details>`:''}</div>`;
}
function compactPlayLayout(game,s,from,question,response,other=''){
 return `<div class="compact-decision-layout">${compactAccountSummary(game,s,from)}<section class="compact-decision" aria-label="Current decision">${question}${compactReadControls()}${response}${other}</section><details class="compact-account-details"><summary>${game==='credit'?'Full accounts & credit history':'View full accounts'}</summary><div class="compact-account-content">${guidedVisual(game,s,from,false)}</div></details></div>`;
}
function compactPlayHeader(game,step,total,progressValue,timer,live=false){
 const exit=live?`<button class="mini-exit" data-act="home" aria-label="Return to game hub">←</button>`:`<button class="mini-exit" data-act="game" data-game="${game}" aria-label="Return to game setup">←</button>`;
 return `<div class="mini-play-head">${exit}<strong>${games[game].theme} ${safe(welcomeGames[game].title)}</strong><span class="mini-round">${live?'LIVE · ':''}${step} / ${total}</span>${timer}</div><div class="sim-progress mini-progress" role="progressbar" aria-label="Decisions completed" aria-valuemin="0" aria-valuemax="${total}" aria-valuenow="${progressValue}"><span style="width:${100*progressValue/total}%"></span></div>`;
}
function guidedOptionOrder(index,n){return Array.from({length:n},(_,i)=>(i+index)%n)}

const HABIT_ACTIONS={
 credit:'Before your next purchase, check your card balance and your spending account.',
 pause:'For one optional purchase this week, wait 48 hours before deciding.',
 bills:'Set a reminder for your next essential bill.',
 payoff:'Check your next due date and plan a payment that fits your available money.',
 save:'Choose one amount you can comfortably set aside on your next payday.',
 protect:'Keep emergency money separate and review what counts as a true emergency.',
 plan:'Give your next paycheck a simple plan for needs, wants and savings.',investResearch:INV.phrases.action,investDiversify:INV.phrases.compare,investGoals:INV.phrases.action
};
function updateHabitCount(prior,q){
 const c={good:0,learning:0,tradeoffs:0,recovered:0,streak:0,bestStreak:0,...(prior||{})};
 if(q===2){if(c.learning>0&&c.lastQuality<2)c.recovered++;c.good++;c.streak++;c.bestStreak=Math.max(c.bestStreak,c.streak)}
 else {c.learning++;c.streak=0;if(q===1)c.tradeoffs++}
 c.lastQuality=q;return c;
}
function growthSummary(counts){
 const values=Object.values(counts),recovered=values.filter(c=>c.recovered>0).length,tradeoffs=values.reduce((n,c)=>n+(c.tradeoffs||0),0);
 return {recovered,tradeoffs,streak:Math.max(0,...values.map(c=>c.bestStreak||0))};
}
function growthSummaryHtml(counts){
 const g=growthSummary(counts);
 return (g.recovered||g.tradeoffs||g.streak>=3)?`<p class="report-small growth-summary">${g.recovered?`<span>🌱 ${g.recovered} skills improved after practice</span>`:''}${g.tradeoffs?`<span>🤔 ${g.tradeoffs} reasonable trade-offs</span>`:''}${g.streak>=3?`<span>🔥 ${g.streak} helpful choices in a row in one habit</span>`:''}</p>`:'';
}
function habitStats(history){
 const counts={};for(const h of history){if(!Object.hasOwn(HABITS,h.habit)||typeof h.good!=='boolean')continue;counts[h.habit]=updateHabitCount(counts[h.habit],decisionQuality(h))}
 return counts;
}
function strongestAndGrowth(counts){
 const entries=Object.entries(counts);
 return {strength:entries.filter(([,c])=>c.good>0).sort((a,b)=>b[1].good-a[1].good)[0]?.[0],growth:entries.filter(([,c])=>c.learning>0).sort((a,b)=>b[1].learning-a[1].learning)[0]?.[0]};
}
function personalReportNarration(counts,game,start,model){
 const {strength,growth}=strongestAndGrowth(counts);
 const action=HABIT_ACTIONS[growth||strength]||GUIDED_HABIT[game];
 const phrases=['Starting money: '+simMoney(start)+'.','Ending money: '+simMoney(guidedNet(model))+'.','My strongest habit: '+(strength?HABITS[strength]:'Keep exploring to find your strengths.')+'.','One habit to practice: '+(growth?HABITS[growth]:'Keep practicing in new situations.')+'.','Try this in real life: '+action];
 return phrases.map(tr).join(' ');
}
function reportHabitHtml(counts,game,model,start,answered,eligible){
 const {strength,growth}=strongestAndGrowth(counts),helpful=Object.values(counts).reduce((n,c)=>n+c.good,0),delta=guidedNet(model)-start;
 const action=HABIT_ACTIONS[growth||strength]||GUIDED_HABIT[game];
 const specific=game==='credit'?
  (model.creditReported>=0?'Last reported use: '+creditUtil(model.creditReported,model.limit)+'%':'Current credit use: '+creditUtil(model.card,model.limit)+'%'):
  game==='emergency'?'Emergency savings: '+money(model.savings):
  game==='budget'?'Money set aside for essentials: '+money(model.needs):game==='invest'?'Portfolio value: '+money(guidedNet(model)):'Savings account: '+money(model.savings);
 const creditRecord=game==='credit'&&model.creditCycles?' · '+model.creditOnTime+' of '+model.creditCycles+' minimum payments met on time':'';
 return `<section class="personal-report" aria-label="Personal progress report"><h3>My money progress</h3><div class="report-metrics"><div><span>Starting money</span><b>${simMoney(start)}</b></div><div><span>Ending money</span><b>${simMoney(guidedNet(model))}</b></div><div><span>Overall change</span><b>${safe(simDelta(delta))}</b></div></div><p class="report-small"><span>${safe(specific)}</span>${creditRecord?`<span>${safe(creditRecord)}</span>`:''}</p><p class="report-small"><span>${answered} choices made</span> · <span>${helpful} helpful choices</span>${eligible>answered?` · <span>${eligible-answered} missed rounds</span>`:''}</p>${growthSummaryHtml(counts)}<div class="report-habits"><div><strong>My strongest habit</strong><p>${safe(strength?HABITS[strength]:'Keep exploring to find your strengths.')}</p></div><div><strong>One habit to practice</strong><p>${safe(growth?HABITS[growth]:'Keep practicing in new situations.')}</p></div></div><div class="report-action"><strong>Try this in real life</strong><p>${safe(action)}</p></div><p class="report-small">${game==='invest'?'Portfolio gains are not grades.':'Necessary spending is not a failure.'}</p></section>`;
}
function quizPracticeTopic(game,id,level){
 const type=guideType(game,id,level);
 if(game==='invest')return [4,5,12,13,22,25,26].includes(id)?'Diversifying investments':[11,16,23,29].includes(id)?'Matching investments to your goals':'Investment fundamentals';
 if(game==='credit')return ['ratio','combined','paidRatio','limit','target','below'].includes(type)?'Understanding credit utilization':id===3?'Paying on time':id===6?'Understanding credit limits':'Managing credit responsibly';
 if(game==='pause')return id===4?'Recognizing urgent essentials':'Pausing before optional purchases';
 if(game==='emergency')return ['reserve','reserveSum','reserveGap','months','monthsGap','progress','percent','twice'].includes(type)?'Building an emergency fund':'Protecting emergency savings';
 return ['budget','budgetAdjust','total','remaining','shift','repeated','leftover','percent'].includes(type)?'Planning and adjusting a budget':'Recognizing needs and wants';
}
function quizReinforce(s,game){
 const last=s.history.at(-1);if(!last||last.correct||s.index>=s.ids.length-1)return;
 const topic=quizPracticeTopic(game,last.id,last.level);
 s.reinforcedTopics=s.reinforcedTopics||{};
 if(s.reinforcedTopics[topic])return;
 const target=Math.min(s.ids.length-1,s.index+2);
 let pos=s.ids.findIndex((id,i)=>i>s.index&&quizPracticeTopic(game,id,s.level)===topic);
 if(pos>=0){[s.ids[target],s.ids[pos]]=[s.ids[pos],s.ids[target]]}
 else{
  const unused=shuffle(games[game].questions.map((_,i)=>i).filter(id=>!s.ids.includes(id)&&quizPracticeTopic(game,id,s.level)===topic));
  if(!unused.length)return;s.ids[target]=unused[0];
 }
 s.reinforcedTopics[topic]=true;(s.reinforcementIds||(s.reinforcementIds=[])).push(s.ids[target]);
}
function quizReport(game,history,total){
 const tally={};for(const h of history){const label=quizPracticeTopic(game,h.id,h.level);tally[label]=updateHabitCount(tally[label],h.correct?2:0)}
 const {strength,growth}=strongestAndGrowth(tally);
 return `<section class="personal-report quiz-report"><h3>My learning progress</h3><div class="report-metrics"><div><span>Questions answered</span><b>${history.length} / ${total}</b></div><div><span>Correct answers</span><b>${history.filter(h=>h.correct).length}</b></div></div>${growthSummaryHtml(tally)}<div class="report-habits"><div><strong>My strongest skill</strong><p>${safe(strength||'Keep exploring to find your strengths.')}</p></div><div><strong>One skill to practice</strong><p>${safe(growth||'Keep practicing in new situations.')}</p></div></div><div class="report-action"><strong>Try this in real life</strong><p>${safe(HABIT_ACTIONS[growth==='Paying on time'?'payoff':growth==='Building an emergency fund'?'save':growth==='Recognizing urgent essentials'?'bills':{credit:'credit',pause:'pause',emergency:'protect',budget:'plan',invest:'investResearch'}[game]])}</p></div></section>`;
}

function guidedSummary(s){
 if(s.history.length===1)return {strongest:'You have not made a decision yet',opportunity:'Try an untimed journey and explore at your own pace'};
 const counts={};for(const h of s.history.slice(1)){const c=counts[h.habit]||(counts[h.habit]={good:0,learning:0});c[h.good?'good':'learning']++}
 const ordered=Object.entries(counts);
 const strongest=ordered.filter(([,c])=>c.good>0).sort((a,b)=>b[1].good-a[1].good)[0]?.[0];
 const opportunity=ordered.filter(([,c])=>c.learning>0).sort((a,b)=>b[1].learning-a[1].learning)[0]?.[0];
 return {strongest: strongest?HABITS[strongest]:'Exploring the choices and their consequences',opportunity:opportunity?HABITS[opportunity]:'Keep practicing these habits in new situations'};
}
function guidedFinanceNarration(s=state.guided){
 if(s?.game==='invest')return investFinance(s);
 if(!s)return '';const m=s.model,net=guidedNet(m),delta=net-s.start;
 return 'Money after debt: '+simMoney(net)+'. Starting money: '+simMoney(s.start)+'. '+(delta===0?'At your starting amount. ':money(Math.abs(delta))+(delta>0?' more':' less')+' than you started with. ')+money(m.owed)+' in unpaid bills. '+(s.game==='credit'?money(m.card)+' borrowed on a '+money(m.limit)+' limit. '+Math.round(m.card/m.limit*100)+' percent of credit used. '+money(m.limit-m.card)+' available credit, which is borrowed money, not cash. Spending account: '+money(m.cash)+'. Savings account: '+money(m.savings)+'.':s.game==='emergency'?money(m.cash)+ ' in the spending account. '+money(m.savings)+' in the emergency savings account toward '+money(m.target)+'.'+(m.place?' Kept in '+m.place+'.':''):s.game==='budget'?money(m.needs)+' planned for needs, '+money(m.wants)+' for wants, '+money(m.savings)+' for savings, and '+money(m.cash)+' unassigned.':money(m.cash)+' in your spending account and '+money(m.savings)+' in your savings account.')+(s.game==='credit'?creditCalendarNarration(m):'')+' '+(s.history.length-1)+' of '+s.count+' decisions completed.';
}
function guidedQuestionNarration(){
 const s=state.guided;if(!s)return '';
 if(s.finished){return personalReportNarration(habitStats(s.history.slice(1)),s.game,s.start,s.model)}
 const scene=soloGuidedScene(s,s.result?s.before:s.model);
 if(scene.invest)return investNarration(scene,s.index,s.result);
 if(s.result)return 'You chose: '+s.result.label+'. '+s.result.why+' Money change: '+simDelta(guidedNet(s.model)-guidedNet(s.before))+'. '+(s.result.milestones||[]).map(x=>x.label).join(' ')+'. '+guidedCheckpoint(s);
 return scene.prompt+' '+(scene.context?scene.context+' ':'')+scene.question+' Choices: '+guidedOptionOrder(s.index,scene.options.length).map((i,j)=>(j+1)+'. '+scene.options[i].label).join('. ');
}
function drawGuidedChart(s){
 const canvas=document.getElementById('guided-chart');if(!canvas?.getContext)return;
 let c;try{c=canvas.getContext('2d')}catch{return}if(!c)return;
 const vals=s.history.map(h=>h.value),w=canvas.width,h=canvas.height,pad=20;
 const lo=Math.min(...vals),hi=Math.max(...vals),padding=Math.max(25,(hi-lo)*.14),min=lo-padding,max=hi+padding;
 const X=i=>pad+(w-pad*2)*(vals.length===1?0:i/(vals.length-1)),Y=v=>h-pad-(h-pad*2)*(v-min)/(max-min);
 c.clearRect(0,0,w,h);c.lineWidth=1;c.strokeStyle='#d7e4d9';c.setLineDash([5,5]);c.beginPath();c.moveTo(pad,Y(s.start));c.lineTo(w-pad,Y(s.start));c.stroke();c.setLineDash([]);
 c.strokeStyle=vals.at(-1)>=s.start?'#237c53':'#ad6732';c.lineWidth=4;c.lineJoin='round';c.lineCap='round';c.beginPath();vals.forEach((v,i)=>i?c.lineTo(X(i),Y(v)):c.moveTo(X(i),Y(v)));c.stroke();
 c.fillStyle=c.strokeStyle;for(const i of new Set([0,vals.length-1])){c.beginPath();c.arc(X(i),Y(vals[i]),5,0,Math.PI*2);c.fill()}
}
function renderGuided(){
 const s=state.guided,game=state.game;if(!s)return;
 const back=`<button class="backlink" data-act="game" data-game="${game}">← Choose how to play</button>`;
 if(s.finished){
  const n=s.history.length-1,r=guidedSummary(s),delta=guidedNet(s.model)-s.start;
  app.innerHTML=`<div class="guided-screen screen">${back}<section class="panel"><div class="guided-panel"><div class="guided-finish"><div class="guided-celebrate" aria-hidden="true">🎉</div><h2 id="guided-heading" tabindex="-1">Your financial journey</h2><p>${s.expired?'Time is up. ':''}${n} of ${s.count} decisions completed.</p></div>${reportHabitHtml(habitStats(s.history.slice(1)),game,s.model,s.start,n,n)}<details class="compact-account-details"><summary>View full accounts</summary>${guidedVisual(game,s)}</details>${journeyBestText(s)?`<p class="sim-best">${safe(journeyBestText(s))}</p>`:''}<div class="sim-chart"><h3>${game==='invest'?'Your portfolio over time':'Your money over time'}</h3><canvas id="guided-chart" width="620" height="180" role="img" aria-label="${safe((game==='invest'?'Portfolio value started at ':'Money after debt started at ')+simMoney(s.start)+' and finished at '+simMoney(guidedNet(s.model))+'. '+(delta===0?'No net change.':simDelta(delta)+' overall.'))}">See the start and finish amounts below.</canvas><div class="sim-chart-labels"><span>Start<br><b>${simMoney(s.start)}</b></span><span>Finish<br><b>${simMoney(guidedNet(s.model))}</b></span></div><p class="guided-foot">The dashed line marks your starting money. ${game==='invest'?'Returns can be negative. Good decisions do not guarantee gains.':'Necessary spending is not a failure.'}</p></div><details class="sim-history"><summary>Review your decisions</summary><ol>${s.history.slice(1).map(h=>`<li><span>${safe(h.label)}</span><b>${safe(simDelta(h.delta))}</b></li>`).join('')||'<li>No decisions were completed.</li>'}</ol></details>${readButton()}<div class="guided-actions"><button class="btn btn-primary btn-wide" data-act="guided-replay" data-game="${game}">Replay this same journey</button><button class="btn btn-ghost btn-wide" data-act="game" data-game="${game}">Choose a new journey</button><button class="btn btn-ghost btn-wide" data-act="challenge" data-game="${game}">Challenge yourself</button></div><p class="guided-foot">Practice money only. Real life may be different.</p></div></section></div>`;
  drawGuidedChart(s);return;
 }
 const scene=soloGuidedScene(s,s.result?s.before:s.model);
 const from=s.animateFrom;s.animateFrom=null;
 const question=s.result?`<div class="mini-question">${game==='invest'?investToggle():''}<span class="sim-event sim-event-plan">Your decision</span><h3 class="guided-prompt" id="guided-heading" tabindex="-1">${safe(game==='invest'?investLabel(scene.options.find(o=>o.label===s.result.label)||s.result):s.result.label)}</h3></div>`:compactQuestion(s.deck[s.index],scene);
 const feedback=s.result?`${guidedResultHtml(scene,s.result,s.before,s.model,s.result.reactionKey)}<div class="guided-actions compact-next"><button class="btn btn-primary btn-wide" data-act="guided-next">${s.index===s.count-1?'See what I learned':'Next decision'} →</button><button class="btn btn-ghost btn-wide" data-act="guided-retry">Try another choice</button></div>${guidedCheckpoint(s)?`<p class="sim-checkpoint"><strong>💡 Money tip:</strong> ${safe(guidedCheckpoint(s))}</p>`:''}`:`<div class="guided-options">${guidedOptionOrder(s.index,scene.options.length).map(i=>`<button class="guided-option" data-act="guided-choice" data-choice="${i}">${safe(investLabel(scene.options[i]))}</button>`).join('')}</div>`;
 const timer=s.deadline?`<span class="mini-timer">⏱ <b id="guided-time">${timeString(s)}</b></span>`:'';
 app.innerHTML=`<div class="guided-screen screen guided-playing"><section class="panel"><div class="guided-panel">${compactPlayHeader(game,s.index+1,s.count,s.history.length-1,timer)}${compactPlayLayout(game,s,from,question,feedback)}</div></section></div>`;
 animateMoneyCounters();
}

function soloExpired(s){
 if(!s||s.finished||s.index>=s.ids.length)return !!s?.finished;
 if(s.deadline&&Date.now()>=s.deadline){stopAllAudio();if(s.history.length===s.ids.length)s.index=s.ids.length;else s.finished=true;render();scrollTop();return true}
 return false;
}
function tickSolo(){
 if(state.mode!=='solo'||!state.solo||!state.solo.deadline||soloExpired(state.solo))return;
 const el=document.getElementById('solo-time');if(el)el.textContent=timeString(state.solo);
}
function newSolo(game){if(state.assignedGame)game=state.assignedGame;if(!Object.hasOwn(games,game))return;stopAllAudio();leaveRoom();state.mode='solo';state.game=game;state.solo={level:state.soloLevel,adaptive:state.soloAdaptive,sessionKey:'quiz:'+ ++reactionSerial,ids:pickedQuestions(game,state.soloCount),index:0,selected:null,revealed:false,score:0,vault:0,correct:0,history:[],deadline:state.soloMinutes?Date.now()+state.soloMinutes*60000:0,finished:false};setRoute(state.assignedGame?assignmentQuery(state.assignedGame):state.playerOnly?`?play=solo&game=${game}`:`?game=${game}`);render();scrollTop()}
function selectedChoice(q,selected,revealed,disabled=false){return `<div class="choice-grid">${q.choices.map((ch,i)=>{const cls=revealed?(i===q.correct?'correct':selected===i?'wrong':''):selected===i?'active':'';return `<button type="button" class="choice ${cls}" data-act="choose" data-choice="${i}" ${revealed||disabled?'disabled':''}><span class="letter">${'ABCD'[i]}</span><span>${safe(ch)}</span>${revealed&&i===q.correct?'<span style="margin-left:auto">✓</span>':''}</button>`}).join('')}</div>`}
function feedback(q,chosen){const correct=chosen===q.correct;const alt=q.points && q.points[chosen]>0 && !correct;const key=state.mode==='solo'?state.solo?.sessionKey+':'+state.solo?.index:'quiz-live:'+state.roomCode+':'+state.room?.startedAt+':'+state.room?.roundKey;return `<div class="feedback ${!correct&&!alt?'warn':''}"><div class="answer-reaction" role="status">${reactionMark(correct?'🎉':alt?'🤔':'💡',key,correct?'joy':'calm')}<div><b>${correct?'Great decision!':alt?'Thoughtful alternative':'Learning moment'}</b><span>${correct?'✅ You got it!':'🧠 Every answer is a chance to build a money skill.'}</span></div></div>${!correct?`<p class="quiz-best-answer"><strong>Review the best answer:</strong> ${safe(q.choices[q.correct])}</p>`:''}<p>${safe(q.why)}</p><p style="margin-top:8px">${safe(q.tip||'')}</p></div>`}
function progress(idx,total=GAME_ROUNDS){return `<div class="progress" aria-label="Round ${idx+1} of ${total}">${Array.from({length:total},(_,i)=>`<span class="${i<idx?'done':i===idx?'current':''}"></span>`).join('')}</div>`}
// Optional worked examples: different numbers from the question, no answer revealed.
const MATH_GUIDES={
 ratio:{rule:'Divide the part by the whole, then multiply by 100.',steps:['$30 used','÷ $200 total','× 100 = 15%'],bar:[15,85],labels:['15% used','85% left']},
 combined:{rule:'Add the balances. Add the limits. Divide the totals, then multiply by 100.',steps:['$20 + $40 = $60','$200 + $400 = $600','$60 ÷ $600 × 100 = 10%'],bar:[10,90],labels:['10% used','90% left']},
 subtract:{rule:'Subtract the payment or target from the starting balance.',steps:['$350 starting','− $90','=$260']},
 limit:{rule:'Multiply the limit by the target percent. A balance below that number is below the target.',steps:['$800 limit','× 0.30','= $240 target'],bar:[30,70],labels:['30% target','70% remaining']},
 target:{rule:'Find the target balance first, then subtract it from what you owe.',steps:['$800 × 0.30 = $240','$380 − $240 = $140']},
 below:{rule:'Find the target balance. To go BELOW it, pay more than the difference.',steps:['$800 × 0.30 = $240','$380 − $240 = $140','Pay $141 → $239']},
 paidRatio:{rule:'Subtract the payment first. Divide the new balance by the limit and multiply by 100.',steps:['$360 − $120 = $240','$240 ÷ $800 × 100 = 30%'],bar:[30,70],labels:['30% used','70% left']},
 percent:{rule:'Change the percent into a decimal, then multiply by the amount.',steps:['35% = 0.35','$80 × 0.35 = $28'],bar:[35,65],labels:['35% chosen','65% remaining']},
 twice:{rule:'Find the first savings amount, then take the requested percent of that amount.',steps:['$800 × 0.25 = $200','$200 × 0.40 = $80']},
 reserve:{rule:'Multiply essential monthly costs by the number of months.',steps:['$700 each month','× 4 months','= $2,800'],blocks:['$700','$700','$700','$700']},
 reserveSum:{rule:'Add essential expenses, then multiply by the number of months.',steps:['$400 + $200 + $100 = $700','$700 × 4 = $2,800'],blocks:['$700','$700','$700','$700']},
 reserveGap:{rule:'Multiply monthly essentials by months, then subtract what is already saved.',steps:['$700 × 4 = $2,800','$2,800 − $300 = $2,500']},
 progress:{rule:'Divide savings by the goal, then multiply by 100. Subtract savings from the goal if asked how much remains.',steps:['$120 ÷ $800 × 100 = 15%','$800 − $120 = $680'],bar:[15,85],labels:['15% saved','85% to go']},
 months:{rule:'Divide the amount still needed by how much you save each month.',steps:['$240 still needed','÷ $40 per month','= 6 months'],blocks:['$40','$40','$40','$40','$40','$40']},
 monthsGap:{rule:'Subtract existing savings from the goal, then divide by the monthly deposit.',steps:['$700 − $460 = $240','$240 ÷ $40 = 6 months']},
 budget:{rule:'Multiply take-home pay by the percentage for the requested bucket.',steps:['Example income: $800','30% = 0.30','$800 × 0.30 = $240'],bar:[50,30,20],labels:['50% Needs','30% Wants','20% Savings']},
 budgetAdjust:{rule:'Find the planned amount first, then subtract the decrease (or add the increase).',steps:['$800 × 0.30 = $240','$240 − $50 = $190'],bar:[50,30,20],labels:['50% Needs','30% Wants','20% Savings']},
 total:{rule:'Add all three budget percentages. They should equal 100%.',steps:['40% + 35% + 25%','= 100%'],bar:[40,35,25],labels:['40% Needs','35% Wants','25% Savings']},
 remaining:{rule:'Subtract both known percentages from 100%.',steps:['100 − 40 − 35','= 25% remaining'],bar:[40,35,25],labels:['40% Needs','35% Wants','25% Savings']},
 shift:{rule:'Add the shifted percentage points to the receiving bucket; subtract them from the giving bucket.',steps:['40 / 35 / 25','Move 5 from Wants to Needs','45 / 30 / 25'],bar:[45,30,25],labels:['45% Needs','30% Wants','25% Savings']},
 repeated:{rule:'Multiply how much you save each month by the number of months.',steps:['$35 each month','× 4 months','= $140'],blocks:['$35','$35','$35','$35']},
 leftover:{rule:'Subtract required costs and optional spending from take-home pay.',steps:['$900 income','− $450 needs − $200 wants','= $250 remaining']},
 discount:{rule:'Find the discount, then subtract it from the original price to find the sale price.',steps:['$80 × 0.25 = $20 off','$80 − $20 = $60 sale price'],bar:[25,75],labels:['25% off','75% to pay']}
};
function guideType(game,id,level){
 const b=level==='beginner',a=level==='advanced';
 if(game==='credit'){
  if(id===0||id===7||(id>=8&&id<=15))return a?'combined':'ratio';
  if(id===2||(id>=21&&id<=24))return 'combined';
  if(id===1||(id>=16&&id<=20))return b?'subtract':a?'below':'target';
  if(id===4)return a?'below':'limit';
  if(id===5)return b?'subtract':'paidRatio';
  if(id===29&&!b&&!a)return 'paidRatio';
 }
 if(game==='pause'&&a&&id===3)return 'discount';
 if(game==='emergency'){
  if(id===0)return a?'reserveSum':'reserve';
  if(id===1||(id>=22&&id<=25))return a?'twice':'percent';
  if(id===4)return 'progress';
  if(id===5)return 'months';
  if(id>=8&&id<=15)return a?'reserveGap':'reserve';
  if(id>=16&&id<=21)return b?'months':'monthsGap';
 }
 if(game==='budget'){
  if(id===0||id===1||id===4)return 'budget';
  if(id>=8&&id<=15)return a?'budgetAdjust':'budget';
  if(id===5)return 'total';
  if(id>=22&&id<=25)return b?'total':a?'shift':'remaining';
  if(id>=26&&id<=29)return b?'repeated':a?'leftover':'percent';
 }
 return '';
}
function mathHelp(game,id,level,key){
 const guide=MATH_GUIDES[guideType(game,id,level)];if(!guide){
  const hints={credit:'Think about the card limit, the balance owed, and when payments are due.',pause:'Consider whether the purchase is needed now and what else the money could cover.',emergency:'Think about whether the expense was expected and how accessible the money needs to be.',budget:'Think about essentials, optional purchases and future goals.',invest:INV.phrases.hint};
  return `<details class="math-help" data-help-key="${safe(key)}"><summary>💡 Need a hand?</summary><div class="math-help-body"><p>${safe(hints[game])}</p></div></details>`;
 }
 const visual=guide.bar?'<div class="help-bar" aria-hidden="true">'+guide.bar.map((n,i)=>'<span class="help-seg seg-'+i+'" style="flex:'+n+'"></span>').join('')+'</div><div class="help-legend">'+guide.labels.map((label,i)=>'<span><i class="seg-'+i+'"></i>'+safe(label)+'</span>').join('')+'</div>':guide.blocks?'<div class="help-blocks" aria-label="Example equal amounts">'+guide.blocks.map(x=>'<span>'+safe(x)+'</span>').join('')+'</div>':'';
 return `<details class="math-help" data-help-key="${safe(key)}"><summary>💡 Need a hand?</summary><div class="math-help-body"><p>${safe(guide.rule)}</p><div class="help-example"><span class="help-caption">Example with different numbers</span>${visual}<div class="help-steps">${guide.steps.map(x=>`<span>${safe(x)}</span>`).join('')}</div></div></div></details>`;
}

function questionView({game,idx,question,selected,revealed,after='',footer='',disabled=false}){let g=games[game],count=state.solo?.ids?.length||GAME_ROUNDS;return `<div class="screen"><button class="backlink" data-act="home">${state.assignedGame?"← Game setup":"← Game hub"}</button><section class="panel"><div class="panel-header"><div><div class="tiny">${g.theme} ${safe(g.tag)}</div><h2>${safe(g.title)}</h2></div><span class="pill-tag">Round ${idx+1} / ${count}</span></div><div class="panel-body"><div class="round-head">${progress(idx,count)}<div class="scorebar">${footer}</div></div><div class="question-label">YOUR MONEY DECISION${game==='invest'?'':' · '+safe(LEVELS[state.solo?.level]||"Beginner")}</div>${game==='invest'?investToggle():''}<h3 class="question-text">${safe(question.q)}</h3>${compactReadControls()}${!revealed&&state.solo?.reinforcementIds?.includes(state.solo.ids[idx])?'<p class="quiz-reinforcement">🌱 Practice this skill again</p>':''}${!revealed&&!disabled?mathHelp(game,state.solo?.ids?.[idx],state.solo?.level||"beginner",`solo:${game}:${idx}:${state.solo?.ids?.[idx]}`):""}${selectedChoice(question,selected,revealed,disabled)}${revealed?feedback(question,selected):''}${after}</div></section></div>`}
function soloPoints(q,choice){return choice===q.correct?200:0} // same 200-point maximum across levels; no speed scoring
function soloSave(q,choice){return q.save && Number(q.save[choice]) || 0}
function renderSolo(){const s=state.solo, g=games[state.game];if(s.finished||s.index>=s.ids.length){app.innerHTML=`<div class="screen"><button class="backlink" data-act="home">← Game hub</button><section class="panel"><div class="panel-header"><h2>${g.theme} ${safe(g.title)}</h2><span>${s.finished?'Time is up':'All rounds complete'}</span></div><div class="panel-body finish"><div class="emoji">🏆</div><h2>You've grown your money mindset.</h2><p>${s.history.length} of ${s.ids.length} questions answered.</p><div class="medals"><div class="medal"><b>${s.score.toLocaleString()}</b><span>Practice points earned</span></div>${state.game==='invest'?'':`<div class="medal"><b>${money(s.vault)}</b><span>Potential dollars protected in scenarios</span></div>`}</div>${quizReport(state.game,s.history,s.ids.length)}<div class="button-row" style="justify-content:center"><button class="btn btn-primary" data-act="solo" data-game="${state.game}">↻ Play again</button><button class="btn btn-gold" data-act="home">${state.assignedGame?"Change level or question count":"Explore other games"}</button></div><p class="footnote">Every level has the same points maximum; difficulty varies. This is simulated progress, not real money or guaranteed savings.</p></div></section></div>`;return}
const q=getQuestion(state.game,s.ids[s.index],s.level);const after=s.revealed?`<button class="btn btn-primary btn-wide" data-act="next-solo">${s.index===s.ids.length-1?'See my results →':'Next round →'}</button>`:`<button class="btn btn-primary btn-wide" data-act="submit-solo" ${s.selected===null?'disabled':''}>Lock in answer →</button>`;app.innerHTML=questionView({game:state.game,idx:s.index,question:q,selected:s.selected,revealed:s.revealed,footer:`${s.deadline?`<span class="game-timer">⏱ <b id="solo-time">${timeString(s)}</b></span>`: ''}<span class="statbadge">⭐ ${s.score} pts</span>${state.game==='invest'?'':`<span class="statbadge gold">💰 ${money(s.vault)}</span>`}`,after})}
function renderGuide(){app.innerHTML=`<div class="screen"><button class="backlink" data-act="home">← Game hub</button><section class="panel"><div class="panel-header"><div><span class="tiny">Classroom quick start</span><h2>Scan. Join. Play. Learn.</h2></div><span style="font-size:32px">📱</span></div><div class="panel-body"><ol class="setup-steps"><li>Open a game and select <strong>Host room</strong>. Choose Learn by Doing for simulated accounts or Challenge Yourself for a mixed-level quiz.</li><li>Share the <strong>direct-room QR</strong> to join this live game. You may share the permanent QR separately for solo practice. The permanent QR opens <strong>solo games only</strong>; for your live class, use the <strong>direct-room QR</strong>.</li><li>For live play, show the <strong>six-character room code</strong> so players who used the permanent QR can enter it.</li><li>Participants scan and enter a <strong>nickname</strong>. Quiz players also choose a level. Late arrivals can join while the room is active.</li><li>Everyone shares the host-selected rounds. In Learn by Doing, choices use each player's own account balances; quiz questions match the chosen level.</li><li>When the countdown ends, <strong>the game stays on the same round</strong>. The host selects <strong>Reveal answers</strong> to discuss, then <strong>Next question</strong> to advance. It never advances automatically, even after everyone answers.</li><li>Everyone sees the <strong>shared leaderboard</strong>. Learn by Doing ranks decision points since joining and shows money after debt; quiz answers earn 200 points. No speed bonus.</li></ol><div class="status">Live multiplayer needs Firebase Realtime Database + Anonymous Authentication. QR codes are just links and do not need Firebase themselves.</div><div class="button-row"><button class="btn btn-primary" data-act="home">Choose a game →</button></div><p class="footnote">The host computer must stay connected to run the room. Do not use real credit card numbers, financial account details, or student names in the game.</p></div></section></div>`}
const roleName=()=>safe(state.joinName);
function assignmentQuery(game){return '?play=solo&assigned='+encodeURIComponent(game)}
function entryUrl(game){const u=new URL('./',location.href);u.searchParams.set('play','solo');if(game&&Object.hasOwn(games,game))u.searchParams.set('assigned',game);return u.href}
function assignmentQRPanel(){return `<section class="assignment-section"><h2 class="section-title">Game-specific solo QR codes</h2><p class="section-sub">Share one code to keep players in the assigned game.</p><div class="assignment-grid">${Object.keys(games).map(id=>`<article class="assignment-card"><h3>${games[id].theme} ${safe(welcomeGames[id].title)}</h3><div class="assignment-qr" id="assigned-qr-${id}" aria-label="QR for ${safe(welcomeGames[id].title)}"></div><div class="button-row"><button class="btn btn-primary btn-sm" data-act="download-assignment-qr" data-game="${id}">Download QR</button><button class="btn btn-ghost btn-sm" data-act="copy-assignment-link" data-game="${id}">Copy link</button></div></article>`).join('')}</div></section>`}
function renderAssignmentQR(game){const el=document.getElementById('assigned-qr-'+game);if(!el)return;try{el.innerHTML=window.wealthQrSvg(entryUrl(game));el.querySelector('svg')?.setAttribute('aria-label','Scan to play '+welcomeGames[game].title)}catch(e){el.innerHTML='<span class="footnote">QR unavailable. Use Copy link.</span>'}}
async function copyAssignmentLink(game){if(!Object.hasOwn(games,game))return;try{await navigator.clipboard.writeText(entryUrl(game));toast('Game link copied.')}catch{toast('Copy this link: '+entryUrl(game))}}

function joinUrl(code){return location.origin+location.pathname+'?room='+encodeURIComponent(code)}
function renderPermanentQR(id='permanent-qr'){
 const el=document.getElementById(id);if(!el)return;
 try{el.innerHTML=window.wealthQrSvg(entryUrl());const svg=el.querySelector('svg');if(svg)svg.setAttribute('aria-label','Scan to choose a solo game')}
 catch(e){el.innerHTML='<span class="footnote">QR unavailable. Share the website link below instead.</span>';console.error(e)}
}
async function copyPermanentLink(){try{await navigator.clipboard.writeText(entryUrl());toast('Solo games link copied.')}catch{toast('Copy this link: '+entryUrl())}}
function downloadPermanentQR(game=null){
 try{
  const qr=window.wealthQrSvg(entryUrl(game)).replace('width="178" height="178"','width="1000" height="1000"').replace('aria-label="Scan to join game"','aria-label="Scan to choose solo games"');
  const image=new Image(),uri=URL.createObjectURL(new Blob([qr],{type:'image/svg+xml;charset=utf-8'}));
  image.onload=()=>{try{const canvas=document.createElement('canvas');canvas.width=1000;canvas.height=1000;const ctx=canvas.getContext('2d');ctx.fillStyle='white';ctx.fillRect(0,0,1000,1000);ctx.drawImage(image,0,0,1000,1000);canvas.toBlob(blob=>{URL.revokeObjectURL(uri);if(!blob){toast('Could not make QR image. Use Copy permanent link.');return}const url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download=game?'Wealthbuilding_'+game+'_Solo_QR.png':'Wealthbuilding_Solo_Games_QR.png';document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),10000);toast('Permanent QR code ready to save.')},'image/png')}catch(e){URL.revokeObjectURL(uri);toast('Could not create QR image: '+e.message)}};
  image.onerror=()=>{URL.revokeObjectURL(uri);toast('QR image unavailable. Use Copy permanent link.')};image.src=uri;
 }catch(e){toast('QR unavailable: '+e.message)}
}
function isGuidedRoom(r){return r?.playMode==='guided'}
const LIVE_GUIDED_TIMERS=[0,15,20,30,45,60,90,120];
const LIVE_QUIZ_TIMERS=[0,10,15,20,30,45,60,90,120];
function liveGuidedIds(game,count,seed=(Math.random()*4294967296)>>>0,avoid=lastOpener('guided-live',game)){
 const ids=guidedDeckIds(game,seed,avoid).slice(0,count);
 rememberOpener('guided-live',game,ids[0]);return ids;
}
// All players resolve the same saved IDs into the same events/dates,
// even when they join late or reload the room.
function liveGuidedEvent(r){return guidedEventFromId(r.game,r.questionIds?.[r.questionIndex],r.questionIndex,!!r.creditCalendar)}
function liveGuidedModel(r,p){return {...GUIDED_START[r.game],...(p?.model||{})}}
function liveGuidedEligible(r,p){
 // A player who joins during a reveal or after the countdown joins the next decision.
 return Number(p.joinedAt||0)<=Number(r.startedAt||0)+(r.timerSeconds===0?Number.MAX_SAFE_INTEGER:Number(r.timerSeconds||30)*1000);
}
function liveGuidedMissed(m,event){
 if(event.kind==='invest')return INV.missed(event,m);
 if(event.creditMonth){const base=prepareCreditEvent(m,event);return creditUpdateOutcome(base,event,liveGuidedMissed(base,{...event,creditMonth:0}))}
 const model={...m};
 if(event.kind==='payday'){
  model.cash+=event.amount;
  return {good:false,label:'No choice submitted',why:'Your paycheck was deposited into your spending account.',habit:'plan',model};
 }
 if(['creditNeed','pauseNeed','planned','budgetBill','shock'].includes(event.kind)){
  model.owed+=event.amount;
  return {good:false,label:'No choice submitted',why:'The necessary bill still needs to be paid. '+money(event.amount)+' is now recorded as unpaid.',habit:'bills',model};
 }
 return {good:false,label:'No choice submitted',why:'No money moved for this decision. You can join the next one.',habit:'plan',model};
}
function liveGuidedRank(r){
 const players=Object.entries(r.players||{}).map(([uid,p])=>{
  const rounds=Number(p.guidedRounds||0),helpful=Number(p.guidedHelpful||0);
  const points=Number(p.guidedDecisionPoints??2*helpful);return {...p,uid,rounds,helpful,points,rate:rounds?points/(2*rounds):0,net:guidedNet(liveGuidedModel(r,p))};
 });
 return players.sort((a,b)=>(b.rounds>0)-(a.rounds>0)||b.rate-a.rate||b.rounds-a.rounds||String(a.name).localeCompare(String(b.name)));
}
function liveGuidedLeaderboard(r,own=null){
 const rows=liveGuidedRank(r);
 if(!rows.length)return '<p class="footnote">Players will appear as they join.</p>';
 return `<div class="sim-live-ranking">${rows.map((p,i)=>`<div class="sim-rank-row ${p.uid===own?'sim-rank-me':''}"><span class="sim-rank-pos">${p.rounds?(i===0?'🥇':i===1?'🥈':i===2?'🥉':i+1):'—'}</span><div class="sim-rank-name"><b>${safe(p.name)}${p.uid===own?' (you)':''}</b><small>${p.rounds?p.points+' / '+2*p.rounds+' decision points':'Ready to play'}</small></div><div class="sim-rank-money"><b>${simMoney(p.net)}</b><small>${p.rounds?Math.round(p.rate*100)+'% decision score':'Not ranked yet'}</small></div></div>`).join('')}</div><p class="guided-foot">Ranked by decision points (%) since joining: helpful = 2, trade-off = 1. Ties favor more rounds played. Money is shown separately; no speed bonus.</p>`;
}
function liveGuidedScene(r,event,model){
 if(r.game==='invest')return INV.scene(event,model);
 if(r.refinementVersion>=23)return guidedScene(r.game,event,model);
 const scene=guidedSceneOriginal(r.game,event,model);
 scene.hint=GUIDED_SUPPORT[guidedTopic(event)]?.[0];return scene;
}
function liveGuidedView(r,p){
 if(!p||!liveGuidedEvent(r))return null;
 const event=liveGuidedEvent(r),stored=liveGuidedModel(r,p),base=r.status==='playing'?prepareCreditEvent(stored,event):stored;
 const key=r.roundKey,afterReveal=r.status==='reveal'&&p.lastResult?.key===key;
 const before=afterReveal?{...GUIDED_START[r.game],...p.lastResult.before}:base;
 const scene=liveGuidedScene(r,event,before);
 const related=scene.options.some(o=>p.habitStats?.[o.habit]?.lastQuality<2);if(related){scene.review=true;scene.hint='Try the skill again in this new situation. '+scene.hint;}
 const pending=state.liveGuidedPending;
 const mine=r.answers?.[key]?.[fb.uid];
 const selected=mine?.choice??(pending?.key===key&&pending.room===state.roomCode?pending.choice:null);
 const valid=Number.isInteger(selected)&&selected>=0&&selected<scene.options.length;
 const result=afterReveal?p.lastResult:r.status==='playing'&&valid?{...scene.options[selected],streak:decisionQuality(scene.options[selected])===2?Number(p.guidedStreak||0)+1:0}:null;
 const model=result&&r.status==='playing'?{...result.model}:base;
 const viewKey=result?key+':'+(afterReveal?p.lastResult.choice: selected):key+':open';
 const faux={game:r.game,model,start:guidedNet(GUIDED_START[r.game]),count:roundCount(r),index:r.questionIndex,history:[{value:guidedNet(GUIDED_START[r.game])},{value:guidedNet(model)}]};
 return {event,scene,before,model,result,faux,viewKey,eligible:liveGuidedEligible(r,p),selected:valid?selected:null};
}
function liveGuidedNarration(section){
 const r=state.room,p=r?.players?.[fb.uid];if(!p)return '';
 const v=liveGuidedView(r,p);
 if(section==='finances'){
  const start=guidedNet(GUIDED_START[r.game]),m=r.status==='lobby'?prepareCreditEvent(liveGuidedModel(r,p),liveGuidedEvent(r)):v?.model||liveGuidedModel(r,p);
  return guidedFinanceNarration({game:r.game,model:m,start,count:roundCount(r),history:[{value:start},...Array.from({length:p.guidedRounds||0},()=>({value:guidedNet(m)}))]});
 }
 if(r.status==='complete')return personalReportNarration(p.habitStats||{},r.game,guidedNet(GUIDED_START[r.game]),liveGuidedModel(r,p));
 if(!v)return 'Wait for your host to start the game.';
 if(v.scene.invest&&(v.result||r.status==='playing'&&v.eligible&&secondsRemaining(r)>0))return investNarration(v.scene,r.questionIndex,v.result);
 if(v.result)return 'You chose: '+v.result.label+'. '+v.result.why+' Money change: '+simDelta(guidedNet(v.model)-guidedNet(v.before))+'.';
 if(r.status==='reveal'||!v.eligible||secondsRemaining(r)<=0)return 'You can join the next decision.';
 return v.scene.prompt+' '+(v.scene.context?v.scene.context+' ':'')+v.scene.question+' Choices: '+guidedOptionOrder(r.questionIndex,v.scene.options.length).map((i,j)=>(j+1)+'. '+v.scene.options[i].label).join('. ');
}
function liveCodeCard(){
 return `<div class="code-card sim-live-code"><div class="tiny">JOIN ANY TIME</div><div class="room-code">${safe(state.roomCode)}</div><div id="qr" class="qr-wrap"><span class="footnote">Generating QR…</span></div><div class="button-row" style="justify-content:center"><button class="btn btn-ghost btn-sm" data-act="copy-link">Copy join link</button><button class="btn btn-ghost btn-sm" data-act="copy-code">Copy code</button></div></div>`;
}
function renderGuidedHost(r){
 const players=Object.values(r.players||{}),total=roundCount(r),lobby=r.status==='lobby',complete=r.status==='complete',event=liveGuidedEvent(r);
 const answerCount=Object.keys(r.answers?.[r.roundKey]||{}).filter(uid=>r.players?.[uid]).length;
 let body='';
 if(lobby){
  body=`<div class="live-grid"><div><div class="host-settings clear-host-settings">${settingsIntro()}<div class="settings-row"><label for="host-seconds">Time limit per decision</label><select id="host-seconds" data-setting="timerSeconds">${LIVE_GUIDED_TIMERS.map(n=>`<option value="${n}" ${r.timerSeconds===n?'selected':''}>${n?n+' seconds':'No time limit'}</option>`).join('')}</select></div><div class="settings-row"><label for="host-count">Number of decisions (5–40)</label><select id="host-count" data-setting="questionCount">${GUIDED_COUNTS.map(n=>`<option value="${n}" ${n===total?'selected':''}>${n} decisions</option>`).join('')}</select></div></div>${liveCodeCard()}</div><div><h3 class="compact-title">${players.length} players ready</h3><div class="roster">${players.map(p=>`<div class="roster-item">${safe(p.name)} <small>Ready ✓</small></div>`).join('')||'<p class="footnote">Waiting for players…</p>'}</div><button class="btn btn-primary btn-wide" style="margin-top:20px" data-act="host-start" ${!players.length||state.hostConfigBusy?'disabled':''}>Start live journey →</button><p class="footnote">People may join after you start. Everyone has their own money accounts and makes decisions at the same time.</p></div></div>`;
 }else if(complete){
  const winner=liveGuidedRank(r).find(p=>p.rounds);
  body=`<div class="finish"><div class="emoji">🏆</div><h2>${winner?safe(winner.name)+' leads the money habits challenge!':'Journey complete!'}</h2><p>Celebrate the decisions that helped build financial confidence.</p></div>${liveGuidedLeaderboard(r)}<div class="button-row"><button class="btn btn-primary" data-act="host-rematch">Play again with this group</button><button class="btn btn-ghost" data-act="export">Download results (CSV)</button></div>`;
 }else if(event){
  const scene=liveGuidedScene(r,event,prepareCreditEvent(GUIDED_START[r.game],event));
  if(event.kind==='creditEarly')scene.prompt='The statement closes '+creditDate(event.creditMonth,5)+'. Players decide whether to pay early or protect cash for upcoming bills.';
  if(event.kind==='creditClose')scene.prompt='The credit card statement has closed. Each player’s reported utilization and statement bill are now recorded.';
  if(event.kind==='creditDue')scene.prompt='Today is the payment due date. Players decide how much of their statement to pay.';
  if(event.kind==='creditPay')scene.prompt='There may be room in your spending account for an extra credit card payment.';
  if(event.kind==='budgetWant')scene.prompt='You want '+event.name+' for '+money(event.amount)+'. Check the money in your wants bucket.';
  if(event.kind==='recover')scene.prompt='Review your unpaid bills and available money. You have a chance to catch up or save.';
  const showing=r.status==='reveal';
  const takeaway=r.game==='invest'?(event.news+' '+INV.tip):({creditEarly:'A payment before closing may reduce the reported balance. Keep enough cash for essentials.',creditClose:'Closing day records the balance. Paying afterward reduces current debt, not that recorded snapshot.',creditDue:'Pay at least the minimum on time. Paying the full statement can help avoid purchase interest when a grace period applies.'})[event.kind]||GUIDED_HABIT[r.game];
  body=`<div class="live-grid sim-host-live"><div><div class="round-head">${progress(r.questionIndex,total)}<div class="scorebar">${timerHtml(r)}<span class="statbadge">${answerCount} / ${players.length} answered</span></div></div><div class="sim-host-question">${guidedEventBadge(event)}<p class="guided-scenario">${safe(scene.prompt)}</p><h3>${safe(scene.question)}</h3><p class="footnote">${r.game==='invest'?safe(INV.phrases.host):'Players see choices based on their own account balances.'}</p>${r.game==='invest'?investFacts(scene):''}</div>${showing?`<div class="guided-result"><strong>Discuss the money effect</strong><p>${safe(takeaway)}</p><p>Ask players how their accounts changed and why.</p></div>`:''}<div class="button-row"><button class="btn btn-primary btn-wide" data-act="${showing?'host-next':'host-reveal'}" ${state.hostBusy?'disabled':''}>${showing?(r.questionIndex+1===total?'Show final results →':'Next decision →'):'Reveal results & discuss →'}</button></div><p class="footnote">You control the pace. The game never advances automatically.</p><details class="sim-live-join"><summary>Show join QR · late players welcome</summary>${liveCodeCard()}</details></div><div><h3 class="compact-title">🏆 Live rankings</h3>${liveGuidedLeaderboard(r)}</div></div>`;
 }else body='<p class="status error">This decision could not be loaded.</p>';
 app.innerHTML=`<div class="screen"><button class="backlink" data-act="home">← Game hub</button><section class="panel"><div class="panel-header"><div><span class="tiny">LIVE LEARN BY DOING · ROOM ${safe(state.roomCode)}</span><h2>${games[r.game].theme} ${safe(welcomeGames[r.game].title)}</h2></div><span class="pill-tag">${lobby?'LOBBY':complete?'FINISHED':'DECISION '+(r.questionIndex+1)+' / '+total}</span></div><div class="panel-body">${body}</div></section></div>`;
 if(!complete){const el=document.getElementById('qr');if(el)try{el.innerHTML=window.wealthQrSvg(joinUrl(state.roomCode))}catch{el.textContent='Use the room code to join.'}}
}
function renderGuidedPlayer(r,p){
 const total=roundCount(r),game=r.game,net=guidedNet(liveGuidedModel(r,p)),v=liveGuidedView(r,p);
 const blank={game,model:r.status==='lobby'?prepareCreditEvent(liveGuidedModel(r,p),liveGuidedEvent(r)):liveGuidedModel(r,p),start:guidedNet(GUIDED_START[game]),history:[{value:guidedNet(GUIDED_START[game])},{value:net}]};
 let body='',animate=false;
 if(r.status==='lobby'){
  body=`<div class="guided-finish"><div class="guided-celebrate">🎮</div><h2>You're in, ${safe(p.name)}!</h2><p>Get familiar with your practice accounts while your host gets ready.</p></div>${guidedVisual(game,blank)}<div class="status">Waiting for the host to start</div>`;
 }else if(r.status==='complete'){
  body=`<div class="guided-finish"><div class="guided-celebrate">🏆</div><h2>Your journey is complete</h2><p>${p.guidedRounds||0} rounds completed since joining.</p></div> ${(r.progressReport||p.habitStats)?reportHabitHtml(p.habitStats||{},game,blank.model,blank.start,Object.values(p.habitStats||{}).reduce((n,c)=>n+c.good+c.learning,0),p.guidedRounds||0):''}<details class="compact-account-details"><summary>View full accounts</summary>${guidedVisual(game,blank)}</details>${readButton()}<h3 class="compact-title">Final rankings</h3>${liveGuidedLeaderboard(r,fb.uid)}<p class="guided-foot">Practice money only. Keep building your money habits.</p>`;
 }else if(v){
  const result=v.result,canChoose=r.status==='playing'&&!result&&v.eligible&&secondsRemaining(r)>0;
  const visualKey=state.roomCode+':'+v.viewKey;
  const from=result&&state.liveVisualKey!==visualKey?v.before:null;state.liveVisualKey=visualKey;animate=!!from;
  const question=result?`<div class="mini-question">${game==='invest'?investToggle():''}<span class="sim-event sim-event-plan">Your decision</span><h3 class="guided-prompt" id="guided-heading" tabindex="-1">${safe(v.scene.invest?investLabel(v.scene.options.find(o=>o.label===result.label)||result):result.label)}</h3></div>`:compactQuestion(v.event,v.scene);
  let response='';
  if(result){
   const old=guidedNet(v.before),next=guidedNet(v.model);
   const milestones=guidedMilestones({game,history:[],start:guidedNet(GUIDED_START[game])},v.before,v.model);
   response=`${guidedResultHtml(v.scene,{...result,milestones},v.before,v.model,'live:'+state.roomCode+':'+r.startedAt+':'+r.roundKey+':'+(v.selected??'missed'))}<div class="status">${r.status==='playing'?'Choice locked. Wait for the host to reveal results.':'Your host is discussing the results. Next decision coming soon.'}</div>`;
  }else if(canChoose){
   response=`<div class="guided-options">${guidedOptionOrder(r.questionIndex,v.scene.options.length).map(i=>`<button type="button" class="guided-option" data-act="live-guided-choice" data-choice="${i}" ${state.submitBusy?'disabled':''}>${safe(investLabel(v.scene.options[i]))}</button>`).join('')}</div>`;
  }else response='<div class="status">Wait for the host to start the next decision. Your accounts are ready.</div>';
  body=compactPlayHeader(game,r.questionIndex+1,total,r.questionIndex+(r.status==='reveal'?1:0),timerHtml(r),true)+compactPlayLayout(game,v.faux,from,question,response,r.status==='reveal'?`<details class="sim-live-rank-details"><summary>🏆 See live rankings</summary>${liveGuidedLeaderboard(r,fb.uid)}</details>`:'');
 }
 const active=r.status==='playing'||r.status==='reveal';
 app.innerHTML=active?`<div class="screen guided-screen guided-playing"><section class="panel"><div class="guided-panel">${body}</div></section></div>`:`<div class="screen guided-screen"><button class="backlink" data-act="home">← Game hub</button><section class="panel"><div class="guided-panel"><div class="guided-top"><span class="guided-progress-label">LIVE · ${safe(p.name)} · ${safe(state.roomCode)}</span></div><h2>${safe(welcomeGames[game].title)}</h2>${body}</div></section></div>`;
 if(animate)animateMoneyCounters();
}
async function liveGuidedAnswer(index){
 const r=state.room,code=state.roomCode,p=r?.players?.[fb.uid];
 if(!fb.ready||!isGuidedRoom(r)||!p||r.status!=='playing'||state.submitBusy||secondsRemaining(r)<=0||!liveGuidedEligible(r,p)||r.answers?.[r.roundKey]?.[fb.uid])return;
 const event=liveGuidedEvent(r);if(!event)return;
 const o=liveGuidedScene(r,event,prepareCreditEvent(liveGuidedModel(r,p),event)).options[index];if(!o)return;
 let failed=false;state.submitBusy=true;state.liveGuidedPending={room:code,key:r.roundKey,choice:index};playDecisionSound(o);render();scrollTop();
 try{await fb.sdk.set(fb.sdk.ref(fb.db,`rooms/${code}/answers/${r.roundKey}/${fb.uid}`),{choice:index})}
 catch(e){failed=true;if(state.mode==='player'&&state.roomCode===code&&state.room?.roundKey===r.roundKey){state.liveGuidedPending=null;state.liveVisualKey='';stopAllAudio();toast('Choice not saved: '+e.message);render()}}
 finally{state.submitBusy=false;if(state.mode==='player'&&state.roomCode===code&&(failed||state.room?.roundKey!==r.roundKey||state.room?.status!=='playing'))render()}
}
function applyGuidedHostAction(r,action){
 if(!r||!isGuidedRoom(r)||r.hostId!==fb.uid)return;
 const count=roundCount(r);
 if(action==='start'&&r.status==='lobby'&&Object.keys(r.players||{}).length){
  return {...r,status:'playing',questionIndex:0,roundKey:'r0',startedAt:fb.sdk.serverTimestamp(),revealedAt:null};
 }
 if(action==='reveal'&&r.status==='playing'){
  const event=liveGuidedEvent(r);if(!event)return;
  const players={...(r.players||{})};
  for(const [uid,p] of Object.entries(players)){
   if(!liveGuidedEligible(r,p))continue;
   const before=prepareCreditEvent(liveGuidedModel(r,p),event),scene=liveGuidedScene(r,event,before),idx=r.answers?.[r.roundKey]?.[uid]?.choice;
   const selected=Number.isInteger(idx)&&idx>=0&&idx<scene.options.length;
   const o=selected?scene.options[idx]:liveGuidedMissed(before,event);
   const rounds=Number(p.guidedRounds||0)+1,helpful=Number(p.guidedHelpful||0)+(o.good?1:0),quality=selected?decisionQuality(o):0,decisionPoints=Number(p.guidedDecisionPoints??2*(p.guidedHelpful||0))+quality;
   const habits={...(p.habitStats||{})};if(selected&&Object.hasOwn(HABITS,o.habit))habits[o.habit]=updateHabitCount(habits[o.habit],quality);
   players[uid]={...p,habitStats:habits,model:o.model,guidedRounds:rounds,guidedHelpful:helpful,guidedDecisionPoints:decisionPoints,guidedStreak:quality===2?Number(p.guidedStreak||0)+1:0,lastResult:{key:r.roundKey,choice:selected?idx:-1,good:o.good,quality,streak:quality===2?Number(p.guidedStreak||0)+1:0,why:o.why,label:o.label,habit:o.habit,before}};
  }
  return {...r,players,status:'reveal',revealedAt:fb.sdk.serverTimestamp()};
 }
 if(action==='next'&&r.status==='reveal'){
  if(r.questionIndex+1>=count)return {...r,status:'complete'};
  const i=r.questionIndex+1;return {...r,status:'playing',questionIndex:i,roundKey:'r'+i,startedAt:fb.sdk.serverTimestamp(),revealedAt:null};
 }
 if(action==='rematch'&&r.status==='complete'){
  return {...r,status:'lobby',questionIndex:0,roundKey:'r0',startedAt:null,revealedAt:null,questionIds:liveGuidedIds(r.game,count,undefined,r.questionIds?.[0]),creditCalendar:r.game==='credit'?1:0,progressReport:1,refinementVersion:r.game==='invest'?24:23,answers:null,players:Object.fromEntries(Object.entries(r.players||{}).map(([uid,p])=>[uid,{name:p.name,level:p.level||'beginner',score:0,vault:0,joinedAt:p.joinedAt||Date.now()}]))};
 }
}
function renderJoin(){let code=(state.roomCode||'').toUpperCase();app.innerHTML=`<div class="screen"><button class="backlink" data-act="home">← Game hub</button><section class="panel"><div class="panel-header"><div><span class="tiny">Phone player entrance</span><h2>Join a Wealthbuilding room</h2></div><span style="font-size:32px">📱</span></div><div class="panel-body"><form id="join-form" class="inputs"><label for="room-code">Room code</label><input id="room-code" name="code" maxlength="6" placeholder="ABC123" autocomplete="off" value="${safe(code)}" required><label for="nick">Your game nickname</label><input id="nick" name="nick" maxlength="20" placeholder="e.g. SavingStar" autocomplete="off" value="${safe(state.joinName)}" required>${isGuidedRoom(state.room)?'<div class="status">Learn by Doing: no level selection needed.</div>':'<label>Choose your level</label>'}<div class="level-grid" ${isGuidedRoom(state.room)?'hidden':''}>${Object.entries(LEVELS).map(([val,label])=>`<label class="level-option"><input type="radio" name="level" value="${val}" ${val==='beginner'?'checked':''}><strong>${label}</strong><small>${val==='beginner'?'Easy numbers and clear questions':val==='intermediate'?'Real-life money scenarios':'More challenging decisions'}</small></label>`).join('')}</div>${reactionSetting()}<button class="btn btn-primary btn-wide" type="submit" ${!fb.ready?'disabled':''}>Join game →</button></form>${!fb.ready?`<div class="status ${fb.error?'error':''}">${fb.error?safe(fb.error):'This room needs Firebase connected first. Ask the host to complete setup.'}</div>`:'<p class="footnote">Join even after the host starts. Learn by Doing uses personal practice accounts; quiz rooms use your chosen level. Use a nickname, not private account details.</p>'}</div></section></div>`}
function playersOf(room){return Object.entries(room?.players||{}).map(([uid,p])=>({uid,...p})).sort((a,b)=>(b.score||0)-(a.score||0)||(b.vault||0)-(a.vault||0)||(a.name||'').localeCompare(b.name||''))}
function leaderboard(room){const players=playersOf(room);if(!players.length)return '<p class="footnote">Players will appear here as they join.</p>';return `<table class="leaderboard"><thead><tr><th>#</th><th>Player</th><th>Points</th><th>Jar</th></tr></thead><tbody>${players.map((p,i)=>`<tr><td class="pos">${i===0?'🥇':i===1?'🥈':i===2?'🥉':i+1}</td><td>${safe(p.name)}<small class="level-mini">${safe(LEVELS[p.level]||'Beginner')}</small></td><td>${Number(p.score||0).toLocaleString()}</td><td>${money(p.vault)}</td></tr>`).join('')}</tbody></table>`}
const ROUND_FOCUS = {
 credit:['Calculate utilization','Set a utilization goal','Combine two cards','Choose a payment habit','Find a lower balance','Understand a payoff','Know your credit limit','Calculate percent used'],
 pause:['Emotional spending','Shopping reminders','Outside suggestions','Discount pressure','Urgent essentials','Mindful swaps','The 48-hour routine','Social influence'],
 emergency:['Choose a reserve target','Save from a savings bucket','Protect access and safety','Compare HYSA terms','Measure fund progress','Automate a contribution','Understand APY','Know a true emergency'],
 budget:['Calculate Needs','Set Savings & Extra Debt','Recognize Needs','Recognize Wants','Calculate Wants','Rebalance bucket percentages','Use extra income','Adjust to unexpected expenses']
};
function renderHost(){
 const r=state.room;if(isGuidedRoom(r)){renderGuidedHost(r);return}if(!r){app.innerHTML='<div class="screen"><div class="status">Connecting to your room…</div></div>';return}
 const players=playersOf(r),total=roundCount(r),qId=(r.questionIds||[])[r.questionIndex||0],q=games[r.game]?.questions[qId],answerCount=Object.keys(r.answers?.[r.roundKey]||{}).filter(uid=>r.players?.[uid]).length;
 let body='';
 if(r.status==='lobby'){
   body=`<div class="live-grid"><div><div class="host-settings clear-host-settings">${settingsIntro()}<div class="settings-row"><label for="host-seconds">Time limit per question</label><select id="host-seconds" data-setting="timerSeconds">${LIVE_QUIZ_TIMERS.map(n=>`<option value="${n}" ${n===Number(r.timerSeconds??15)?'selected':''}>${n?n+' seconds':'No time limit'}</option>`).join('')}</select></div><div class="settings-row"><label for="host-count">Number of questions</label><input id="host-count" type="number" data-setting="questionCount" min="1" max="30" step="1" value="${total}" inputmode="numeric" aria-describedby="question-help"></div><p class="footnote" id="question-help">Choose 1–30 questions. The bank includes 30 matched question topics per game, with 3 difficulty versions of each.</p></div><div class="code-card"><div class="tiny">ROOM CODE</div><div class="room-code">${safe(state.roomCode)}</div><div class="qr-type-label">${state.roomQrMode==='permanent'?'🎯 Permanent Solo QR — Solo only':'⚡ Direct room QR — Join this live game'}</div><div id="qr" class="qr-wrap"><span class="footnote">Generating QR…</span></div><div class="qr-toggle button-row"><button class="btn btn-sm ${state.roomQrMode==='permanent'?'btn-primary':'btn-ghost'}" data-act="qr-view" data-qr="permanent">Solo QR</button><button class="btn btn-sm ${state.roomQrMode==='direct'?'btn-primary':'btn-ghost'}" data-act="qr-view" data-qr="direct">Direct room QR</button></div><p class="footnote">${state.roomQrMode==='permanent'?'This QR is for independent practice only. It does not join your hosted room.':'This QR joins room '+safe(state.roomCode)+' directly.'}</p><p class="join-url">${safe(joinUrl(state.roomCode))}</p><div class="button-row" style="justify-content:center"><button class="btn btn-ghost btn-sm" data-act="copy-link">Copy join link</button><button class="btn btn-ghost btn-sm" data-act="copy-code">Copy room code</button></div></div><p class="footnote">Players join with their phone and pick their own level.</p></div><div><h3 class="compact-title">Players joined · ${players.length}</h3><div class="roster">${players.length?players.map(p=>`<div class="roster-item">${safe(p.name)} <small>${safe(LEVELS[p.level]||'Beginner')} ✓</small></div>`).join(''):'<p class="footnote">Waiting for players…</p>'}</div><button class="btn btn-primary btn-wide" style="margin-top:22px" data-act="host-start" ${players.length===0||state.hostConfigBusy?'disabled':''}>Start mixed-level challenge →</button><p class="footnote">${safe(totalHtml(r))}. ⏸ Host-paced: time can reach zero or everyone can answer, but only you reveal answers and move to the next round. No speed bonus.</p></div></div>`;
 } else if(r.status==='complete'){
   body=`<h3 class="compact-title">🏆 Final scoreboard</h3>${leaderboard(r)}<div class="button-row" style="margin-top:20px"><button class="btn btn-gold" data-act="export">Download scores (CSV)</button><button class="btn btn-ghost" data-act="host-rematch">New game, same players</button></div><p class="footnote">All points and jars are hypothetical. Different levels mean this is a learning-friendly leaderboard, not a standardized ability ranking.</p>`;
 } else if(!q){body='<div class="status error">The game question was not found. Please create a new room.</div>'}
 else {
   body=`<div class="live-grid"><div><div class="round-head">${progress(r.questionIndex,total)}<div class="scorebar">${timerHtml(r)}<span class="statbadge">${answerCount} / ${players.length} answered</span></div></div><div class="question-label" style="margin-top:23px">ROUND ${r.questionIndex+1} / ${total} · ${r.status==='playing'?'Thinking time':'Learning takeaway'}</div><h3 class="question-text">${safe(ROUND_FOCUS[r.game]?.[qId]||'Money decision')}</h3><div class="focus-panel"><div style="font-size:35px">📱</div><strong>${r.game==='invest'?'Same round. Choose your wording.':'Same round. Different challenge levels.'}</strong><p>${r.game==='invest'?'Each player sees the same investment concept, with their preferred wording.':'Each player receives their own level-specific question.'} ${r.status==='playing'?'You decide when to reveal and discuss answers—even after the timer reaches zero.':'Take as much time as needed to teach the idea. Only you can move everyone forward.'}</p></div>${r.status==='reveal'?`<div class="feedback"><b>Teaching takeaway (intermediate example)</b><p>${safe(q.why)}</p><p style="margin-top:7px">${safe(q.tip||'')}</p></div>`:''}<div class="button-row"><button class="btn btn-primary" data-act="${r.status==='playing'?'host-reveal':'host-next'}" ${state.hostBusy?'disabled':''}>${r.status==='playing'?'🔍 Reveal answers & discuss':r.questionIndex+1>=total?'🏆 Show final results →':'➡️ Next question →'}</button><button class="btn btn-ghost" data-act="copy-link">Share join link</button></div><div class="status" data-host-hint>⏸ Only the host controls when answers are revealed and when the next question begins. The countdown never advances the game.</div><details class="sim-live-join"><summary>Show QR · late players welcome</summary>${liveCodeCard()}</details></div><div><h3 class="compact-title">🏆 Live leaderboard</h3>${leaderboard(r)}</div></div>`;
 }
 app.innerHTML=`<div class="screen"><button class="backlink" data-act="home">← Game hub</button><section class="panel"><div class="panel-header"><div><span class="tiny">LIVE HOST · ROOM ${safe(state.roomCode)}</span><h2>${games[r.game]?.theme||'🏆'} ${safe(games[r.game]?.title||'Wealthbuilding')}</h2></div><span class="pill-tag">${safe(r.status).toUpperCase()}</span></div><div class="panel-body">${body}</div></section></div>`;
 if(r.status==='lobby')drawQR(state.roomCode);else if(r.status!=='complete'){const qr=document.getElementById('qr');if(qr)try{qr.innerHTML=window.wealthQrSvg(joinUrl(state.roomCode))}catch{qr.textContent='Use the room code to join.'}}
}
function drawQR(code){const el=$('#qr');if(!el)return;try{el.innerHTML=window.wealthQrSvg(state.roomQrMode==='direct'?joinUrl(code):entryUrl())}catch(e){el.innerHTML='<span class="footnote">QR unavailable. Use the join link below.</span>';console.error(e)}}
function renderPlayer(){
 const r=state.room;if(!r){app.innerHTML='<div class="screen"><div class="status">Connecting to room…</div></div>';return}
 const p=r.players?.[fb.uid],game=games[r.game];if(!p){renderJoin();return}if(isGuidedRoom(r)){renderGuidedPlayer(r,p);return}
 const total=roundCount(r),qid=(r.questionIds||[])[r.questionIndex||0],q=getQuestion(r.game,qid,p.level||'beginner'),mine=r.answers?.[r.roundKey]?.[fb.uid],selected=mine?.choice??state.localChoice??null,answered=mine!=null;
 let body='';
 if(r.status==='lobby'){
  body=`<div class="finish"><div class="emoji">🎮</div><h2>You're in!</h2><p>Choose your level below. Everyone shares one room, ${total} questions, and one leaderboard.</p><div class="statbadge" style="display:inline-block">Room ${safe(state.roomCode)} · ${safe(p.name)}</div>${r.game==='invest'?investToggle():`<h3 class="compact-title" style="margin-top:24px">My level: ${safe(LEVELS[p.level]||'Beginner')}</h3>${levelPicker(p.level||'beginner','player-level')}`}<p class="footnote">${r.game==='invest'?'Switch between simple and advanced wording at any time.':'You can change your level while the room is in the lobby.'} Host settings: ${safe(totalHtml(r))}.</p><h3 class="compact-title" style="margin-top:20px">Players joined: ${playersOf(r).length}</h3><div class="roster" style="max-width:420px;margin:12px auto">${playersOf(r).map(x=>`<div class="roster-item">${safe(x.name)} <small>${safe(LEVELS[x.level]||'Beginner')}</small></div>`).join('')}</div>`;
 }else if(r.status==='complete'){
  body=`<div class="finish"><div class="emoji">🏆</div><h2>Mission complete!</h2><p>You made ${total} money decisions at the ${safe(LEVELS[p.level]||'Beginner')} level. Choose one money habit to apply.</p><div class="medals"><div class="medal"><b>${Number(p.score||0).toLocaleString()}</b><span>Practice points</span></div>${r.game==='invest'?'':`<div class="medal"><b>${money(p.vault)}</b><span>Potential dollars protected</span></div>`}</div> ${quizReport(r.game,(r.questionIds||[]).flatMap((id,i)=>{const a=r.answers?.['r'+i]?.[fb.uid];if(!Number.isInteger(a?.choice))return [];return [{id,level:p.level||'beginner',correct:a.choice===getQuestion(r.game,id,p.level||'beginner').correct}]}),total)}<h3 class="compact-title">Final leaderboard</h3>${leaderboard(r)}<button class="btn btn-gold" data-act="home" style="margin-top:20px">Explore other games</button><p class="footnote">Different levels test the same concepts at different difficulty levels, so scores are for motivation rather than formal assessment.</p></div>`;
 }else if(!q){body='<div class="status error">The current question could not be loaded.</div>'}
 else{
  const reveal=r.status==='reveal';body=`<div class="round-head">${progress(r.questionIndex,total)}<div class="scorebar">${timerHtml(r)}<span class="statbadge">⭐ ${p.score||0} pts</span>${r.game==='invest'?'':`<span class="statbadge gold">💰 ${money(p.vault)}</span>`}</div></div><div class="question-label">ROUND ${r.questionIndex+1} / ${total}${r.game==='invest'?'':' · '+safe(LEVELS[p.level]||'Beginner').toUpperCase()}</div>${r.game==='invest'?investToggle():''}<h3 class="question-text">${safe(q.q)}</h3>${compactReadControls()}${!reveal&&!answered&&secondsRemaining(r)>0?mathHelp(r.game,qid,p.level||"beginner",`live:${state.roomCode}:${r.roundKey}:${qid}`):""}${selectedChoice(q,selected,reveal,answered||secondsRemaining(r)<=0)}${reveal?(answered?feedback(q,mine.choice):`<div class="feedback"><b>Round takeaway</b><p>${safe(q.why)}</p><p>${safe(q.tip||'')}</p></div>`):''}${reveal?'<div class="status success">👩‍🏫 Your host is reviewing this answer. Stay here until the host chooses Next question.</div>':answered?`<div class="status success" role="status">${reactionMark(mine.choice===q.correct?'🎉':'💡','quiz-live:'+state.roomCode+':'+r.startedAt+':'+r.roundKey,mine.choice===q.correct?'joy':'calm')} ${mine.choice===q.correct?'Correct! Great work!':'Good effort! Your host will explain the answer.'}<div class="footnote" style="margin-top:6px">🔒 Answer locked in. Wait for your host to reveal the results.</div></div>`:secondsRemaining(r)<=0?'<div class="status">⌛ Time is up! Wait for your host to reveal and explain the answer.</div>':`<button class="btn btn-primary btn-wide" data-act="player-answer" ${selected===null||state.submitBusy?'disabled':''}>Submit answer →</button>`}`;
 }
 app.innerHTML=`<div class="screen"><button class="backlink" data-act="home">← Game hub</button><section class="panel"><div class="panel-header"><div><span class="tiny">PLAYER · ${safe(p.name)} · ${safe(LEVELS[p.level]||'Beginner')} · ROOM ${safe(state.roomCode)}</span><h2>${game?.theme||'🎮'} ${safe(game?.title||'Wealthbuilding')}</h2></div><span class="pill-tag">${safe(r.status).toUpperCase()}</span></div><div class="panel-body">${body}</div></section></div>`;
}
function leaveRoom(){stopAllAudio();if(state.unsub){state.unsub();state.unsub=null}state.room=null;state.roomCode=null;state.lastWarnKey='';state.lastTimerExpiredKey='';state.lastHostCommand='';state.liveGuidedPending=null;state.liveVisualKey='' }
function updateRoomState(code){
 if(state.unsub)state.unsub();state.roomCode=code;state.lastQuestionKey='';state.lastWarnKey='';
 state.unsub=fb.sdk.onValue(fb.sdk.ref(fb.db,'rooms/'+code),snap=>{
  if(!snap.exists()){stopAllAudio();state.room=null;toast('This room is no longer available.');return}
  const next=snap.val(),prior=state.room;
  const samePhase=prior&&next.roundKey===prior.roundKey&&next.status===prior.status;
  const sameOwn=prior&&JSON.stringify(next.players?.[fb.uid])===JSON.stringify(prior.players?.[fb.uid]);
  const skipJoinRender=state.mode==='join'&&prior&&samePhase&&!next.players?.[fb.uid]&&prior.playMode===next.playMode;
  const ownAnswer=next.answers?.[next.roundKey]?.[fb.uid]?.choice;
  const beforeAnswer=prior?.answers?.[prior.roundKey]?.[fb.uid]?.choice;
  const skipPlayerRender=isGuidedRoom(next)&&state.mode==='player'&&next.status==='playing'&&samePhase&&sameOwn&&(ownAnswer===beforeAnswer||ownAnswer===state.liveGuidedPending?.choice);
  if((prior&&next.roundKey!==prior.roundKey)||next.status==='lobby'||next.status==='reveal'||next.status==='complete')state.liveGuidedPending=null;if(state.room&&(next.roundKey!==state.room.roundKey||next.status!==state.room.status||next.questionIndex!==state.room.questionIndex))stopAllAudio();if(state.room&&(next.questionIndex!==state.room.questionIndex||next.status==='lobby')){state.localChoice=null;state.lastWarnKey='';state.lastTimerExpiredKey=''}
  state.room=next;state.mode=next.hostId===fb.uid?'host':next.players?.[fb.uid]?'player':'join';state.game=next.game;if(!skipPlayerRender&&!skipJoinRender){render();if(state.mode==='player'&&isGuidedRoom(next)&&next.status==='playing'&&(!prior||!samePhase))scrollTop()}tickLive();
 },err=>toast('Live room error: '+err.message));
}
function tickLive(){
 const r=state.room;if(!r)return;
 if(r.status==='playing'&&r.startedAt){
  const left=secondsRemaining(r);
  if(!Number.isFinite(left))return;
  document.querySelectorAll('[data-seconds-left]').forEach(e=>{
    e.textContent=String(left);
    e.parentElement?.classList.toggle('urgent',left<=5);
    e.parentElement?.classList.toggle('times-up',left===0);
  });
  document.querySelectorAll('[data-time-label]').forEach(e=>{e.textContent=tr(left===0?'⌛ Time up':'⏱')});
  const warningKey=`${state.roomCode}:${r.roundKey}`;
  if(state.mode==='player'&&left===5&&state.lastWarnKey!==warningKey&&!state.submitBusy&&!r.answers?.[r.roundKey]?.[fb.uid]){
    state.lastWarnKey=warningKey;timeWarning();
  }
  if(left===0){
   if(state.mode==='player'){
    const submit=app.querySelector('[data-act="player-answer"]');if(submit)submit.disabled=true;
    app.querySelectorAll('[data-act="choose"],[data-act="live-guided-choice"]').forEach(b=>b.disabled=true);
   }
   // Refresh the time-up message once; do NOT reveal or move to next round.
   if(state.lastTimerExpiredKey!==warningKey){state.lastTimerExpiredKey=warningKey;render()}
  }
 }
 // Intentionally NO hostUpdate here. Only the host's Reveal and Next buttons
 // may update a live room, regardless of the timer or answer count.
}
function uniqueCode(){const chars='ABCDEFGHJKLMNPQRSTUVWXYZ23456789';const bytes=new Uint8Array(6);crypto.getRandomValues(bytes);return [...bytes].map(b=>chars[b%chars.length]).join('')}
async function initFirebase(){if(!cloudConfigured){render();return}try{
 const version='13.5.0';const [firebaseApp,firebaseAuth,firebaseDB]=await Promise.all([
   import(`https://www.gstatic.com/firebasejs/${version}/firebase-app.js`),
   import(`https://www.gstatic.com/firebasejs/${version}/firebase-auth.js`),
   import(`https://www.gstatic.com/firebasejs/${version}/firebase-database.js`)
 ]);
 const firebaseAppInstance=firebaseApp.initializeApp(config);fb.auth=firebaseAuth.getAuth(firebaseAppInstance);fb.db=firebaseDB.getDatabase(firebaseAppInstance);fb.sdk={...firebaseDB};const credential=await firebaseAuth.signInAnonymously(fb.auth);fb.uid=credential.user.uid;fb.sdk.onValue(fb.sdk.ref(fb.db,'.info/serverTimeOffset'),s=>{fb.clockOffset=Number(s.val()||0)},()=>{});fb.ready=true;fb.error=null;render();let params=new URLSearchParams(location.search);let room=params.get('room')||params.get('host');if(room&&/^[A-Z2-9]{6}$/i.test(room)){state.roomCode=room.toUpperCase();state.mode='join';updateRoomState(state.roomCode)}
 }catch(e){fb.error='Live setup error: '+e.message+'. Check Firebase configuration, anonymous sign-in, and authorized domain.';fb.ready=false;render();console.error(e)}}
async function createRoom(game,playMode='challenge'){
 if(state.unsub)leaveRoom();if(!fb.ready){toast('Firebase connection is needed for live rooms.');return}
 const code=uniqueCode();const guided=playMode==='guided';try{
  await fb.sdk.set(fb.sdk.ref(fb.db,'rooms/'+code),{hostId:fb.uid,game,status:'lobby',questionIndex:0,roundKey:'r0',playMode:guided?'guided':'challenge',creditCalendar:guided&&game==='credit'?1:0,progressReport:1,refinementVersion:game==='invest'?24:23,timerSeconds:guided?30:DEFAULT_TIMER_SECONDS,questionCount:DEFAULT_QUESTION_COUNT,questionIds:guided?liveGuidedIds(game,DEFAULT_QUESTION_COUNT):pickedQuestions(game,DEFAULT_QUESTION_COUNT),createdAt:fb.sdk.serverTimestamp()});
  setRoute('?host='+code);state.mode='host';state.game=game;updateRoomState(code);scrollTop();
 }catch(e){toast('Unable to create room: '+e.message)}
}
async function hostConfig(field,value){
 const r=state.room;if(!fb.ready||!r||r.hostId!==fb.uid||r.status!=='lobby'||state.hostConfigBusy)return;
 let v=Number(value);
 if(field==='timerSeconds'&&!(isGuidedRoom(r)?LIVE_GUIDED_TIMERS:LIVE_QUIZ_TIMERS).includes(v))return toast('Choose a valid time.');
 if(field==='questionCount'&&(isGuidedRoom(r)?!GUIDED_COUNTS.includes(v):(!Number.isInteger(v)||v<1||v>MAX_QUESTION_COUNT)))return toast('Choose a valid decision count.');
 if(!['timerSeconds','questionCount'].includes(field))return;
 state.hostConfigBusy=true;
 try{const updates=field==='questionCount'?{questionCount:v,questionIds:isGuidedRoom(r)?liveGuidedIds(r.game,v,undefined,r.questionIds?.[0]):pickedQuestions(r.game,v,r.questionIds?.[0]),...(isGuidedRoom(r)&&r.game==='credit'?{creditCalendar:1}:{})}:{timerSeconds:v};await fb.sdk.update(fb.sdk.ref(fb.db,'rooms/'+state.roomCode),updates)}
 catch(e){toast('Could not save host setting: '+e.message)}finally{state.hostConfigBusy=false;render()}
}
async function joinRoom(code,name,level="beginner"){if(!fb.ready){toast('Live rooms require Firebase configuration.');return}code=code.trim().toUpperCase();name=name.trim().slice(0,20);level=Object.hasOwn(LEVELS,level)?level:'beginner';if(!/^[A-Z2-9]{6}$/.test(code)){toast('Please enter the 6-character room code.');return}if(name.length<2){toast('Please choose a nickname with at least 2 characters.');return}try{let rr=fb.sdk.ref(fb.db,'rooms/'+code);let snap=await fb.sdk.get(rr);if(!snap.exists()){toast('Room not found. Check the code.');return}let room=snap.val();if(room.status==='complete'&&!room.players?.[fb.uid]){toast('This game has ended. Ask the host to start another round.');return}if(room.hostId===fb.uid){state.mode='host';updateRoomState(code);return}if(!room.players?.[fb.uid]){await fb.sdk.set(fb.sdk.ref(fb.db,`rooms/${code}/players/${fb.uid}`),{name,level,score:0,vault:0,joinedAt:fb.sdk.serverTimestamp()})}state.joinName=name;state.mode='player';setRoute('?room='+code);updateRoomState(code);scrollTop()}catch(e){toast('Unable to join: '+e.message)}}
async function setPlayerLevel(level){const r=state.room;if(!fb.ready||!r||r.status!=='lobby'||!r.players?.[fb.uid]||!Object.hasOwn(LEVELS,level))return;try{await fb.sdk.set(fb.sdk.ref(fb.db,`rooms/${state.roomCode}/players/${fb.uid}/level`),level)}catch(e){toast('Could not change level: '+e.message)}}
async function hostUpdate(action){
 const r=state.room,code=state.roomCode;if(!fb.ready||!r||r.hostId!==fb.uid||state.hostBusy)return;
 const commandKey=`${code}:${r.roundKey}:${r.status}:${action}`;
 if(state.lastHostCommand===commandKey)return;state.lastHostCommand=commandKey;
 state.hostBusy=true;
 try{
  if(isGuidedRoom(r)){
   const result=await fb.sdk.runTransaction(fb.sdk.ref(fb.db,'rooms/'+code),current=>{
    if(!current||current.roundKey!==r.roundKey||current.status!==r.status)return;
    return applyGuidedHostAction(current,action);
   },{applyLocally:false});
   if(!result.committed){state.lastHostCommand='';toast('Room changed. Try the action again.')}
   return;
  }
  if(action==='start'){
   if(!playersOf(r).length)return toast('You need at least one player.');
   await fb.sdk.update(fb.sdk.ref(fb.db,'rooms/'+code),{status:'playing',questionIndex:0,roundKey:'r0',startedAt:fb.sdk.serverTimestamp(),revealedAt:null});
  }else if(action==='reveal'){
   if(r.status!=='playing')return;
   const answerObj=r.answers?.[r.roundKey]||{};const updates={status:'reveal',revealedAt:fb.sdk.serverTimestamp()};
   for(const [uid,p]of Object.entries(r.players||{})){
    const choice=answerObj[uid]?.choice;let score=Number(p.score||0),vault=Number(p.vault||0);
    if(Number.isInteger(choice)&&choice>=0&&choice<=3){const q=getQuestion(r.game,r.questionIds[r.questionIndex],p.level||'beginner');score+=soloPoints(q,choice);vault+=soloSave(q,choice)}
    updates[`players/${uid}/score`]=score;updates[`players/${uid}/vault`]=vault;
   }
   await fb.sdk.update(fb.sdk.ref(fb.db,'rooms/'+code),updates);
  }else if(action==='next'){
   if(r.status!=='reveal')return;
   if(r.questionIndex+1>=roundCount(r))await fb.sdk.update(fb.sdk.ref(fb.db,'rooms/'+code),{status:'complete'});
   else await fb.sdk.update(fb.sdk.ref(fb.db,'rooms/'+code),{status:'playing',questionIndex:r.questionIndex+1,roundKey:'r'+(r.questionIndex+1),startedAt:fb.sdk.serverTimestamp(),revealedAt:null});
  }else if(action==='rematch'){
   const count=roundCount(r);await fb.sdk.update(fb.sdk.ref(fb.db,'rooms/'+code),{status:'lobby',questionIndex:0,roundKey:'r0',startedAt:null,revealedAt:null,questionCount:count,questionIds:pickedQuestions(r.game,count,r.questionIds?.[0]),answers:null,players:Object.fromEntries(Object.entries(r.players||{}).map(([uid,p])=>[uid,{name:p.name,level:p.level||'beginner',score:0,vault:0,joinedAt:p.joinedAt||Date.now()}]))});
  }
 }catch(e){state.lastHostCommand='';toast('Host update failed: '+e.message)}finally{state.hostBusy=false;render()}
}
async function playerAnswer(){const r=state.room,code=state.roomCode,chosen=state.localChoice;if(!fb.ready||!r||r.status!=='playing'||chosen===null||state.submitBusy)return;if(r.startedAt&&secondsRemaining(r)<=0)return toast('Time is up for this question.');if(r.answers?.[r.roundKey]?.[fb.uid])return;const q=getQuestion(r.game,r.questionIds[r.questionIndex],r.players?.[fb.uid]?.level||'beginner');playAnswerSound(chosen===q.correct);state.submitBusy=true;try{await fb.sdk.set(fb.sdk.ref(fb.db,`rooms/${code}/answers/${r.roundKey}/${fb.uid}`),{choice:chosen})}catch(e){toast('Could not submit answer: '+e.message)}finally{state.submitBusy=false;render()}}
function exportScores(){let r=state.room;if(!r)return;const lines=isGuidedRoom(r)?[(r.game==='invest'?'Rank,Nickname,Helpful Choices,Decision Points,Eligible Rounds,Portfolio Value ($)':'Rank,Nickname,Helpful Choices,Decision Points,Eligible Rounds,Money After Debt ($)')]:['Rank,Nickname,Level,Score,Practice Jar ($)'];if(isGuidedRoom(r)){liveGuidedRank(r).forEach((p,i)=>lines.push(`${p.rounds?i+1:''},"${String(p.name||'').replaceAll('"','""')}",${p.helpful},${p.points},${p.rounds},${p.net}`))}else playersOf(r).forEach((p,i)=>lines.push(`${i+1},"${(p.name||'').replaceAll('"','""')}",${p.level||'beginner'},${Number(p.score||0)},${Number(p.vault||0)}`));const csv=lines.join('\n');const blob=new Blob([csv],{type:'text/csv;charset=utf-8'});let url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download=`wealthbuilding-${state.roomCode}-scores.csv`;a.click();setTimeout(()=>URL.revokeObjectURL(url),5000)}
async function handleAction(event){const b=event.target.closest('[data-act]');if(!b)return;const action=b.dataset.act,game=b.dataset.game;unlockAudio();if(state.assignedGame&&['host-setup','live-guided-choice','create','join-screen','guide','solo-catalog','download-permanent-qr','copy-permanent-link','download-assignment-qr','copy-assignment-link','qr-view','host-start','host-reveal','host-next','host-rematch','player-answer','export','player-level','copy-link','copy-code'].includes(action))return;
 if(['home','game','guided','guided-replay','guided-next','guided-retry','challenge','solo','next-solo','solo-level','join-screen','guide','create','host-start','host-reveal','host-next','host-rematch'].includes(action))stopAllAudio();
 if(action==='home'){leaveRoom();state.mode=state.assignedGame?'game':state.playerOnly?'player-games':'home';if(state.assignedGame)state.game=state.assignedGame;state.localChoice=null;setRoute(state.assignedGame?assignmentQuery(state.assignedGame):state.playerOnly?'?play=solo':'');render();scrollTop()}
 else if(action==='solo-catalog'){const el=document.getElementById('solo-games');if(el)el.scrollIntoView({behavior:'smooth',block:'start'});}
 else if(action==='copy-permanent-link'){await copyPermanentLink();}
 else if(action==='download-permanent-qr'){downloadPermanentQR();}
 else if(action==='download-assignment-qr'&&Object.hasOwn(games,game)){downloadPermanentQR(game);}
 else if(action==='copy-assignment-link'){await copyAssignmentLink(game);}
 else if(action==='qr-view'){state.roomQrMode=b.dataset.qr==='direct'?'direct':'permanent';if(state.mode==='host')render();}
 else if(action==='game'){const target=state.assignedGame||game;if(!Object.hasOwn(games,target))return;leaveRoom();state.mode='game';state.game=target;setRoute(state.assignedGame?assignmentQuery(target):(state.playerOnly?'?play=solo&game=':'?game=')+target);render();scrollTop()}
 else if(action==='guide'){renderGuide();applyLanguage();scrollTop()}
 else if(action==='join-screen'){leaveRoom();state.mode='join';state.roomCode='';setRoute('?join=1');render();scrollTop()}
 else if(action==='invest-wording'){stopAllAudio();investAdvanced=b.dataset.wording==='advanced';try{localStorage.setItem('wealthbuilding-invest-wording',investAdvanced?'advanced':'simple')}catch{}render()}
 else if(action==='guided'){startGuided(state.assignedGame||game||state.game)}
 else if(action==='guided-replay'){startGuided(state.assignedGame||game||state.game,true)}
 else if(action==='guided-choice'){guidedChoose(Number(b.dataset.choice))}
 else if(action==='guided-next'){guidedNext()}
 else if(action==='guided-retry'){guidedRetry()}
 else if(action==='challenge'){const target=state.assignedGame||game||state.game;if(!Object.hasOwn(games,target))return;leaveRoom();state.game=target;state.mode='challenge';setRoute(guidanceRoute(target));render();scrollTop()}
 else if(action==='read-aloud'){readAloud(b.dataset.readSection||'question')}
 else if(action==='solo'){newSolo(game)}
 else if(action==='solo-level'){if(Object.hasOwn(LEVELS,b.dataset.level)){state.soloLevel=b.dataset.level;render()}}
 else if(action==='player-level'){await setPlayerLevel(b.dataset.level)}
 else if(action==='choose'){let i=Number(b.dataset.choice);if(state.mode==='solo'&&!state.solo.revealed)state.solo.selected=i;else if(state.mode==='player'&&state.room?.status==='playing'&&secondsRemaining(state.room)>0&&!state.room?.answers?.[state.room.roundKey]?.[fb.uid])state.localChoice=i;render()}
 else if(action==='submit-solo'){const s=state.solo;if(!s||s.selected===null||s.revealed||soloExpired(s))return;const q=getQuestion(state.game,s.ids[s.index],s.level);s.score+=soloPoints(q,s.selected);s.vault+=soloSave(q,s.selected);if(s.selected===q.correct)s.correct++;s.history.push({id:s.ids[s.index],level:s.level,correct:s.selected===q.correct});s.revealed=true;playAnswerSound(s.selected===q.correct);render()}
 else if(action==='next-solo'){if(state.mode!=='solo'||!state.solo?.revealed)return;const s=state.solo;if(soloExpired(s))return;if(s.adaptive){const levels=Object.keys(LEVELS);s.level=levels[nextAdaptive(levels.indexOf(s.level),s.history,'correct')]}quizReinforce(s,state.game);state.solo.index++;state.solo.selected=null;state.solo.revealed=false;render();scrollTop()}
 else if(action==='host-setup'){if(!state.playerOnly&&Object.hasOwn(games,game)){state.game=game;state.mode='host-setup';render();scrollTop()}}
 else if(action==='create'){if(!state.playerOnly)await createRoom(game,b.dataset.playMode||'challenge')}
 else if(action==='live-guided-choice'){await liveGuidedAnswer(Number(b.dataset.choice))}
 else if(action==='host-start'){await hostUpdate('start')}
 else if(action==='host-reveal'){await hostUpdate('reveal')}
 else if(action==='host-next'){await hostUpdate('next')}
 else if(action==='host-rematch'){await hostUpdate('rematch')}
 else if(action==='player-answer'){await playerAnswer()}
 else if(action==='copy-link'){try{await navigator.clipboard.writeText(joinUrl(state.roomCode));toast('Join link copied.')}catch(e){toast('Copy manually: '+joinUrl(state.roomCode))}}
 else if(action==='copy-code'){try{await navigator.clipboard.writeText(state.roomCode);toast('Room code copied.')}catch(e){toast('Room: '+state.roomCode)}}
 else if(action==='export'){exportScores()}
}
app.addEventListener('click',handleAction);
document.querySelector('.top-right [data-act=home]')?.addEventListener('click',handleAction);
document.querySelector('.brand')?.addEventListener('click',stopAllAudio);
window.addEventListener?.('pagehide',stopAllAudio);
document.addEventListener?.('visibilitychange',()=>{if(document.hidden)stopAllAudio()});
app.addEventListener('change',e=>{
 const el=e.target,field=el?.dataset?.setting;if(!field)return;
 if(field==='reaction-motion'){reactionMotion=el.checked;document.body?.classList.toggle('reduce-reactions',!reactionMotion);try{localStorage.setItem('wealthbuilding-reactions',reactionMotion?'on':'off')}catch{}return}
 if(field==='guided-count'){const n=Number(el.value);if(GUIDED_COUNTS.includes(n))state.guidedCount=n;return}
 if(field==='guided-minutes'){const n=Number(el.value);if(GUIDED_TIMES.includes(n))state.guidedMinutes=n;return}
 if(field==='guided-profile'){if(Object.hasOwn(GUIDED_PROFILES,el.value))state.guidedProfile=el.value;return}
 if(field==='guided-adaptive'){state.guidedAdaptive=el.checked;return}
 if(field==='solo-adaptive'){state.soloAdaptive=el.checked;return}
 if(field==='solo-minutes'){const n=Number(el.value);if(GUIDED_TIMES.includes(n))state.soloMinutes=n;return}
 if(field==='solo-count'){const n=Number(el.value);if(SOLO_COUNTS.includes(n))state.soloCount=n;return}
 if(field==='timerSeconds'||field==='questionCount')void hostConfig(field,el.value);
});
const soundTest=document.getElementById('sound-test');if(soundTest)soundTest.addEventListener('click',()=>{unlockAudio();playClassroomSound('right')});
const soundSwitch=document.getElementById('sound-switch');
if(soundSwitch)soundSwitch.addEventListener('click',()=>{soundEnabled=!soundEnabled;try{localStorage.setItem('wealthbuilding-sound',soundEnabled?'on':'off')}catch{}if(soundEnabled){unlockAudio();playClassroomSound('right')}else stopFeedbackAudio();soundButtonRefresh()});
installLanguageToggle();
preloadFeedback();
setInterval(tickLive,250);
setInterval(tickGuided,250);
setInterval(tickSolo,250);
app.addEventListener('pointerdown',unlockAudio,{passive:true});
app.addEventListener('submit',e=>{if(e.target.id==='join-form'){e.preventDefault();const f=new FormData(e.target);joinRoom(String(f.get('code')||''),String(f.get('nick')||''),String(f.get('level')||'beginner'))}});
(function boot(){let qs=new URLSearchParams(location.search),game=qs.get('game'),room=qs.get('room')||qs.get('host'),assigned=qs.get('assigned');if(assigned&&Object.hasOwn(games,assigned)){state.assignedGame=assigned;state.playerOnly=true;state.game=assigned;state.mode='game';setRoute(assignmentQuery(assigned));render();return;}state.playerOnly=qs.get('play')==='solo'&&!room&&!qs.get('join');if(room&&/^[A-Z2-9]{6}$/i.test(room)){state.roomCode=room.toUpperCase();state.mode='join'}else if(qs.get('join')==='1'){state.mode='join'}else if(game&&games[game]){state.game=game;state.mode='game'}else if(state.playerOnly){state.mode='player-games'}render();initFirebase()})();
