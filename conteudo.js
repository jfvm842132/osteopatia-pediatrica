// Conteúdo da app "Osteopatia Pediátrica João Martins", em português (pt) e inglês (en).
// nivel: "112" (ligar 112), "urgencia" (urgência pediátrica já), "medico" (pediatra ou médico em 24 a 48 h), null.
// idades: "rn" recém-nascido (0 a 28 dias), "bebe" (1 a 12 meses), "crianca" (1 a 10 anos), "adol" (10 a 18 anos).
// Revê sempre com a tua prática clínica antes de publicar alterações.

const PUBMED = (t) => "https://pubmed.ncbi.nlm.nih.gov/?term=" + encodeURIComponent(t);

const REFS = {
  nice143: { txt: "NICE (2019, atualizada 2021). Fever in under 5s: assessment and initial management (NG143).", url: "https://www.nice.org.uk/guidance/ng143" },
  nice98: { txt: "NICE (2010, atualizada). Jaundice in newborn babies under 28 days (CG98).", url: "https://www.nice.org.uk/guidance/cg98" },
  nice1: { txt: "NICE (2015, atualizada 2019). Gastro-oesophageal reflux disease in children and young people (NG1).", url: "https://www.nice.org.uk/guidance/ng1" },
  nice84: { txt: "NICE (2009). Diarrhoea and vomiting caused by gastroenteritis in under 5s (CG84).", url: "https://www.nice.org.uk/guidance/cg84" },
  nice99: { txt: "NICE (2010, atualizada 2017). Constipation in children and young people (CG99).", url: "https://www.nice.org.uk/guidance/cg99" },
  nice9: { txt: "NICE (2015, atualizada 2021). Bronchiolitis in children: diagnosis and management (NG9).", url: "https://www.nice.org.uk/guidance/ng9" },
  nice232: { txt: "NICE (2023). Head injury: assessment and early management (NG232).", url: "https://www.nice.org.uk/guidance/ng232" },
  ipg149: { txt: "NICE (2005). Division of ankyloglossia (tongue-tie) for breastfeeding (IPG149).", url: "https://www.nice.org.uk/guidance/ipg149" },
  cksLimp: { txt: "NICE CKS. Limp in children.", url: "https://cks.nice.org.uk/topics/limp-in-children/" },
  cksColic: { txt: "NICE CKS. Colic – infantile.", url: "https://cks.nice.org.uk/topics/colic-infantile/" },
  cksFebrile: { txt: "NICE CKS. Febrile seizure.", url: "https://cks.nice.org.uk/topics/febrile-seizure/" },
  cksTorticollis: { txt: "NICE CKS. Neck pain – acute torticollis.", url: "https://cks.nice.org.uk/topics/neck-pain-acute-torticollis/" },
  nhsSids: { txt: "NHS. Sudden infant death syndrome (SIDS): how to reduce the risk.", url: "https://www.nhs.uk/conditions/sudden-infant-death-syndrome-sids/" },
  benninga2016: { txt: "Benninga MA et al. (2016). Childhood functional gastrointestinal disorders: neonate/toddler (Rome IV). Gastroenterology, 150(6), 1443–1455.", url: PUBMED("Childhood Functional Gastrointestinal Disorders: Neonate/Toddler Benninga 2016") },
  carnes2018: { txt: "Carnes D et al. (2018). Manual therapy for unsettled, distressed and excessively crying infants: a systematic review and meta-analyses. BMJ Open, 8(1), e019040.", url: PUBMED("Manual therapy for unsettled, distressed and excessively crying infants: a systematic review and meta-analyses") },
  dobson2012: { txt: "Dobson D et al. (2012). Manipulative therapies for infantile colic. Cochrane Database of Systematic Reviews, CD004796.", url: PUBMED("Manipulative therapies for infantile colic") },
  posadzki2013: { txt: "Posadzki P, Lee MS, Ernst E (2013). Osteopathic manipulative treatment for pediatric conditions: a systematic review. Pediatrics, 132(1), 140–152.", url: PUBMED("Osteopathic manipulative treatment for pediatric conditions: a systematic review") },
  lanaro2017: { txt: "Lanaro D et al. (2017). Osteopathic manipulative treatment to reduce length of hospital stay in preterm infants: a systematic review and meta-analysis. Medicine, 96(12), e6408.", url: PUBMED("Osteopathic manipulative treatment to reduce length of hospital stay in preterm infants: a systematic review and meta-analysis") },
  vohra2007: { txt: "Vohra S et al. (2007). Adverse events associated with pediatric spinal manipulation: a systematic review. Pediatrics, 119(1), e275–e283.", url: PUBMED("Adverse events associated with pediatric spinal manipulation: a systematic review") },
  tamber2016: { txt: "Tamber MS et al. (2016). Congress of Neurological Surgeons guideline on the role of repositioning and physical therapy in positional plagiocephaly. Neurosurgery, 79(5), E632–E633.", url: PUBMED("Congress of Neurological Surgeons Systematic Review and Evidence-Based Guideline on the Role of Repositioning in the Management of Positional Plagiocephaly") },
  kaplan2018: { txt: "Kaplan SL, Coulter C, Sargent B (2018). Physical therapy management of congenital muscular torticollis: a 2018 evidence-based clinical practice guideline. Pediatr Phys Ther, 30(4), 240–290.", url: PUBMED("Physical Therapy Management of Congenital Muscular Torticollis: A 2018 Evidence-Based Clinical Practice Guideline") },
  shaw2016: { txt: "Shaw BA, Segal LS (2016). Evaluation and referral for developmental dysplasia of the hip in infants. Pediatrics, 138(6), e20163107.", url: PUBMED("Evaluation and Referral for Developmental Dysplasia of the Hip in Infants") },
  evans2008: { txt: "Evans AM (2008). Growing pains: contemporary knowledge and recommended practice. J Foot Ankle Res, 1, 4.", url: PUBMED("Growing pains: contemporary knowledge and recommended practice") },
  negrini2018: { txt: "Negrini S et al. (2018). 2016 SOSORT guidelines: orthopaedic and rehabilitation treatment of idiopathic scoliosis during growth. Scoliosis Spinal Disord, 13, 3.", url: PUBMED("2016 SOSORT guidelines: orthopaedic and rehabilitation treatment of idiopathic scoliosis during growth") }
};

