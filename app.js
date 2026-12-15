/* Wealthbuilding v2: mixed-level solo + Firebase-hosted live classroom games. */
const GAME_ROUNDS = 5; // fallback for rooms created by an older game version
const DEFAULT_QUESTION_COUNT = 10;
const DEFAULT_TIMER_SECONDS = 15;
const MAX_QUESTION_COUNT = 30;
function roundCount(room){return Math.min(MAX_QUESTION_COUNT,Math.max(1,Number(room?.questionIds?.length||room?.questionCount||GAME_ROUNDS)))}
function pickedQuestions(game,count){return shuffle(games[game].questions.map((_,i)=>i)).slice(0,Math.max(1,Math.min(MAX_QUESTION_COUNT,count)))}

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
function getQuestion(game,id,level){return levelQuestions[game]?.[level]?.[id]||games[game].questions[id]}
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


const $ = s=>document.querySelector(s);
const app = $('#app');
const cloudPill = $('#cloud-pill');
const safe = v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const money = n=>'$'+Math.round(n||0).toLocaleString('en-US');
const shuffle = a=>{let b=[...a];for(let i=b.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[b[i],b[j]]=[b[j],b[i]]}return b};
const config = window.WEALTHBUILDING_FIREBASE || {};
const cloudConfigured = ['apiKey','authDomain','databaseURL','projectId','appId'].every(k=>config[k] && !config[k].includes('PASTE'));
const fb = {sdk:null, auth:null, db:null, uid:null, ready:false, error:null, clockOffset:0};
const state = {mode:'home', game:'credit', solo:null, soloLevel:'beginner', soloCount:10, roomCode:null, room:null, unsub:null, localChoice:null, lastQuestionKey:'', joinName:'', joining:false, submitBusy:false, hostBusy:false, lastWarnKey:'', hostConfigBusy:false, lastHostCommand:''};
let soundEnabled = true;
let soundContext = null;
try{soundEnabled = localStorage.getItem('wealthbuilding-sound') !== 'off'}catch{}
function unlockAudio(){if(!soundEnabled)return;try{const A=window.AudioContext||window.webkitAudioContext;if(!A)return;soundContext=soundContext||new A();if(soundContext.state==='suspended')soundContext.resume().catch(()=>{});}catch{}}
function tone(freq,start,duration,volume=.075,type='sine'){
 if(!soundEnabled)return;
 try{unlockAudio();if(!soundContext)return;const osc=soundContext.createOscillator(),gain=soundContext.createGain();const t=soundContext.currentTime+start;osc.type=type;osc.frequency.setValueAtTime(freq,t);gain.gain.setValueAtTime(.001,t);gain.gain.exponentialRampToValueAtTime(Math.max(.002,volume),t+.018);gain.gain.exponentialRampToValueAtTime(.001,t+duration);osc.connect(gain).connect(soundContext.destination);osc.start(t);osc.stop(t+duration+.025)}catch{}
}
function playAnswerSound(correct){if(correct){tone(523,0,.12);tone(659,.12,.13);tone(784,.25,.22)}else{tone(330,0,.19,.063,'triangle');tone(245,.19,.32,.058,'triangle')}}
function timeWarning(){tone(700,0,.11,.04)}
function now(){return Date.now()+Number(fb.clockOffset||0)}
function secondsRemaining(room){return Math.max(0,Math.ceil((Number(room?.startedAt||0)+(Number(room?.timerSeconds)||DEFAULT_TIMER_SECONDS)*1000-now())/1000))}
function timerHtml(room){if(room?.status!=='playing'||!room.startedAt)return '';return `<span class="game-timer" data-time-display aria-label="Time left">⏱ <strong data-seconds-left>${secondsRemaining(room)}</strong>s</span>`}
function totalHtml(room){return `${Number(room?.timerSeconds)||DEFAULT_TIMER_SECONDS}s per question · ${roundCount(room)} questions`}
function soundButtonRefresh(){const el=document.getElementById('sound-switch');if(el){el.textContent=soundEnabled?'🔊 Sound on':'🔇 Sound off';el.setAttribute('aria-pressed',String(soundEnabled))}}
let toastTimeout;
function toast(s){const e=$('#toast');e.textContent=s;e.classList.add('show');clearTimeout(toastTimeout);toastTimeout=setTimeout(()=>e.classList.remove('show'),4400)}
function setRoute(query=''){history.replaceState({},'',location.pathname+query)}
function scrollTop(){window.scrollTo({top:0,behavior:'auto'})}
function render(){
  if(state.mode==='home')renderHome();
  else if(state.mode==='solo')renderSolo();
  else if(state.mode==='host')renderHost();
  else if(state.mode==='player')renderPlayer();
  else if(state.mode==='join')renderJoin();
  else if(state.mode==='game')renderGameIntro();
  cloudPill.textContent=fb.ready?'● Live rooms ready':cloudConfigured?'Connecting Firebase…':'Solo play ready';
  cloudPill.classList.toggle('off',!fb.ready);
  soundButtonRefresh();
}
function gameCard(id){const g=games[id];return `<article class="game-card"><div class="cover"><img src="${g.image}" alt="${safe(g.title)} design preview" loading="lazy"><span class="corner-label">${g.theme} ${safe(g.tag)}</span></div><div class="game-card-content"><h3>${safe(g.title)}</h3><p>${safe(g.short)}</p><div class="button-row"><button class="btn btn-primary" data-act="game" data-game="${id}">▶ Choose level & play</button><button class="btn btn-ghost" data-act="create" data-game="${id}">🏆 Host room</button></div></div></article>`}
function renderHome(){app.innerHTML=`<div class="hero"><section class="hero-main"><div class="eyebrow">✦ Streams Into Wealth presents</div><h1>Wealth<span>building.</span></h1><p>Real-life money decisions. Four interactive challenges. Choose your level, play together, and grow your financial confidence.</p><div class="hero-stats"><div><strong>4</strong><span>Financial games</span></div><div><strong>Up to 30</strong><span>Questions per game</span></div><div><strong>3</strong><span>Skill levels</span></div></div></section><section class="hero-side"><div><div class="icon-circle">🏆</div><h2>Bring the whole room.</h2><p>Host a live game, display the room code and QR, and let participants answer on their own phones.</p></div><div style="display:grid;gap:9px"><button class="btn btn-gold btn-wide" data-act="join-screen">📱 Join a live game</button><button class="btn btn-ghost btn-wide" data-act="guide">How live games work ↗</button></div></section></div><div class="section-kicker">Choose a challenge</div><h2 class="section-title">Pick your money mission</h2><p class="section-sub">No accounts or real money required to practice. Use the official game screens below; the pictures are previews.</p><section class="games-grid">${Object.keys(games).map(gameCard).join('')}</section><div class="info-strip"><span style="font-size:25px">🛡️</span><div><strong>Practice safely.</strong> All balances, points, bank rates, and savings jars are educational examples—not actual accounts, credit scores, or investment returns. Nicknames only for live games.</div></div>`}
function levelPicker(current,action='solo-level') {return `<div class="level-grid" role="group" aria-label="Choose your level">${Object.entries(LEVELS).map(([val,label])=>`<button class="level-option ${current===val?'chosen':''}" data-act="${action}" data-level="${val}" aria-pressed="${current===val}"><strong>${label}</strong><small>${val==='beginner'?'Plain language + easy numbers':val==='intermediate'?'Apply the ideas to real scenarios':'More steps + deeper decisions'}</small></button>`).join('')}</div>`}
function renderGameIntro(){const g=games[state.game];app.innerHTML=`<div class="screen"><button class="backlink" data-act="home">← All games</button><section class="panel"><div class="panel-header"><div><span class="tiny">${safe(g.tag)}</span><h2>${safe(g.title)}</h2></div><span style="font-size:39px">${g.theme}</span></div><div class="panel-body"><img src="${g.image}" alt="${safe(g.title)} visual preview" style="width:100%;max-height:330px;object-fit:cover;border-radius:17px;border:1px solid #e5ebde"><p style="color:var(--muted);line-height:1.7">${safe(g.short)} Choose the level that fits you. Play up to 30 questions from a larger bank with clear explanations.</p><h3 class="compact-title">Your level</h3>${levelPicker(state.soloLevel)}<div class="settings-row"><label for="solo-count">Solo questions</label><select id="solo-count" data-setting="solo-count">${[5,10,15,20,30].map(n=>`<option value="${n}" ${n===state.soloCount?'selected':''}>${n} questions</option>`).join('')}</select></div><p class="footnote">Every level practices the same money ideas. You can choose a different level when you play again.</p><div class="button-row"><button class="btn btn-primary" data-act="solo" data-game="${state.game}">▶ Start ${safe(LEVELS[state.soloLevel])} solo</button><button class="btn btn-gold" data-act="create" data-game="${state.game}">🏆 Host a mixed-level room</button></div>${!cloudConfigured?'<div class="status">Live rooms need Firebase setup. Solo games work immediately. See START_HERE.txt.</div>':fb.error?`<div class="status error">${safe(fb.error)}</div>`:''}</div></section></div>`}
function newSolo(game){leaveRoom();state.mode='solo';state.game=game;state.solo={level:state.soloLevel,ids:pickedQuestions(game,state.soloCount),index:0,selected:null,revealed:false,score:0,vault:0,correct:0};setRoute(`?game=${game}`);render();scrollTop()}
function selectedChoice(q,selected,revealed,disabled=false){return `<div class="choice-grid">${q.choices.map((ch,i)=>{const cls=revealed?(i===q.correct?'correct':selected===i?'wrong':''):selected===i?'active':'';return `<button type="button" class="choice ${cls}" data-act="choose" data-choice="${i}" ${revealed||disabled?'disabled':''}><span class="letter">${'ABCD'[i]}</span><span>${safe(ch)}</span>${revealed&&i===q.correct?'<span style="margin-left:auto">✓</span>':''}</button>`}).join('')}</div>`}
function feedback(q,chosen){const correct=chosen===q.correct;const alt=q.points && q.points[chosen]>0 && !correct;return `<div class="feedback ${!correct&&!alt?'warn':''}"><b>${correct?'✓ Great decision!':alt?'↗ Thoughtful alternative':'💡 Learning moment'}</b><p>${safe(q.why)}</p><p style="margin-top:8px">${safe(q.tip||'')}</p></div>`}
function progress(idx,total=GAME_ROUNDS){return `<div class="progress" aria-label="Round ${idx+1} of ${total}">${Array.from({length:total},(_,i)=>`<span class="${i<idx?'done':i===idx?'current':''}"></span>`).join('')}</div>`}
function questionView({game,idx,question,selected,revealed,after='',footer='',disabled=false}){let g=games[game],count=state.solo?.ids?.length||GAME_ROUNDS;return `<div class="screen"><button class="backlink" data-act="home">← Game hub</button><section class="panel"><div class="panel-header"><div><div class="tiny">${g.theme} ${safe(g.tag)}</div><h2>${safe(g.title)}</h2></div><span class="pill-tag">Round ${idx+1} / ${count}</span></div><div class="panel-body"><div class="round-head">${progress(idx,count)}<div class="scorebar">${footer}</div></div><div style="margin-top:24px" class="question-label">YOUR MONEY DECISION · ${safe(LEVELS[state.solo?.level]||"Beginner")}</div><h3 class="question-text">${safe(question.q)}</h3>${selectedChoice(question,selected,revealed,disabled)}${revealed?feedback(question,selected):''}${after}</div></section></div>`}
function soloPoints(q,choice){return choice===q.correct?200:0} // same 200-point maximum across levels; no speed scoring
function soloSave(q,choice){return q.save && Number(q.save[choice]) || 0}
function renderSolo(){const s=state.solo, g=games[state.game];if(s.index>=s.ids.length){app.innerHTML=`<div class="screen"><button class="backlink" data-act="home">← Game hub</button><section class="panel"><div class="panel-header"><h2>${g.theme} ${safe(g.title)}</h2><span>All rounds complete</span></div><div class="panel-body finish"><div class="emoji">🏆</div><h2>You've grown your money mindset.</h2><p>${s.ids.length} rounds of financial choices at your chosen level—and a chance to apply what you learned outside the game.</p><div class="medals"><div class="medal"><b>${s.score.toLocaleString()}</b><span>Practice points earned</span></div><div class="medal"><b>${money(s.vault)}</b><span>Potential dollars protected in scenarios</span></div></div><p>${s.correct} of ${s.ids.length} primary answers correct. Revisit any lesson and choose one habit for your future self.</p><div class="button-row" style="justify-content:center"><button class="btn btn-primary" data-act="solo" data-game="${state.game}">↻ Play again</button><button class="btn btn-gold" data-act="home">Explore other games</button></div><p class="footnote">Every level has the same points maximum; difficulty varies. This is simulated progress, not real money or guaranteed savings.</p></div></section></div>`;return}
const q=getQuestion(state.game,s.ids[s.index],s.level);const after=s.revealed?`<button class="btn btn-primary btn-wide" data-act="next-solo">${s.index===s.ids.length-1?'See my results →':'Next round →'}</button>`:`<button class="btn btn-primary btn-wide" data-act="submit-solo" ${s.selected===null?'disabled':''}>Lock in answer →</button>`;app.innerHTML=questionView({game:state.game,idx:s.index,question:q,selected:s.selected,revealed:s.revealed,footer:`<span class="statbadge">⭐ ${s.score} pts</span><span class="statbadge gold">💰 ${money(s.vault)}</span>`,after})}
function renderGuide(){app.innerHTML=`<div class="screen"><button class="backlink" data-act="home">← Game hub</button><section class="panel"><div class="panel-header"><div><span class="tiny">Classroom quick start</span><h2>Scan. Join. Play. Learn.</h2></div><span style="font-size:32px">📱</span></div><div class="panel-body"><ol class="setup-steps"><li>Open a game and select <strong>Host a live room</strong> on your laptop or smartboard.</li><li>Share the <strong>QR code or room code</strong> with participants.</li><li>Participants scan, enter a <strong>nickname</strong>, and choose <strong>Beginner, Intermediate, or Advanced</strong>.</li><li>Everyone stays in one room for the host-selected number of rounds, with questions suited to their level.</li><li>Results reveal and rounds advance automatically (the host can also advance manually) each round. Answers and explanations appear on participant phones.</li><li>Everyone sees the <strong>shared leaderboard</strong> (with level badges) and practice savings. Each correct response earns 200 points; no speed bonus.</li></ol><div class="status">Live multiplayer needs Firebase Realtime Database + Anonymous Authentication. QR codes are just links and do not need Firebase themselves.</div><div class="button-row"><button class="btn btn-primary" data-act="home">Choose a game →</button></div><p class="footnote">The host computer must stay connected to run the room. Do not use real credit card numbers, financial account details, or student names in the game.</p></div></section></div>`}
const roleName=()=>safe(state.joinName);
function joinUrl(code){return location.origin+location.pathname+'?room='+encodeURIComponent(code)}
function renderJoin(){let code=(state.roomCode||'').toUpperCase();app.innerHTML=`<div class="screen"><button class="backlink" data-act="home">← Game hub</button><section class="panel"><div class="panel-header"><div><span class="tiny">Phone player entrance</span><h2>Join a Wealthbuilding room</h2></div><span style="font-size:32px">📱</span></div><div class="panel-body"><form id="join-form" class="inputs"><label for="room-code">Room code</label><input id="room-code" name="code" maxlength="6" placeholder="ABC123" autocomplete="off" value="${safe(code)}" required><label for="nick">Your game nickname</label><input id="nick" name="nick" maxlength="20" placeholder="e.g. SavingStar" autocomplete="off" value="${safe(state.joinName)}" required><label>Choose your level</label><div class="level-grid">${Object.entries(LEVELS).map(([val,label])=>`<label class="level-option"><input type="radio" name="level" value="${val}" ${val==='beginner'?'checked':''}><strong>${label}</strong><small>${val==='beginner'?'Easy numbers and clear questions':val==='intermediate'?'Real-life money scenarios':'More challenging decisions'}</small></label>`).join('')}</div><button class="btn btn-primary btn-wide" type="submit" ${!fb.ready?'disabled':''}>Join game →</button></form>${!fb.ready?`<div class="status ${fb.error?'error':''}">${fb.error?safe(fb.error):'This room needs Firebase connected first. Ask the host to complete setup.'}</div>`:'<p class="footnote">All three levels play in the same room. You can switch your level before the host starts. Use a nickname, not private account details.</p>'}</div></section></div>`}
function playersOf(room){return Object.entries(room?.players||{}).map(([uid,p])=>({uid,...p})).sort((a,b)=>(b.score||0)-(a.score||0)||(b.vault||0)-(a.vault||0)||(a.name||'').localeCompare(b.name||''))}
function leaderboard(room){const players=playersOf(room);if(!players.length)return '<p class="footnote">Players will appear here as they join.</p>';return `<table class="leaderboard"><thead><tr><th>#</th><th>Player</th><th>Points</th><th>Jar</th></tr></thead><tbody>${players.map((p,i)=>`<tr><td class="pos">${i===0?'🥇':i===1?'🥈':i===2?'🥉':i+1}</td><td>${safe(p.name)}<small class="level-mini">${safe(LEVELS[p.level]||'Beginner')}</small></td><td>${Number(p.score||0).toLocaleString()}</td><td>${money(p.vault)}</td></tr>`).join('')}</tbody></table>`}
const ROUND_FOCUS = {
 credit:['Calculate utilization','Set a utilization goal','Combine two cards','Choose a payment habit','Find a lower balance','Understand a payoff','Know your credit limit','Calculate percent used'],
 pause:['Emotional spending','Shopping reminders','Outside suggestions','Discount pressure','Urgent essentials','Mindful swaps','The 48-hour routine','Social influence'],
 emergency:['Choose a reserve target','Save from a savings bucket','Protect access and safety','Compare HYSA terms','Measure fund progress','Automate a contribution','Understand APY','Know a true emergency'],
 budget:['Calculate Needs','Set Savings & Extra Debt','Recognize Needs','Recognize Wants','Calculate Wants','Rebalance bucket percentages','Use extra income','Adjust to unexpected expenses']
};
function renderHost(){
 const r=state.room;if(!r){app.innerHTML='<div class="screen"><div class="status">Connecting to your room…</div></div>';return}
 const players=playersOf(r),total=roundCount(r),qId=(r.questionIds||[])[r.questionIndex||0],q=games[r.game]?.questions[qId],answerCount=Object.keys(r.answers?.[r.roundKey]||{}).filter(uid=>r.players?.[uid]).length;
 let body='';
 if(r.status==='lobby'){
   body=`<div class="live-grid"><div><div class="code-card"><div class="tiny">ROOM CODE</div><div class="room-code">${safe(state.roomCode)}</div><div id="qr" class="qr-wrap"><span class="footnote">Generating QR…</span></div><p class="join-url">${safe(joinUrl(state.roomCode))}</p><div class="button-row" style="justify-content:center"><button class="btn btn-ghost btn-sm" data-act="copy-link">Copy join link</button><button class="btn btn-ghost btn-sm" data-act="copy-code">Copy room code</button></div></div><p class="footnote">Players join with their phone and pick their own level.</p><div class="host-settings"><h3 class="compact-title">⚙️ Host game settings</h3><div class="settings-row"><label for="host-seconds">Time per question</label><select id="host-seconds" data-setting="timerSeconds">${[10,15,20,30].map(n=>`<option value="${n}" ${n===Number(r.timerSeconds||15)?'selected':''}>${n} seconds</option>`).join('')}</select></div><div class="settings-row"><label for="host-count">Number of questions</label><input id="host-count" type="number" data-setting="questionCount" min="1" max="30" step="1" value="${total}" inputmode="numeric" aria-describedby="question-help"></div><p class="footnote" id="question-help">Choose 1–30 questions. The bank includes 30 matched question topics per game, with 3 difficulty versions of each.</p></div></div><div><h3 class="compact-title">Players joined · ${players.length}</h3><div class="roster">${players.length?players.map(p=>`<div class="roster-item">${safe(p.name)} <small>${safe(LEVELS[p.level]||'Beginner')} ✓</small></div>`).join(''):'<p class="footnote">Waiting for players…</p>'}</div><button class="btn btn-primary btn-wide" style="margin-top:22px" data-act="host-start" ${players.length===0||state.hostConfigBusy?'disabled':''}>Start mixed-level challenge →</button><p class="footnote">${safe(totalHtml(r))}. Results appear briefly; the next round starts automatically after everyone submits or the timer runs out. No speed bonus.</p></div></div>`;
 } else if(r.status==='complete'){
   body=`<h3 class="compact-title">🏆 Final scoreboard</h3>${leaderboard(r)}<div class="button-row" style="margin-top:20px"><button class="btn btn-gold" data-act="export">Download scores (CSV)</button><button class="btn btn-ghost" data-act="host-rematch">New game, same players</button></div><p class="footnote">All points and jars are hypothetical. Different levels mean this is a learning-friendly leaderboard, not a standardized ability ranking.</p>`;
 } else if(!q){body='<div class="status error">The game question was not found. Please create a new room.</div>'}
 else {
   body=`<div class="live-grid"><div><div class="round-head">${progress(r.questionIndex,total)}<div class="scorebar">${timerHtml(r)}<span class="statbadge">${answerCount} / ${players.length} answered</span></div></div><div class="question-label" style="margin-top:23px">ROUND ${r.questionIndex+1} / ${total} · ${r.status==='playing'?'Thinking time':'Learning takeaway'}</div><h3 class="question-text">${safe(ROUND_FOCUS[r.game]?.[qId]||'Money decision')}</h3><div class="focus-panel"><div style="font-size:35px">📱</div><strong>Same round. Different challenge levels.</strong><p>Each player receives their own level-specific question. ${r.status==='playing'?'The round closes when everyone answers or the timer expires.':'Results are scored, with a brief learning takeaway before the next question.'}</p></div>${r.status==='reveal'?`<div class="feedback"><b>Teaching takeaway (intermediate example)</b><p>${safe(q.why)}</p><p style="margin-top:7px">${safe(q.tip||'')}</p></div>`:''}<div class="button-row"><button class="btn btn-primary" data-act="${r.status==='playing'?'host-reveal':'host-next'}" ${state.hostBusy?'disabled':''}>${r.status==='playing'?'Reveal now':'Next now →'}</button><button class="btn btn-ghost" data-act="copy-link">Share join link</button></div><p class="footnote">Automatic reveal when all players answer or time ends; automatic next round after 2.5 seconds. The host may override.</p></div><div><h3 class="compact-title">🏆 Live leaderboard</h3>${leaderboard(r)}</div></div>`;
 }
 app.innerHTML=`<div class="screen"><button class="backlink" data-act="home">← Game hub</button><section class="panel"><div class="panel-header"><div><span class="tiny">LIVE HOST · ROOM ${safe(state.roomCode)}</span><h2>${games[r.game]?.theme||'🏆'} ${safe(games[r.game]?.title||'Wealthbuilding')}</h2></div><span class="pill-tag">${safe(r.status).toUpperCase()}</span></div><div class="panel-body">${body}</div></section></div>`;
 if(r.status==='lobby')drawQR(state.roomCode);
}
function drawQR(code){const el=$('#qr');if(!el)return;try{el.innerHTML=window.wealthQrSvg(joinUrl(code))}catch(e){el.innerHTML='<span class="footnote">QR unavailable. Use the join link below.</span>';console.error(e)}}
function renderPlayer(){
 const r=state.room;if(!r){app.innerHTML='<div class="screen"><div class="status">Connecting to room…</div></div>';return}
 const p=r.players?.[fb.uid],game=games[r.game];if(!p){renderJoin();return}
 const total=roundCount(r),qid=(r.questionIds||[])[r.questionIndex||0],q=getQuestion(r.game,qid,p.level||'beginner'),mine=r.answers?.[r.roundKey]?.[fb.uid],selected=mine?.choice??state.localChoice??null,answered=mine!=null;
 let body='';
 if(r.status==='lobby'){
  body=`<div class="finish"><div class="emoji">🎮</div><h2>You're in!</h2><p>Choose your level below. Everyone shares one room, ${total} questions, and one leaderboard.</p><div class="statbadge" style="display:inline-block">Room ${safe(state.roomCode)} · ${safe(p.name)}</div><h3 class="compact-title" style="margin-top:24px">My level: ${safe(LEVELS[p.level]||'Beginner')}</h3>${levelPicker(p.level||'beginner','player-level')}<p class="footnote">You can change your level while the room is in the lobby. Host settings: ${safe(totalHtml(r))}.</p><h3 class="compact-title" style="margin-top:20px">Players joined: ${playersOf(r).length}</h3><div class="roster" style="max-width:420px;margin:12px auto">${playersOf(r).map(x=>`<div class="roster-item">${safe(x.name)} <small>${safe(LEVELS[x.level]||'Beginner')}</small></div>`).join('')}</div>`;
 }else if(r.status==='complete'){
  body=`<div class="finish"><div class="emoji">🏆</div><h2>Mission complete!</h2><p>You made ${total} money decisions at the ${safe(LEVELS[p.level]||'Beginner')} level. Choose one money habit to apply.</p><div class="medals"><div class="medal"><b>${Number(p.score||0).toLocaleString()}</b><span>Practice points</span></div><div class="medal"><b>${money(p.vault)}</b><span>Potential dollars protected</span></div></div><h3 class="compact-title">Final leaderboard</h3>${leaderboard(r)}<button class="btn btn-gold" data-act="home" style="margin-top:20px">Explore other games</button><p class="footnote">Different levels test the same concepts at different difficulty levels, so scores are for motivation rather than formal assessment.</p></div>`;
 }else if(!q){body='<div class="status error">The current question could not be loaded.</div>'}
 else{
  const reveal=r.status==='reveal';body=`<div class="round-head">${progress(r.questionIndex,total)}<div class="scorebar">${timerHtml(r)}<span class="statbadge">⭐ ${p.score||0} pts</span><span class="statbadge gold">💰 ${money(p.vault)}</span></div></div><div class="question-label" style="margin-top:22px">ROUND ${r.questionIndex+1} / ${total} · ${safe(LEVELS[p.level]||'Beginner').toUpperCase()}</div><h3 class="question-text">${safe(q.q)}</h3>${selectedChoice(q,selected,reveal,answered)}${reveal?feedback(q,answered?mine.choice:-1):''}${reveal?'<div class="status success">✓ Results shown. Next question starts automatically.</div>':answered?'<div class="status success">✓ Answer submitted. The round moves on when everyone answers or time ends.</div>':`<button class="btn btn-primary btn-wide" data-act="player-answer" ${selected===null||state.submitBusy?'disabled':''}>Submit answer →</button>`}`;
 }
 app.innerHTML=`<div class="screen"><button class="backlink" data-act="home">← Game hub</button><section class="panel"><div class="panel-header"><div><span class="tiny">PLAYER · ${safe(p.name)} · ${safe(LEVELS[p.level]||'Beginner')} · ROOM ${safe(state.roomCode)}</span><h2>${game?.theme||'🎮'} ${safe(game?.title||'Wealthbuilding')}</h2></div><span class="pill-tag">${safe(r.status).toUpperCase()}</span></div><div class="panel-body">${body}</div></section></div>`;
}
function leaveRoom(){if(state.unsub){state.unsub();state.unsub=null}state.room=null;state.roomCode=null;state.lastWarnKey='';state.lastHostCommand='' }
function updateRoomState(code){
 if(state.unsub)state.unsub();state.roomCode=code;state.lastQuestionKey='';state.lastWarnKey='';
 state.unsub=fb.sdk.onValue(fb.sdk.ref(fb.db,'rooms/'+code),snap=>{
  if(!snap.exists()){state.room=null;toast('This room is no longer available.');return}
  const next=snap.val();if(state.room&&(next.questionIndex!==state.room.questionIndex||next.status==='lobby')){state.localChoice=null;state.lastWarnKey=''}
  state.room=next;state.mode=next.hostId===fb.uid?'host':next.players?.[fb.uid]?'player':'join';state.game=next.game;render();tickLive();
 },err=>toast('Live room error: '+err.message));
}
function tickLive(){
 const r=state.room;if(!r)return;
 if(r.status==='playing'&&r.startedAt){
  const left=secondsRemaining(r);document.querySelectorAll('[data-seconds-left]').forEach(e=>{e.textContent=String(left);e.parentElement?.classList.toggle('urgent',left<=5)});
  if(left===0&&state.mode==='player'){const submit=app.querySelector('[data-act="player-answer"]');if(submit)submit.disabled=true}
  const warningKey=`${state.roomCode}:${r.roundKey}`;
  if(state.mode==='player'&&left===5&&state.lastWarnKey!==warningKey&&!r.answers?.[r.roundKey]?.[fb.uid]){state.lastWarnKey=warningKey;timeWarning()}
 }
 if(state.mode!=='host'||r.hostId!==fb.uid||state.hostBusy)return;
 if(r.status==='playing'){
  const users=Object.keys(r.players||{}),ans=r.answers?.[r.roundKey]||{};
  const allAnswered=users.length>0&&users.every(uid=>Object.hasOwn(ans,uid));
  const timedOut=Boolean(r.startedAt)&&secondsRemaining(r)<=0;
  if(allAnswered||timedOut)void hostUpdate('reveal');
 }else if(r.status==='reveal'&&r.revealedAt&&now()-Number(r.revealedAt)>=2500){void hostUpdate('next')}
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
async function createRoom(game){
 if(state.unsub)leaveRoom();if(!fb.ready){toast('Firebase connection is needed for live rooms.');return}
 const code=uniqueCode();try{
  await fb.sdk.set(fb.sdk.ref(fb.db,'rooms/'+code),{hostId:fb.uid,game,status:'lobby',questionIndex:0,roundKey:'r0',timerSeconds:DEFAULT_TIMER_SECONDS,questionCount:DEFAULT_QUESTION_COUNT,questionIds:pickedQuestions(game,DEFAULT_QUESTION_COUNT),createdAt:fb.sdk.serverTimestamp()});
  setRoute('?host='+code);state.mode='host';state.game=game;updateRoomState(code);scrollTop();
 }catch(e){toast('Unable to create room: '+e.message)}
}
async function hostConfig(field,value){
 const r=state.room;if(!fb.ready||!r||r.hostId!==fb.uid||r.status!=='lobby'||state.hostConfigBusy)return;
 let v=Number(value);
 if(field==='timerSeconds'&&!([10,15,20,30].includes(v)))return toast('Choose 10, 15, 20, or 30 seconds.');
 if(field==='questionCount'&&(!Number.isInteger(v)||v<1||v>MAX_QUESTION_COUNT))return toast('Choose 1–30 questions.');
 if(!['timerSeconds','questionCount'].includes(field))return;
 state.hostConfigBusy=true;
 try{const updates=field==='questionCount'?{questionCount:v,questionIds:pickedQuestions(r.game,v)}:{timerSeconds:v};await fb.sdk.update(fb.sdk.ref(fb.db,'rooms/'+state.roomCode),updates)}
 catch(e){toast('Could not save host setting: '+e.message)}finally{state.hostConfigBusy=false;render()}
}
async function joinRoom(code,name,level="beginner"){if(!fb.ready){toast('Live rooms require Firebase configuration.');return}code=code.trim().toUpperCase();name=name.trim().slice(0,20);level=Object.hasOwn(LEVELS,level)?level:'beginner';if(!/^[A-Z2-9]{6}$/.test(code)){toast('Please enter the 6-character room code.');return}if(name.length<2){toast('Please choose a nickname with at least 2 characters.');return}try{let rr=fb.sdk.ref(fb.db,'rooms/'+code);let snap=await fb.sdk.get(rr);if(!snap.exists()){toast('Room not found. Check the code.');return}let room=snap.val();if(room.status!=='lobby'&&!room.players?.[fb.uid]){toast('This game has started. Ask the host to make a new room.');return}if(room.hostId===fb.uid){state.mode='host';updateRoomState(code);return}if(!room.players?.[fb.uid]){await fb.sdk.set(fb.sdk.ref(fb.db,`rooms/${code}/players/${fb.uid}`),{name,level,score:0,vault:0,joinedAt:Date.now()})}state.joinName=name;state.mode='player';setRoute('?room='+code);updateRoomState(code);scrollTop()}catch(e){toast('Unable to join: '+e.message)}}
async function setPlayerLevel(level){const r=state.room;if(!fb.ready||!r||r.status!=='lobby'||!r.players?.[fb.uid]||!Object.hasOwn(LEVELS,level))return;try{await fb.sdk.set(fb.sdk.ref(fb.db,`rooms/${state.roomCode}/players/${fb.uid}/level`),level)}catch(e){toast('Could not change level: '+e.message)}}
async function hostUpdate(action){
 const r=state.room,code=state.roomCode;if(!fb.ready||!r||r.hostId!==fb.uid||state.hostBusy)return;
 const commandKey=`${code}:${r.roundKey}:${r.status}:${action}`;
 if(state.lastHostCommand===commandKey)return;state.lastHostCommand=commandKey;
 state.hostBusy=true;
 try{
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
   const count=roundCount(r);await fb.sdk.update(fb.sdk.ref(fb.db,'rooms/'+code),{status:'lobby',questionIndex:0,roundKey:'r0',startedAt:null,revealedAt:null,questionCount:count,questionIds:pickedQuestions(r.game,count),answers:null,players:Object.fromEntries(Object.entries(r.players||{}).map(([uid,p])=>[uid,{name:p.name,level:p.level||'beginner',score:0,vault:0,joinedAt:p.joinedAt||Date.now()}]))});
  }
 }catch(e){state.lastHostCommand='';toast('Host update failed: '+e.message)}finally{state.hostBusy=false;render()}
}
async function playerAnswer(){const r=state.room,code=state.roomCode,chosen=state.localChoice;if(!fb.ready||!r||r.status!=='playing'||chosen===null||state.submitBusy)return;if(r.startedAt&&secondsRemaining(r)<=0)return toast('Time is up for this question.');if(r.answers?.[r.roundKey]?.[fb.uid])return;state.submitBusy=true;try{await fb.sdk.set(fb.sdk.ref(fb.db,`rooms/${code}/answers/${r.roundKey}/${fb.uid}`),{choice:chosen});const q=getQuestion(r.game,r.questionIds[r.questionIndex],r.players?.[fb.uid]?.level||'beginner');playAnswerSound(chosen===q.correct)}catch(e){toast('Could not submit answer: '+e.message)}finally{state.submitBusy=false;render()}}
function exportScores(){let r=state.room;if(!r)return;const lines=['Rank,Nickname,Level,Score,Practice Jar ($)'];playersOf(r).forEach((p,i)=>lines.push(`${i+1},"${(p.name||'').replaceAll('"','""')}",${p.level||'beginner'},${Number(p.score||0)},${Number(p.vault||0)}`));const csv=lines.join('\n');const blob=new Blob([csv],{type:'text/csv;charset=utf-8'});let url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download=`wealthbuilding-${state.roomCode}-scores.csv`;a.click();setTimeout(()=>URL.revokeObjectURL(url),5000)}
app.addEventListener('click',async event=>{const b=event.target.closest('[data-act]');if(!b)return;const action=b.dataset.act,game=b.dataset.game;unlockAudio();if(action==='home'){leaveRoom();state.mode='home';state.localChoice=null;setRoute('');render();scrollTop()}
 else if(action==='game'){leaveRoom();state.mode='game';state.game=game;setRoute('?game='+game);render();scrollTop()}
 else if(action==='guide'){renderGuide();scrollTop()}
 else if(action==='join-screen'){leaveRoom();state.mode='join';state.roomCode='';setRoute('?join=1');render();scrollTop()}
 else if(action==='solo'){newSolo(game)}
 else if(action==='solo-level'){if(Object.hasOwn(LEVELS,b.dataset.level)){state.soloLevel=b.dataset.level;render()}}
 else if(action==='player-level'){await setPlayerLevel(b.dataset.level)}
 else if(action==='choose'){let i=Number(b.dataset.choice);if(state.mode==='solo'&&!state.solo.revealed)state.solo.selected=i;else if(state.mode==='player'&&state.room?.status==='playing'&&!state.room?.answers?.[state.room.roundKey]?.[fb.uid])state.localChoice=i;render()}
 else if(action==='submit-solo'){const s=state.solo;if(!s||s.selected===null||s.revealed)return;const q=getQuestion(state.game,s.ids[s.index],s.level);s.score+=soloPoints(q,s.selected);s.vault+=soloSave(q,s.selected);if(s.selected===q.correct)s.correct++;s.revealed=true;playAnswerSound(s.selected===q.correct);render()}
 else if(action==='next-solo'){state.solo.index++;state.solo.selected=null;state.solo.revealed=false;render();scrollTop()}
 else if(action==='create'){await createRoom(game)}
 else if(action==='host-start'){await hostUpdate('start')}
 else if(action==='host-reveal'){await hostUpdate('reveal')}
 else if(action==='host-next'){await hostUpdate('next')}
 else if(action==='host-rematch'){await hostUpdate('rematch')}
 else if(action==='player-answer'){await playerAnswer()}
 else if(action==='copy-link'){try{await navigator.clipboard.writeText(joinUrl(state.roomCode));toast('Join link copied.')}catch(e){toast('Copy manually: '+joinUrl(state.roomCode))}}
 else if(action==='copy-code'){try{await navigator.clipboard.writeText(state.roomCode);toast('Room code copied.')}catch(e){toast('Room: '+state.roomCode)}}
 else if(action==='export'){exportScores()}
});
app.addEventListener('change',e=>{
 const el=e.target,field=el?.dataset?.setting;if(!field)return;
 if(field==='solo-count'){const n=Number(el.value);if([5,10,15,20,30].includes(n))state.soloCount=n;return}
 if(field==='timerSeconds'||field==='questionCount')void hostConfig(field,el.value);
});
const soundSwitch=document.getElementById('sound-switch');
if(soundSwitch)soundSwitch.addEventListener('click',()=>{soundEnabled=!soundEnabled;try{localStorage.setItem('wealthbuilding-sound',soundEnabled?'on':'off')}catch{}if(soundEnabled){unlockAudio();tone(660,0,.12)}soundButtonRefresh()});
setInterval(tickLive,250);
app.addEventListener('pointerdown',unlockAudio,{passive:true});
app.addEventListener('submit',e=>{if(e.target.id==='join-form'){e.preventDefault();const f=new FormData(e.target);joinRoom(String(f.get('code')||''),String(f.get('nick')||''),String(f.get('level')||'beginner'))}});
(function boot(){let qs=new URLSearchParams(location.search),game=qs.get('game'),room=qs.get('room')||qs.get('host');if(room&&/^[A-Z2-9]{6}$/i.test(room)){state.roomCode=room.toUpperCase();state.mode='join'}else if(qs.get('join')==='1'){state.mode='join'}else if(game&&games[game]){state.game=game;state.mode='game'}render();initFirebase()})();
