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
    slug: "cors-hatasi-engelleyen-tarayici",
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
      <h2>Kaynaklar</h2>
      <ul>
        <li><a href="https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/CORS" target="_blank" rel="noopener">MDN: Cross-Origin Resource Sharing (CORS)</a></li>
        <li><a href="https://developer.mozilla.org/en-US/docs/Web/Security/Same-origin_policy" target="_blank" rel="noopener">MDN: Same-origin policy</a></li>
        <li><a href="https://fetch.spec.whatwg.org/#http-cors-protocol" target="_blank" rel="noopener">WHATWG Fetch Standard: CORS protocol</a></li>
        <li><a href="https://expressjs.com/en/resources/middleware/cors.html" target="_blank" rel="noopener">Express: cors middleware</a></li>
        <li><a href="https://vite.dev/config/server-options.html#server-proxy" target="_blank" rel="noopener">Vite: server.proxy</a></li>
      </ul>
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
        <h2>Sources</h2>
        <ul>
          <li><a href="https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/CORS" target="_blank" rel="noopener">MDN: Cross-Origin Resource Sharing (CORS)</a></li>
          <li><a href="https://developer.mozilla.org/en-US/docs/Web/Security/Same-origin_policy" target="_blank" rel="noopener">MDN: Same-origin policy</a></li>
          <li><a href="https://fetch.spec.whatwg.org/#http-cors-protocol" target="_blank" rel="noopener">WHATWG Fetch Standard: CORS protocol</a></li>
          <li><a href="https://expressjs.com/en/resources/middleware/cors.html" target="_blank" rel="noopener">Express: cors middleware</a></li>
          <li><a href="https://vite.dev/config/server-options.html#server-proxy" target="_blank" rel="noopener">Vite: server.proxy</a></li>
        </ul>
      `
    }
  },
  {
    slug: "rag-kutuphane-degil-fikir",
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
      <h2>Kaynaklar</h2>
      <ul>
        <li><a href="https://arxiv.org/abs/2005.11401" target="_blank" rel="noopener">Lewis ve ark. (2020), Retrieval-Augmented Generation for Knowledge-Intensive NLP Tasks</a></li>
        <li><a href="https://docs.langchain.com/oss/python/langchain/rag" target="_blank" rel="noopener">LangChain dokümanı: RAG öğreticisi</a></li>
        <li><a href="https://huggingface.co/docs/transformers/model_doc/rag" target="_blank" rel="noopener">Hugging Face Transformers dokümanı: RAG model sayfası</a></li>
        <li><a href="https://www.elastic.co/guide/en/elasticsearch/reference/current/index-modules-similarity.html" target="_blank" rel="noopener">Elasticsearch dokümanı: Similarity module</a></li>
        <li><a href="https://developers.openai.com/api/docs/guides/embeddings" target="_blank" rel="noopener">OpenAI dokümanı: Embeddings rehberi</a></li>
        <li><a href="https://arxiv.org/abs/2407.16833" target="_blank" rel="noopener">Li ve ark. (2024), Retrieval Augmented Generation or Long-Context LLMs?</a></li>
        <li><a href="https://arxiv.org/abs/2307.03172" target="_blank" rel="noopener">Liu ve ark. (2023), Lost in the Middle</a></li>
      </ul>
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
        <h2>Sources</h2>
        <ul>
          <li><a href="https://arxiv.org/abs/2005.11401" target="_blank" rel="noopener">Lewis et al. (2020), Retrieval-Augmented Generation for Knowledge-Intensive NLP Tasks</a></li>
          <li><a href="https://docs.langchain.com/oss/python/langchain/rag" target="_blank" rel="noopener">LangChain docs: RAG tutorial</a></li>
          <li><a href="https://huggingface.co/docs/transformers/model_doc/rag" target="_blank" rel="noopener">Hugging Face Transformers docs: RAG model page</a></li>
          <li><a href="https://www.elastic.co/guide/en/elasticsearch/reference/current/index-modules-similarity.html" target="_blank" rel="noopener">Elasticsearch docs: Similarity module</a></li>
          <li><a href="https://developers.openai.com/api/docs/guides/embeddings" target="_blank" rel="noopener">OpenAI docs: Embeddings guide</a></li>
          <li><a href="https://arxiv.org/abs/2407.16833" target="_blank" rel="noopener">Li et al. (2024), Retrieval Augmented Generation or Long-Context LLMs?</a></li>
          <li><a href="https://arxiv.org/abs/2307.03172" target="_blank" rel="noopener">Liu et al. (2023), Lost in the Middle</a></li>
        </ul>
      `
    }
  },
  {
    slug: "coming-soon-weekly-blog",
    date: "2026-11-22",
    tag: "Duyuru",
    title: "Yakında burada: haftalık blog",
    summary: "Her hafta öğrendiklerimi, denediklerimi ve projelerimden notları paylaşacağım. İlk yazılar çok yakında.",
    body: `
      <p>Merhaba! Burası çok yakında her hafta güncellenen bir blog olacak.</p>
      <h2>Neler paylaşacağım?</h2>
      <ul>
        <li>Hafta içinde öğrendiğim bir konu (React, SQL, C# ...)</li>
        <li>Üzerinde çalıştığım projelerden notlar ve karşılaştığım zorluklar</li>
        <li>Staj ve üniversite deneyimlerim</li>
        <li>Okuduğum makalelerden ve izlediğim eğitimlerden özetler</li>
      </ul>
      <h2>Neden yazıyorum?</h2>
      <p>Öğrendiğim bir şeyi yazıya dökmek, onu gerçekten anlamamı sağlıyor. Aynı yolda ilerleyenlere de faydası olursa çok sevinirim.</p>
      <blockquote>Küçük ama düzenli yazmak, büyük ama nadir yazmaktan iyidir.</blockquote>
      <p>Takipte kalın, ilk yazılar çok yakında burada. Görüşmek üzere!</p>
    `,
    en: {
      tag: "Announcement",
      title: "Coming soon: a weekly blog",
      summary: "Every week I will share what I learned, what I tried and notes from my projects. The first posts are coming very soon.",
      body: `
        <p>Hello! Very soon this place will be a blog updated every week.</p>
        <h2>What will I share?</h2>
        <ul>
          <li>A topic I learned during the week (React, SQL, C# ...)</li>
          <li>Notes from the projects I work on and the challenges I run into</li>
          <li>My internship and university experiences</li>
          <li>Summaries of articles I read and courses I watched</li>
        </ul>
        <h2>Why am I writing?</h2>
        <p>Writing down something I learned helps me truly understand it. If it helps others on the same path, I will be very happy.</p>
        <blockquote>Writing a little but regularly beats writing a lot but rarely.</blockquote>
        <p>Stay tuned, the first posts will be here very soon. See you!</p>
      `
    }
  }
];