const IDADES = [
  { id: "rn", pt: "Recém-nascido (0–28 dias)", en: "Newborn (0–28 days)" },
  { id: "bebe", pt: "Bebé (1–12 meses)", en: "Baby (1–12 months)" },
  { id: "crianca", pt: "Criança (1–10 anos)", en: "Child (1–10 years)" },
  { id: "adol", pt: "Adolescente (10–18 anos)", en: "Teenager (10–18 years)" }
];

const CATEGORIAS = [
  { id: "urgencia", pt: "Quando procurar ajuda", en: "When to seek help" },
  { id: "febre", pt: "Febre", en: "Fever" },
  { id: "recem", pt: "Recém-nascido e sono", en: "Newborn and sleep" },
  { id: "choro", pt: "Choro e cólicas", en: "Crying and colic" },
  { id: "cabeca", pt: "Cabeça e pescoço", en: "Head and neck" },
  { id: "digestivo", pt: "Digestão", en: "Digestion" },
  { id: "respirar", pt: "Respiração", en: "Breathing" },
  { id: "ossos", pt: "Ossos, articulações e postura", en: "Bones, joints and posture" },
  { id: "osteopatia", pt: "Osteopatia pediátrica", en: "Paediatric osteopathy" }
];

const TODAS = ["rn", "bebe", "crianca", "adol"];

