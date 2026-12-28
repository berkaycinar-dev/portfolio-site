/*
  BLOG POSTS
  ----------
  To add a new weekly post, put a new object at the TOP of the list below.
  No other file needs to change: the blog list, the "Latest post" block on the home page
  and the post page update by themselves.

  Fields (Turkish):
    slug    : the URL part (lowercase, no spaces, unique, e.g. "week-2-react-notes")
    issue   : week / issue number (optional; the label is hidden if you leave it out)
    date    : publish date as "YYYY-MM-DD"
    tag     : category label (e.g. "React", "Internship", "Note")
    title   : title
    summary : short text shown in the list
    body    : the post body as HTML (you can use <p>, <h2>, <ul>, <blockquote>, <pre><code>)

  English translation (optional):
    en: { tag, title, summary, body }
    If "en" is missing, the post is shown in Turkish when the site is in English.
*/
window.POSTS = [
  {
    slug: "tekillik-nedir-kendini-gelistiren-yapay-zeka",
    issue: 6,
    date: "2026-12-28",
    tag: "Yapay Zekâ",
    title: "Tekillik nedir? Kendini geliştiren yapay zekâya bir döngü gibi bakmak",
    summary: "Zekâ patlaması, süper zekâ, AGI, tekillik: hepsi aynı sohbette geçiyor ama aynı şey değiller. Hepsini birbirine bağlayan fikir, kendini iyileştiren bir döngü.",
    body: `
      <p>"Tekillik" kelimesini duyunca aklınıza ya kırmızı gözlü robotlar ya da takvimde işaretli bir kıyamet günü geliyor olabilir. İkisini de kenara koyalım. Bu kelimenin arkasında gayet sakin konuşulabilecek bir fikir var: kendini geliştiren bir şey, geliştikçe daha da hızlı gelişir mi?</p>
      <h2>Tekillik ne demek?</h2>
      <p>Kelime matematikten tanıdık. Orada tekillik, kabaca, bir denklemin patladığı, artık düzgün bir cevap vermediği nokta. Teknoloji için kullanılması 1958'e kadar gidiyor. Bugünkü anlamıyla yayılması ise bilimkurgu yazarı Vernor Vinge ile fütürist Ray Kurzweil'in yazdıkları sayesinde.</p>
      <p>Vinge'in kastettiği, insanüstü zekânın ortaya çıktığı ve elimizdeki modellerin çöpe gittiği nokta. Yani tekillik, ötesini bugünkü kafayla tahmin edemediğimiz bir eşik.</p>
      <h2>Zekâ patlaması ve kendini iyileştiren döngü</h2>
      <p>Peki o eşiğe nasıl gelinir? Çok bilinen bir cevap istatistikçi I. J. Good'dan, 1965'ten. Good, her zihinsel işte insanı çok geride bırakan bir makine hayal etti ve ona "ultra zeki makine" dedi. Bugün "süper zekâ" derken aşağı yukarı bunu kastediyoruz.</p>
      <p>Sonra şunu fark etti: makine tasarlamak da zihinsel bir iş. O zaman bu makine kendinden iyisini tasarlayabilir, o da bir sonrakini. Good bu zincirleme gelişmeye "zekâ patlaması" adını verdi.</p>
      <p>Bir benzetmeyle düşünün: bir atölye, elindeki aletlerle daha iyi aletler yapıyor. Yeni aletlerle bir sonraki takımı daha da iyi yapıyor. Atölyenin ürünü, aynı zamanda üretim aracı. Kendini iyileştiren döngü dediğimiz şey bu: çıktı, yeniden girdi oluyor.</p>
      <figure><img src="/assets/blog/tekillik-nedir-kendini-gelistiren-yapay-zeka/kendini-besleyen-dongu.svg" alt="Küçük bir kareden çıkan siyah ok daha büyük bir kareye varıyor; büyük kareden çıkan kalın kırmızı ok başa dönüyor, yani çıktı yeniden girdi oluyor." loading="lazy"></figure>
      <h2>Azalan getiri, hızlanan getiri</h2>
      <p>Döngünün dönmesi tek başına patlama demek değil. Her turun ne kadar kazandırdığına bakmak lazım ve burada üç olasılık var.</p>
      <p>Kazanç her turda küçülebilir. Atölye ilk seferde çok şey düzeltir, sonra düzeltecek şey bulmak zorlaşır. Buna <strong>azalan getiri</strong> deniyor ve gelişme zamanla yavaşlıyor. Kazanç hep aynı oranda kalabilir, o zaman bildiğimiz üstel büyüme çıkar. Ya da her iyileşme bir sonrakini daha da kolaylaştırır. Ben buna <strong>hızlanan getiri</strong> diyeceğim, zekâ patlamasının en çarpıcı hali bu.</p>
      <figure><img src="/assets/blog/tekillik-nedir-kendini-gelistiren-yapay-zeka/uc-egri.svg" alt="Aynı noktadan çıkan üç eğri: gri olan düzleşiyor, siyah olan düzenli yükseliyor, kırmızı olan giderek dikleşiyor." loading="lazy"></figure>
      <p>Üç eğri başta birbirine çok yakın. O yüzden hızlı bir başlangıca bakıp sonunu söyleyemezsiniz.</p>
      <h2>AGI, süper zekâ, bilinç: hangisi hangisi?</h2>
      <p>Bu kelimeler sık sık birbirinin yerine kullanılıyor, oysa farklı sorulara cevap veriyorlar.</p>
      <p><strong>AGI</strong>, yani genel yapay zekâ, bir yetenek düzeyi: sistem ne kadar çeşitli işi ne kadar iyi yapıyor? Google DeepMind araştırmacıları bunu tek bir çizgi yerine basamaklar halinde düşünmeyi öneriyor. <strong>Süper zekâ</strong> o merdivenin en üstü. <strong>Tekillik</strong> ise bir basamağın adı değil, kendini besleyen gelişmenin bizi götürebileceği eşik. AGI'ye ulaşmak, gerisinin kendiliğinden geleceğini garanti etmiyor.</p>
      <p><strong>Bilinç</strong> bambaşka bir soru. Döngünün dönmesi için makinenin bir şey hissetmesi gerekmiyor, daha iyi sistem tasarlaması yeterli.</p>
      <h2>Yorum: döngü patlar mı, yavaşlar mı?</h2>
      <p>Bana kalırsa fikrin kendisi ciddi, ona biçilen tarihler abartılı. Benim için işin düğümlendiği yer de getiri sorusu.</p>
      <p>Filozof David Chalmers argümanın en kritik varsayımını burada görüyor: zekâ arttıkça tasarım yeteneği de aynı oranda artmalı. Kendisi bunu makul buluyor. Ama kazanç her turda erirse patlama beklentisinin dayanağı epey zayıflıyor.</p>
      <p>Yavaşlar diyenlerin elinde güzel bir örnek var. 2020 tarihli bir çalışmaya bakılırsa, çiplerdeki yoğunluğu ikiye katlamak için gereken araştırmacı sayısı 1970'lerin başındakinin 18 katını geçmiş. Dışarıdan düzgün görünen büyüme, içeride giderek artan bir emekle ayakta duruyor. Bir de fiziksel dünya var: yeni bir modeli eğitmek zaman, çip ve elektrik istiyor. Bunun kazancı küçülteceği benim çıkarımım, kanıtlanmış bir şey değil.</p>
      <p>Hızlanır diyenler de boş konuşmuyor. Araştırmacılar Daniel Eth ve Tom Davidson'a göre yapay zekâ araştırması tamamen otomatikleşirse, donanım sabit kalsa bile yazılımdaki ilerleme hızlanabilir. Eğitim süresinin bunu durdurmaktan çok geciktireceğini düşünüyorlar. Yine de verdikleri aralık, hem hızlanan hem sönen senaryoyu içine alacak kadar geniş.</p>
      <h2>Bugün ne biliyoruz?</h2>
      <p>Akla hemen şu geliyor: "Yapay zekâ zaten kod yazıyor, demek ki döngü başladı." Burada iki soruyu ayırmak lazım: Yapay zekâ geliştiriciyi hızlandırıyor mu? Peki kendi gelişimini hızlandırıyor mu?</p>
      <p>İlki bile göründüğünden zor ölçülüyor. Yapay zekânın yeteneklerini ölçen araştırma kuruluşu METR'in 2025 başındaki küçük deneyinde, deneyimli geliştiriciler yapay zekâyla yavaşladı ama hızlandıklarını sandı. O günden beri durum muhtemelen iyileşti, ne kadar iyileştiğini ise METR de söyleyemiyor. Üstelik çok commit atmak çok ürün çıkarmak demek değil: bir araştırmaya göre commit sayısındaki büyük artış, yayımlanan sürümlere gelene kadar epey küçülüyor.</p>
      <p>İkinci soruya METR tek bir şirkette, Anthropic'te cevap aradı. Modellerin son dönemde belirgin biçimde daha hızlı ilerlediğini ve bunun çoğunun muhtemelen yapay zekâdan geldiğini tahmin ediyorlar. Ama belirsizliğin yüksek olduğunu kendileri de söylüyor. Önemli kanıtların çoğunu da şirket kararttığı için bunu dışarıdan kontrol edemiyoruz.</p>
      <p>Diyelim ki haklılar. Bu, atölyenin şu sıralar hızlı çalıştığını söyler, getirinin hep artacağını söylemez. METR bu konuda benden daha tedirgin: daha da hızlanma riskini ciddi buluyorlar, ama gözden kaçırdıkları bir engel olabileceğini de ekliyorlar.</p>
      <h2>Tarih verenlere nasıl bakmalı?</h2>
      <p>Önce neyin tarihini verdiklerine bakın, çünkü hepsi aynı şeyden söz etmiyor. Good, ultra zeki makinenin yirminci yüzyıl içinde yapılmasını yapılmamasından daha olası görüyordu. Olmadı. Vinge 1993'te, insanüstü zekânın 2005'ten önce ya da 2030'dan sonra ortaya çıkmasına şaşıracağını yazdı. Kurzweil'in 2024'te tekrarladığı 2045 ise insanla makinenin birleştiği bir tekillik için. Hepsi sahibinin tahmini.</p>
      <p>Kendini iyileştiren döngü mantıklı bir düşünce ve "bilimkurgu" deyip geçmek kolaycılık olur. Ama getirisini ancak kabaca tahmin edebildiğimiz bir döngüye patlama tarihi vermek de fazla iddialı. Bugünkü kanıtla ben olsam ne "kesin geliyor" derdim ne de "asla olmaz".</p>
      <p>Öğrenciyseniz buradan panik yerine birkaç iyi soru çıkarın. Biri size tekillikten söz ettiğinde sorun: Hangi anlamda kullanıyorsun? Bir yetenek düzeyinden mi bahsediyorsun, kendini besleyen bir süreçten mi? Her turda kazanç büyüyor mu, küçülüyor mu? Sohbet robotlardan döngüye kayarsa, doğru yerden konuşmaya başlamışsınız demektir.</p>
    `,
    en: {
      tag: "AI",
      title: "What is the singularity? Looking at self-improving AI as a loop",
      summary: "Intelligence explosion, superintelligence, AGI, singularity: they all come up in the same conversation, but they aren't the same thing. The idea that ties them together is a loop that improves itself.",
      body: `
        <p>Hear the word "singularity" and you might picture red-eyed robots, or a doomsday circled on the calendar. Let's set both aside. Behind the word is an idea we can talk about quite calmly: if something can improve itself, does it get faster at improving as it goes?</p>
        <h2>What does "singularity" mean?</h2>
        <p>The word is familiar from math. There, a singularity is, roughly, a point where an equation blows up and stops giving you a sensible answer. Its use for technology goes back to 1958. Its current meaning spread through the writings of science fiction author Vernor Vinge and futurist Ray Kurzweil.</p>
        <p>What Vinge had in mind was the point where superhuman intelligence appears and the models we have stop working. So the singularity is a threshold, and we can't predict what lies beyond it with today's thinking.</p>
        <h2>The intelligence explosion and the self-improving loop</h2>
        <p>So how would we get to that threshold? One well-known answer comes from the statistician I. J. Good, in 1965. Good imagined a machine that leaves humans far behind at every intellectual task, and called it an "ultraintelligent machine". That's more or less what we mean today by "superintelligence".</p>
        <p>Then he noticed something: designing machines is an intellectual task too. So this machine could design one better than itself, and that one could design the next. Good called this chain of improvements an "intelligence explosion".</p>
        <p>Here's an analogy. A workshop uses the tools it has to make better tools. With those, it makes the next set better still. What the workshop produces is also what it produces with. That's the self-improving loop: the output becomes the input again.</p>
        <figure><img src="/assets/blog/tekillik-nedir-kendini-gelistiren-yapay-zeka/kendini-besleyen-dongu.svg" alt="A black arrow leads from a small square to a larger one; a thick red arrow leaves the larger square and returns to the start, so the output becomes the input again." loading="lazy"></figure>
        <h2>Diminishing returns, accelerating returns</h2>
        <p>A loop that keeps turning doesn't mean an explosion by itself. You have to look at how much each round gains, and there are three possibilities.</p>
        <p>The gain can shrink every round. The workshop fixes a lot the first time, then it gets harder to find things to fix. That's called <strong>diminishing returns</strong>, and progress slows down over time. The gain can stay at the same rate, which gives you plain old exponential growth. Or each improvement can make the next one even easier. I'll call that <strong>accelerating returns</strong> here, and it's the most dramatic form of an intelligence explosion.</p>
        <figure><img src="/assets/blog/tekillik-nedir-kendini-gelistiren-yapay-zeka/uc-egri.svg" alt="Three curves leaving the same point: the grey one flattens out, the black one rises steadily, and the red one gets steeper and steeper." loading="lazy"></figure>
        <p>All three curves are very close together at the start. That's why you can't look at a fast beginning and announce how it ends.</p>
        <h2>AGI, superintelligence, consciousness: which is which?</h2>
        <p>These words often get swapped for one another, but they answer different questions.</p>
        <p><strong>AGI</strong>, or artificial general intelligence, is a level of ability: how wide a variety of tasks can the system do, and how well? Google DeepMind researchers suggest thinking of it as a series of levels rather than a single line to cross. <strong>Superintelligence</strong> is the top of that ladder. The <strong>singularity</strong> isn't the name of a rung. It's the threshold that self-feeding progress could take us to. Reaching AGI doesn't guarantee that the rest will follow on its own.</p>
        <p><strong>Consciousness</strong> is another question entirely. The machine doesn't have to feel anything for the loop to turn. It only has to design better systems.</p>
        <h2>My take: does the loop explode or slow down?</h2>
        <p>If you ask me, the idea itself is serious and the dates attached to it are overblown. For me, it all hinges on the question of returns.</p>
        <p>This is where the philosopher David Chalmers sees the argument's most critical assumption: as intelligence increases, the ability to design has to increase in proportion. He finds that plausible himself. But if the gain melts away every round, the case for expecting an explosion gets a lot weaker.</p>
        <p>Those who say it slows down have a good example. According to a 2020 study, the number of researchers needed to double chip density had grown to more than 18 times what it was in the early 1970s. Growth that looks smooth from the outside is being held up by more and more effort on the inside. Then there's the physical world: training a new model takes time, chips and electricity. That this will shrink the gain is my own inference, not something proven.</p>
        <p>Those who say it speeds up have a real argument too. According to researchers Daniel Eth and Tom Davidson, if AI research becomes fully automated, software progress could accelerate even with hardware held fixed. They think training time would more likely delay this than stop it. Still, the range they give is wide enough to include both the scenario that accelerates and the one that fizzles out.</p>
        <h2>What do we know today?</h2>
        <p>One thought comes up right away: "AI already writes code, so the loop has started." There are two questions to separate here. Is AI speeding up developers? And is it speeding up its own development?</p>
        <p>Even the first is harder to measure than it looks. METR is a research organization that measures what AI can do. In its small experiment in early 2025, experienced developers got slower with AI but believed they had sped up. Things have probably improved since then, but even METR can't say by how much. Besides, making lots of commits doesn't mean shipping lots of product: according to one study, a large increase in commits shrinks considerably by the time it reaches published releases.</p>
        <p>METR looked for an answer to the second question at a single company, Anthropic. It estimates that models have recently been improving noticeably faster, and that most of the speedup likely comes from AI. But the authors say themselves that the uncertainty is high. The company also redacted most of the evidence that mattered most, so we can't check it from the outside.</p>
        <p>Let's say they're right. That tells us the workshop is running fast at the moment. It doesn't tell us that returns will keep growing. METR is more worried about this than I am: they consider the risk of even faster acceleration significant, though they add that they may be missing an obstacle.</p>
        <h2>What should we make of people who give dates?</h2>
        <p>First check what the date is for, because they aren't all talking about the same thing. Good thought it more likely than not that an ultraintelligent machine would be built within the twentieth century. It wasn't. In 1993, Vinge wrote that he'd be surprised if superhuman intelligence arrived before 2005 or after 2030. Kurzweil's 2045, which he repeated in 2024, is for a singularity in which humans and machines merge. All of these are personal predictions.</p>
        <p>A loop that improves itself is a reasonable idea, and waving it off as "science fiction" is the easy way out. But putting an explosion date on a loop whose returns we can only roughly estimate is claiming too much. On today's evidence, I wouldn't say "it's definitely coming", and I wouldn't say "it'll never happen" either.</p>
        <p>If you're a student, there's no need to panic. Take a few good questions with you instead. The next time someone brings up the singularity, ask: Which meaning are you using? Are you talking about a level of ability, or a process that feeds itself? Is the gain growing or shrinking each round? If the conversation drifts from robots to the loop, you've started talking in the right place.</p>
      `
    }
  },
  {
    slug: "flexbox-iki-eksen-justify-content-align-items",
    issue: 5,
    date: "2026-12-21",
    tag: "CSS",
    title: "Flexbox'ta iki eksen: justify-content ile align-items neyi hizalıyor?",
    summary: "justify-content yatay, align-items dikey değil. Biri ana ekseni, öteki çapraz ekseni hizalıyor. Eksenleri kafanıza oturtunca \"neden ortalanmıyor?\" sorusunun büyük kısmı da çözülüyor.",
    body: `
      <p>Bir div'i ortalamaya çalışırken <code>justify-content</code> ile <code>align-items</code> arasında gidip gelmediyseniz ya çok şanslısınız ya da henüz CSS yazmaya başlamadınız. Birini denersiniz, olmaz. Ötekini denersiniz, bir şey kayar ama yanlış yöne. Sonunda ikisini birden yazarsınız, çalışır, neden çalıştığını da pek bilmezsiniz.</p>
      <p>Bu yazıda tek bir fikir var: Flexbox'ta "yatay" ve "dikey" diye düşünmeyi bırakıp <strong>iki eksen</strong> üzerinden düşünmek.</p>
      <h2>Flexbox ne yapıyor?</h2>
      <p>Flexbox, öğeleri satır ya da sütun halinde dizen tek boyutlu bir yerleşim yöntemi. Tek boyutlu, yani aynı anda yalnızca bir yönle ilgileniyor. Satırı ve sütunu birlikte yönetmek Grid'in işi.</p>
      <p>Bir kapsayıcıya <code>display: flex</code> verdiğiniz anda içindeki öğeler iki eksene göre yerleşiyor:</p>
      <ul>
        <li><strong>Ana eksen:</strong> Öğelerin dizildiği yön.</li>
        <li><strong>Çapraz eksen:</strong> Ana eksene dik olan yön.</li>
      </ul>
      <p>Ana ekseni <code>flex-direction</code> belirliyor. Dört değeri var: <code>row</code>, <code>row-reverse</code>, <code>column</code>, <code>column-reverse</code>. Varsayılanı <code>row</code>. Hiçbir şey yazmazsanız öğeler, Türkçe gibi soldan sağa yazılan bir dilde, satır yönünde diziliyor. Bu durumda ana eksen yatay, çapraz eksen dikey.</p>
      <figure><img src="/assets/blog/flexbox-iki-eksen-justify-content-align-items/flex-eksenler-row.svg" alt="Bir flex kapsayıcıda yan yana üç öğe; soldan sağa uzanan kalın siyah ok ana ekseni, yukarıdan aşağı uzanan kırmızı ok çapraz ekseni gösteriyor." loading="lazy"></figure>
      <h2>İki özellik, iki eksen</h2>
      <p>İşin özü şu iki cümle:</p>
      <ul>
        <li><code>justify-content</code> öğeleri <strong>ana eksende</strong> hizalar.</li>
        <li><code>align-items</code> öğeleri <strong>çapraz eksende</strong> hizalar.</li>
      </ul>
      <p>Hiçbir şey yazmadığınızda öğeler ana eksenin başına diziliyor ve çapraz eksende kapsayıcıyı dolduracak şekilde uzuyor. Kapsayıcının çapraz eksende sabit bir boyutu yoksa bütün öğeler en uzun öğe kadar uzun oluyor. Kartlarınız hep aynı boyda çıkıyorsa sebebi bu.</p>
      <p><code>justify-content: center</code> öğeleri ana eksenin ortasında topluyor. <code>space-between</code> eşit aralıkla dağıtıyor ve uçlarda boşluk bırakmıyor, <code>space-around</code> uçlarda da küçük bir boşluk bırakıyor. <code>align-items: center</code> dediğinizde ise öğeler uzamayı bırakıp kendi boylarına dönüyor ve çapraz eksende ortalanıyor.</p>
      <figure><img src="/assets/blog/flexbox-iki-eksen-justify-content-align-items/justify-content-seritler.svg" alt="Üst üste üç şerit, her birinde üç kutu: ilkinde kutular başa yaslı, ikincisinde ortada toplu, üçüncüsünde iki uca ve ortaya dağılmış; alttaki siyah ok ana ekseni gösteriyor." loading="lazy"></figure>
      <h2>column'a geçince ne oluyor?</h2>
      <p><code>flex-direction: column</code> yazınca öğeler yukarıdan aşağı diziliyor, yani <strong>ana eksen dikey</strong> oluyor. Çapraz eksen de yatay. <code>justify-content</code> hâlâ ana ekseni, <code>align-items</code> hâlâ çapraz ekseni hizalıyor. Özellikler aynı işi yapıyor, dönen şey eksenler.</p>
      <p>"justify yatay, align dikey" kuralı tam burada çöküyor, çünkü yalnızca <code>row</code> için doğru.</p>
      <figure><img src="/assets/blog/flexbox-iki-eksen-justify-content-align-items/row-column-karsilastirma.svg" alt="Yan yana iki kapsayıcı: solda öğeler yatay dizili, siyah ana eksen oku yatay ve kırmızı çapraz eksen oku dikey; sağda aynı öğeler dikey dizili, siyah ana eksen oku dikey ve kırmızı çapraz eksen oku yatay; aradaki gri çeyrek dönüş oku eksenlerin döndüğünü gösteriyor." loading="lazy"></figure>
      <p>Hepimizin aradığı ortalama kalıbı da bu iki eksenin toplamı:</p>
      <pre><code>.kapsayici {
        display: flex;
        justify-content: center;
        align-items: center;
        height: 100px;
      }</code></pre>
      <p><code>justify-content: center</code> ana eksende, <code>align-items: center</code> çapraz eksende ortalıyor. MDN'in örneği de kapsayıcıya <code>height: 100px</code> veriyor.</p>
      <h2>Yorum: nerede işe yarar, nerede ayağınıza takılır</h2>
      <h3>Ne zaman Flexbox, ne zaman değil</h3>
      <p>Flexbox'ın yeri tek yönlü dizilimler: navigasyon çubuğu, yan yana butonlar, bir sıra kart, bir öğeyi ortalamak. Bir şeyleri tek bir çizgi boyunca dizip aradaki boşluğu dağıtacaksanız doğru araç bu.</p>
      <p>Satırlar ve sütunlar birlikte hizalanacaksa iş değişiyor. Flexbox'ta öğeler tek satıra sığmayınca alt satıra geçebiliyor; buna sarma (wrap) deniyor ve <code>flex-wrap</code> ile açılıyor. Sarılan satırlarda, boşluk dağıtımı açısından her satır ayrı bir flex kapsayıcı gibi davranıyor. Sonuç: üst satırdaki bir kartı alt satırdakiyle aynı hizaya getiremiyorsunuz. Pratik ayrım şu: "bunlar bir sıra mı, yoksa bir ızgara mı?" diye sorun. Izgaraysa Grid'e geçin. Flexbox'la bir tabloyu taklit etmeye çalışmak, yanlış aletle iyi iş çıkarmaya uğraşmak gibi.</p>
      <h3>Tuzaklar</h3>
      <p><strong>"justify-content çalışmıyor."</strong> Çoğu zaman çalışıyor ama dağıtacak boş alan yok. web.dev bunu net koyuyor: <code>justify-content</code> yalnızca ana eksende boş alan varsa bir şey yapar. <code>column</code> düzeninde o boş alanın oluşması için kapsayıcıya yükseklik vermeniz gerekiyor. Yükseklik yoksa kapsayıcı içerik kadar kalıyor ve dikey ortalama hiçbir şey yapmıyor gibi görünüyor. Bir şey ortalanmıyorsa ben olsam özelliği değiştirmeden önce kapsayıcının gerçek boyutuna bakardım. Tarayıcının geliştirici araçlarında kutuyu seçmek çoğu zaman cevabı veriyor.</p>
      <p><strong>justify-items yazmak.</strong> Grid alışkanlığıyla <code>justify-items</code> yazarsanız Flexbox bunu yok sayıyor. Tek bir öğeyi ana eksende ayırmak istiyorsanız, mesela navbar'da son linki sağa itmek için, auto margin kullanılıyor. Burada yön önemli: auto margin, uygulandığı yöndeki bütün boş alanı emiyor. Son linke <code>margin-left: auto</code> verirseniz solundaki boşluğu yutuyor ve sağa yaslanıyor. Kısa yoldan <code>margin: auto</code> yazmak aynı şey değil, çünkü o zaman boşluk tek bir yöne değil her yöne uygulanıyor.</p>
      <p><strong>-reverse ile sıra değiştirmek.</strong> <code>row-reverse</code> ve <code>column-reverse</code> yalnızca görsel sırayı değiştiriyor. Ekran okuyucu ve klavyeyle gezinme hâlâ HTML'deki sırayı izliyor. Göze düzgün görünen bir menü, Tab tuşuyla gezen biri için karmakarışık olabilir. Sıra gerçekten farklı olmalıysa HTML'i değiştirmek daha dürüst bir çözüm. Bu, listedeki en sinsi tuzak, çünkü ekranda hiçbir hata görünmüyor.</p>
      <h3>Abartılan ve gerçek olan</h3>
      <p>Flexbox'ı "her yerleşim derdinin çözümü" diye anlatmak abartı. Tek boyutlu bir araç ve bunu saklamıyor. Öte yandan "Flexbox zor, ezber ister" algısı da haksız. Akılda tutulacak şey çok az: iki eksen ve hangi özelliğin hangisine baktığı.</p>
      <p>Karşı görüşün de hakkını vereyim. Bazıları "yatay/dikey" kestirmesinin yeni başlayan için daha hızlı olduğunu, eksen dilinin gereksiz soyut kaldığını düşünebilir. Bana kalırsa gündelik işlerin büyük kısmı <code>row</code> ile yapıldığı için bu kestirme çoğu zaman tutuyor da; bu bir tahmin, elimde bunu ölçen bir kaynak yok. Ama <code>column</code>'a geçtiğiniz ilk gün kestirme sizi yarı yolda bırakıyor ve neden bıraktığını da söylemiyor. Eksen modeli ise ilk günden sona kadar aynı kalıyor. MDN'in Flexbox anlatımının da bu kestirmeye değil, eksen tanımlarına dayanması bence boşuna değil. Bu yüzden en baştan eksenlerle başlamak, sonradan yanlış bir kuralı söküp atmaktan çok daha ucuz.</p>
      <p>Abartılan bir başka şey de "Flexbox mu Grid mi?" kavgası. İkisi rakip değil, farklı soruların cevabı. Bana sorarsanız, bir sayfa iskeletini Grid'le kurup içindeki butonları Flexbox'la dizmek gayet doğal bir ikili.</p>
      <p>Öğrenciyseniz önerim basit: hizalama yazmadan önce kâğıda bir ok çizin. Öğeler hangi yöne diziliyor? O sizin ana ekseniniz ve <code>justify-content</code>'in alanı. Ona dik olan her şey <code>align-items</code>'ın. Ok çizmek alışkanlık olunca tahmin yürütmek de bitiyor.</p>
    `,
    en: {
      tag: "CSS",
      title: "Flexbox's two axes: what do justify-content and align-items actually align?",
      summary: "justify-content isn't horizontal and align-items isn't vertical. One aligns the main axis, the other the cross axis. Get the axes straight and most of your \"why won't this center?\" moments go away.",
      body: `
        <p>If you've never bounced between <code>justify-content</code> and <code>align-items</code> while trying to center a div, you're either very lucky or you haven't started writing CSS yet. You try one, nothing happens. You try the other, something moves, but the wrong way. Eventually you write both, it works, and you're not really sure why.</p>
        <p>This post has one idea: stop thinking about Flexbox in terms of "horizontal" and "vertical" and start thinking in terms of <strong>two axes</strong>.</p>
        <h2>What does Flexbox do?</h2>
        <p>Flexbox is a one-dimensional layout method that arranges items in rows or columns. One-dimensional means it only deals with one direction at a time. Handling rows and columns together is Grid's job.</p>
        <p>As soon as you give a container <code>display: flex</code>, the items inside it are laid out along two axes:</p>
        <ul>
          <li><strong>Main axis:</strong> the direction the items are laid out in.</li>
          <li><strong>Cross axis:</strong> the direction perpendicular to the main axis.</li>
        </ul>
        <p>The main axis is set by <code>flex-direction</code>. It has four values: <code>row</code>, <code>row-reverse</code>, <code>column</code>, <code>column-reverse</code>. The default is <code>row</code>. If you don't write anything, the items line up along the row in a left-to-right language like English. In that case the main axis is horizontal and the cross axis is vertical.</p>
        <figure><img src="/assets/blog/flexbox-iki-eksen-justify-content-align-items/flex-eksenler-row.svg" alt="Three items side by side in a flex container; a thick black arrow running left to right shows the main axis, and a red arrow running top to bottom shows the cross axis." loading="lazy"></figure>
        <h2>Two properties, two axes</h2>
        <p>Here's the whole thing in two lines:</p>
        <ul>
          <li><code>justify-content</code> aligns items on the <strong>main axis</strong>.</li>
          <li><code>align-items</code> aligns items on the <strong>cross axis</strong>.</li>
        </ul>
        <p>If you don't set anything, the items line up at the start of the main axis and stretch along the cross axis to fill the container. If the container has no fixed size on the cross axis, every item ends up as tall as the tallest one. If your cards always come out the same height, that's why.</p>
        <p><code>justify-content: center</code> groups the items in the middle of the main axis. <code>space-between</code> spreads them out with equal gaps and leaves no space at the ends, while <code>space-around</code> leaves a small gap at the ends too. Set <code>align-items: center</code> and the items stop stretching, go back to their own height, and sit centered on the cross axis.</p>
        <figure><img src="/assets/blog/flexbox-iki-eksen-justify-content-align-items/justify-content-seritler.svg" alt="Three stacked strips with three boxes each: packed at the start in the first, grouped in the middle in the second, spread to both ends and the middle in the third; a black arrow below shows the main axis." loading="lazy"></figure>
        <h2>What happens when you switch to column?</h2>
        <p>Write <code>flex-direction: column</code> and the items stack top to bottom, which makes the <strong>main axis vertical</strong>. The cross axis is now horizontal. <code>justify-content</code> still aligns the main axis, and <code>align-items</code> still aligns the cross axis. The properties haven't changed at all; the axes have rotated underneath them.</p>
        <p>This is exactly where "justify is horizontal, align is vertical" breaks down, because it's only true for <code>row</code>.</p>
        <figure><img src="/assets/blog/flexbox-iki-eksen-justify-content-align-items/row-column-karsilastirma.svg" alt="Two containers side by side: on the left the items run horizontally with a horizontal black main-axis arrow, on the right the same items stack vertically with a vertical black main-axis arrow; the red cross-axis arrows have swapped too, and a grey quarter-turn arrow between them shows the axes rotating." loading="lazy"></figure>
        <p>The centering pattern we're all searching for is just these two axes added together:</p>
        <pre><code>.container {
          display: flex;
          justify-content: center;
          align-items: center;
          height: 100px;
        }</code></pre>
        <p><code>justify-content: center</code> centers on the main axis, and <code>align-items: center</code> centers on the cross axis. MDN's example gives the container <code>height: 100px</code> as well.</p>
        <h2>Commentary: where it helps, where it trips you up</h2>
        <h3>When to reach for Flexbox, and when not to</h3>
        <p>Flexbox is at home in one-directional layouts: a navigation bar, buttons side by side, a row of cards, centering a single element. If you're lining things up along one line and sharing out the space between them, it's the right tool.</p>
        <p>Things change when rows and columns have to line up together. In Flexbox, items that don't fit on one line can move down to the next; that's called wrapping, and you turn it on with <code>flex-wrap</code>. Once lines wrap, each line acts like its own flex container as far as distributing space goes. The result: you can't line up a card in the top row with one in the row below. The practical test, as I see it, is to ask "is this a row, or is this a grid?" If it's a grid, switch to Grid. Faking a table with Flexbox means fighting the tool for a result it was never built to give.</p>
        <h3>Gotchas</h3>
        <p><strong>"justify-content isn't working."</strong> Usually it is; there's just no free space to distribute. web.dev puts it clearly: <code>justify-content</code> only does something if there's free space on the main axis. In a <code>column</code> layout, the container needs a height for that free space to exist. Without one, the container stays as tall as its content and vertical centering looks like it does nothing. If something won't center, I'd check the container's real size before swapping properties. Selecting the box in your browser's dev tools often gives you the answer.</p>
        <p><strong>Writing justify-items.</strong> If you write <code>justify-items</code> out of Grid habit, Flexbox ignores it. To separate a single item on the main axis, say to push the last link in a navbar to the right, you use an auto margin. Direction matters here: an auto margin soaks up all the free space on the side it's applied to. Give the last link <code>margin-left: auto</code> and it eats the space to its left and ends up on the right. The shorthand <code>margin: auto</code> isn't the same thing, because then the space goes to every side, not just one.</p>
        <p><strong>Reordering with -reverse.</strong> <code>row-reverse</code> and <code>column-reverse</code> only change the visual order. Screen readers and keyboard navigation still follow the order in the HTML. A menu that looks fine can be a mess for someone moving through it with the Tab key. If the order really needs to be different, changing the HTML is the more honest fix. I think this is the sneakiest trap on the list, because nothing on screen looks wrong.</p>
        <h3>The hype and the reality</h3>
        <p>Selling Flexbox as "the fix for every layout problem" is an overstatement. It's a one-dimensional tool and it doesn't pretend otherwise. On the other hand, the idea that "Flexbox is hard and you have to memorize it" isn't fair either. There's very little to keep in your head: two axes, and which property looks at which.</p>
        <p>To be fair to the other side: some people might say the "horizontal/vertical" shortcut is quicker for beginners and that the axis vocabulary is needlessly abstract. My guess is that since most everyday work happens in <code>row</code>, the shortcut does hold most of the time, though I don't have a source that measures it. But the first day you switch to <code>column</code>, the shortcut leaves you stranded and doesn't tell you why. The axis model stays the same from day one. I don't think it's a coincidence that MDN's Flexbox guide is built on the axis definitions rather than that shortcut. That's why starting with axes is far cheaper than ripping out a wrong rule later.</p>
        <p>Another overhyped thing is the "Flexbox or Grid?" fight. They aren't rivals; they answer different questions. If you ask me, building a page skeleton with Grid and lining up the buttons inside it with Flexbox is a perfectly natural pairing.</p>
        <p>If you're a student, my advice is simple: before you write any alignment, draw an arrow on paper. Which way are the items laid out? That's your main axis, and it's <code>justify-content</code>'s territory. Everything perpendicular to it belongs to <code>align-items</code>. Once drawing the arrow becomes a habit, the guessing stops.</p>
      `
    }
  },
  {
    slug: "cookie-session-localstorage-oturum-bilgisi-nerede-durur",
    issue: 4,
    date: "2026-12-14",
    tag: "Web",
    title: "Cookie, session ve localStorage: oturum bilgisi nerede durur?",
    summary: "Giriş yaptın, sayfayı yeniledin, hâlâ içeridesin. Tarayıcı bunu nereden hatırlıyor? Cookie, session ve localStorage'ın farkını, HttpOnly ile SameSite'ın ne yaptığını ve oturum bilgisini neden her yere koymamak gerektiğini anlatıyorum.",
    body: `
      <p>Giriş yaptın, sayfayı yeniledin, hâlâ içeridesin. Sekmeyi kapatıp açtın, yine içeridesin. Peki tarayıcı bunu nereden hatırlıyor? Cevap tek bir yer değil. Üç aday var ve hangisini seçtiğin, kullanıcının hesabının ne kadar güvende olacağını değiştiriyor.</p>
      <h2>Önce sorun: HTTP unutkan</h2>
      <p>HTTP varsayılan olarak durumsuz (stateless). Sunucu için her istek sıfırdan başlıyor; "bu istek az önce giriş yapan kişiden geliyor" bilgisi kendiliğinden gelmiyor. Çözüm basit bir fikir: sunucu bir ipucu verir, tarayıcı o ipucunu saklar ve her istekte geri gösterir. Asıl soru, o ipucunun nerede duracağı.</p>
      <h2>Cookie: tarayıcı kendiliğinden geri yollar</h2>
      <p>Cookie, sunucunun tarayıcıya verdiği küçük bir veri parçası. Sunucu <code>Set-Cookie</code> başlığıyla kurar, tarayıcı da sonraki isteklerde onu <code>Cookie</code> başlığıyla aynı sunucuya geri gönderir. Önemli kısım şu: bunu senin yazdığın bir kod yapmıyor, tarayıcı kendisi yapıyor.</p>
      <pre><code>Set-Cookie: sid=rastgele-kimlik; HttpOnly; Secure; SameSite=Lax</code></pre>
      <p>Noktalı virgülden sonraki parçalar, cookie'nin davranışını belirleyen ayarlar:</p>
      <ul>
        <li><strong>HttpOnly:</strong> JavaScript cookie'ye erişemez (<code>document.cookie</code> onu göstermez). Cookie yalnız sunucuya ulaştığında okunur.</li>
        <li><strong>Secure:</strong> Cookie yalnız HTTPS ile, yani şifreli isteklerle gönderilir.</li>
        <li><strong>SameSite:</strong> Cookie'nin siteler arası isteklerde gidip gitmeyeceğini söyler. <code>Strict</code> yalnız kendi sitesinden başlayan isteklerle gider. <code>Lax</code> buna ek olarak kullanıcı başka bir siteden o siteye tıklayıp geldiğinde de gider. <code>None</code> her durumda gider ve <code>Secure</code> ister.</li>
      </ul>
      <p>Bir de ömür var. <code>Max-Age</code> ya da <code>Expires</code> yoksa buna "session cookie" deniyor ve oturum bitince siliniyor. Bu isim kafa karıştırabilir, çünkü aşağıdaki "session" ile aynı şey değil.</p>
      <h2>Session: asıl veri sunucuda</h2>
      <p>Session, tarayıcıda duran bir şey değil, sunucudaki bir kayıt. OWASP'ın tarifiyle istemci tarafında session ID yalnızca bir tanımlayıcı olmalı; oturuma bağlı anlam ve mantık sunucuda saklanıyor. Yani tipik akış şöyle: giriş yaparsın, sunucu kendi tarafında bir oturum kaydı açar ve tarayıcıya yalnız o kaydın kimliğini bir cookie içinde verir. Cookie taşıyıcı, session ise sunucudaki kayıt.</p>
      <p>Bu yüzden kimliğin değeri anlamsız ve tahmin edilemez olmalı. OWASP güçlü bir rastgele sayı üreticisi kullanılmasını ve en az 64 bit entropi istiyor.</p>
      <h2>localStorage: sayfadaki JavaScript'in çekmecesi</h2>
      <p>Web Storage iki parça: <code>localStorage</code> ve <code>sessionStorage</code>. Anahtar-değer çiftleri tutuyorlar, ikisi de yalnız aynı origin'e açık. <code>localStorage</code> tarayıcı kapanıp açılsa da duruyor, <code>sessionStorage</code> ise sekme kapanınca siliniyor. Bir de cookie'den önemli bir fark var: MDN'e göre bu depolama API'leri veriyi sunucuya hiç göndermiyor. Veriyi kodla yazıyor, kodla okuyorsun.</p>
      <pre><code>localStorage.setItem("tema", "koyu");
localStorage.getItem("tema"); // "koyu"</code></pre>
      <p>Değerler her zaman string. Nesne vermek istersen <code>JSON.stringify</code> ile çevirip <code>JSON.parse</code> ile geri açman gerekiyor; doğrudan verirsen <code>"[object Object]"</code> saklanır. API ayrıca senkron: çalışırken öteki JavaScript'i bekletiyor.</p>
      <figure><img src="/assets/blog/cookie-session-localstorage-oturum-bilgisi-nerede-durur/uc-yer.svg" alt="Solda tarayıcı kutusunda cookie ve localStorage kutuları, sağda içinde oturum kayıtları olan bir sunucu kutusu var. Cookie'den sunucuya siyah bir ok gider, sunucudan tarayıcıya kırmızı bir ok döner; localStorage'dan sunucuya ok yoktur, kesik çizgi bir engelde biter." loading="lazy"></figure>
      <h2>Kim okuyabilir?</h2>
      <p>Üç yeri tek bir soruyla karşılaştıralım: sayfadaki JavaScript neyi okuyabiliyor, sunucuya ne kendiliğinden gidiyor? Görselde onay işareti "evet", çarpı "hayır" demek. Kırmızı çarpı da asıl dikkat edeceğin yer: HttpOnly cookie, JavaScript'in elini kapıdan çeviriyor.</p>
      <figure><img src="/assets/blog/cookie-session-localstorage-oturum-bilgisi-nerede-durur/kim-okur.svg" alt="Üç satır, iki sütun: sütunlar sayfadaki JavaScript ve sunucu. localStorage satırında JavaScript onaylı, sunucu çarpılı; normal cookie satırında ikisi de onaylı; HttpOnly cookie satırında JavaScript kırmızı çarpılı, sunucu onaylı." loading="lazy"></figure>
      <h2>Yorum: oturum kimliğini nereye koymalı?</h2>
      <p>Bana kalırsa net bir cevap var: oturum kimliği için <code>HttpOnly</code>, <code>Secure</code> ve <code>SameSite</code> ayarlı bir cookie. Gerekçesi bir kısaltmada düğümleniyor: XSS. XSS, sayfana kötü niyetli bir script'in girmesi demek; o script de sayfadaki diğer kod gibi JavaScript olarak çalışıyor. OWASP, session ID'yi local storage'a koymamanı söylüyor, çünkü oradaki veriye her zaman JavaScript erişebiliyor ve tek bir XSS açığı bu nesnelerdeki tüm veriyi çalmaya yetiyor. MDN de oturumu sürdüren cookie'lerde HttpOnly istiyor. HttpOnly cookie'yi o script bile okuyamaz.</p>
      <p>Ama HttpOnly'ye fazla yüklenme. Yaptığı tek şey değerin JavaScript'ten okunmasını engellemek. Sayfandaki XSS açığını kapatmıyor; açığı kapatmak ayrı bir iş.</p>
      <p>Cookie'nin de bedelleri var. Her istekle gittiği için çok cookie performansı kötüleştirebilir, boyut sınırı da cookie başına genelde 4KB. Bir de CSRF diye bir dert var: başka bir site, tarayıcının cookie'yi kendiliğinden eklemesinden faydalanıp senin adına istek göndermeye çalışabilir. SameSite buna karşı güzel bir ek önlem. Ama OWASP onu ayrı bir CSRF token'ının yerine koymuyor, tek bir savunma katmanı sayıyor.</p>
      <p>Peki localStorage ne işe yarıyor? Hassas olmayan, kullanıcıya özel küçük ayarlar için: tema, dil, bir panelin açık ya da kapalı olması. Bunlar sızsa da kimsenin hesabı ele geçmez. Kimlik, parola ya da oturum anahtarı gibi bir şeyi oraya koymayacaksan, localStorage rahatça kullanılır.</p>
      <p>Kolay düşülen bir karışıklık "session = cookie" sanmak. Değil: cookie taşıyıcı, session sunucudaki kayıt. Bunu bildiğinde "oturumu sunucudan nasıl sonlandırırım" gibi sorular da netleşiyor, çünkü kayıt senin sunucunda duruyor.</p>
      <p>Karşı tarafın argümanına da yer vereyim. Ayrı bir API'ye bağlanan tek sayfa uygulaması yazarken oturum bilgisini localStorage'a koymak en kısa yol gibi görünüyor ve gerçekten kısa. Ama OWASP'ın Session Management rehberi alternatif olarak HttpOnly cookie'yi ya da Backend-for-Frontend desenini (tarayıcıyla API arasına kendi sunucunu koymak) öneriyor. Kısa yolu seçeceksen bedelini bilerek seç.</p>
      <p>Sonraki projende giriş sistemini kurarken geliştirici araçlarını aç, depolama bölümüne bak ve hangi bilginin nerede durduğunu kendi gözünle gör. Kimlik cookie'de, tercih localStorage'da, asıl oturum sunucuda mı? Değilse bir şeyler yerinde değil.</p>
    `,
    en: {
      tag: "Web",
      title: "Cookie, session and localStorage: where does login state live?",
      summary: "You log in, refresh the page, and you're still in. How does the browser remember? Here's the difference between cookies, sessions and localStorage, what HttpOnly and SameSite do, and why login state shouldn't go just anywhere.",
      body: `
        <p>You log in, refresh the page, and you're still in. Close the tab, open it again, still in. So where does the browser remember that from? There isn't one answer. There are three candidates, and which one you pick changes how safe a user's account is.</p>
        <h2>First, the problem: HTTP forgets</h2>
        <p>HTTP is stateless by default. For the server, every request starts from zero, so "this request comes from the person who just logged in" doesn't arrive on its own. The fix is a simple idea: the server hands out a clue, the browser stores it and shows it again with every request. The real question is where that clue lives.</p>
        <h2>Cookie: the browser sends it back by itself</h2>
        <p>A cookie is a small piece of data a server gives to the browser. The server sets it with a <code>Set-Cookie</code> header, and the browser sends it back to the same server on later requests in a <code>Cookie</code> header. The important part: no code of yours does this. The browser does it on its own.</p>
        <pre><code>Set-Cookie: sid=random-id; HttpOnly; Secure; SameSite=Lax</code></pre>
        <p>The parts after the semicolons are settings that control how the cookie behaves:</p>
        <ul>
          <li><strong>HttpOnly:</strong> JavaScript can't access the cookie (<code>document.cookie</code> won't show it). It's only readable once it reaches the server.</li>
          <li><strong>Secure:</strong> The cookie is only sent over HTTPS, meaning encrypted requests.</li>
          <li><strong>SameSite:</strong> Decides whether the cookie goes along with cross-site requests. <code>Strict</code> sends it only on requests that start from its own site. <code>Lax</code> also sends it when a user clicks over from another site to that site. <code>None</code> sends it in every case and requires <code>Secure</code>.</li>
        </ul>
        <p>There's also a lifetime. Without <code>Max-Age</code> or <code>Expires</code> it's called a "session cookie" and gets deleted when the session ends. That name can be confusing, because it's not the same thing as the "session" below.</p>
        <h2>Session: the real data stays on the server</h2>
        <p>A session isn't something that sits in the browser; it's a record on the server. In OWASP's terms, the session ID should be just an identifier on the client side, while the meaning and logic tied to the session are stored on the server. So the typical flow goes like this: you log in, the server opens a session record on its side, and hands the browser only that record's ID inside a cookie. The cookie is the carrier, the session is the record on the server.</p>
        <p>That's why the ID's value should be meaningless and unguessable. OWASP asks for a strong random number generator and at least 64 bits of entropy.</p>
        <h2>localStorage: a drawer for JavaScript on the page</h2>
        <p>Web Storage has two parts: <code>localStorage</code> and <code>sessionStorage</code>. Both hold key-value pairs, and both are open only to the same origin. <code>localStorage</code> stays even after the browser is closed and reopened, while <code>sessionStorage</code> is wiped when the tab closes. And here's an important difference from cookies: according to MDN, these storage APIs never send data to the server. You write the data with code and read it with code.</p>
        <pre><code>localStorage.setItem("theme", "dark");
localStorage.getItem("theme"); // "dark"</code></pre>
        <p>Values are always strings. To store an object you have to convert it with <code>JSON.stringify</code> and unpack it with <code>JSON.parse</code>; pass the object directly and <code>"[object Object]"</code> gets stored. The API is also synchronous: while it works, other JavaScript has to wait.</p>
        <figure><img src="/assets/blog/cookie-session-localstorage-oturum-bilgisi-nerede-durur/uc-yer.svg" alt="On the left a browser box holds a cookie box and a localStorage box; on the right a server box holds session records. A black arrow goes from the cookie to the server and a red arrow returns to the browser; localStorage has no arrow to the server, only a dashed line that ends at a barrier." loading="lazy"></figure>
        <h2>Who can read it?</h2>
        <p>Let's compare the three places with one question: what can JavaScript on the page read, and what goes to the server by itself? In the picture a check mark means "yes" and a cross means "no". The red cross is the one to look at: an HttpOnly cookie shuts JavaScript out.</p>
        <figure><img src="/assets/blog/cookie-session-localstorage-oturum-bilgisi-nerede-durur/kim-okur.svg" alt="Three rows, two columns: the columns are page JavaScript and the server. In the localStorage row JavaScript has a check and the server a cross; in the regular cookie row both have checks; in the HttpOnly cookie row JavaScript has a red cross and the server a check." loading="lazy"></figure>
        <h2>My take: where should the session ID go?</h2>
        <p>I think there's a clear answer: a cookie with <code>HttpOnly</code>, <code>Secure</code> and <code>SameSite</code> set. The reasoning hangs on one acronym: XSS. XSS means a malicious script gets into your page, and it runs as JavaScript just like the rest of your code. OWASP says not to put the session ID in local storage, because JavaScript can always access what's there, and a single XSS flaw is enough to steal all the data in those objects. MDN also wants HttpOnly on the cookies that keep a user's session going. Even that script can't read an HttpOnly cookie.</p>
        <p>But don't lean too hard on HttpOnly. All it does is stop JavaScript from reading the value. It doesn't close an XSS hole in your page; closing the hole is a separate job.</p>
        <p>Cookies have costs too. They go with every request, so lots of cookies can hurt performance, and the size limit is usually 4KB per cookie. There's also CSRF: another site can try to take advantage of the browser adding your cookie by itself and send a request in your name. SameSite is a nice extra defense against that. But OWASP doesn't treat it as a replacement for a separate CSRF token, only as one layer of defense.</p>
        <p>So what is localStorage good for? Small, non-sensitive, per-user settings: theme, language, whether a panel is open or closed. If those leak, nobody's account gets taken over. As long as you're not putting an identity, a password or a session key in there, localStorage is fine.</p>
        <p>An easy mix-up is thinking "session = cookie". It isn't: the cookie is the carrier, the session is the record on the server. Once you know that, questions like "how do I end a session from the server" get clearer, because the record sits on your server.</p>
        <p>Now the other side's argument. When you're writing a single-page app that talks to a separate API, putting login state in localStorage looks like the shortest path, and it really is short. But OWASP's Session Management cheat sheet suggests HttpOnly cookies or a Backend-for-Frontend pattern (putting your own server between the browser and the API) as alternatives. If you take the shortcut, take it knowing the price.</p>
        <p>In your next project, when you build a login system, open the developer tools, look at the storage section and see with your own eyes which piece of info lives where. Identity in the cookie, preferences in localStorage, the real session on the server? If not, something's off.</p>
      `
    }
  },
  {
    slug: "ci-cd-nedir-github-actions-ilk-otomatik-test",
    issue: 3,
    date: "2026-12-07",
    tag: "DevOps",
    title: "CI/CD nedir? GitHub Actions ile ilk otomatik testini kur",
    summary: "Testlerin var ama çalıştırmayı hep unutuyorsan bu yazı senin için. CI'ın ne olduğunu, GitHub Actions'ın dört parçasını ve her push'ta testleri çalıştıran kısa bir workflow'u adım adım kuruyoruz.",
    body: `
      <p>Grup projesi, teslime iki gün var. Biri main'e "küçük bir düzeltme" atıyor, sabah projeyi açan herkes kırık bir uygulamayla karşılaşıyor. Testler aslında var, sadece kimse çalıştırmayı hatırlamamış. CI tam olarak bu "hatırlama" işini insandan alıp bir makineye veriyor.</p>
      <h2>CI ve CD tek cümlede</h2>
      <p>GitHub'ın kendi tanımıyla sürekli entegrasyon (continuous integration, CI), kodu sık sık ortak bir repoya göndermeyi gerektiren bir pratik. İşin otomatik kısmı da şu: her gönderimde kod derleniyor ve testler çalışıyor. Sık göndermenin faydası basit. Hata erken yakalanıyor ve bozan şeyi ararken bakman gereken kod az oluyor.</p>
      <p>CD ise genelde sürekli dağıtım (continuous deployment) demek: güncellemeleri otomasyonla yayına almak. İkisi genelde birlikte anılıyor ama bu yazıda yalnız CI tarafına bakacağız. Sebebini yorum kısmında söyleyeceğim.</p>
      <h2>GitHub Actions'ın dört parçası</h2>
      <p>GitHub Actions, GitHub'ın içindeki CI/CD platformu. Kavramları ilk bakışta çok gibi duruyor ama aslında dört parça var:</p>
      <ul>
        <li><strong>Event (tetikleyici):</strong> Workflow'u başlatan olay. Bir push, açılan bir pull request ya da zamanlanmış bir saat olabilir.</li>
        <li><strong>Workflow:</strong> Ne olacağını anlatan YAML dosyası. Reponun <code>.github/workflows/</code> klasöründe durur, uzantısı <code>.yml</code> ya da <code>.yaml</code> olur.</li>
        <li><strong>Job:</strong> Aynı makinede sırayla çalışan adımlar (step) kümesi. Her step ya bir shell komutu ya da hazır bir action. Action, başkasının yazdığı tekrar kullanılabilir bir parça; "repoyu indir", "Node kur" gibi.</li>
        <li><strong>Runner:</strong> İşi çalıştıran makine. GitHub'ın Ubuntu, Windows ve macOS makineleri var ve her çalışma temiz, sıfırdan hazırlanmış bir sanal makinede başlıyor.</li>
      </ul>
      <p>Son madde önemli. Senin bilgisayarında yıllardır duran global paketler, unutulmuş ortam değişkenleri orada yok. "Bende çalışıyordu" cümlesinin panzehiri biraz da bu.</p>
      <figure><img src="/assets/blog/ci-cd-nedir-github-actions-ilk-otomatik-test/ci-akisi.svg" alt="Soldaki siyah kareden çıkan tek bir ok, siyah gölgeli beyaz bir makine kutusuna girer; kutunun içinde kısa çizgilerle bağlanmış dört blok soldan sağa sıralanır, kutudan çıkan ok sağdaki karede siyah bir onay işaretine varır." loading="lazy"></figure>
      <h2>İlk workflow: her push'ta npm test</h2>
      <p>Elimizde küçük bir Node projesi olsun. Ek paket kurmamak için Node'un kendi test aracını (<code>node:test</code>) kullanıyorum:</p>
      <pre><code>// topla.js
function topla(a, b) {
  return a + b;
}

module.exports = { topla };</code></pre>
      <pre><code>// topla.test.js
const test = require('node:test');
const assert = require('node:assert');
const { topla } = require('./topla');

test('2 + 3 = 5', () =&gt; {
  assert.strictEqual(topla(2, 3), 5);
});</code></pre>
      <p><code>package.json</code> içinde test komutu tek satır: <code>"test": "node --test"</code>. <code>node --test</code> argümansız çalışınca <code>*.test.js</code> gibi adlara uyan dosyaları kendisi bulup çalıştırıyor. Bir kere <code>npm install</code> dersen <code>package-lock.json</code> da oluşuyor. Bu dosyayı da repoya ekle, birazdan neden gerektiğini göreceğiz.</p>
      <p>Şimdi asıl dosya, <code>.github/workflows/test.yml</code>:</p>
      <pre><code>name: Testler

on:
  push:
    branches: [main]
  pull_request:

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v7
      - uses: actions/setup-node@v7
        with:
          node-version: 24
      - run: npm ci
      - run: npm test</code></pre>
      <p>Satır satır okursak: <code>on</code>, main'e her push'ta ve her pull request'te çalış diyor. <code>runs-on</code>, işi bir Ubuntu makinesine veriyor. <code>actions/checkout</code> repoyu o makineye indiriyor, <code>actions/setup-node</code> Node 24'ü kuruyor. <code>npm ci</code> bağımlılıkları lock dosyasından kuruyor, <code>npm test</code> de testleri çalıştırıyor. Dosyayı commit'leyip push'ladığın an ilk çalışma başlıyor; sonucu reponun <strong>Actions</strong> sekmesinde görüyorsun.</p>
      <h2>Test kırılınca ne oluyor?</h2>
      <p>Birisi <code>a + b</code> yerine yanlışlıkla <code>a - b</code> yazsın. <code>node --test</code>, bir test başarısız olunca 1 çıkış koduyla bitiyor. GitHub için de kural net: 0 başarı, sıfırdan farklı her kod başarısızlık. O step kırmızıya dönüyor, arkasından gelen adımlar atlanıyor ve sonuç pull request'in içinde görünüyor. Repo ayarlarında branch koruması açıp "status check'ler geçmeden merge yok" dersen, kırık kod pull request'le main'e giremiyor bile.</p>
      <figure><img src="/assets/blog/ci-cd-nedir-github-actions-ilk-otomatik-test/kirilan-adim.svg" alt="Üst üste iki şerit: üstteki şeritte dört bej blok sırayla dizilir ve sondaki karede siyah bir onay işareti vardır; alttaki şeritte ilk iki blok bej, üçüncü blok kırmızı, dördüncü blok soluk ve kesikli çerçevelidir, sondaki karede siyah bir çarpı vardır." loading="lazy"></figure>
      <h2>Yorum: yeşil tik neyi kanıtlar, neyi kanıtlamaz</h2>
      <p>Bence bu konuda en çok gözden kaçan şey şu: <strong>CI, testlerin kadar iyidir.</strong> Test yazmadan kurduğun bir workflow'daki yeşil tik yalnızca "proje temiz bir makinede kurulabildi" der. Bu da bir şeydir, ama "kod doğru çalışıyor" demek değildir. O yüzden ilk workflow'unu kurarken bir tane bile olsa gerçek bir test yazmanı öneririm. Yukarıdaki üç satırlık test bile kırmızı çarpıyı görmen için yeter.</p>
      <p>İkinci tuzak <code>npm install</code> ile <code>npm ci</code> farkı. <code>npm ci</code> tam olarak otomatik ortamlar için yapılmış. Lock dosyası olmadan çalışmıyor, lock ile <code>package.json</code> uyuşmazsa lock'u sessizce güncellemek yerine hatayla duruyor; ne <code>package.json</code>'a ne de lock dosyasına yazıyor. CI'da istediğin davranış da bu: her seferinde aynı sürümler. Lock dosyasını <code>.gitignore</code>'a atan projelerde bu kapı baştan kapanıyor.</p>
      <p>Üçüncüsü sürümler. GitHub, action sürümünü belirtmeyi "şiddetle" öneriyor; en güvenlisi de yayımlanmış sürümün commit SHA'sı. Öğrenci projesinde <code>@v7</code> gibi bir majör etiket bana kalırsa makul bir denge. Ama bunu bilerek seç, çünkü belgeler bile geride kalabiliyor: 7 Aralık 2026 itibarıyla GitHub'ın Node.js rehberindeki örnek hâlâ <code>checkout@v6</code> ve ömrü Nisan 2026'da dolan Node 20 ile duruyor, checkout ise v7'ye geçmiş durumda. Kopyala-yapıştırdan önce action'ın kendi deposuna bakmak iyi bir alışkanlık. Aynı sebeple <code>node-version</code> satırını da boş bırakma; setup-node'un kendi belgesi de sürümü her zaman yazmanı öneriyor.</p>
      <p>CD tarafına gelince: otomatik deploy cazip, "push'la, site güncellensin" kim istemez. Ama sıralama önemli. Kırık kodu yakalayan bir kapın yoksa, CD kırık kodu da aynı hızla yayına taşır. Önce CI, sonra CD.</p>
      <p>Karşı görüşü de hakkıyla söyleyeyim. Tek kişilik, iki dosyalık bir proje için pipeline kurmak gereksiz tören gibi gelebilir ve bu bazen doğru. Bir de baştan bilmekte fayda olan kenar durumlar var. Biri repoyu kendi hesabına kopyalayıp (fork) oradan pull request açtığında, gizli anahtarların (secret; <code>GITHUB_TOKEN</code> dışında) runner'a verilmiyor. setup-node da yüksek yetkili ya da hassas bilgiye erişen workflow'larda, önbellek gerekmiyorsa otomatik önbelleği kapatmayı öneriyor. Bunlar bilmen gereken ayrıntılar, korkman gereken şeyler değil. Public repoda standart runner'lar ücretsiz olduğu için de "maliyet" bahanesi pek kalmıyor.</p>
      <p>Bir sonraki projende ilk commit'lerden birinde bu dosyayı ekle. Kırmızı çarpıyı ilk gördüğünde moralin bozulmasın: o çarpı birinin sabahını kurtarmış oluyor.</p>
    `,
    en: {
      tag: "DevOps",
      title: "What is CI/CD? Set up your first automated test with GitHub Actions",
      summary: "If you have tests but keep forgetting to run them, this one's for you. What CI actually is, the four moving parts of GitHub Actions, and a short workflow that runs your tests on every push.",
      body: `
        <p>Group project, two days before the deadline. Someone pushes a "tiny fix" to main, and the next morning everyone opens a broken app. The tests were there all along. Nobody remembered to run them. CI takes that "remembering" job away from people and hands it to a machine.</p>
        <h2>CI and CD in one sentence each</h2>
        <p>In GitHub's own words, continuous integration (CI) is a practice that requires frequently committing code to a shared repository. The automated part goes like this: every time you push, the code gets built and the tests run. Pushing often pays off in a simple way. Errors show up sooner, and when something breaks there's less code to dig through.</p>
        <p>CD usually means continuous deployment: using automation to publish and deploy updates. The two usually get mentioned together, but this post sticks to the CI side. I'll explain why in the opinion part.</p>
        <h2>The four parts of GitHub Actions</h2>
        <p>GitHub Actions is the CI/CD platform built into GitHub. The vocabulary looks like a lot at first, but there are really just four pieces:</p>
        <ul>
          <li><strong>Event:</strong> whatever kicks off the workflow. A push, a new pull request, or a scheduled time.</li>
          <li><strong>Workflow:</strong> the YAML file that describes what should happen. It lives in your repo's <code>.github/workflows/</code> folder and ends in <code>.yml</code> or <code>.yaml</code>.</li>
          <li><strong>Job:</strong> a set of steps that run in order on the same machine. Each step is either a shell command or a ready-made action. An action is a reusable piece someone else wrote, like "download the repo" or "install Node".</li>
          <li><strong>Runner:</strong> the machine that does the work. GitHub provides Ubuntu, Windows and macOS machines, and every run starts on a fresh, newly provisioned virtual machine.</li>
        </ul>
        <p>That last point matters. The global packages that have been sitting on your laptop for years and the environment variables you forgot about aren't there. That's part of why CI is the cure for "works on my machine".</p>
        <figure><img src="/assets/blog/ci-cd-nedir-github-actions-ilk-otomatik-test/ci-akisi.svg" alt="A single arrow leaves a black square on the left and enters a white machine box with a hard black shadow; inside the box four blocks joined by short lines sit in a row from left to right, and an arrow out of the box leads to a black check mark in a square on the right." loading="lazy"></figure>
        <h2>Your first workflow: npm test on every push</h2>
        <p>Let's take a small Node project. To avoid installing extra packages, I'm using Node's built-in test runner (<code>node:test</code>):</p>
        <pre><code>// topla.js
function topla(a, b) {
  return a + b;
}

module.exports = { topla };</code></pre>
        <pre><code>// topla.test.js
const test = require('node:test');
const assert = require('node:assert');
const { topla } = require('./topla');

test('2 + 3 = 5', () =&gt; {
  assert.strictEqual(topla(2, 3), 5);
});</code></pre>
        <p>(<code>topla</code> is Turkish for "add".) The test command in <code>package.json</code> is a single line: <code>"test": "node --test"</code>. Run without arguments, <code>node --test</code> finds files with names like <code>*.test.js</code> and runs them. Running <code>npm install</code> once also creates <code>package-lock.json</code>. Commit that file too; you'll see why in a minute.</p>
        <p>Now the real file, <code>.github/workflows/test.yml</code>:</p>
        <pre><code>name: Testler

on:
  push:
    branches: [main]
  pull_request:

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v7
      - uses: actions/setup-node@v7
        with:
          node-version: 24
      - run: npm ci
      - run: npm test</code></pre>
        <p>Reading it line by line: <code>on</code> says run on every push to main and on every pull request. <code>runs-on</code> hands the job to an Ubuntu machine. <code>actions/checkout</code> downloads the repo onto that machine, and <code>actions/setup-node</code> installs Node 24. <code>npm ci</code> installs dependencies from the lock file, and <code>npm test</code> runs the tests. (<code>Testler</code> is just the workflow's display name, Turkish for "Tests".) The moment you commit and push this file, the first run starts, and you can watch it in the repo's <strong>Actions</strong> tab.</p>
        <h2>What happens when a test breaks?</h2>
        <p>Say someone accidentally writes <code>a - b</code> instead of <code>a + b</code>. When a test fails, <code>node --test</code> exits with code 1. GitHub's rule is just as clear: 0 means success, any non-zero code means failure. That step turns red, the steps after it are skipped, and the result shows up right in the pull request. If you turn on branch protection and require status checks to pass before merging, broken code can't even get into main through a pull request.</p>
        <figure><img src="/assets/blog/ci-cd-nedir-github-actions-ilk-otomatik-test/kirilan-adim.svg" alt="Two strips stacked: in the top strip four beige blocks sit in a row and the square at the end holds a black check mark; in the bottom strip the first two blocks are beige, the third is red, the fourth is faded with a dashed outline, and the square at the end holds a black cross." loading="lazy"></figure>
        <h2>My take: what a green check proves, and what it doesn't</h2>
        <p>The thing people miss most often here: <strong>CI is only as good as your tests.</strong> A green check on a workflow with no tests only says "the project installed on a clean machine." That's worth something, but it's not the same as "the code works." So when you set up your first workflow, write at least one real test. Even the three-line test above is enough to see the red cross for yourself.</p>
        <p>The second trap is <code>npm install</code> versus <code>npm ci</code>. <code>npm ci</code> was built for exactly this kind of automated environment. It won't run without a lock file, and if the lock file and <code>package.json</code> disagree, it stops with an error instead of quietly updating the lock. It doesn't write to either file. That's what you want in CI: the same versions, every time. Projects that put the lock file in <code>.gitignore</code> shut this door before they start.</p>
        <p>Third: versions. GitHub "strongly" recommends pinning the action version, and the safest option is the commit SHA of a released version. For a student project, a major tag like <code>@v7</code> strikes a reasonable balance, if you ask me. Just make it a deliberate choice, because even the docs can lag behind: as of December 7, 2026, the example in GitHub's Node.js guide still uses <code>checkout@v6</code> and Node 20, which reached end of life in April 2026, while checkout has already moved on to v7. Checking the action's own repository before you copy and paste is a good habit. For the same reason, don't leave out the <code>node-version</code> line; setup-node's own docs recommend always specifying it.</p>
        <p>As for CD: automatic deploys are tempting. Who doesn't want "push, and the site updates"? But order matters. Without a gate that catches broken code, CD ships broken code to production just as fast. CI first, then CD.</p>
        <p>To be fair to the other side: for a one-person, two-file project, a pipeline can feel like pointless ceremony, and sometimes that's true. There are also a few edge cases worth knowing from day one. When someone copies the repo to their own account (a fork) and opens a pull request from there, your secrets (other than <code>GITHUB_TOKEN</code>) aren't passed to the runner. And setup-node recommends turning off automatic caching in workflows with elevated privileges or access to sensitive information, when caching isn't needed. These are details to know, not reasons to be scared. And since standard runners are free for public repos, "it costs money" doesn't really hold up as an excuse.</p>
        <p>In your next project, add this file in one of the first commits. When you see that red cross for the first time, don't let it ruin your mood: it just saved someone's morning.</p>
      `
    }
  },
  {
    slug: "cors-hatasi-engelleyen-tarayici",
    issue: 2,
    date: "2026-11-30",
    tag: "Web",
    title: "CORS hatası: engelleyen sunucu değil, tarayıcı",
    summary: "Frontend'i backend'e ilk bağladığında konsolda kırmızı bir CORS hatası gördüysen bu yazı senin için. Origin ne, tarayıcı neden duruyor ve çözüm neden sunucu tarafında?",
    body: `
      <p>Sahne tanıdık: sayfan <code>localhost:3000</code>'de açık, Express API'n <code>localhost:4000</code>'de çalışıyor. Sayfadan bir <code>fetch</code> atıyorsun, konsol kıpkırmızı, hata mesajında "CORS" kelimesi geçiyor. Aynı adresi Postman'de ya da curl ile deniyorsun, cevap tıkır tıkır geliyor. İnsan ister istemez "sunucu beni sevmiyor" diye düşünüyor. Oysa bu durumu yaratan sunucu değil, tarayıcı.</p>
      <h2>Önce origin</h2>
      <p>Origin, bir adresin üç parçasıdır: protokol (http ya da https), alan adı (host) ve port. Bu üçü aynıysa iki adres aynı origin'dendir; yalnız yol (path) farklıysa sorun yok. <code>localhost:3000</code> ile <code>localhost:4000</code> ise portları farklı olduğu için iki ayrı origin.</p>
      <p>Burada tarayıcıların temel güvenlik kuralı olan same-origin policy (aynı köken politikası) devreye giriyor. Kabaca şöyle: başka origin'e yazmak (form göndermek, link, yönlendirme) ve başka origin'den bir şey gömmek (<code>&lt;img&gt;</code>, <code>&lt;script&gt;</code>) genelde serbest. Başka origin'den gelen cevabı okumak ise genelde yasak. Senin <code>fetch</code>'in tam olarak bunu yapmaya çalışıyor: 4000'den gelen cevabı 3000'deki koda okutmak.</p>
      <p>CORS (Cross-Origin Resource Sharing) bu kuralı gevşetmenin yolu. Ama gevşetme kararını sayfa vermez, sunucu verir. Sunucu HTTP başlıklarıyla "bu origin benim cevabımı okuyabilir" der.</p>
      <h2>Basit istek: cevap gelir, ama sana verilmez</h2>
      <p>En basit hâlde istek gerçekten sunucuya gider, sunucu da cevap döner. Tarayıcı sonra cevaba bakar: içinde <code>Access-Control-Allow-Origin</code> başlığı var mı, senin origin'ini kapsıyor mu? Varsa cevabı koduna verir, yoksa vermez. Yani kısıtlama isteğin gitmesinde değil, cevabın sayfadaki koda teslim edilmesinde.</p>
      <p>Curl ve Postman'in neden sorunsuz çalıştığı da buradan çıkıyor: same-origin policy bir tarayıcı kuralı, onlar da tarayıcı değil.</p>
      <figure><img src="/assets/blog/cors-hatasi-engelleyen-tarayici/basit-istek-akisi.svg" alt="İki şeritli şema: her iki şeritte de sayfadan çıkan istek oku tarayıcıdaki siyah duvarı aşıp sağdaki siyah sunucuya ulaşır; üst şeritte dönen cevap oku duvara çarpıp durur, alt şeritte kırmızı onay işaretli cevap duvardan geçip sayfaya ulaşır." loading="lazy"></figure>
      <p>"Basit" sayılmanın koşulları dar. Metot GET, HEAD ya da POST olacak. Elle eklediğin başlıklar küçük bir güvenli listeden (Accept, Accept-Language, Content-Language, Content-Type gibi) gelecek. Content-Type da yalnızca <code>application/x-www-form-urlencoded</code>, <code>multipart/form-data</code> ya da <code>text/plain</code> olabilir. Yani <code>Content-Type: application/json</code> ile attığın sıradan bir POST basit istek değil. Bunu çoğumuz ilk hatayı alınca öğreniyoruz.</p>
      <h2>Preflight: önce izin sorulur</h2>
      <p>Basit olmayan isteklerde tarayıcı önce küçük bir OPTIONS isteğiyle izin sorar. Buna preflight (ön kontrol) denir. Soru kabaca şu: "Şu origin'den, şu metotla ve şu başlıklarla istek atsam olur mu?" Sunucu da <code>Access-Control-Allow-...</code> ile başlayan başlıklarla hangi origin'e, metoda ve başlığa izin verdiğini söyler. Onay gelirse tarayıcı asıl isteği gönderir; o isteğin cevabı da yine <code>Access-Control-Allow-Origin</code> ister.</p>
      <figure><img src="/assets/blog/cors-hatasi-engelleyen-tarayici/preflight-akisi.svg" alt="Yukarıdan aşağı dört adımlı akış: soldaki tarayıcıdan sağdaki sunucuya önce küçük paketli ince kesikli bir ok gider, sunucudan kırmızı onay işaretli ince bir ok döner, ardından büyük paketli kalın asıl istek oku gider ve kalın cevap oku geri gelir." loading="lazy"></figure>
      <h2>Express'te çözüm</h2>
      <p>Ne olduğunu görmek için başlıkları önce elle yazalım:</p>
      <pre><code>app.use((req, res, next) =&gt; {
  res.set('Access-Control-Allow-Origin', 'http://localhost:3000');
  res.set('Vary', 'Origin');
  if (req.method === 'OPTIONS' &amp;&amp; req.get('Access-Control-Request-Method')) {
    res.set('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
    res.set('Access-Control-Allow-Headers', 'Content-Type');
    res.set('Access-Control-Max-Age', '86400');
    return res.sendStatus(204);
  }
  next();
});</code></pre>
      <p>Preflight, <code>Origin</code> ve <code>Access-Control-Request-Method</code> başlıklarını taşıyan bir OPTIONS isteğidir. Koddaki <code>if</code> de buna bakıyor: preflight geldiyse izinleri yazıp boş bir cevapla dönüyoruz, gelmediyse istek normal rotaya devam ediyor. <code>Access-Control-Max-Age</code> ise tarayıcıya bu onayı ne kadar süre hatırlayabileceğini söylüyor.</p>
      <p><code>cors</code> paketiyle benzer bir sonuca çok daha kısa yoldan varırsın, ama birebir aynı şey değil:</p>
      <pre><code>const cors = require('cors');
app.use(cors({ origin: 'http://localhost:3000', maxAge: 86400 }));</code></pre>
      <p>Paketin varsayılanları bizim elle yazdığımızdan daha cömert. GET ve POST'un yanında PUT, PATCH ve DELETE'e de izin veriyor. <code>allowedHeaders</code> vermezsen tarayıcının istediği başlıkları olduğu gibi geri yansıtıyor. <code>maxAge</code> vermezsen de Max-Age göndermiyor, bu durumda tarayıcı onayı yalnızca 5 saniye hatırlıyor. <code>app.use(cors(...))</code> preflight isteklerini bütün rotalar için kendisi karşılıyor, ayrıca bir OPTIONS rotası yazmana gerek yok. Tek origin verdiğinde <code>Vary: Origin</code> başlığını da ekliyor. Bu başlık, aradaki önbelleklere (cevabı saklayıp sonraki isteklere tekrar veren ara katmanlara) "bu cevap origin'e göre değişir" diyor. Böylece bir origin'e hazırlanan cevap başka bir origin'e verilmiyor.</p>
      <h2>Çoğumuzun düştüğü tuzaklar</h2>
      <p><strong>Frontend'de çözmeye çalışmak.</strong> İlk refleks, <code>fetch</code> çağrısını kurcalayıp hatayı susturmaya çalışmak oluyor. İşe yaramaz, çünkü izni veren taraf sunucu. Tarayıcı sayfanın kendi kendine izin vermesine güvenseydi kuralın bir anlamı kalmazdı. Bir de şuna dikkat: CORS hatalarının ayrıntısı JavaScript'e verilmiyor, yalnız tarayıcı konsolunda görünüyor. <code>catch</code> bloğunda yakaladığın hata sana pek bir şey anlatmaz, asıl ipucu konsolda.</p>
      <p><strong>Her şeye <code>*</code> vermek.</strong> <code>cors</code> paketinin varsayılan origin değeri <code>*</code>. Yani düz <code>app.use(cors())</code> yazınca her origin'e kapıyı açmış oluyorsun. Giriş istemeyen, herkese açık bir API için bu makul olabilir, savunanların haklı olduğu yer de burası. Ama düşünmeden kopyalanan bir satır olarak bana kalırsa kötü bir alışkanlık. Ben olsam izin verdiğim origin'leri ve başlıkları açıkça yazardım. Böylece neye izin verdiğimi koda bakarak bilirdim.</p>
      <p><strong><code>*</code> ve çerezler.</strong> Şunu düşün: kullanıcı giriş yapmış, oturumu bir çerezde duruyor ve sen profil bilgisini çekmek istiyorsun. Başka origin'e giden isteklerde çerez varsayılan olarak gönderilmez, o yüzden şöyle yazarsın:</p>
      <pre><code>// istemci (localhost:3000)
fetch('http://localhost:4000/profil', { credentials: 'include' });

// sunucu (localhost:4000)
app.use(cors({ origin: 'http://localhost:3000', credentials: true }));</code></pre>
      <p>İstek çerezle gidince sunucunun cevabı da iki şart taşımalı. Birincisi, cevapta <code>Access-Control-Allow-Credentials: true</code> olmalı; pakette <code>credentials: true</code> bunu ekliyor. İkincisi, <code>Access-Control-Allow-Origin</code> <code>*</code> olamaz, <code>http://localhost:3000</code> gibi açık bir origin yazılmalı. İzin verilen metot ve başlık listelerinde de <code>*</code> bu isteklerde joker gibi çalışmaz. <code>Authorization</code> başlığı ise <code>*</code> ile hiç kapsanmıyor, adıyla yazılmalı. "Localhost'ta <code>*</code> ile çalışıyordu, girişi ekleyince bozuldu" diyorsan ilk bakacağın yer burası.</p>
      <p><strong>Preflight her seferinde mi gidiyor?</strong> Max-Age yoksa tarayıcı onayı 5 saniye hatırlıyor, ondan sonra yeniden soruyor. Her tarayıcının kendi üst sınırı da var, yani yüksek bir değer yazman her zaman o kadar uzun önbellek demek değil.</p>
      <p><strong>Geliştirmede proxy.</strong> Vite kullanıyorsan başka bir yol var: dev server'a <code>/api</code> ile başlayan istekleri backend'e iletmesini söylemek.</p>
      <pre><code>// vite.config.js
server: { proxy: { '/api': { target: 'http://localhost:4000', changeOrigin: true } } }</code></pre>
      <p>Tarayıcı istekleri sayfayla aynı origin'e, yani dev server'a atıyor, dev server da onları API'ye iletiyor. Burada yol olduğu gibi kalıyor: <code>/api/kullanicilar</code> isteği backend'e de <code>/api/kullanicilar</code> olarak gidiyor. Öneki silmek istersen <code>rewrite</code> seçeneği var. CORS sorusu hiç doğmuyor, geliştirme için rahat. Ama bu yalnız dev server'ın ayarı. Yayına çıktığında frontend ile API farklı origin'lerdeyse en yaygın yol sunucuda CORS'u ayarlamak. Origin tanımından çıkan bir alternatif de var: önüne bir ters proxy koyup ikisini aynı origin altında toplamak. Hangisini seçersen seç, kararı yayın ortamı için ayrıca vermen gerekiyor.</p>
      <figure><img src="/assets/blog/cors-hatasi-engelleyen-tarayici/vite-proxy.svg" alt="Tarayıcı ve dev server aynı renkte, aynı kesikli çerçevenin içinde; tarayıcıdan çıkan ok dev server'a gider, dev server'dan çıkan kırmızı ok çerçevenin dışındaki siyah API kutusuna uzanır; tarayıcı ile API arasında doğrudan bağlantı yoktur." loading="lazy"></figure>
      <h2>CORS bir kilit değil</h2>
      <p>Bence asıl önemli yanlış anlama bu. CORS'u API'yi koruyan bir duvar sanmak kolay: "yalnız benim sitem erişebilsin diye origin'i kısıtladım, tamam." Ama yukarıda gördük, basit istekte istek sunucuya ulaşıyor, tarayıcı yalnız cevabı sayfadan saklıyor. Curl ise CORS'u hiç umursamıyor. MDN'in same-origin sayfası da başka origin'den gelen yazmaları engellemek için CORS'u değil, tahmin edilemez bir CSRF token'ını gösteriyor. Buradan çıkardığım sonuç şu: CORS, kullanıcının tarayıcısındaki veriyi başka sitelerin koduna karşı korur, senin sunucunu korumaz. "Kim neye erişebilir?" sorusunun cevabı hâlâ kimlik doğrulama ve yetkilendirmede.</p>
      <p>Karşı tarafı da hakkıyla söyleyeyim: CORS'un tasarımı varsayılan olarak güvenli. Hiçbir şey yapmayan bir sunucu başka origin'lerin okumasına kapalı kalıyor, izin açıkça verilmek zorunda. Tarayıcıdaki kullanıcı için bu gerçek bir koruma. Abartılan kısım korumanın kendisi değil, kapsamı.</p>
      <p>Bir dahaki kırmızı hatada frontend koduna dokunmadan önce tek bir soru sor: sunucu bu origin'e izin verdiğini söyledi mi?</p>
    `,
    en: {
      tag: "Web",
      title: "The CORS error: it's not the server blocking you, it's the browser",
      summary: "If you hooked your frontend up to your backend for the first time and got a red CORS error in the console, this post is for you. What's an origin, why does the browser stop, and why does the fix live on the server?",
      body: `
        <p>You've seen this one before. Your page is on <code>localhost:3000</code>, your Express API on <code>localhost:4000</code>. You send a <code>fetch</code>, the console turns red, and the error mentions "CORS". The same URL in Postman or curl works fine. It's hard not to think "the server doesn't like me." But the culprit isn't the server. It's the browser.</p>
        <h2>First, the origin</h2>
        <p>An origin is three parts of a URL: the protocol (http or https), the domain (host), and the port. If all three match, two URLs share an origin; a different path alone is fine. <code>localhost:3000</code> and <code>localhost:4000</code> have different ports, so they're separate origins.</p>
        <p>This is where the browser's core security rule kicks in: the same-origin policy. Roughly: writing to another origin (submitting a form, a link, a redirect) and embedding from one (<code>&lt;img&gt;</code>, <code>&lt;script&gt;</code>) are generally allowed. Reading a response from another origin is generally not. That's exactly what your <code>fetch</code> does: hand the response from 4000 to the code on 3000.</p>
        <p>CORS (Cross-Origin Resource Sharing) is how that rule gets relaxed. But the page doesn't make that call. The server does, using HTTP headers to say "this origin may read my response."</p>
        <h2>Simple requests: the response arrives, but you don't get it</h2>
        <p>In the simplest case, the request really reaches the server, and the server responds. Then the browser checks: is there an <code>Access-Control-Allow-Origin</code> header, and does it cover your origin? If so, your code gets the response. If not, it doesn't. The restriction isn't on sending the request, but on handing the response to the page's code.</p>
        <p>That's why curl and Postman work: the same-origin policy is a browser rule, and they aren't browsers.</p>
        <figure><img src="/assets/blog/cors-hatasi-engelleyen-tarayici/basit-istek-akisi.svg" alt="Two-strip diagram: in both strips a request arrow leaves the page, crosses a black wall in the browser, and reaches the black server on the right; in the top strip the response arrow hits the wall and stops, in the bottom strip the response carrying a red check mark passes the wall and reaches the page." loading="lazy"></figure>
        <p>The conditions for "simple" are narrow. The method must be GET, HEAD, or POST. Headers you set by hand must come from a short safe list (Accept, Accept-Language, Content-Language, Content-Type, and so on). Content-Type can only be <code>application/x-www-form-urlencoded</code>, <code>multipart/form-data</code>, or <code>text/plain</code>. So an ordinary POST with <code>Content-Type: application/json</code> isn't simple. Most of us learn this from our first error.</p>
        <h2>Preflight: asking for permission first</h2>
        <p>For requests that aren't simple, the browser first asks permission with a small OPTIONS request, called a preflight. Roughly: "Can I send a request from this origin, with this method and these headers?" The server answers with <code>Access-Control-Allow-...</code> headers saying which origins, methods, and headers it allows. Once approved, the browser sends the actual request, and that response still needs <code>Access-Control-Allow-Origin</code>.</p>
        <figure><img src="/assets/blog/cors-hatasi-engelleyen-tarayici/preflight-akisi.svg" alt="Four-step flow from top to bottom: a thin dashed arrow with a small packet goes from the browser on the left to the server on the right, a thin arrow with a red check mark comes back, then a thick arrow with a large packet carries the actual request and a thick response arrow returns." loading="lazy"></figure>
        <h2>The fix in Express</h2>
        <p>To see what's happening, let's write the headers by hand first:</p>
        <pre><code>app.use((req, res, next) =&gt; {
  res.set('Access-Control-Allow-Origin', 'http://localhost:3000');
  res.set('Vary', 'Origin');
  if (req.method === 'OPTIONS' &amp;&amp; req.get('Access-Control-Request-Method')) {
    res.set('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
    res.set('Access-Control-Allow-Headers', 'Content-Type');
    res.set('Access-Control-Max-Age', '86400');
    return res.sendStatus(204);
  }
  next();
});</code></pre>
        <p>A preflight is an OPTIONS request carrying the <code>Origin</code> and <code>Access-Control-Request-Method</code> headers. That's what the <code>if</code> checks: for a preflight, we write the permissions and return an empty response; otherwise the request continues to its route. <code>Access-Control-Max-Age</code> tells the browser how long to remember the approval.</p>
        <p>The <code>cors</code> package gets you somewhere similar much faster, but not to exactly the same place:</p>
        <pre><code>const cors = require('cors');
app.use(cors({ origin: 'http://localhost:3000', maxAge: 86400 }));</code></pre>
        <p>Its defaults are more generous than our version. Besides GET and POST, it allows PUT, PATCH, and DELETE. Without <code>allowedHeaders</code>, it echoes back whatever headers the browser asked for. Without <code>maxAge</code>, it sends no Max-Age, so the browser remembers the approval for only 5 seconds. <code>app.use(cors(...))</code> handles preflights for all routes, so no separate OPTIONS route is needed. Given a single origin, it also adds <code>Vary: Origin</code>. That tells caches in between (layers that store a response and serve it to later requests) "this response depends on the origin," so a response meant for one origin isn't served to another.</p>
        <h2>The traps most of us fall into</h2>
        <p><strong>Trying to fix it on the frontend.</strong> The first instinct is to tweak the <code>fetch</code> call until the error goes away. It won't work, because the server grants permission. If the browser let a page grant itself permission, the rule would be pointless. Also, CORS error details aren't passed to JavaScript; they only appear in the browser console. The error in your <code>catch</code> block won't tell you much. The real clue is in the console.</p>
        <p><strong>Allowing <code>*</code> for everything.</strong> The <code>cors</code> package's default origin is <code>*</code>, so a bare <code>app.use(cors())</code> opens the door to every origin. For a public API with no login, that can be reasonable, and there its defenders have a point. But as a line copied without thinking, I'd call it a bad habit. I'd list the allowed origins and headers explicitly, so the code shows what I'm allowing.</p>
        <p><strong><code>*</code> and cookies.</strong> Picture this: the user is logged in, their session lives in a cookie, and you want their profile. Cookies aren't sent cross-origin by default, so you write:</p>
        <pre><code>// client (localhost:3000)
fetch('http://localhost:4000/profil', { credentials: 'include' });

// server (localhost:4000)
app.use(cors({ origin: 'http://localhost:3000', credentials: true }));</code></pre>
        <p>With a cookie on the request, the response must meet two conditions. First, it needs <code>Access-Control-Allow-Credentials: true</code>; <code>credentials: true</code> in the package adds it. Second, <code>Access-Control-Allow-Origin</code> can't be <code>*</code>; it must name an origin, like <code>http://localhost:3000</code>. In the allowed method and header lists, <code>*</code> doesn't act as a wildcard on these requests either. And <code>Authorization</code> is never covered by <code>*</code>; list it by name. If "it worked with <code>*</code> on localhost, then broke when I added login" sounds familiar, look here first.</p>
        <p><strong>Does the preflight go out every time?</strong> Without Max-Age, the browser remembers the approval for 5 seconds, then asks again. Each browser also has its own cap, so a big number doesn't always mean that much caching.</p>
        <p><strong>A proxy during development.</strong> With Vite, you can tell the dev server to forward requests starting with <code>/api</code> to the backend.</p>
        <pre><code>// vite.config.js
server: { proxy: { '/api': { target: 'http://localhost:4000', changeOrigin: true } } }</code></pre>
        <p>The browser sends requests to the page's own origin, the dev server, which forwards them to the API. The path is kept: <code>/api/kullanicilar</code> reaches the backend as <code>/api/kullanicilar</code>. To strip the prefix, use the <code>rewrite</code> option. The CORS question never comes up, which is handy in development. But it's only a dev server setting. In production, if the frontend and API are on different origins, the usual route is configuring CORS on the server. The origin definition also suggests an alternative: put a reverse proxy in front and serve both under one origin. Either way, production needs its own decision.</p>
        <figure><img src="/assets/blog/cors-hatasi-engelleyen-tarayici/vite-proxy.svg" alt="The browser and the dev server share a color and sit inside the same dashed boundary; an arrow goes from the browser to the dev server, and a red arrow runs from the dev server to a black API box outside the boundary; the browser and the API have no direct connection." loading="lazy"></figure>
        <h2>CORS isn't a lock</h2>
        <p>To me, this is the misunderstanding that matters most. It's easy to see CORS as a wall around your API: "I restricted the origin so only my site can access it, done." But as we saw, a simple request reaches the server; the browser only hides the response from the page. And curl ignores CORS entirely. MDN's same-origin page also points to an unguessable CSRF token, not CORS, for blocking cross-origin writes. My takeaway: CORS protects the data in the user's browser from other sites' code. It doesn't protect your server. "Who can access what?" is still answered by authentication and authorization.</p>
        <p>To be fair to the other side: CORS is secure by default. A server that does nothing stays closed to cross-origin reads; permission must be granted explicitly. For the user in the browser, that's real protection. What gets overstated isn't the protection, it's its reach.</p>
        <p>Next time you see that red error, ask one question before touching your frontend code: did the server say it allows this origin?</p>
      `
    }
  },
  {
    slug: "rag-kutuphane-degil-fikir",
    issue: 1,
    date: "2026-11-22",
    tag: "RAG",
    title: "RAG bir kütüphane değil, bir fikir",
    summary: "RAG adını sık duyuyorsun ama tam olarak ne olduğunu merak ediyorsan buradan başla. Modele soruyu sormadan önce ilgili notu bulup yanına koymanın hikâyesi bu.",
    body: `
      <p>Diyelim ki vize haftası, elinde bir yığın ders notu var. Bir yapay zekâ sohbet aracına "benim notlarıma göre JWT nedir?" diye soruyorsun. Araç notlarını bilmiyor, üstelik bilmediğini söylemek yerine güzel bir cevap uydurabiliyor. Akla şu geliyor: model notlarımı okuyamıyorsa, ben notları ona okutsam?</p>
      <p>İşte RAG'ın fikri bu. Açılımı Retrieval-Augmented Generation, kabaca "aranan bilgiyle desteklenen üretim". RAG'ı Lewis ve arkadaşları 2020'de tanıttı. Fikir basit: soruyu sormadan önce ilgili bilgiyi bul, soruyla birlikte modele ver. Bu yazıdaki basit kurulumda bulma işini modelin dışında biz yapıyoruz, model yalnız cevabı üretiyor. Makaledeki sistemde arayıcı modelin parçası ve birlikte eğitiliyor; yani çizgi gerçekte bu kadar keskin değil.</p>
      <p>Üç adımı var:</p>
      <ol>
        <li><strong>Hazırla.</strong> Notlarını parçalara böl.</li>
        <li><strong>Bul.</strong> Soruya en yakın parçayı ara.</li>
        <li><strong>Sor.</strong> Parçayı soruyla modele ver: "bu notlara dayanarak cevapla".</li>
      </ol>
      <figure><img src="/assets/blog/rag-kutuphane-degil-fikir/rag-akisi.svg" alt="Soldan sağa akış şeması: insan simgeli kutu soruyu, büyüteç aramayı, üç küçük sayfadan kırmızı olan bulunan not parçasını gösterir. Ortadaki siyah kutu modeldir; içinde üç beyaz düğümün birbirine bağlandığı bir ağ çizimi vardır. Sağdaki iki kalın çubuklu kutu cevaptır. Soru ayrıca üstteki yoldan doğrudan modele ulaşır; model soruyu ve bulunan parçayı birlikte alıp cevap üretir." loading="lazy"></figure>
      <p>Küçük bir kodla görelim. Model çağrısı yok; yalnız "bul" ve "prompt hazırla" var. Dört notumuz var (her biri iki cümle), arama da ortak kelime sayan çok basit bir yöntem:</p>
      <pre><code>// Basit RAG fikri: bul (retrieval) + modele ver (generation için prompt hazırla).
// Model çağrısı yok; yalnız "bulma" ve "prompt oluşturma" kısmı. Yalnız standart kütüphane.

const notlar = [
  "HTTP, istemci ile sunucu arasındaki istek ve cevap kurallarıdır. GET veri ister, POST veri gönderir.",
  "JWT, giriş yaptıktan sonra sunucunun verdiği imzalı bir kimlik belgesidir. Her istekte birlikte gönderilir.",
  "Index, veritabanında arama yapmayı hızlandıran bir yapıdır. Çok fazla index yazmayı yavaşlatır.",
  "Git'te commit, projenin o anki halinin kaydıdır. Branch ise ayrı bir çalışma hattıdır.",
];

// 1) Soruyu ve notları kelimelere ayır (çok basit: küçük harf, harf ve rakam dışını at)
const kelimeler = (metin) =&gt;
  metin
    .toLocaleLowerCase("tr")
    .split(/[^\\p{L}\\p{N}]+/u)
    .filter((k) =&gt; k.length &gt; 2);

// 2) Her not için, soruyla ortak kelime sayısını puan say (anahtar kelime araması)
function enIlgili(soru, parcalar, kac = 1) {
  const sorunun = new Set(kelimeler(soru));
  return parcalar
    .map((metin) =&gt; ({
      metin,
      puan: kelimeler(metin).filter((k) =&gt; sorunun.has(k)).length,
    }))
    .sort((a, b) =&gt; b.puan - a.puan)
    .slice(0, kac);
}

// 3) Bulunan parçaları soruyla birlikte tek bir prompt'a koy
function promptHazirla(soru, bulunanlar) {
  const baglam = bulunanlar.map((b) =&gt; \`- \${b.metin}\`).join("\\n");
  return \`Aşağıdaki notlara dayanarak soruyu cevapla. Notlarda yoksa bilmediğini söyle.\\n\\nNotlar:\\n\${baglam}\\n\\nSoru: \${soru}\`;
}

const soru = "JWT nedir?";
const bulunanlar = enIlgili(soru, notlar, 1);
console.log(promptHazirla(soru, bulunanlar));</code></pre>
      <p>Çalıştırınca ekrana şu çıkıyor:</p>
      <pre><code>Aşağıdaki notlara dayanarak soruyu cevapla. Notlarda yoksa bilmediğini söyle.

Notlar:
- JWT, giriş yaptıktan sonra sunucunun verdiği imzalı bir kimlik belgesidir. Her istekte birlikte gönderilir.

Soru: JWT nedir?</code></pre>
      <p>Bunu modele yapıştırırsan cevabını senin notundan çıkarabilir. <code>map</code> her nota puan veriyor, <code>filter</code> soruyla ortak kelimeleri seçiyor, <code>sort</code> en yüksek puanlıyı başa alıyor. <code>\\p{L}</code> "harf olan her karakter" demek (Unicode harf sınıfı); ç, ğ, ş da içinde.</p>
      <figure><img src="/assets/blog/rag-kutuphane-degil-fikir/yalniz-model-ve-rag.svg" alt="İki yatay şerit karşılaştırması. Üst şerit yalnız model: insan simgeli soru kutusundan, içi boş ve kalın kesikli çerçeveli kutuya (hiç belge yok) uğrayıp siyah model kutusuna ok gider; model kutusunun içinde birbirine bağlı üç beyaz düğümlü bir ağ çizimi vardır; model, iki kalın çubuklu cevap kutusuna ulaşır. Alt şerit RAG'lı akış: soru, kırmızı büyüteç olan arama, bulunan parça kutusu, model ve cevap gelir; soru ayrıca üstteki yoldan doğrudan modele de gider, yani model soruyu ve bulunan parçayı birlikte alır. Fark, araya giren arama ve bulunan parçadır." loading="lazy"></figure>
      <h2>Kütüphane mi, fikir mi?</h2>
      <p>Önce koddaki sınırlara bakalım. Hiçbir notla eşleşme olmasa da ilk notu döndürüyor, çünkü bir eşik yok. Türkçe ekler de işi bozuyor: "notlar" kelimesi "not" ile eşleşmiyor. Gerçek sistemler bu yüzden daha iyi arama kullanır; mesela metni sayı listesine çevirip anlamca yakınlığa bakan gömme (embedding) gibi.</p>
      <p>RAG'ı bir paket adı sanmak da kolay. LangChain, LlamaIndex gibi araçlarla birlikte anılıyor, "RAG kuruyorum" denince akla <code>pip install</code> geliyor. Bana kalırsa bu yanlış yerden başlamak. Yukarıdaki örnekte tek bir kütüphane yok; bir dizi, bir sıralama ve bir metin birleştirme var.</p>
      <p>Bunu dokümanların söylediğini iddia etmiyorum, bu benim yorumum. Bir olgu var: LangChain öğreticisi RAG'a "teknik" diyor. Öğreticinin yapısından anladığım kadarıyla araç, bu tekniği kurmayı kolaylaştırıyor. Ama örneğimiz bütün bir RAG değil, en küçük elle yazılmış hâli. Gerçek hat belgeleri parçalamayı, parçaları aranabilir bir dizine koymayı, iyi bir arayıcıyı ve bir üreticiyi içerir. "RAG kelime sayma artı prompt" diye düşünmek yanlış olur. Arama tarafında da kelime saymak tek yol değil: Elasticsearch'ün varsayılan sıralama yöntemi BM25 de kelime geçişlerine bakar, yalnız bizimkinden daha akıllıdır.</p>
      <h2>Ne zaman RAG, nerede dikkat?</h2>
      <p><strong>Ne zaman RAG?</strong> Modelin bilmediği ya da sürekli değişen bilgi varsa: kendi notların, bir projenin dokümanı. Hugging Face dokümanına göre RAG'da bilgiyi güncellemek için modeli yeniden eğitmek gerekmez, dizini değiştirmek yeter. Öğrenci için asıl avantaj bence bu. Yine de yeni notu dizine eklemek bir iş: gömmeli dizinde notu önce sayı listesine çevirmen gerekir. Bulunan parçayı göstermek de cevabı kontrol etmeni kolaylaştırır, ama modelin cevabı gerçekten o parçadan çıkardığını garanti etmez.</p>
      <p>Karşı görüş de var. Li ve arkadaşlarının 2024 çalışmasında, çok uzun metin alabilen modeller ortalamada RAG'dan iyi çıkmış; RAG ise çok daha ucuz kalmış. Liu ve arkadaşları 2023'te, ilgili bilgi metnin ortasında kalınca modellerin zorlandığını bulmuştu. Notların birkaç sayfaysa doğrudan yapıştırmak yeterli olabilir, RAG notlar çoğalınca anlam kazanır.</p>
      <p><strong>En sık hata.</strong> Aramaya bakmadan "model kötü" demek. Bu bir çıkarım ama bence sağlam: model yalnız ona verilen metni okur, arama yanlış parçayı getirdiyse cevap da ona dayanır. Cevap kötüyse önce aramanın ne bulduğuna bak.</p>
      <p><strong>Nasıl başlarım?</strong> Ben olsam yukarıdaki kodla başlardım. Kendi ders notlarını birkaç paragrafa böl, aramayı kendin yaz, çıkan prompt'u bir sohbet aracına yapıştır. Sonra arama kısmını değiştirip gömmeyi dene.</p>
      <p>Önce elle dene, sonra aracı seç; hangi parçanın ne işe yaradığını bilerek seçmiş olursun.</p>
    `,
    en: {
      tag: "RAG",
      title: "RAG is not a library, it's an idea",
      summary: "You keep hearing the name RAG but aren't sure what it actually is? Start here. It's the story of finding the right note and putting it next to your question before you ask the model.",
      body: `
        <p>Say it's midterm week and you have a pile of lecture notes. You ask an AI chat tool, "According to my notes, what is a JWT?" The tool has never seen your notes, and instead of admitting that, it may just make up a nice-sounding answer. The obvious thought: if the model can't read my notes, what if I read them to it?</p>
        <p>That's the idea behind RAG. It stands for Retrieval-Augmented Generation, roughly "generation supported by retrieved information". Lewis and colleagues introduced RAG in 2020. The idea is simple: before asking the question, find the relevant information and give it to the model along with the question. In the simple setup in this post, we do the finding outside the model, and the model only writes the answer. In the paper's system, the retriever is part of the model and the two are trained together, so the line isn't really this sharp.</p>
        <p>It has three steps:</p>
        <ol>
          <li><strong>Prepare.</strong> Split your notes into pieces.</li>
          <li><strong>Find.</strong> Search for the piece closest to the question.</li>
          <li><strong>Ask.</strong> Give the piece to the model with the question: "answer based on these notes".</li>
        </ol>
        <figure><img src="/assets/blog/rag-kutuphane-degil-fikir/rag-akisi.svg" alt="Left-to-right flow diagram: a box with a person icon is the question, a magnifying glass is the search, the red one among three small pages is the retrieved note chunk. The black box in the middle is the model, marked by a small network of three connected white nodes. The box on the right with two thick bars is the answer. The question also reaches the model directly along the top path, so the model takes the question and the retrieved chunk together and produces the answer." loading="lazy"></figure>
        <p>Let's see it in a small piece of code. There's no model call, only "find" and "build the prompt". We have four notes (two sentences each), and the search is a very simple method that counts shared words:</p>
        <pre><code>// A simple RAG idea: retrieve (find) + hand it to the model (build the prompt for generation).
// No model call; only the "find" and "build the prompt" parts. Standard library only.

const notes = [
  "HTTP is the set of request and response rules between a client and a server. GET asks for data, POST sends data.",
  "A JWT is a signed ID card the server hands you after you log in. It is sent along with every request.",
  "An index is a structure that speeds up searching in a database. Too many indexes slow down writes.",
  "In Git, a commit is a snapshot of the project at that moment. A branch is a separate line of work.",
];

// 1) Split the question and the notes into words (very simple: lowercase, drop everything except letters and digits)
const words = (text) =&gt;
  text
    .toLocaleLowerCase("en")
    .split(/[^\\p{L}\\p{N}]+/u)
    .filter((w) =&gt; w.length &gt; 2);

// 2) For each note, score the number of words it shares with the question (keyword search)
function findRelevant(question, chunks, count = 1) {
  const questionWords = new Set(words(question));
  return chunks
    .map((text) =&gt; ({
      text,
      score: words(text).filter((w) =&gt; questionWords.has(w)).length,
    }))
    .sort((a, b) =&gt; b.score - a.score)
    .slice(0, count);
}

// 3) Put what we found and the question into a single prompt
function buildPrompt(question, found) {
  const context = found.map((f) =&gt; \`- \${f.text}\`).join("\\n");
  return \`Answer the question based on the notes below. If the answer is not in the notes, say you don't know.\\n\\nNotes:\\n\${context}\\n\\nQuestion: \${question}\`;
}

const question = "What is a JWT?";
const found = findRelevant(question, notes, 1);
console.log(buildPrompt(question, found));</code></pre>
        <p>Run it and this is what prints:</p>
        <pre><code>Answer the question based on the notes below. If the answer is not in the notes, say you don't know.

Notes:
- A JWT is a signed ID card the server hands you after you log in. It is sent along with every request.

Question: What is a JWT?</code></pre>
        <p>Paste that into a model and it can pull its answer from your note. <code>map</code> scores each note, <code>filter</code> picks the words it shares with the question, and <code>sort</code> puts the highest score first. <code>\\p{L}</code> means "any character that is a letter" (the Unicode letter class), so accented letters count too.</p>
        <figure><img src="/assets/blog/rag-kutuphane-degil-fikir/yalniz-model-ve-rag.svg" alt="Comparison of two horizontal strips. Top strip, model only: an arrow runs from the question box with a person icon, through an empty box with a thick dashed border (no document), to the black model box, which is marked by a small network of three connected white nodes; the model reaches the answer box with two thick bars. Bottom strip, with RAG: question, a search step shown as a red magnifying glass, the retrieved chunk box, model, and answer; the question also goes straight to the model along the top path, so the model gets the question and the retrieved chunk together. The difference is the search step and the retrieved chunk." loading="lazy"></figure>
        <h2>Library or idea?</h2>
        <p>First, the limits of the code. Even when no note matches, it returns the first one, because there is no threshold. Word endings break it too: "commits" doesn't match "commit", so a question that only says "commits" can miss the commit note. Real systems use better search for this reason, for example embeddings, which turn text into a list of numbers and compare how close the meanings are.</p>
        <p>It's easy to take RAG for a package name. It's mentioned alongside tools like LangChain and LlamaIndex, and when someone says "I'm setting up RAG", <code>pip install</code> comes to mind. I think that's starting from the wrong place. The example above has no library at all; it has an array, a sort, and some string joining.</p>
        <p>I'm not claiming the docs say this. It's my interpretation. Here is one fact: the LangChain tutorial calls RAG a "technique". From how the tutorial is laid out, my reading is that the tool makes the technique easier to build. But our example isn't a whole RAG system, it's the smallest hand-written version. A real pipeline includes splitting documents, putting the pieces into a searchable index, a good retriever, and a generator. Thinking of RAG as "word counting plus a prompt" would be a mistake. Word counting isn't the only way to search either: BM25, the default ranking method in Elasticsearch, also looks at word occurrences. It's just smarter than ours.</p>
        <h2>When to use RAG, and what to watch for</h2>
        <p><strong>When to use it.</strong> When there's information the model doesn't know or that keeps changing: your own notes, a project's docs. According to the Hugging Face docs, with RAG you don't have to retrain the model to update its knowledge; changing the index is enough. For a student, I think that's the main advantage. Still, adding a new note to the index is work: with an embedding index, you first have to turn the note into a list of numbers. Showing the retrieved piece also makes it easier for you to check the answer, but it doesn't guarantee the model actually drew its answer from that piece.</p>
        <p>There's a counterargument. In a 2024 study by Li and colleagues, models that can take very long text did better than RAG on average, while RAG stayed much cheaper. Liu and colleagues found in 2023 that models struggle when the relevant information sits in the middle of the text. If your notes are a few pages, pasting them in directly may be enough; RAG starts to make sense once the notes pile up.</p>
        <p><strong>The most common mistake.</strong> Blaming the model without looking at the search. This is an inference, but I think a solid one: the model reads only the text it's given, so if the search brought back the wrong piece, the answer rests on it. When an answer is bad, first look at what the search found.</p>
        <p><strong>Where to start?</strong> I'd start with the code above. Split your own lecture notes into a few paragraphs, write the search yourself, and paste the resulting prompt into a chat tool. Then swap out the search part and try embeddings.</p>
        <p>Try it by hand first, then pick a tool; that way you'll choose it knowing what each piece does.</p>
      `
    }
  }
];
