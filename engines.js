/* Fitme adaptive engines: deterministic, offline-first fitness planning. */
(function(){
  const GOALS={build_muscle:'Build muscle',fat_loss:'Lose body fat',body_recomposition:'Body recomposition',v_taper:'V-taper physique',strength:'Strength development',general_fitness:'General fitness',endurance:'Endurance and conditioning',maintenance:'Weight maintenance'};
  const DAYS=['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday'];
  const CATALOG=[
    {n:'Push-up',m:'chest',e:['bodyweight'],p:'push',sets:3,reps:'6–12',cue:'Keep a straight line from head to heels. Use an incline if needed.'},
    {n:'Dumbbell floor press',m:'chest',e:['dumbbells'],p:'push',sets:3,reps:'8–12',cue:'Lower under control until upper arms gently touch the floor.'},
    {n:'Barbell bench press',m:'chest',e:['barbell','bench'],p:'push',sets:3,reps:'5–8',cue:'Use a spotter or safety arms; keep wrists stacked over elbows.'},
    {n:'Machine chest press',m:'chest',e:['machines'],p:'push',sets:3,reps:'8–12',cue:'Set handles around mid-chest and avoid locking elbows hard.'},
    {n:'Band chest press',m:'chest',e:['resistance_bands'],p:'push',sets:3,reps:'10–15',cue:'Anchor the band securely behind you and press smoothly.'},
    {n:'One-arm dumbbell row',m:'back',e:['dumbbells'],p:'pull',sets:3,reps:'8–12/side',cue:'Brace your torso and pull your elbow toward your hip.'},
    {n:'Inverted row',m:'back',e:['barbell'],p:'pull',sets:3,reps:'6–12',cue:'Use a securely fixed bar; keep hips aligned with shoulders.'},
    {n:'Resistance-band row',m:'back',e:['resistance_bands'],p:'pull',sets:3,reps:'10–15',cue:'Pull elbows back and pause without shrugging.'},
    {n:'Lat pulldown',m:'back',e:['machines'],p:'pull',sets:3,reps:'8–12',cue:'Pull toward upper chest without leaning far backward.'},
    {n:'Dumbbell pullover',m:'back',e:['dumbbells'],p:'pull',sets:2,reps:'10–15',cue:'Use a comfortable shoulder range and keep ribs down.'},
    {n:'Pike push-up',m:'shoulders',e:['bodyweight'],p:'push',sets:3,reps:'5–10',cue:'Keep hips high and lower head between hands with control.'},
    {n:'Dumbbell shoulder press',m:'shoulders',e:['dumbbells'],p:'push',sets:3,reps:'8–12',cue:'Brace your core; do not arch your lower back.'},
    {n:'Dumbbell lateral raise',m:'shoulders',e:['dumbbells'],p:'isolation',sets:3,reps:'12–20',cue:'Use light weights, soft elbows and no swinging.'},
    {n:'Band lateral raise',m:'shoulders',e:['resistance_bands'],p:'isolation',sets:3,reps:'12–20',cue:'Raise smoothly to about shoulder height.'},
    {n:'Machine shoulder press',m:'shoulders',e:['machines'],p:'push',sets:3,reps:'8–12',cue:'Adjust seat so handles start around shoulder height.'},
    {n:'Bodyweight squat',m:'quads',e:['bodyweight'],p:'legs',sets:3,reps:'10–20',cue:'Keep feet grounded and knees tracking with toes.'},
    {n:'Goblet squat',m:'quads',e:['dumbbells'],p:'legs',sets:3,reps:'8–12',cue:'Hold the weight close and sit between your hips.'},
    {n:'Barbell squat',m:'quads',e:['barbell'],p:'legs',sets:3,reps:'5–8',cue:'Use rack safeties and a load you can control.'},
    {n:'Leg press',m:'quads',e:['machines'],p:'legs',sets:3,reps:'10–15',cue:'Keep pelvis supported and avoid forceful knee lockout.'},
    {n:'Band squat',m:'quads',e:['resistance_bands'],p:'legs',sets:3,reps:'12–20',cue:'Keep band tension and move through a pain-free range.'},
    {n:'Dumbbell Romanian deadlift',m:'hamstrings',e:['dumbbells'],p:'hinge',sets:3,reps:'8–12',cue:'Push hips back, keep weights close and spine neutral.'},
    {n:'Barbell Romanian deadlift',m:'hamstrings',e:['barbell'],p:'hinge',sets:3,reps:'6–10',cue:'Hinge at hips and stop when hamstrings limit further motion.'},
    {n:'Glute bridge',m:'glutes',e:['bodyweight'],p:'hinge',sets:3,reps:'12–20',cue:'Squeeze glutes at the top without overextending your back.'},
    {n:'Dumbbell hip thrust',m:'glutes',e:['dumbbells','bench'],p:'hinge',sets:3,reps:'8–12',cue:'Keep chin tucked and ribs down; use a stable bench.'},
    {n:'Reverse lunge',m:'quads',e:['bodyweight'],p:'legs',sets:2,reps:'8–12/leg',cue:'Step back under control and use support if balance is uncertain.'},
    {n:'Dumbbell reverse lunge',m:'quads',e:['dumbbells'],p:'legs',sets:2,reps:'8–10/leg',cue:'Use a manageable load and keep front foot planted.'},
    {n:'Standing calf raise',m:'calves',e:['bodyweight'],p:'isolation',sets:3,reps:'12–20',cue:'Pause at the top and lower slowly.'},
    {n:'Dumbbell calf raise',m:'calves',e:['dumbbells'],p:'isolation',sets:3,reps:'12–20',cue:'Hold support for balance and use full comfortable range.'},
    {n:'Dumbbell biceps curl',m:'biceps',e:['dumbbells'],p:'isolation',sets:2,reps:'10–15',cue:'Keep elbows near your sides and avoid rocking.'},
    {n:'Band biceps curl',m:'biceps',e:['resistance_bands'],p:'isolation',sets:2,reps:'12–20',cue:'Keep shoulders relaxed and control the return.'},
    {n:'Chin-up',m:'biceps',e:['pullup_bar'],p:'pull',sets:3,reps:'assisted 4–8',cue:'Use assistance if needed; avoid kipping.'},
    {n:'Overhead triceps extension',m:'triceps',e:['dumbbells'],p:'isolation',sets:2,reps:'10–15',cue:'Keep ribs down and elbows in a comfortable position.'},
    {n:'Band triceps pressdown',m:'triceps',e:['resistance_bands'],p:'isolation',sets:2,reps:'12–20',cue:'Anchor securely and keep upper arms still.'},
    {n:'Plank',m:'core',e:['bodyweight'],p:'core',sets:2,reps:'20–45 sec',cue:'Brace abdomen and glutes; stop before hips sag.'},
    {n:'Dead bug',m:'core',e:['bodyweight'],p:'core',sets:2,reps:'8–12/side',cue:'Keep lower back gently supported as opposite limbs extend.'},
    {n:'Farmer carry',m:'core',e:['dumbbells'],p:'carry',sets:3,reps:'30–45 sec',cue:'Walk tall with weights at sides; avoid leaning.'},
    {n:'Brisk walking',m:'cardio',e:['bodyweight'],p:'cardio',sets:1,reps:'20–35 min',cue:'Use a pace where you can speak in short sentences.'},
    {n:'Stationary cycling',m:'cardio',e:['cardio'],p:'cardio',sets:1,reps:'20–30 min',cue:'Start easy and keep a sustainable cadence.'},
    {n:'Jump rope intervals',m:'cardio',e:['bodyweight'],p:'cardio',sets:6,reps:'30 sec on / 60 sec easy',cue:'Use low jumps and a clear, safe surface.'},
    {n:'Band pull-apart',m:'back',e:['resistance_bands'],p:'pull',sets:2,reps:'15–20',cue:'Keep shoulders down and spread band without arching.'}
  ];
  const SPLITS={2:[['Full Body A',['chest','back','quads','hamstrings','shoulders','core']],['Full Body B',['quads','glutes','chest','back','arms','cardio']]],3:[['Full Body A',['chest','back','quads','shoulders','core']],['Full Body B',['hamstrings','glutes','chest','back','arms']],['Full Body C',['quads','hamstrings','shoulders','back','cardio']]],4:[['Upper A',['chest','back','shoulders','biceps','triceps']],['Lower A',['quads','hamstrings','glutes','calves','core']],['Upper B',['back','chest','shoulders','biceps','triceps']],['Lower B',['quads','hamstrings','glutes','calves','core']]],5:[['Upper',['chest','back','shoulders','arms']],['Lower',['quads','hamstrings','glutes','calves']],['Conditioning + Core',['cardio','core']],['Upper Volume',['back','chest','shoulders','arms']],['Lower Volume',['quads','hamstrings','glutes','calves']]],6:[['Push',['chest','shoulders','triceps']],['Pull',['back','biceps']],['Legs A',['quads','hamstrings','glutes','calves']],['Push Volume',['chest','shoulders','triceps']],['Pull Volume',['back','biceps']],['Legs B + Core',['quads','hamstrings','glutes','calves','core']]]};
  function allowed(ex,eq){return ex.e.includes('bodyweight') || ex.e.some(x=>eq.includes(x));}
  function restrictedByProfile(ex,p){const t=String(p.limitations||'').toLowerCase();if(!t||/^(none|no|n\/a)$/i.test(t.trim()))return false;const n=ex.n.toLowerCase();if(/shoulder|rotator cuff/.test(t)&&(/shoulder press|lateral raise|pullover|pike push|overhead/.test(n)))return true;if(/knee/.test(t)&&(/squat|lunge|jump|leg press|rope/.test(n)))return true;if(/lower back|back pain|spine/.test(t)&&(/deadlift|bent-over|hinge|good morning/.test(n)))return true;if(/wrist/.test(t)&&(/push-up|plank|barbell bench|pike push/.test(n)))return true;if(/ankle/.test(t)&&(/jump|lunge|squat|calf raise|run/.test(n)))return true;if(/hip/.test(t)&&(/lunge|squat|hip thrust|deadlift/.test(n)))return true;if(/avoid running|no running/.test(t)&&/run|jump rope/.test(n))return true;return false;}
  function chooseForMuscle(m,eq,used,goal,p){let arr=CATALOG.filter(x=>x.m===m&&allowed(x,eq)&&!restrictedByProfile(x,p)&&!used.has(x.n));if(!arr.length)return null;if(goal==='strength')arr.sort((a,b)=>a.sets===3?-1:1);if(goal==='endurance'&&m==='cardio')arr.sort((a,b)=>a.n==='Brisk walking'?-1:1);return arr[0];}
  function generateWorkoutPlan(profile,week=1){
    const days=Math.max(2,Math.min(6,Number(profile.training_days_per_week)||3));const split=SPLITS[days]||SPLITS[3];const eq=(profile.equipment||[]).filter(x=>x!=='bodyweight');if(!eq.length)eq.push('bodyweight');if((profile.equipment||[]).includes('bodyweight'))eq.push('bodyweight');
    const goal=profile.primary_goal||'general_fitness';const priority=goal==='v_taper'?['back','shoulders','chest']:goal==='strength'?['chest','back','quads','hamstrings']:goal==='endurance'?['cardio','legs','core']:goal==='fat_loss'?['quads','back','chest','cardio']:['chest','back','quads','hamstrings'];
    const sessions=split.map((s,idx)=>{const used=new Set(),moves=[];let muscles=[...s[1]];if(goal==='v_taper'&&idx%2===0)muscles=['back','shoulders',...muscles];if((goal==='endurance'||goal==='fat_loss'||goal==='general_fitness')&&!muscles.includes('cardio')&&idx===split.length-1)muscles.push('cardio');for(const m of muscles){let ex=chooseForMuscle(m,eq,used,goal,profile);if(!ex&&m==='arms'){ex=chooseForMuscle('biceps',eq,used,goal,profile)||chooseForMuscle('triceps',eq,used,goal,profile);}if(ex){used.add(ex.n);moves.push({...ex,sets:profile.experience_level==='beginner'?Math.max(2,ex.sets-1):ex.sets,reps:goal==='strength'&&['push','pull','legs','hinge'].includes(ex.p)?'4–8':goal==='endurance'&&ex.p!=='cardio'?'12–20':ex.reps});}}
      if(!moves.length){moves.push({...CATALOG.find(x=>x.n==='Brisk walking'),sets:1});}
      const dayNames=days===2?['Monday','Thursday']:days===3?['Monday','Wednesday','Friday']:days===4?['Monday','Tuesday','Thursday','Saturday']:days===5?['Monday','Tuesday','Thursday','Friday','Saturday']:['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];
      const progression=week<=2?'Learn technique and leave 3–4 reps in reserve.':week<=5?'Add repetitions gradually while leaving 2–3 reps in reserve.':week<=7?'When all sets reach the top of the range, add the smallest load increment.':'Use a slightly easier week: reduce sets by about one-third and focus on clean reps.';
      return {day:dayNames[idx],name:s[0],focus:s[1].join(', '),exercises:moves.map(x=>({...x,sets:week===8?Math.max(1,Math.round(x.sets*.67)):x.sets})),progression};});
    return {goal,goalLabel:GOALS[goal]||GOALS.general_fitness,daysPerWeek:days,week:Number(week)||1,equipment:eq,sessions,restDays:7-days,notes:['Warm up for 5–8 minutes and perform lighter practice sets before hard sets.','Stop a set when technique breaks down; most working sets should finish with 2–3 good reps in reserve.','Pain, injury history and medical limitations may require a qualified professional to modify exercise selection.']};
  }
  function calculateNutrition(p){
    const age=Number(p.age),h=Number(p.height_cm),w=Number(p.weight_kg),sex=p.sex||'prefer_not_to_say';const bmi=w/Math.pow(h/100,2);if(age<18)return {bmi:Number(bmi.toFixed(1)),adult:false,calories:null,maintenance:null,protein:null,carbs:null,fat:null,notes:'For users under 18, Fitme does not prescribe calorie deficits or macro targets. A parent/guardian and qualified healthcare professional or registered dietitian should guide nutrition.'};
    const bmr=10*w+6.25*h-5*age+(sex==='male'?5:sex==='female'?-161:-78);const mult={sedentary:1.2,light:1.375,moderate:1.55,high:1.725,athlete:1.9}[p.activity_level]||1.4;const maintenance=bmr*mult;const goal=p.primary_goal||'general_fitness';let delta=0;if(goal==='fat_loss')delta=-Math.min(400,maintenance*.15);if(goal==='body_recomposition'||goal==='v_taper')delta=-Math.min(200,maintenance*.07);if(goal==='build_muscle')delta=Math.min(200,maintenance*.07);if(goal==='endurance')delta=0;
    let calories=Math.round((maintenance+delta)/50)*50;calories=Math.max(1200,calories);const proteinFactor=['fat_loss','body_recomposition','v_taper','build_muscle','strength'].includes(goal)?1.8:1.5;const protein=Math.round(w*proteinFactor);const fat=Math.round(w*.8);const carbs=Math.max(0,Math.round((calories-protein*4-fat*9)/4));return {bmi:Number(bmi.toFixed(1)),adult:true,calories,maintenance:Math.round(maintenance/50)*50,protein,carbs,fat,goal,notes:'Estimates only. Adjust after 2–3 weeks using average weight, waist, hunger, energy and training performance. Do not treat BMI as a diagnosis.'};
  }
  const FOODS=[
    {name:'Eggs',serving:'2 large eggs (about 100 g)',group:'protein',kcal:144,p:13,c:1,f:10,tags:['balanced','vegetarian','budget'],allergens:['eggs']},
    {name:'Chicken breast',serving:'100 g cooked',group:'protein',kcal:165,p:31,c:0,f:4,tags:['balanced','high_protein','budget']},
    {name:'Bangus or tilapia',serving:'120 g cooked',group:'protein',kcal:128,p:26,c:0,f:3,tags:['balanced','high_protein','pescatarian','budget'],allergens:['fish']},
    {name:'Canned tuna in water',serving:'100 g drained',group:'protein',kcal:116,p:26,c:0,f:1,tags:['balanced','high_protein','pescatarian','budget']},
    {name:'Tokwa (tofu)',serving:'150 g',group:'protein',kcal:144,p:16,c:3,f:9,tags:['balanced','vegetarian','vegan','budget'],allergens:['soy']},
    {name:'Cooked monggo',serving:'150 g cooked',group:'protein',kcal:105,p:7,c:19,f:0,tags:['balanced','vegetarian','vegan','budget']},
    {name:'Plain yogurt',serving:'170 g',group:'protein',kcal:60,p:5,c:7,f:1,tags:['balanced','vegetarian','moderate'],allergens:['dairy']},
    {name:'Cooked rice',serving:'100 g cooked',group:'carb',kcal:130,p:2.7,c:28,f:.3,tags:['balanced','vegetarian','vegan','budget']},
    {name:'Oats',serving:'40 g dry',group:'carb',kcal:150,p:5,c:27,f:3,tags:['balanced','vegetarian','vegan','budget']},
    {name:'Sweet potato',serving:'150 g cooked',group:'carb',kcal:86,p:1.6,c:20,f:.1,tags:['balanced','vegetarian','vegan','budget']},
    {name:'Banana',serving:'1 medium',group:'fruit',kcal:89,p:1,c:23,f:.3,tags:['balanced','vegetarian','vegan','budget']},
    {name:'Mixed vegetables',serving:'150 g cooked',group:'vegetable',kcal:45,p:2,c:9,f:.3,tags:['balanced','vegetarian','vegan','budget']},
    {name:'Papaya',serving:'150 g',group:'fruit',kcal:43,p:.5,c:11,f:.3,tags:['balanced','vegetarian','vegan','budget']},
    {name:'Peanut butter',serving:'2 tbsp (32 g)',group:'fat',kcal:188,p:8,c:7,f:16,tags:['balanced','vegetarian','vegan','budget'],allergens:['peanuts']},
    {name:'Avocado',serving:'100 g',group:'fat',kcal:160,p:2,c:9,f:15,tags:['balanced','vegetarian','vegan','moderate']}
  ];
  function generateMealPlan(p,targets){
    const pref=p.dietary_pattern||'balanced';const allergy=(p.allergies||[]).join(' ').toLowerCase();const allergyAliases=[['dairy','milk','lactose'],['peanuts','peanut'],['eggs','egg'],['soy','soya'],['fish','seafood']];const blockedAllergens=allergyAliases.filter(group=>group.some(word=>allergy.includes(word))).flat();const preferences=(p.food_preferences||[]).join(' ').toLowerCase();
    let safe=FOODS.filter(f=>(f.tags.includes(pref)||pref==='high_protein'&&f.tags.includes('balanced'))&&!(f.allergens||[]).some(a=>blockedAllergens.includes(a)));
    if(p.food_budget==='budget')safe=safe.filter(f=>f.tags.includes('budget'));
    if(preferences){safe.sort((a,b)=>Number(preferences.includes(b.name.toLowerCase()))-Number(preferences.includes(a.name.toLowerCase())));}
    const pick=(group,avoid=[])=>safe.find(f=>f.group===group&&!avoid.includes(f.name))||safe.find(f=>f.group===group)||null;
    const protein1=pick('protein'),protein2=pick('protein',[protein1?.name]),carb=pick('carb'),veg=pick('vegetable'),fruit=pick('fruit'),fat=pick('fat');
    const adult=targets?.adult!==false;const pTarget=Number(targets?.protein)||0;const calorieScale=targets?.calories?Math.max(.7,Math.min(1.4,targets.calories/2200)):1;
    const definitions=[{type:'Breakfast',protein:protein1,carbs:carb,extra:fruit},{type:'Lunch',protein:protein2||protein1,carbs:carb,extra:veg},{type:'Snack',protein:protein1,carbs:fruit,extra:null},{type:'Dinner',protein:protein2||protein1,carbs:carb,extra:veg}];
    const meals=definitions.map((d,i)=>{const items=[];const add=(food,amount)=>{if(food&&amount>0)items.push({...food,amount:Number(amount.toFixed(1)),portion:`${Number(amount.toFixed(1))} × ${food.serving}`});};
      const proteinShare=[.25,.30,.15,.30][i];const pAmount=d.protein&&pTarget?Math.max(.5,Math.min(3,(pTarget*proteinShare)/Math.max(1,d.protein.p))):1;
      add(d.protein,pAmount);add(d.extra,d.extra?.group==='vegetable'?1.0:d.extra?.group==='fruit'?.8:0);if(i===3)add(fat,.35);
      const desiredKcal=targets?.calories?targets.calories*[.25,.30,.15,.30][i]:[500,650,250,600][i];const already=items.reduce((sum,x)=>sum+x.kcal*x.amount,0);const carbAmount=d.carbs?Math.max(.5,Math.min(4,(desiredKcal-already)/Math.max(1,d.carbs.kcal))):0;add(d.carbs,carbAmount);
      const totals=items.reduce((a,x)=>({kcal:a.kcal+x.kcal*x.amount,p:a.p+x.p*x.amount,c:a.c+x.c*x.amount,f:a.f+x.f*x.amount}),{kcal:0,p:0,c:0,f:0});
      return {type:d.type,items,totals:{calories:Math.round(totals.kcal),protein_g:Math.round(totals.p),carbs_g:Math.round(totals.c),fat_g:Math.round(totals.f)},idea:['Start with a protein source and add fruit or oats.','Pair a protein source with rice or another staple and vegetables.','A practical snack; use a protein-rich option that fits your diet.','Choose a varied dinner and adjust staple portions to appetite and targets.'][i]};
    });
    const daily=meals.reduce((a,m)=>({calories:a.calories+m.totals.calories,protein_g:a.protein_g+m.totals.protein_g,carbs_g:a.carbs_g+m.totals.carbs_g,fat_g:a.fat_g+m.totals.fat_g}),{calories:0,protein_g:0,carbs_g:0,fat_g:0});
    return {meals,dailyEstimate:daily,grocery:[...new Set(meals.flatMap(m=>m.items.map(x=>x.name)))],preference:pref,budget:p.food_budget||'budget',allergyNotice:allergy?`Filtered listed food suggestions against: ${p.allergies.join(', ')}. Check packaged-food labels and cross-contact separately.`:'Always check food labels for allergies and cross-contact.',disclaimer:'Portion and nutrition values are rough food-database estimates. Cooking methods, brands and actual serving sizes vary. This sample day may not exactly match your daily targets; adjust portions or swap foods. Not medical nutrition therapy.'};
  }
  function adaptFromProgress(targets,entries,goal){if(!entries||entries.length<3)return {targets,adjustment:'Log at least three weekly check-ins before Fitme suggests a trend-based adjustment.'};const sorted=[...entries].sort((a,b)=>new Date(a.recorded_on||a.date)-new Date(b.recorded_on||b.date));const recent=sorted.slice(-3);const first=Number(recent[0].weight_kg??recent[0].weight),last=Number(recent.at(-1).weight_kg??recent.at(-1).weight);const pct=(last-first)/first*100;let adjustment='Your recent weight trend is broadly stable. Keep the current targets and review again next week.';if(goal==='fat_loss'&&pct>-.15)adjustment='Weight has not moved down much across these check-ins. First verify portions and consistency; if adherence is good and energy is fine, consider a small 100–150 kcal adjustment, not a drastic cut.';if(['build_muscle','maintenance','endurance'].includes(goal)&&pct<-.5)adjustment='Your weight is trending down. Check that you are eating enough to support recovery and performance before changing training volume.';if(pct< -1||pct>1)adjustment+=' A large change can reflect hydration or measurement variation; avoid reacting to one data point.';return {targets,adjustment,weightChangePercent:Number(pct.toFixed(2))};}
  window.FitmeEngine={GOALS,CATALOG,generateWorkoutPlan,calculateNutrition,generateMealPlan,adaptFromProgress};
})();