const ARTIGOS = [
  // ---------- Quando procurar ajuda ----------
  {
    id: "ligar-112", cat: "urgencia", nivel: "112", idades: TODAS, refs: ["nice143", "nice9", "nice232", "nice1"],
    pt: { p: "Quando devo ligar já para o 112?",
      r: ["Ligue 112 se a criança ou o bebé tiver algum destes sinais. Não espere para ver se passa."],
      l: ["Não reage, está muito difícil de acordar ou parece gravemente doente.", "Dificuldade grave em respirar: gemido a cada respiração, pausas na respiração, costelas a afundar, lábios ou língua azulados.", "Convulsão pela primeira vez, ou que dura mais de 5 minutos.", "Manchas na pele que não desaparecem quando se pressiona um copo de vidro sobre elas, sobretudo com febre.", "Pele muito pálida, acinzentada, azulada ou marmoreada.", "Vómitos verdes num recém-nascido ou bebé.", "Pancada na cabeça com perda de consciência, convulsão, sonolência anormal ou vómitos repetidos.", "Suspeita de ter engolido um produto tóxico ou medicamento: ligue 112 ou o Centro de Informação Antivenenos (800 250 250)."] },
    en: { p: "When should I call the emergency number right away?",
      r: ["Call your emergency number (112 in Europe, 999 in the UK, 911 in the US) if the child or baby has any of these signs. Do not wait to see if it passes."],
      l: ["Does not respond, is very hard to wake or seems seriously ill.", "Severe difficulty breathing: grunting with each breath, pauses in breathing, ribs sucking in, blue lips or tongue.", "A first seizure, or a seizure lasting more than 5 minutes.", "A rash that does not fade when a glass is pressed on it, especially with fever.", "Very pale, grey, blue or mottled skin.", "Green vomit in a newborn or baby.", "A head injury with loss of consciousness, seizure, unusual drowsiness or repeated vomiting.", "Suspected swallowing of a toxic product or medicine: call emergency services or your poison centre."] }
  },
  {
    id: "urgencia-ja", cat: "urgencia", nivel: "urgencia", idades: TODAS, refs: ["nice143", "nice1", "nice84", "nice98", "cksLimp"],
    pt: { p: "Quando devo ir já à urgência pediátrica?",
      r: ["Estes sinais precisam de avaliação médica no próprio dia, de preferência numa urgência pediátrica. Se tiver dúvidas, ligue para o SNS 24 (808 24 24 24)."],
      l: ["Febre de 38 °C ou mais num bebé com menos de 3 meses.", "Sinais de desidratação: muito menos fraldas molhadas, boca seca, olhos encovados, choro sem lágrimas, muito sonolento.", "Vómitos em jato repetidos, sobretudo nos primeiros 2 meses de vida, ou sangue no vómito ou nas fezes.", "Fontanela (a “moleirinha”) abaulada, ou pescoço rígido.", "Choro agudo, fraco ou contínuo, muito diferente do habitual, que não acalma.", "Icterícia (pele ou olhos amarelos) nas primeiras 24 horas de vida.", "Febre com recusa em apoiar uma perna ou mexer um braço.", "Dor súbita e forte num testículo.", "Pescoço rígido ou torto com febre, babar ou dificuldade em engolir."] },
    en: { p: "When should I go to the children's emergency department now?",
      r: ["These signs need a medical assessment the same day, ideally in a children's emergency department. If unsure, call your local health advice line (SNS 24 in Portugal: 808 24 24 24)."],
      l: ["A temperature of 38 °C or higher in a baby under 3 months.", "Signs of dehydration: far fewer wet nappies, dry mouth, sunken eyes, crying without tears, very drowsy.", "Repeated projectile vomiting, especially in the first 2 months of life, or blood in vomit or stools.", "A bulging fontanelle (soft spot), or a stiff neck.", "A high-pitched, weak or continuous cry, very different from usual, that does not settle.", "Jaundice (yellow skin or eyes) in the first 24 hours of life.", "Fever with refusal to bear weight on a leg or move an arm.", "Sudden severe pain in a testicle.", "A stiff or twisted neck with fever, drooling or difficulty swallowing."] }
  },
  {
    id: "medico-breve", cat: "urgencia", nivel: "medico", idades: TODAS, refs: ["nice143", "nice98", "cksLimp", "shaw2016"],
    pt: { p: "Quando devo ver o pediatra ou o médico de família nos próximos dias?",
      r: ["Estes sinais não são, à partida, uma emergência, mas devem ser avaliados por um médico em 24 a 48 horas."],
      l: ["Febre de 39 °C ou mais num bebé entre 3 e 6 meses, ou febre que dura 5 dias ou mais.", "Icterícia que dura mais de 14 dias (21 dias num prematuro). Se as fezes forem muito claras ou a urina escura, contacte o médico no próprio dia.", "O bebé não aumenta de peso, come muito menos do que o habitual ou está sempre sonolento ao mamar.", "A criança coxeia sem ter caído, ou a dor acorda-a durante a noite.", "Assimetria nas coxas ou nas pernas de um bebé, ou dificuldade em afastar as pernas na muda da fralda.", "A forma da cabeça está a piorar, ou nota uma crista dura ao longo da cabeça."] },
    en: { p: "When should I see the paediatrician or family doctor in the next few days?",
      r: ["These signs are not usually an emergency, but should be checked by a doctor within 24 to 48 hours."],
      l: ["A temperature of 39 °C or higher in a baby aged 3 to 6 months, or a fever lasting 5 days or more.", "Jaundice lasting more than 14 days (21 days in a premature baby). If stools are very pale or urine is dark, contact the doctor the same day.", "The baby is not gaining weight, is feeding much less than usual or is always sleepy at feeds.", "The child limps without a fall, or pain wakes them at night.", "Uneven thigh creases or leg length in a baby, or difficulty opening the legs at nappy changes.", "The head shape is getting worse, or you feel a hard ridge along the head."] }
  },

  // ---------- Febre ----------
  {
    id: "febre-idade", cat: "febre", nivel: null, idades: ["rn", "bebe", "crianca"], refs: ["nice143"],
    pt: { p: "O meu filho tem febre. O que devo fazer?",
      r: ["A febre é uma resposta normal do corpo a uma infeção e, por si só, raramente é perigosa. O mais importante é a idade e o estado geral da criança, mais do que o número no termómetro."],
      l: ["Menos de 3 meses com 38 °C ou mais: urgência pediátrica já.", "3 a 6 meses com 39 °C ou mais: ver um médico no próprio dia.", "Mais de 6 meses: observe o comportamento. Se brinca, bebe e reage bem quando a febre baixa, pode vigiar em casa.", "Dê líquidos com frequência. Não agasalhe demasiado nem deixe a criança despida.", "Não use banhos ou panos de água fria para baixar a febre.", "Antipiréticos (como o paracetamol) servem para o desconforto, não para baixar o número. Peça a dose certa ao médico ou ao farmacêutico.", "Procure ajuda se a febre durar 5 dias ou mais, ou se surgir algum sinal de alarme."] },
    en: { p: "My child has a fever. What should I do?",
      r: ["Fever is a normal response to infection and on its own is rarely dangerous. What matters most is the child's age and general condition, more than the number on the thermometer."],
      l: ["Under 3 months with 38 °C or higher: go to a children's emergency department now.", "3 to 6 months with 39 °C or higher: see a doctor the same day.", "Over 6 months: watch their behaviour. If they play, drink and respond well when the fever comes down, you can monitor at home.", "Offer fluids often. Do not over-wrap or under-dress the child.", "Do not use tepid sponging or cold water to bring the fever down.", "Fever medicines (such as paracetamol) are for discomfort, not to lower the number. Ask a doctor or pharmacist for the right dose.", "Seek help if the fever lasts 5 days or more, or if any warning sign appears."] }
  },
  {
    id: "convulsao-febril", cat: "febre", nivel: "112", idades: ["bebe", "crianca"], refs: ["cksFebrile"],
    pt: { p: "O que fazer numa convulsão com febre?",
      r: ["As convulsões febris acontecem sobretudo entre os 6 meses e os 5 anos. Assustam muito, mas na maioria dos casos são breves e não deixam sequelas. Numa primeira convulsão, ligue 112."],
      l: ["Deite a criança de lado, num sítio seguro, longe de objetos.", "Não ponha nada na boca e não a segure com força.", "Veja quanto tempo dura. Se passar de 5 minutos, ligue 112.", "Depois da convulsão é normal ficar sonolenta. Deve ser sempre avaliada por um médico."] },
    en: { p: "What should I do if my child has a seizure with fever?",
      r: ["Febrile seizures happen mostly between 6 months and 5 years. They are very frightening, but most are brief and leave no lasting harm. For a first seizure, call emergency services."],
      l: ["Lay the child on their side, somewhere safe, away from objects.", "Do not put anything in their mouth and do not hold them down.", "Time the seizure. If it lasts more than 5 minutes, call emergency services.", "Drowsiness afterwards is normal. The child should always be checked by a doctor."] }
  },

  // ---------- Recém-nascido e sono ----------
  {
    id: "ictericia", cat: "recem", nivel: null, idades: ["rn"], refs: ["nice98"],
    pt: { p: "O meu recém-nascido está amarelo. É normal?",
      r: ["A icterícia (pele e olhos amarelados) é frequente nos primeiros dias de vida. Costuma aparecer ao 2.º ou 3.º dia e desaparecer em cerca de 2 semanas, sem tratamento."],
      l: ["Icterícia nas primeiras 24 horas de vida: urgência já.", "Bebé muito amarelo, sobretudo até às pernas e pés, sonolento ou a mamar mal: urgência no próprio dia.", "Icterícia que dura mais de 14 dias (21 num prematuro): consulta com o médico.", "Fezes muito claras (brancas ou cor de massa) ou urina escura: contacte o médico no próprio dia."] },
    en: { p: "My newborn looks yellow. Is that normal?",
      r: ["Jaundice (yellow skin and eyes) is common in the first days of life. It usually appears on day 2 or 3 and fades within about 2 weeks without treatment."],
      l: ["Jaundice in the first 24 hours of life: emergency department now.", "A very yellow baby, especially down to the legs and feet, sleepy or feeding poorly: same-day emergency assessment.", "Jaundice lasting more than 14 days (21 in a premature baby): see the doctor.", "Very pale stools (white or putty-coloured) or dark urine: contact the doctor the same day."] }
  },
  {
    id: "alimentacao", cat: "recem", nivel: null, idades: ["rn", "bebe"], refs: ["ipg149", "nice143"],
    pt: { p: "Como sei se o meu bebé está a comer bem?",
      r: ["Os melhores sinais são as fraldas e o peso. A partir do 5.º dia, espere pelo menos 6 fraldas bem molhadas por dia e fezes regulares. A maioria dos bebés recupera o peso de nascimento até às 2 semanas."],
      l: ["Dificuldades na amamentação (dor, má pega, bebé que não aumenta de peso): fale com a enfermeira, a parteira ou uma conselheira de amamentação.", "Freio da língua curto pode dificultar a amamentação em alguns bebés. A avaliação e um eventual corte são feitos por profissionais de saúde treinados.", "Bebé sempre sonolento, que não acorda para mamar ou com muito menos fraldas molhadas: procure ajuda no próprio dia."] },
    en: { p: "How do I know my baby is feeding well?",
      r: ["The best signs are nappies and weight. From day 5, expect at least 6 heavy wet nappies a day and regular stools. Most babies regain their birth weight by 2 weeks."],
      l: ["Breastfeeding difficulties (pain, poor latch, baby not gaining weight): talk to your nurse, midwife or a breastfeeding counsellor.", "A tight tongue-tie can make breastfeeding harder for some babies. Assessment and any release are done by trained health professionals.", "A baby who is always sleepy, does not wake for feeds or has far fewer wet nappies: seek help the same day."] }
  },
  {
    id: "sono-seguro", cat: "recem", nivel: null, idades: ["rn", "bebe"], refs: ["nhsSids", "tamber2016"],
    pt: { p: "Como deve o meu bebé dormir em segurança?",
      r: ["Estas regras reduzem o risco de morte súbita do lactente e são recomendadas internacionalmente."],
      l: ["Deite sempre o bebé de costas para dormir.", "Num berço próprio, no quarto dos pais, pelo menos nos primeiros 6 meses.", "Colchão firme e plano, sem almofadas, edredões, protetores ou peluches.", "Não fume perto do bebé e evite que fique com demasiado calor.", "Acordado e vigiado, ponha-o de barriga para baixo várias vezes por dia: fortalece o pescoço e ajuda a prevenir a cabeça achatada."] },
    en: { p: "How should my baby sleep safely?",
      r: ["These rules reduce the risk of sudden infant death and are recommended internationally."],
      l: ["Always put your baby on their back to sleep.", "In their own cot, in the parents' room, for at least the first 6 months.", "A firm, flat mattress, with no pillows, duvets, bumpers or soft toys.", "Do not smoke near the baby and avoid overheating.", "When awake and supervised, give tummy time several times a day: it strengthens the neck and helps prevent a flat head."] }
  },

  // ---------- Choro e cólicas ----------
  {
    id: "colicas", cat: "choro", nivel: null, idades: ["rn", "bebe"], refs: ["benninga2016", "cksColic", "carnes2018", "dobson2012"],
    pt: { p: "O meu bebé chora muito. Serão cólicas?",
      r: ["O choro aumenta nas primeiras semanas, atinge o máximo por volta das 6 a 8 semanas e diminui pelos 3 a 4 meses. Chama-se “cólica do lactente” ao choro prolongado e difícil de acalmar, sem causa aparente, num bebé saudável que come e cresce bem.", "Ajuda pegar ao colo, embalar, ruído branco suave, um passeio, e verificar a alimentação e a pega."],
      l: ["Procure um médico se o choro vier com febre, vómitos verdes ou com sangue, má alimentação ou perda de peso, sonolência anormal, fontanela abaulada, ou se o choro for agudo e diferente do habitual.", "Osteopatia e outras terapias manuais: estudos mostram uma pequena redução do tempo de choro relatado pelos pais, mas com evidência de baixa qualidade. Podem ser um complemento, depois de o pediatra excluir outras causas."] },
    en: { p: "My baby cries a lot. Could it be colic?",
      r: ["Crying increases in the first weeks, peaks around 6 to 8 weeks and settles by 3 to 4 months. “Infant colic” means prolonged crying that is hard to soothe, with no obvious cause, in a healthy baby who feeds and grows well.", "Holding, rocking, gentle white noise, a walk, and checking feeding and latch can help."],
      l: ["See a doctor if crying comes with fever, green or bloody vomit, poor feeding or weight loss, unusual drowsiness, a bulging fontanelle, or a high-pitched cry that is different from usual.", "Osteopathy and other manual therapies: studies show a small reduction in crying time reported by parents, but the evidence is of low quality. They can be a complement once a paediatrician has ruled out other causes."] }
  },
  {
    id: "pais-exaustos", cat: "choro", nivel: null, idades: ["rn", "bebe"], refs: ["cksColic"],
    pt: { p: "Estou exausto com o choro do bebé. O que faço?",
      r: ["É normal sentir-se no limite. O choro de um bebé é muito difícil de suportar e não significa que esteja a falhar."],
      l: ["Nunca abane um bebé. Abanar pode causar lesões cerebrais graves.", "Se sentir que vai perder a calma, deite o bebé de costas no berço, em segurança, saia do quarto alguns minutos e respire.", "Peça ajuda a alguém de confiança para revezar.", "Fale com o seu médico de família ou ligue para o SNS 24 (808 24 24 24). Pedir ajuda é cuidar bem do bebé."] },
    en: { p: "I'm exhausted by my baby's crying. What can I do?",
      r: ["Feeling at the end of your tether is normal. A baby's crying is very hard to bear and does not mean you are failing."],
      l: ["Never shake a baby. Shaking can cause serious brain injury.", "If you feel you might lose control, put the baby on their back in the cot, safely, leave the room for a few minutes and breathe.", "Ask someone you trust to take turns.", "Talk to your family doctor or call your health advice line. Asking for help is good care for your baby."] }
  },

  // ---------- Cabeça e pescoço ----------
  {
    id: "plagiocefalia", cat: "cabeca", nivel: null, idades: ["bebe"], refs: ["tamber2016"],
    pt: { p: "O meu bebé tem a cabeça achatada de um lado. É grave?",
      r: ["A plagiocefalia posicional (cabeça achatada por apoiar sempre do mesmo lado) é comum desde que os bebés dormem de costas. Na maioria dos casos melhora com mudanças de posição e tempo de barriga para baixo, acordado e vigiado.", "Alternar o lado da cabeça no berço, segurar o bebé ao colo e variar a posição nas brincadeiras ajuda. A fisioterapia tem evidência de benefício; o capacete só se considera em casos moderados a graves que não melhoram, decidido com o pediatra."],
      l: ["Veja o pediatra se a forma da cabeça for anormal desde o nascimento, se piorar, ou se notar uma crista dura: pode ser craniossinostose (fusão precoce dos ossos), que precisa de avaliação especializada.", "Osteopatia: não há evidência robusta específica; pode ser um complemento para a mobilidade do pescoço, junto com o posicionamento e a fisioterapia."] },
    en: { p: "My baby's head is flat on one side. Is it serious?",
      r: ["Positional plagiocephaly (a head flattened by always resting on the same side) has become common since babies sleep on their backs. Most cases improve with position changes and supervised tummy time while awake.", "Alternating the head side in the cot, holding the baby and varying positions during play helps. Physiotherapy has evidence of benefit; a helmet is only considered for moderate to severe cases that do not improve, decided with the paediatrician."],
      l: ["See the paediatrician if the head shape is abnormal from birth, gets worse, or you feel a hard ridge: it may be craniosynostosis (early fusion of skull bones), which needs specialist assessment.", "Osteopathy: there is no robust specific evidence; it can be a complement for neck mobility, alongside positioning and physiotherapy."] }
  },
  {
    id: "torcicolo-congenito", cat: "cabeca", nivel: null, idades: ["rn", "bebe"], refs: ["kaplan2018", "shaw2016"],
    pt: { p: "O meu bebé vira sempre a cabeça para o mesmo lado. É torcicolo?",
      r: ["Pode ser torcicolo congénito: a cabeça inclina para um lado e roda para o outro, por vezes com um pequeno nódulo no músculo do pescoço. É mais frequente depois de partos difíceis ou de pouca mobilidade no útero.", "O tratamento de primeira linha é a fisioterapia precoce, com alongamentos e posicionamento. Quanto mais cedo começa, melhores os resultados."],
      l: ["O pediatra deve avaliar, porque o torcicolo pode associar-se a displasia da anca e é preciso excluir causas oculares ou neurológicas.", "Procure ajuda já se o torcicolo aparecer mais tarde com febre, irritabilidade, vómitos, movimentos anormais dos olhos, ou depois de uma queda.", "A osteopatia pode ser um complemento depois do diagnóstico médico."] },
    en: { p: "My baby always turns their head to the same side. Is it torticollis?",
      r: ["It may be congenital torticollis: the head tilts to one side and turns to the other, sometimes with a small lump in a neck muscle. It is more common after difficult births or limited movement in the womb.", "First-line treatment is early physiotherapy with stretching and positioning. The earlier it starts, the better the results."],
      l: ["The paediatrician should assess it, because torticollis can be linked with hip dysplasia, and eye or neurological causes need to be ruled out.", "Seek help now if torticollis appears later with fever, irritability, vomiting, abnormal eye movements, or after a fall.", "Osteopathy can be a complement after a medical diagnosis."] }
  },
  {
    id: "torcicolo-agudo", cat: "cabeca", nivel: null, idades: ["crianca", "adol"], refs: ["cksTorticollis"],
    pt: { p: "O meu filho acordou com o pescoço torto. O que faço?",
      r: ["O torcicolo agudo (pescoço preso e doloroso ao acordar) é comum em crianças mais velhas e adolescentes e costuma passar em poucos dias. Movimento suave dentro do que é confortável e calor local ajudam."],
      l: ["Urgência já se houver febre, babar, dificuldade em engolir ou em abrir a boca, ou se aparecer depois de uma queda ou pancada.", "Procure um médico se houver formigueiro ou fraqueza nos braços, dor de cabeça forte, ou se não melhorar em uma semana.", "Depois de excluídas causas graves, a osteopatia pode ajudar a recuperar o movimento."] },
    en: { p: "My child woke up with a twisted neck. What should I do?",
      r: ["Acute wry neck (a stuck, painful neck on waking) is common in older children and teenagers and usually settles in a few days. Gentle movement within comfort and local heat help."],
      l: ["Go to emergency now if there is fever, drooling, difficulty swallowing or opening the mouth, or if it follows a fall or knock.", "See a doctor if there is tingling or weakness in the arms, a severe headache, or no improvement within a week.", "Once serious causes are excluded, osteopathy can help restore movement."] }
  },
  {
    id: "pancada-cabeca", cat: "cabeca", nivel: null, idades: TODAS, refs: ["nice232"],
    pt: { p: "O meu filho bateu com a cabeça. Quando me devo preocupar?",
      r: ["A maioria das pancadas na cabeça é ligeira: a criança chora, fica com um galo e volta ao normal. Vigie-a durante as 24 horas seguintes."],
      l: ["112 ou urgência já se: perdeu a consciência, teve uma convulsão, vomita repetidamente, está muito sonolenta ou confusa, tem sangue ou líquido a sair do nariz ou ouvidos, ou chora de forma inconsolável.", "Num bebé com menos de 1 ano, um galo grande (mais de 5 cm) ou qualquer suspeita de queda de altura deve ser avaliado.", "Procure um médico se a dor de cabeça piorar nos dias seguintes."] },
    en: { p: "My child hit their head. When should I worry?",
      r: ["Most head bumps are minor: the child cries, gets a lump and returns to normal. Keep an eye on them for the next 24 hours."],
      l: ["Call emergency services or go to emergency now if they lost consciousness, had a seizure, vomit repeatedly, are very drowsy or confused, have blood or fluid from the nose or ears, or cry inconsolably.", "In a baby under 1 year, a large lump (over 5 cm) or any suspected fall from height should be assessed.", "See a doctor if the headache gets worse over the following days."] }
  },

  // ---------- Digestão ----------
  {
    id: "bolsar", cat: "digestivo", nivel: null, idades: ["rn", "bebe"], refs: ["nice1"],
    pt: { p: "O meu bebé bolsa muito. É refluxo?",
      r: ["Bolsar depois das mamadas é muito comum e normal: acontece em cerca de metade dos bebés, começa nas primeiras semanas e desaparece até ao 1.º ano na grande maioria. Se o bebé está bem disposto e aumenta de peso, não precisa de tratamento."],
      l: ["Urgência se: vómito verde, vómitos em jato repetidos (sobretudo nas primeiras 8 semanas), sangue no vómito ou nas fezes, barriga inchada e dura, fontanela abaulada ou bebé muito sonolento.", "Médico se: não aumenta de peso, recusa as mamadas, chora sempre a mamar, ou se o bolsar começar depois dos 6 meses ou continuar depois de 1 ano."] },
    en: { p: "My baby brings up a lot of milk. Is it reflux?",
      r: ["Bringing up milk after feeds is very common and normal: it happens in about half of babies, starts in the first weeks and stops by 1 year in the vast majority. If the baby is content and gaining weight, no treatment is needed."],
      l: ["Emergency if: green vomit, repeated projectile vomiting (especially in the first 8 weeks), blood in vomit or stools, a swollen hard tummy, a bulging fontanelle or a very drowsy baby.", "See a doctor if: the baby is not gaining weight, refuses feeds, always cries during feeds, or if regurgitation starts after 6 months or continues after 1 year."] }
  },
  {
    id: "obstipacao", cat: "digestivo", nivel: null, idades: TODAS, refs: ["nice99"],
    pt: { p: "O meu filho tem prisão de ventre. O que fazer?",
      r: ["O ritmo intestinal varia muito. Bebés amamentados podem passar vários dias sem evacuar e estar bem, se as fezes forem moles. Em crianças mais velhas, ajudam a água, a fruta, os legumes, o movimento e ir à casa de banho depois das refeições, sem pressa."],
      l: ["Médico se: dura mais de 2 semanas, há dor, sangue nas fezes ou a criança tem medo de evacuar.", "Médico já se: começou logo ao nascimento, o recém-nascido demorou mais de 48 horas a fazer a primeira evacuação (mecónio), há barriga muito inchada com vómitos, ou fraqueza nas pernas."] },
    en: { p: "My child is constipated. What should I do?",
      r: ["Bowel habits vary a lot. Breastfed babies may go several days without a stool and be fine, if stools are soft. In older children, water, fruit, vegetables, movement and unhurried toilet time after meals help."],
      l: ["See a doctor if it lasts more than 2 weeks, there is pain, blood in the stool or the child is afraid to go.", "See a doctor promptly if it started from birth, the newborn took more than 48 hours to pass the first stool (meconium), there is a very swollen tummy with vomiting, or leg weakness."] }
  },
  {
    id: "diarreia", cat: "digestivo", nivel: null, idades: ["bebe", "crianca"], refs: ["nice84"],
    pt: { p: "O meu filho tem vómitos e diarreia. O que fazer?",
      r: ["A gastroenterite é quase sempre viral e passa em poucos dias. O mais importante é evitar a desidratação: dê líquidos em pequenas quantidades e com frequência. Mantenha a amamentação. A solução de reidratação oral da farmácia é a melhor opção."],
      l: ["Urgência se: muito menos fraldas molhadas, boca seca, olhos encovados, muito sonolento ou irritável, vómitos verdes ou com sangue, ou sangue nas fezes.", "Bebés pequenos desidratam mais depressa: com menos de 6 meses, procure um médico mais cedo."] },
    en: { p: "My child has vomiting and diarrhoea. What should I do?",
      r: ["Gastroenteritis is almost always viral and passes in a few days. The key is to prevent dehydration: give small amounts of fluid often. Keep breastfeeding. Oral rehydration solution from the pharmacy is the best option."],
      l: ["Emergency if: far fewer wet nappies, dry mouth, sunken eyes, very drowsy or irritable, green or bloody vomit, or blood in the stool.", "Young babies dehydrate faster: under 6 months, see a doctor sooner."] }
  },

  // ---------- Respiração ----------
  {
    id: "bronquiolite", cat: "respirar", nivel: null, idades: ["rn", "bebe"], refs: ["nice9"],
    pt: { p: "O meu bebé está constipado e com tosse. Pode ser bronquiolite?",
      r: ["A bronquiolite é uma infeção viral comum nos primeiros meses, sobretudo no inverno. Costuma piorar até ao 3.º a 5.º dia e melhorar em 2 a 3 semanas. Ajudam a lavagem do nariz com soro fisiológico e mamadas mais pequenas e frequentes."],
      l: ["112 se: pausas na respiração, gemido, costelas a afundar muito, lábios azulados, ou se o bebé parecer muito doente.", "Urgência já se: respiração muito rápida, come menos de metade do habitual, menos fraldas molhadas, ou tem menos de 3 meses com febre.", "Bebés prematuros, com menos de 3 meses ou com doenças cardíacas ou pulmonares têm mais risco: procure um médico mais cedo."] },
    en: { p: "My baby has a cold and a cough. Could it be bronchiolitis?",
      r: ["Bronchiolitis is a common viral infection in the first months, especially in winter. It usually gets worse until day 3 to 5 and improves over 2 to 3 weeks. Saline nose drops and smaller, more frequent feeds help."],
      l: ["Call emergency services if: pauses in breathing, grunting, marked sucking in of the ribs, blue lips, or the baby seems very unwell.", "Emergency department now if: very fast breathing, feeding less than half the usual amount, fewer wet nappies, or under 3 months with fever.", "Babies born prematurely, under 3 months, or with heart or lung conditions are at higher risk: see a doctor sooner."] }
  },

  // ---------- Ossos, articulações e postura ----------
  {
    id: "anca", cat: "ossos", nivel: null, idades: ["rn", "bebe"], refs: ["shaw2016"],
    pt: { p: "Como sei se a anca do meu bebé está bem?",
      r: ["A displasia da anca é verificada pelo médico nas consultas dos primeiros meses. É mais frequente em bebés que estiveram sentados (de pélvis) no útero, em meninas e quando há casos na família, e pode precisar de ecografia."],
      l: ["Fale com o pediatra se notar pregas das coxas diferentes, uma perna mais curta, ou dificuldade em afastar as pernas na muda da fralda.", "Ao enrolar o bebé, deixe as pernas livres para dobrar e afastar. Não as enrole esticadas e juntas.", "Uma criança que começa a andar a coxear deve ser avaliada."] },
    en: { p: "How do I know my baby's hips are healthy?",
      r: ["Hip dysplasia is checked by the doctor at the early baby check-ups. It is more common in babies who were breech in the womb, in girls and when it runs in the family, and may need an ultrasound."],
      l: ["Talk to the paediatrician if you notice uneven thigh creases, one leg looking shorter, or difficulty opening the legs at nappy changes.", "When swaddling, leave the legs free to bend and open. Do not wrap them straight and together.", "A child who limps when starting to walk should be assessed."] }
  },
  {
    id: "coxear", cat: "ossos", nivel: null, idades: ["crianca", "adol"], refs: ["cksLimp"],
    pt: { p: "O meu filho está a coxear. Devo preocupar-me?",
      r: ["Muitas vezes a causa é uma pequena lesão ou uma inflamação passageira da anca depois de uma constipação. Mas coxear numa criança deve ser sempre levado a sério."],
      l: ["Urgência já se: tem febre, recusa apoiar a perna, a articulação está quente e inchada, ou parece doente.", "Médico em breve se: dura mais de alguns dias sem causa clara, a dor acorda à noite, há nódoas negras sem explicação, perda de peso ou cansaço.", "Abaixo dos 3 anos, qualquer coxear sem causa evidente deve ser avaliado por um médico."] },
    en: { p: "My child is limping. Should I worry?",
      r: ["Often the cause is a minor injury or a passing hip inflammation after a cold. But a limp in a child should always be taken seriously."],
      l: ["Emergency now if: they have a fever, refuse to bear weight, the joint is hot and swollen, or they seem unwell.", "See a doctor soon if: it lasts more than a few days without a clear cause, pain wakes them at night, there is unexplained bruising, weight loss or tiredness.", "Under 3 years, any limp without an obvious cause should be checked by a doctor."] }
  },
  {
    id: "dores-crescimento", cat: "ossos", nivel: null, idades: ["crianca"], refs: ["evans2008"],
    pt: { p: "O meu filho queixa-se de dores nas pernas à noite. São dores de crescimento?",
      r: ["As “dores de crescimento” são comuns entre os 3 e os 12 anos. Têm um padrão típico: nas duas pernas (canelas, barrigas das pernas ou coxas), ao fim do dia ou à noite, não nas articulações. De manhã a criança está bem, sem coxear. Massagem e calor aliviam."],
      l: ["Não são dores de crescimento, e precisam de médico, se: a dor é só de um lado, há articulações inchadas, a criança coxeia, tem febre, perda de peso ou cansaço, ou a dor também aparece de dia e limita as brincadeiras."] },
    en: { p: "My child complains of leg pain at night. Are these growing pains?",
      r: ["“Growing pains” are common between 3 and 12 years. They have a typical pattern: in both legs (shins, calves or thighs), in the evening or at night, not in the joints. In the morning the child is fine, with no limp. Massage and warmth help."],
      l: ["They are not growing pains, and need a doctor, if: the pain is on one side only, joints are swollen, the child limps, has a fever, weight loss or tiredness, or the pain also happens during the day and limits play."] }
  },
  {
    id: "escoliose", cat: "ossos", nivel: null, idades: ["adol"], refs: ["negrini2018"],
    pt: { p: "Acho que o meu filho tem as costas tortas. Pode ser escoliose?",
      r: ["A escoliose idiopática aparece sobretudo no início da adolescência, durante o crescimento, e é mais frequente nas raparigas. Muitas vezes não dói. Um teste simples: com a criança dobrada para a frente, braços pendurados, veja se um lado das costas fica mais alto."],
      l: ["Se notar assimetria dos ombros, da cintura ou das costas ao dobrar, fale com o médico: o diagnóstico e o acompanhamento fazem-se com raio-X e medição.", "Exercícios específicos e, nalguns casos, colete são tratamentos com evidência. O plano depende do grau e da fase de crescimento.", "Médico já se houver dor forte, dor noturna, ou formigueiro ou fraqueza nas pernas.", "A osteopatia não corrige a curva, mas pode ajudar no desconforto e na mobilidade, em complemento ao tratamento indicado."] },
    en: { p: "I think my child's back is crooked. Could it be scoliosis?",
      r: ["Idiopathic scoliosis appears mostly in early adolescence, during growth, and is more common in girls. It is often painless. A simple check: with the child bending forward, arms hanging, see whether one side of the back is higher."],
      l: ["If you notice uneven shoulders, waist or back when bending, talk to the doctor: diagnosis and follow-up use an X-ray and measurement.", "Specific exercises and, in some cases, a brace are treatments with evidence. The plan depends on the degree and the growth stage.", "See a doctor promptly if there is severe pain, night pain, or tingling or weakness in the legs.", "Osteopathy does not correct the curve, but can help with discomfort and mobility, alongside the recommended treatment."] }
  },

  // ---------- Osteopatia pediátrica ----------
  {
    id: "quando-osteopata", cat: "osteopatia", nivel: null, idades: TODAS, refs: ["carnes2018", "posadzki2013", "kaplan2018", "tamber2016"],
    pt: { p: "Quando faz sentido levar o meu filho a um osteopata?",
      r: ["A osteopatia pediátrica pode ser um complemento útil em algumas situações, sempre depois de o pediatra ou médico de família avaliar a criança e excluir causas que precisam de tratamento médico."],
      l: ["Bebés irrequietos ou com choro excessivo, depois de excluídas outras causas.", "Preferência de rotação da cabeça ou cabeça achatada, junto com o posicionamento e a fisioterapia.", "Desconforto musculoesquelético em crianças e adolescentes: dores de costas ou de pescoço sem sinais de alarme, queixas ligadas ao desporto ou à postura.", "Nunca em vez de: avaliação médica de febre ou de sinais de alarme, vacinação, ou tratamento médico de infeções."] },
    en: { p: "When does it make sense to take my child to an osteopath?",
      r: ["Paediatric osteopathy can be a useful complement in some situations, always after the paediatrician or family doctor has assessed the child and ruled out causes that need medical treatment."],
      l: ["Unsettled babies or excessive crying, once other causes are excluded.", "A preferred head turn or a flat head, alongside positioning and physiotherapy.", "Musculoskeletal discomfort in children and teenagers: back or neck pain without warning signs, complaints related to sport or posture.", "Never instead of: medical assessment of fever or warning signs, vaccination, or medical treatment of infections."] }
  },
  {
    id: "evidencia", cat: "osteopatia", nivel: null, idades: TODAS, refs: ["posadzki2013", "carnes2018", "dobson2012", "lanaro2017"],
    pt: { p: "O que diz a ciência sobre a osteopatia pediátrica?",
      r: ["A evidência ainda é limitada. Uma revisão sistemática concluiu que não há provas convincentes de eficácia da osteopatia na maioria das condições pediátricas estudadas, sobretudo por falta de estudos de boa qualidade.", "Nas cólicas e no choro excessivo, as revisões mostram uma pequena redução do tempo de choro relatado pelos pais, com evidência de baixa qualidade. Em bebés prematuros internados, alguns estudos sugerem um internamento ligeiramente mais curto, mas os resultados são heterogéneos.", "Por isso, a osteopatia deve ser vista como um complemento ao acompanhamento médico, e não como alternativa."],
      l: [] },
    en: { p: "What does science say about paediatric osteopathy?",
      r: ["The evidence is still limited. A systematic review concluded there is no convincing evidence that osteopathy works for most of the paediatric conditions studied, mainly because of a lack of good-quality studies.", "For colic and excessive crying, reviews show a small reduction in crying time reported by parents, with low-quality evidence. In premature babies in hospital, some studies suggest a slightly shorter stay, but results vary.", "Osteopathy should therefore be seen as a complement to medical care, not as an alternative."],
      l: [] }
  },
  {
    id: "seguranca", cat: "osteopatia", nivel: null, idades: TODAS, refs: ["vohra2007"],
    pt: { p: "A osteopatia é segura para bebés e crianças?",
      r: ["Os efeitos adversos graves são raros e foram descritos sobretudo com técnicas de manipulação rápida e forçada. Em bebés, os osteopatas usam técnicas muito suaves. Depois de uma sessão, é possível o bebé ficar mais sonolento ou mais choroso durante um dia."],
      l: ["Escolha um osteopata com formação em pediatria. Em Portugal, confirme que tem cédula profissional.", "Informe sempre o osteopata sobre problemas de saúde, medicação e sinais que o preocupem.", "Se surgir algum sinal de alarme, a prioridade é o médico, não a osteopatia."] },
    en: { p: "Is osteopathy safe for babies and children?",
      r: ["Serious adverse events are rare and have been reported mainly with fast, forceful manipulation techniques. With babies, osteopaths use very gentle techniques. After a session, a baby may be sleepier or more unsettled for a day."],
      l: ["Choose an osteopath with paediatric training who is registered with the relevant professional regulator in your country.", "Always tell the osteopath about health problems, medicines and any signs that worry you.", "If any warning sign appears, the priority is a doctor, not osteopathy."] }
  }
];
