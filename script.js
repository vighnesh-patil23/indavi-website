const PHONE="9146037006";
const PRODUCTS=[["gul-dhep", "Gul Dhep", "गूळ ढेप", "गुड़ ढेप", "1 KG", "food", "पारंपरिक गूळ ढेप. चहा, स्वयंपाक आणि रोजच्या वापरासाठी.", "पारंपरिक गुड़ ढेप। चाय, खाना बनाने और रोज़मर्रा के उपयोग के लिए।", "Traditional jaggery block for tea, cooking and everyday use."], ["gul-cube", "Gul Cube (W/O Flavour)", "गूळ क्यूब (विनाफ्लेव्हर)", "गुड़ क्यूब (बिना फ्लेवर)", "1 KG", "food", "विनाफ्लेव्हर गूळ क्यूब. सहज वापरता येणारा गुळाचा प्रकार.", "बिना फ्लेवर के गुड़ क्यूब। आसानी से उपयोग किया जा सकने वाला गुड़।", "Unflavoured jaggery cubes, convenient to use."], ["shatdhaut-ghrut", "Shatdhaut Ghrut", "शतधौत घृत", "शतधौत घृत", "30 GM", "care", "शतधौत घृत. त्वचा निगेसाठी वापरले जाणारे पारंपरिक उत्पादन.", "शतधौत घृत। त्वचा की देखभाल के लिए पारंपरिक उत्पाद।", "A traditional product used in skincare routines."], ["dantmanjan", "Dantmanjan", "दंतमंजन", "दंतमंजन", "50 GM", "care", "दैनंदिन दात स्वच्छतेसाठी दंतमंजन.", "दैनिक दाँतों की सफाई के लिए दंतमंजन।", "Traditional tooth-cleaning powder for daily oral care."], ["cow-ghee", "Cow Ghee", "गायीचे तूप", "गाय का घी", "1000 GM", "food", "गायीच्या दुधापासून तयार केलेले तूप.", "गाय के दूध से तैयार किया गया घी।", "Ghee prepared from cow's milk."], ["panchgavya-soap", "Panchgavya Soap", "पंचगव्य साबण", "पंचगव्य साबुन", "100 GM", "care", "पंचगव्य संकल्पनेवर आधारित स्नानासाठी साबण.", "पंचगव्य परंपरा से प्रेरित स्नान साबुन।", "Bathing soap inspired by the Panchgavya tradition."], ["glycerine-soap", "Glycerine Soap", "ग्लिसरीन साबण", "ग्लिसरीन साबुन", "80 GM", "care", "दैनंदिन स्नानासाठी ग्लिसरीन साबण.", "रोज़ाना स्नान के लिए ग्लिसरीन साबुन।", "Glycerine soap for everyday bathing."], ["amrutdhara", "Amrutdhara", "अमृतधारा", "अमृतधारा", "8 ML", "care", "लहान आकारातील अमृतधारा. वापरण्यापूर्वी पॅकवरील सूचना वाचा.", "छोटे पैक में अमृतधारा। उपयोग से पहले पैक पर दिए निर्देश पढ़ें।", "Amrutdhara in a compact pack. Read the package directions before use."], ["utane", "Utane", "उटणे", "उबटन", "50 GM", "care", "पारंपरिक स्नान व त्वचा निगेसाठी उटणे.", "पारंपरिक स्नान और त्वचा की देखभाल के लिए उबटन।", "Traditional bathing and skincare ubtan."], ["abhyang-oil", "Abhyang Oil", "अभ्यंग तेल", "अभ्यंग तेल", "50 ML", "care", "पारंपरिक अभ्यंगासाठी वापरले जाणारे तेल.", "पारंपरिक अभ्यंग के लिए उपयोग किया जाने वाला तेल।", "Oil for a traditional Abhyanga massage routine."], ["hair-oil", "Hair Oil", "केशतेल", "केश तेल", "100 ML", "care", "केसांच्या निगेसाठी केशतेल.", "बालों की देखभाल के लिए केश तेल।", "Hair oil for everyday hair care."], ["kakavi", "Kakavi", "काकवी", "काकवी", "1 Liter", "food", "उसाच्या रसापासून तयार होणारी पारंपरिक काकवी.", "गन्ने के रस से तैयार पारंपरिक काकवी।", "Traditional cane syrup prepared from sugarcane juice."], ["dhoop-stick", "Dhoop Stick", "धूप स्टिक", "धूप स्टिक", "50 GM", "home", "पूजा व घरातील सुगंधासाठी धूप स्टिक.", "पूजा और घर में सुगंध के लिए धूप स्टिक।", "Dhoop sticks for prayer rituals and home fragrance."], ["vedanashamak-oil", "Vedanashamak Oil", "वेदनाशामक तेल", "वेदनाशामक तेल", "100 ML", "care", "बाह्य वापरासाठी तेल. पॅकवरील वापराच्या सूचना पाळा.", "बाहरी उपयोग के लिए तेल। पैक पर दिए गए उपयोग निर्देशों का पालन करें।", "Oil for external use. Follow the directions on the product label."], ["halad-powder", "Halad Powder", "हळद पावडर", "हल्दी पाउडर", "250 GM", "food", "स्वयंपाकासाठी हळद पावडर.", "खाना बनाने के लिए हल्दी पाउडर।", "Turmeric powder for cooking."], ["gul-powder", "Gul Powder", "गूळ पावडर", "गुड़ पाउडर", "1 KG", "food", "गुळाचा पावडर प्रकार. स्वयंपाक व पेयांसाठी वापरता येतो.", "गुड़ का पाउडर रूप। खाना और पेय बनाने में उपयोगी।", "Powdered jaggery for cooking and beverages."]];
const T={
mr:{topline:"परंपरेचा वारसा • नैसर्गिक उत्पादनांची खासियत",home:"मुख्यपृष्ठ",shop:"उत्पादने",about:"आमच्याबद्दल",contact:"संपर्क",cart:"कार्ट",kicker:"परंपरा • शुद्धता • विश्वास",heroTitle:"निसर्गाशी नातं,<br><em>परंपरेची साथ</em>",heroDesc:"आपल्या परंपरेतून प्रेरित खास उत्पादने — प्रत्येक घरासाठी प्रेमाने सादर केलेली.",explore:"उत्पादने पाहा →",promise1:"परंपरेतून प्रेरित",promise1s:"आपल्या संस्कृतीची जपणूक",promise2:"निवडक उत्पादने",promise2s:"काळजीपूर्वक सादरीकरण",promise3:"प्रेमाने सादर",promise3s:"प्रत्येक ग्राहकासाठी",collection:"आमचा संग्रह",ourProducts:"आमची उत्पादने",choose:"तुमच्या आवडीची उत्पादने निवडा आणि अधिक माहिती पाहा.",all:"सर्व उत्पादने",food:"खाद्य उत्पादने",care:"त्वचा व शरीर निगा",homeCat:"घर व परंपरा",ourStory:"आमची ओळख",aboutTitle:"परंपरेचा वारसा,<br><em>आजच्या काळासाठी</em>",aboutDesc:"हिंदवी नॅचरल प्रॉडक्टमध्ये पारंपरिक विचार आणि उत्पादनांची काळजीपूर्वक निवड यांना महत्त्व दिले जाते. आपल्या परंपरेशी जोडलेली उत्पादने तुमच्यापर्यंत पोहोचवणे हा आमचा प्रयत्न आहे.",contactUs:"आम्ही मदतीसाठी आहोत",contactTitle:"उत्पादनांविषयी अधिक माहिती हवी आहे?",contactDesc:"ऑर्डर चौकशीसाठी WhatsApp वर संपर्क करा.",whatsappContact:"WhatsApp वर संपर्क करा →",backTop:"वर जा ↑",yourCart:"तुमची कार्ट",cartNote:"कार्टमधील उत्पादनांची चौकशी WhatsApp वर पाठवण्यासाठी खालील बटण दाबा.",sendInquiry:"WhatsApp वर चौकशी पाठवा",weight:"प्रमाण",empty:"तुमची कार्ट रिकामी आहे.",inquiry:"नमस्कार, मला खालील उत्पादनांविषयी माहिती / ऑर्डर चौकशी करायची आहे:",remove:"काढा",add:"कार्टमध्ये जोडा",copyright:"© <span id=\"year\"></span> सर्व हक्क राखीव."},
hi:{topline:"परंपरा की विरासत • प्राकृतिक उत्पादों की खासियत",home:"मुखपृष्ठ",shop:"उत्पाद",about:"हमारे बारे में",contact:"संपर्क",cart:"कार्ट",kicker:"परंपरा • शुद्धता • विश्वास",heroTitle:"प्रकृति से जुड़ाव,<br><em>परंपरा का साथ</em>",heroDesc:"हमारी परंपरा से प्रेरित चुनिंदा उत्पाद — हर घर के लिए स्नेह से प्रस्तुत।",explore:"उत्पाद देखें →",promise1:"परंपरा से प्रेरित",promise1s:"अपनी संस्कृति का सम्मान",promise2:"चुनिंदा उत्पाद",promise2s:"सावधानी से प्रस्तुत",promise3:"स्नेह से प्रस्तुत",promise3s:"हर ग्राहक के लिए",collection:"हमारा संग्रह",ourProducts:"हमारे उत्पाद",choose:"अपनी पसंद के उत्पाद चुनें और अधिक जानकारी देखें।",all:"सभी उत्पाद",food:"खाद्य उत्पाद",care:"त्वचा और शरीर की देखभाल",homeCat:"घर और परंपरा",ourStory:"हमारी पहचान",aboutTitle:"परंपरा की विरासत,<br><em>आज के समय के लिए</em>",aboutDesc:"Hindavi Natural Product में पारंपरिक विचारों और उत्पादों के सावधानीपूर्वक चयन को महत्व दिया जाता है। हमारी कोशिश है कि परंपरा से जुड़े उत्पाद आप तक पहुँचें।",contactUs:"हम आपकी सहायता के लिए हैं",contactTitle:"उत्पादों के बारे में अधिक जानकारी चाहिए?",contactDesc:"ऑर्डर की पूछताछ के लिए WhatsApp पर संपर्क करें।",whatsappContact:"WhatsApp पर संपर्क करें →",backTop:"ऊपर जाएँ ↑",yourCart:"आपकी कार्ट",cartNote:"कार्ट के उत्पादों की पूछताछ WhatsApp पर भेजने के लिए नीचे बटन दबाएँ।",sendInquiry:"WhatsApp पर पूछताछ भेजें",weight:"मात्रा",empty:"आपकी कार्ट खाली है।",inquiry:"नमस्ते, मुझे नीचे दिए गए उत्पादों के बारे में जानकारी / ऑर्डर पूछताछ चाहिए:",remove:"हटाएँ",add:"कार्ट में जोड़ें",copyright:"© <span id=\"year\"></span> सर्वाधिकार सुरक्षित."},
en:{topline:"Rooted in tradition • Thoughtfully selected natural products",home:"Home",shop:"Products",about:"About us",contact:"Contact",cart:"Cart",kicker:"TRADITION • CARE • TRUST",heroTitle:"Connected to nature,<br><em>rooted in tradition</em>",heroDesc:"Thoughtfully presented products inspired by tradition, for every home.",explore:"Explore products →",promise1:"Tradition inspired",promise1s:"Honouring our roots",promise2:"Selected products",promise2s:"Thoughtfully presented",promise3:"Presented with care",promise3s:"For every customer",collection:"OUR COLLECTION",ourProducts:"Our Products",choose:"Explore the products and view their details.",all:"All products",food:"Food products",care:"Personal care",homeCat:"Home & tradition",ourStory:"OUR STORY",aboutTitle:"A heritage of tradition,<br><em>for today</em>",aboutDesc:"Hindavi Natural Product values traditional inspiration and thoughtful product selection. Our aim is to bring products connected with our roots closer to you.",contactUs:"WE ARE HERE TO HELP",contactTitle:"Would you like to know more about our products?",contactDesc:"Contact us on WhatsApp for order enquiries.",whatsappContact:"Contact on WhatsApp →",backTop:"Back to top ↑",yourCart:"Your cart",cartNote:"Use the button below to send an enquiry about your cart on WhatsApp.",sendInquiry:"Send enquiry on WhatsApp",weight:"Pack size",empty:"Your cart is empty.",inquiry:"Hello, I would like product information / an order enquiry for:",remove:"Remove",add:"Add to cart",copyright:"© <span id=\"year\"></span> All rights reserved."}
};
let lang="mr",cart={};
function productName(p){return p[lang==="mr"?2:lang==="hi"?3:1]}
function productDesc(p){return p[lang==="mr"?6:lang==="hi"?7:8]}
function categoryName(c){return T[lang][c==="food"?"food":c==="care"?"care":"homeCat"]}
function renderProducts(filter="all"){
 const grid=document.getElementById("productGrid");
 grid.innerHTML=PRODUCTS.map((p,i)=>({p,i})).filter(x=>filter==="all"||x.p[5]===filter).map(({p,i})=>{
   const hasWeight=[ "panchgavya-soap","glycerine-soap","amrutdhara" ].includes(p[0]);
   const ghee=p[0]==="cow-ghee";
   return `<article class="card"><div class="photo-wrap" data-view="${i}" role="button" tabindex="0" aria-label="${productName(p)}"><img loading="lazy" src="assets/${p[0]}.jpeg" alt="${productName(p)}"><span class="zoom-hint">⌕</span></div>
   <div class="card-body"><span class="tag">${categoryName(p[5])}</span><h3>${productName(p)}</h3>
   ${!hasWeight&&!ghee?`<p class="weight">${T[lang].weight}: ${p[4]}</p>`:""}
   ${ghee?`<label class="pack-choice">${T[lang].selectPack}<select class="ghee-pack" data-ghee="${i}"><option value="1 KG">1 KG</option><option value="1/2 KG">1/2 KG</option></select></label>`:""}
   <p class="desc">${productDesc(p)}</p><button class="add-btn" data-add="${i}">+ ${T[lang].add}</button></div></article>`
 }).join("");
 grid.querySelectorAll("[data-view]").forEach(el=>{el.addEventListener("click",()=>showViewer(Number(el.dataset.view)));el.addEventListener("keydown",e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();showViewer(Number(el.dataset.view))}})});
 grid.querySelectorAll("[data-add]").forEach(el=>el.addEventListener("click",()=>{
   const i=Number(el.dataset.add), p=PRODUCTS[i];
   const variant=p[0]==="cow-ghee"?(grid.querySelector(`[data-ghee="${i}"]`)?.value||"1 KG"):p[4];
   const key=i+"|"+variant;
   cart[key]=(cart[key]||0)+1;renderCart();openDrawer();
 }));
}
function applyLanguage(){
 document.documentElement.lang=lang;
 document.querySelectorAll("[data-i18n]").forEach(el=>{let k=el.dataset.i18n;if(T[lang][k])el.innerHTML=T[lang][k]});
 document.getElementById("language").value=lang;
 renderProducts(document.querySelector(".filter.active")?.dataset.filter||"all");renderCart();
}
function renderCart(){
 const entries=Object.entries(cart).filter(([key,q])=>q>0);
 const total=entries.reduce((sum,[key,q])=>sum+q,0);
 document.getElementById("cartCount").textContent=total;
 const box=document.getElementById("cartItems");
 if(!entries.length){box.textContent=T[lang].empty;return}
 box.innerHTML=entries.map(([key,qty])=>{
   const [idx,variant]=key.split("|"),p=PRODUCTS[Number(idx)];
   const pack=variant||p[4];
   return `<div class="cart-row"><img src="assets/${p[0]}.jpeg" alt="${productName(p)}"><div><b>${productName(p)}</b><small>${pack}</small></div><div class="qty"><button data-dec="${key}">−</button><span>${qty}</span><button data-inc="${key}">+</button><button class="remove" data-remove="${key}">×</button></div></div>`
 }).join("");
 box.querySelectorAll("[data-remove]").forEach(b=>b.onclick=()=>{delete cart[b.dataset.remove];renderCart()});
 box.querySelectorAll("[data-dec]").forEach(b=>b.onclick=()=>{let k=b.dataset.dec;cart[k]--;if(cart[k]<=0)delete cart[k];renderCart()});
 box.querySelectorAll("[data-inc]").forEach(b=>b.onclick=()=>{let k=b.dataset.inc;cart[k]++;renderCart()});
}
function openDrawer(){document.getElementById("cartDrawer").classList.add("open");document.getElementById("shade").classList.add("show")}
function closeDrawer(){document.getElementById("cartDrawer").classList.remove("open");document.getElementById("shade").classList.remove("show")}
function sendWA(message){window.open("https://wa.me/"+PHONE+"?text="+encodeURIComponent(message),"_blank","noopener")}
document.getElementById("sendOrder").onclick=()=>{
 let entries=Object.entries(cart).filter(([key,q])=>q>0);
 if(!entries.length){alert(T[lang].empty);return}
 const header = lang==="mr" ? "उत्पादन | पॅक | नग" : lang==="hi" ? "उत्पाद | पैक | नग" : "Product | Pack | Qty";
 const rows=entries.map(([key,qty])=>{
   const [idx,variant]=key.split("|"),p=PRODUCTS[Number(idx)];
   return `${productName(p)} | ${variant||p[4]} | ${qty}`;
 });
 const total=entries.reduce((sum,[key,qty])=>sum+qty,0);
 const summary=lang==="mr" ? `एकूण उत्पादने: ${entries.length} | एकूण नग: ${total}` :
               lang==="hi" ? `कुल उत्पाद: ${entries.length} | कुल नग: ${total}` :
               `Total products: ${entries.length} | Total quantity: ${total}`;
 const message=T[lang].inquiry+"\n\n"+header+"\n"+rows.join("\n")+"\n\n"+summary;
 sendWA(message);
};document.getElementById("contactWA").onclick=()=>sendWA(T[lang].contactDesc);
document.getElementById("openCart").onclick=openDrawer;document.getElementById("closeCart").onclick=closeDrawer;document.getElementById("shade").onclick=closeDrawer;
document.getElementById("language").onchange=e=>{lang=e.target.value;applyLanguage()};
document.getElementById("hamb").onclick=()=>document.getElementById("nav").classList.toggle("show");
document.querySelectorAll(".filter").forEach(b=>b.onclick=()=>{document.querySelectorAll(".filter").forEach(x=>x.classList.remove("active"));b.classList.add("active");renderProducts(b.dataset.filter)});
let activeViewer=0;
function showViewer(i){activeViewer=i;let p=PRODUCTS[i];document.getElementById("viewerImage").src=`assets/${p[0]}.jpeg`;document.getElementById("viewerImage").alt=productName(p);document.getElementById("viewerCaption").textContent=productName(p)+" • "+p[4];document.getElementById("viewer").classList.add("open")}
function moveViewer(step){activeViewer=(activeViewer+step+PRODUCTS.length)%PRODUCTS.length;showViewer(activeViewer)}
document.getElementById("viewerClose").onclick=()=>document.getElementById("viewer").classList.remove("open");
document.getElementById("prevImg").onclick=()=>moveViewer(-1);document.getElementById("nextImg").onclick=()=>moveViewer(1);
document.getElementById("viewer").onclick=e=>{if(e.target.id==="viewer")e.currentTarget.classList.remove("open")};
document.addEventListener("keydown",e=>{if(e.key==="Escape"){closeDrawer();document.getElementById("viewer").classList.remove("open")}});
document.getElementById("year").textContent=new Date().getFullYear();
renderProducts();renderCart();applyLanguage();
