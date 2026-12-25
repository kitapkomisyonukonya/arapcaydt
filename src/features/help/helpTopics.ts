/**
 * The illustrated guide on the Yardım page, one topic per menu entry.
 * Pictures live in public/help; the studio's own screens are retaken with `npm run help:screenshots`.
 */
export interface HelpStep {
  /** One instruction; **bold** marks the words on the screen (button names). */
  text: string;
  image?: string;
  alt?: string;
}
export interface HelpTopic {
  id: string;
  title: string;
  summary: string;
  steps: HelpStep[];
  /** Reference parts after the steps: what each thing on the screen does, what to do when… */
  sections?: { title: string; items: string[] }[];
  tips?: string[];
}

export const HELP_TOPICS: HelpTopic[] = [
  {
    id: 'baslarken',
    title: 'Başlarken',
    summary: 'Soru Stüdyosu, soru görselinizi ve çözümünüzü sesli, işaretli bir çözüm videosuna dönüştürür. Her şey tarayıcıda, beş kolay adımda olur.',
    steps: [
      { text: 'Girişten sonra **Kontrol Paneli** açılır. Burada kaldığınız soruyu, soru sayılarınızı ve son çalıştığınız soruları görürsünüz.', image: 'panel', alt: 'Kontrol Paneli ve sol menü' },
      { text: 'Soldaki menüden sayfalar arasında geçersiniz: **Yeni soru**, **Hazırlık Araçları**, **Sorularım**, **Toplu Üretim**, **Konu Anlatımı**, **Ayarlar** ve bu **Yardım** sayfası.' },
      { text: 'Bir soru her zaman aynı beş adımdan geçer: **1 Soru** (görsel) → **2 Metin** (çözüm) → **3 Ses** → **4 İşaretler** → **5 İndir** (MP4 video).', image: 'adimlar', alt: 'Editörün üstündeki beş adım' },
      { text: 'Çalışmanız kendiliğinden kaydedilir. Sağ üstte **Kaydedildi** yazısını gördüğünüzde her şey hesabınızdadır; başka bir bilgisayardan girince kaldığınız yerden devam edersiniz.' },
    ],
    tips: [
      'Yazılar size küçük geliyorsa **Ayarlar → Yazı boyutu** bölümünden “Büyük” veya “Çok büyük” seçebilirsiniz.',
      'Tarayıcının geri tuşu stüdyo içinde bir önceki sayfaya döner; sayfayı yenilediğinizde aynı soru açık kalır.',
    ],
  },
  {
    id: 'hazirlik-araclari',
    title: 'Hazırlık araçları',
    summary: 'Stüdyoya gelmeden önce soru görselinizi ve çözüm metninizi komisyonumuzdan bir öğretmenin hazırladığı iki araçla hazırlayabilirsiniz.',
    steps: [
      { text: 'Sol menüden **Hazırlık Araçları**’nı açın. Her aracın **Aç** düğmesi aracı yeni bir sekmede açar; stüdyo kendi sekmesinde açık kalır.' },
      { text: '**Soru şablonu yerleştirici:** PowerPoint’teki sorularınızı Bakanlığın soru şablonuna yerleştirir, boyutlandırır ve uzun soruları ikiye böler. Kesim yeri uygun değilse elle hızlıca düzeltin, sonra soruları resim olarak toplu indirin (**Tümünü İndir (ZIP)**).', image: 'arac-sablon', alt: 'Soru şablonu yerleştirici ekranı' },
      { text: '**Çözüm senaryosu oluşturucu:** Soru görsellerini toplu yükleyin; araç her sorunun çözüm metnini hazırlar. Arapça sorular için de kullanılabilir. İlk açılışta kendi Google anahtarınızı girmeniz gerekir (**Önce API Anahtarını Girin**).', image: 'arac-senaryo', alt: 'Çözüm senaryosu oluşturucu ekranı' },
      { text: 'Stüdyoya dönün: indirdiğiniz resmi **Yeni soru** ile **1 Soru** adımına yükleyin, çözüm metnini **2 Metin** adımındaki kutuya yapıştırın.' },
    ],
    tips: ['Soru eklerken de araçlara ulaşabilirsiniz: **1 Soru** adımında görsel yokken şablon aracına, **2 Metin** adımında metin kutusu boşken çözüm senaryosu aracına giden bağlantı görünür.', 'Araçları komisyonumuzdan Ubeydullah Öz hazırladı.', 'Araçlar başka bir sitede çalışır; orada yaptıklarınız stüdyoya kendiliğinden gelmez. İndirdiğiniz resmi ve kopyaladığınız metni stüdyoya siz eklersiniz.'],
  },
  {
    id: 'yeni-soru',
    title: 'Yeni soru ekleme',
    summary: 'Yeni bir soru videosuna soru türünü seçip soru görselini yükleyerek başlarsınız.',
    steps: [
      { text: 'Sol menünün en üstündeki kırmızı **Yeni soru** düğmesine basın.', image: 'yeni-soru', alt: 'Yeni soru düğmesi' },
      { text: 'Açılan pencerede sorunun türünü seçin (örneğin **Deneme** veya **Çıkmış Soru**) ve **Projeyi Başlat**’a basın.', image: 'soru-tipi', alt: 'Soru türü seçme penceresi' },
      { text: 'Editör **1 Soru** adımında açılır. Soru görselini kutunun üzerine sürükleyin ya da kutuya tıklayıp bilgisayarınızdan seçin (PNG, JPG veya WebP).', image: 'gorsel-yukle', alt: 'Soru görseli yükleme alanı' },
      { text: 'Görsel yüklenince **Metne geç** düğmesiyle ikinci adıma geçin. Şıkların (A–E) yeri daha sonra, işaretler hazırlanırken görselden kendiliğinden bulunur.' },
    ],
    tips: [
      'Sorunun adını, koleksiyonunu (deneme adı) ve yılını sağdaki **Proje bilgileri** bölümünden değiştirebilirsiniz.',
      '**DKAB LGS Deneme** türünde yalnız sorunun kendisini (PNG, JPG) yüklemeniz yeterli: stüdyo soruyu yeşil LGS şablonuna yerleştirir, sol üste koyar. Deneme numarası **Proje bilgileri**ndeki koleksiyon adından alınır (“LGS 3. Deneme” → “3. DENEME”); görseli yüklemeden önce koleksiyon adını yazın. Şablonu zaten olan görseller olduğu gibi kalır.',
      'Görseli yanlış yüklediyseniz **1 Soru** adımında **Görseli Değiştir** ile yenisini seçebilirsiniz. Ses daha önce hazırlandıysa yeniden seslendirmeniz gerekmez: ses ve çözüm metni korunur, işaretler yeni görsele göre kendiliğinden yeniden hazırlanır. Eski görselde elle yaptığınız işaret düzeltmeleri silinir; gerekirse yeni görselde tekrar yapın.',
    ],
  },
  {
    id: 'cozum-metni',
    title: 'Çözüm metnini yazma',
    summary: 'Çözümü, öğrenciye anlatır gibi yazarsınız. Seslendirme ve işaretler bu metinden hazırlanır.',
    steps: [
      { text: 'Önce **Doğru cevap** kutusundan doğru şıkkı seçin. Ardından çözümü büyük metin kutusuna yazın veya yapıştırın.', image: 'cozum-metni', alt: 'Çözüm metni ve doğru cevap' },
      { text: 'Şıkları anlatırken şık harfini yazın: “A şıkkı … olmaz”, “B ve E şıklarını eliyoruz”, “Doğru cevap D şıkkı” gibi. Sistem bu cümlelerden hangi şıkkın ne zaman çarpı, hangisinin tik alacağını anlar.' },
      { text: 'Metnin altındaki kontrol kutusunda her şıkkın ne olacağını görürsünüz (✗ elenir / ✓ doğru cevap). Bir şık eksikse cümlenizi o şıkkı adıyla anarak düzeltin.' },
      { text: 'Metne mutlaka kısa bir **Türkçe cümleyle** başlayın (örneğin “Önce paragrafı okuyalım.”). Ses hangi dille başlarsa o dilin aksanını sürdürür: metin Arapça başlarsa Türkçeyi de Arap aksanıyla okur. Arapça ifadeleri de Türkçe bir cümlenin içinde verin: “A seçeneğinde şu ifade var: …” gibi.' },
      { text: 'Arapça ifadeleri **harekeli** yazın; seslendirme böylece doğru okur ve ifadeler görselde bulunup altı çizilir. Bitince **Sese geç**’e basın.' },
    ],
    tips: ['Metin en fazla 10.000 karakter olabilir; sayaç kutunun altında görünür. Çok uzun metinler (yaklaşık 450 kelimeden uzun) paragraf sonlarından 2–3 bölüme ayrılıp seslendirilir ve tek ses dosyasında birleştirilir; her bölüm bir ses hakkı kullanır. Daha kısa metinler tek seferde okunur.'],
  },
  {
    id: 'seslendirme',
    title: 'Ses adımı: tam rehber',
    summary: 'Çözüm metniniz Türkçe ve Arapça olarak seslendirilir. Sesi dinler, yanlış okunan yer varsa yalnız o cümleyi düzeltir ve onaylarsınız. Bütün sesi yeniden üretmek son çaredir.',
    steps: [
      { text: '**3 Ses** adımına geçin. Henüz ses yoksa sağda iki seçenek vardır: **Seslendirme Oluştur** (stüdyo okur) ve **MP3 Yükle** (kendi kaydınız). **Seslendirme Oluştur**’a basın. Ses birkaç saniye ile bir iki dakika arasında hazırlanır; bu sırada sayfayı kapatmayın. Hazırlanırken sağda hangi aşamada olduğu (soru kaydediliyor, ses üretiliyor, birleştiriliyor, kelime zamanları alınıyor) ve ne kadar süredir beklediğiniz görünür.', image: 'ses-olustur', alt: 'Seslendirme Oluştur ve MP3 Yükle düğmeleri' },
      { text: 'Ses hazır olunca sorunun altında **Ses şeridi** açılır. Üstte sesin dalgası, altında çözümünüzün her cümlesi bir kutucuk olarak durur. Kutucuk, o cümlenin seste okunduğu yerdedir. Arapça cümleler bej, Türkçe cümleler mavi renktedir. Google bazen sesin başındaki Arapça okumayı yazmaz; stüdyo o zaman cümlelerin yerini sesin süresinden hesaplar, kutucuklar yine sırayla dizilir.' },
      { text: '**Oynat**’a basıp sesi baştan sona dinleyin. O an okunan cümle hem şeritte çerçeveyle hem de sorunun altında yazı olarak görünür. Dalganın üstünde bir yere tıklarsanız ses oradan devam eder.', image: 'ses-onay', alt: 'Ses şeridinde Oynat ve sağda Bu Sesi Kullan' },
      { text: 'Yanlış okunan bir yer duyduğunuz anda **Burada hata var**’a basın. Ses durur ve az önce okunan cümle seçilir (koyu kırmızı olur). Seçili cümle şeridin altında yazılı görünür; **Dinle** ile yalnız o cümleyi dinleyebilirsiniz. Hatayı duymadan da bir cümlenin kutucuğuna tıklayarak seçebilirsiniz.', image: 'sesi-duzelt', alt: 'Burada hata var, seçili cümle ve Yeniden seslendir' },
      { text: 'Hata birkaç cümleye yayılıyorsa ilk ve son cümlenin kutucuğuna tıklayın; aradaki bütün cümleler seçilir. Seçili bir cümleye tekrar tıklarsanız o cümle seçimden çıkar. **Seçimi kaldır** ya da **Esc** seçimi tamamen bırakır.' },
      { text: 'Cümleyi seçince değişecek yer dalganın üzerinde koyu bir alan olarak görünür. **Dinle** ile bu alanı dinleyin; eksik ya da fazlaysa alanın kenarlarını fareyle çekip tam yeri ayarlayın.' },
      { text: '**Yeniden seslendir**’e basın. Yalnız dalgadaki koyu alan yeniden okunur ve eskisinin yerine konur. Sesin geri kalanı ve işaretleriniz olduğu gibi kalır. Bir iki cümlede onay sorulmaz; dört beş cümleden uzun seçimlerde önce onayınız istenir. Her düzeltme 1 ses hakkı kullanır.' },
      { text: 'Yeni hali hazır olunca kendiliğinden çalar. Doğru okunduysa **Oldu**, okunmadıysa **Olmadı, geri al** deyin; **Tekrar dinle** ile bir kez daha dinleyebilirsiniz. Geri alınca önceki ses aynen geri gelir. Yine olmadıysa aynı cümleyi bir kez daha yeniden seslendirebilirsiniz.' },
      { text: 'Sesten bir yeri **kesip atmak** için (iki kez okunan bir kelime, eski okunuşun kalan parçası, fazla bir ses): dalganın üzerinde o yeri fareyle sürükleyerek seçin ya da şeridin üstündeki **Kes** düğmesine basın. Koyu alanın kenarlarını çekip tam yeri ayarlayın, **Dinle** ile kontrol edin, sonra **Kes**’e basın. Kesmek ses hakkı harcamaz; işaretleriniz sesle birlikte kayar. Beğenmezseniz **Olmadı, geri al**.' },
      { text: 'Ses baştan sona doğruysa sağdaki **Bu Sesi Kullan**’a basın. Ses **Onaylandı** olur. **İşaretlere geç** ile dördüncü adıma geçin. Onaylanmamış bir sesle video hazırlanamaz.' },
    ],
    sections: [
      {
        title: 'Sağ paneldekiler ne işe yarar?',
        items: [
          '**Karakter sayacı ve şık kontrolü** (örneğin “686 / 10.000 karakter”): Metninizin uzunluğunu ve her şık için ne olacağını gösterir: ✗ elenir (hangi sözle), ✓ doğru cevap. Bir şık için “işaret yok” yazıyorsa o şık metinde harfiyle anılmıyordur; **2 Metin** adımında cümlenizi düzeltin.',
          '**Telaffuzu kısa bir örnekle dene**: Nasıl okunacağından emin olmadığınız bir kelimeyi ya da cümleyi (en fazla 350 karakter) yazıp **Örnek ses üret** deyin. Ana sesiniz değişmez, ancak bu deneme de 1 ses hakkı kullanır.',
          '**Eğitmen Sesi** kutusu: Sesin durumunu gösterir: **Onay Bekliyor** ya da **Onaylandı**.',
          '**Ses Dosyasını İndir**: Sesi MP3 olarak bilgisayarınıza indirir.',
          'Sağdaki **Yeniden seslendir**: **Bütün** sesi baştan üretir. Eski ses silinir; işaretleri de yeniden hazırlamanız gerekir. Uzun metinlerde birden çok hak harcar. Yalnızca metni baştan değiştirdiyseniz kullanın; bir iki cümle için şeritteki düzeltmeyi kullanın.',
          '**Bu Sesi Kullan**: Sesi onaylar.',
          'En alttaki kapasite satırı: Bugün ortak kapasiteden ne kadar kullanıldığını ve kendi anahtarınız varsa onun durumunu gösterir.',
        ],
      },
      {
        title: 'Ses şeridindeki her şey',
        items: [
          '**Oynat / Durdur** ve yanındaki süre (geçen / toplam).',
          '**Burada hata var**: Sesi durdurur ve az önce okunan cümleyi seçer.',
          '**Kes**: Kırmızı çizginin olduğu yerde dalgaya bir seçim koyar. Kenarlarını çekip atılacak yeri ayarlayın, sonra şeridin altındaki **Kes** ile o yeri sesten çıkarın. Dalganın üzerinde sürükleyerek de seçebilirsiniz. Ses hakkı harcamaz.',
          'Dalgaya **tıklamak** sesi oradan çalar; **sürüklemek** o yeri seçer.',
          'Cümle kutucuğuna **bir kez** tıklamak cümleyi seçer, **çift** tıklamak yalnız o cümleyi çalar.',
          '**Daha fazla** düğmesinin içinde: yakınlaştırma (**−**, **+**, **Tümü**); **Cümle listesi** (cümleleri alt alta, saatleriyle gösterir, uzun metinlerde seçmek daha kolaydır); **Zamanla seç** (“2:00” ve “2:10” yazıp **Seç** deyin: aralık bütün cümleleri kapsıyorsa o cümleler seçilir; bir cümlenin yalnız bir parçasıysa, örneğin tek bir kelime, tam o aralık dalgada seçilir ve **Kes** ile atılabilir).',
          'Turuncu ünlem işareti: “Okunmamış görünüyor”. O yer şeridin altında yazılı olarak da listelenir; **Bu yeri ekle** ile yalnız o yer okunup doğru yerine eklenir. Arapça kelimeler bazen farklı yazıya döküldüğü için bu uyarı yanlış çıkabilir: önce dinleyin, doğru okunmuşsa dokunmayın.',
          '**Bölümler** satırı (çok uzun metinlerde): Metin 2–3 bölümde seslendirildiyse her bölümü ayrı dinleyebilir, mikrofon düğmesiyle yalnız o bölümü yeniden seslendirebilirsiniz.',
          '**Son düzeltmeyi geri al**: Yalnızca en son yaptığınız düzeltmeyi geri alır.',
        ],
      },
      {
        title: 'Kendi sesinizi (MP3) kullanmak',
        items: [
          '**MP3 Yükle** ile kaydınızı seçin. Stüdyo kaydı dinleyip her kelimenin zamanını çıkarır; bu biraz sürebilir.',
          'Okuduğunuz metin çözüm metniyle aynı olmalıdır; işaretler kelimelere göre yerleştirilir. Metinden farklı okursanız işaretler kayar.',
          'Yüklenen seste Ses şeridi yoktur; sağdaki oynatıcıyla dinlersiniz. Kaydı değiştirmek için **MP3 Değiştir**, kaldırmak için **Sil**.',
          'Kendi kaydınızın bir kısmı stüdyoda yeniden seslendirilemez; kaydı düzeltip yeniden yükleyin.',
        ],
      },
      {
        title: 'Ses hakları ve hatalar',
        items: [
          'Her seslendirme, her cümle düzeltmesi ve her örnek ses 1 hak kullanır; çok uzun metinler bölüm başına 1 hak kullanır.',
          'Günlük ücretsiz haklar Türkiye saatiyle 10:00’da (yaz saatinde 11:00) yenilenir. “Bugünkü ücretsiz ses hakkı bitti” yazarsa yenilenmeyi bekleyin ya da kendi Google anahtarınızı ekleyin (bkz. **Google anahtarı alma**).',
          'Sesler önce **en üst düzey modelle** üretilir. Bu modelin günlük hakkı bitince stüdyo bugün kaç ses kullandığınızı yazar ve sorar: **Sonraki modele geç** derseniz ses sonraki modelle üretilir ve o gün bu soru bir daha sorulmaz; **Kapat** derseniz hiçbir hak harcanmaz.',
          '“Google’dan cevap gelmedi” yazarsa Google o an yoğundur ya da sesi yarım göndermiştir (yarım ses kaydedilmez); birkaç dakika sonra tekrar deneyin.',
          'Ses hazırlanınca stüdyo her kelimenin seste ne zaman okunduğunu çıkarır. Google yoğun olduğunda verdiği “yoğunuz” cevabı da günlük kelime zamanı hakkından düşer; bu yüzden stüdyo Google’a bir kez sorar, yoğunsa tekrar tekrar denemez. Uzun Arapça parçayla başlayan çözümlerde Google bazen yalnız Arapçayı yazar; o zaman stüdyo seste iki dil olduğunu söyleyip bir kez daha sorar. Google o an yoğunsa bu iş sizin tarayıcınızda yapılır; biraz uzun sürebilir, sayfayı kapatmayın. Uzun seslerde de sesin tamamı dinlenir.',
          '“Google bu metni seslendirmedi” yazarsa Google o metni kabul etmiyordur (bazı ayet, hadis ya da hastalık anlatan pasajlarda olabiliyor). Aynı metinle yeniden denemek sonuç vermez; stüdyo aynı gün aynı metni tekrar göndermez, böylece hakkınız boşa gitmez. Metinde küçük bir değişiklik yapıp yeniden deneyin ya da sesi kendiniz kaydedip yükleyin.',
          'Bir iki cümle hatalıysa bütün sesi baştan üretmeyin: Ses şeridinde o cümleyi seçip **Sesi düzelt**’e basın. Hem sesin iyi kısımları bozulmaz hem de en üst düzey modelin hakkı daha geç biter.',
          'Bir hata çıkarsa üst üste denemeyin: her deneme bir hak harcar. İki denemede olmuyorsa sol menüdeki **Sorun bildir** ile bize yazın.',
        ],
      },
      {
        title: 'Sesin ilk seferde doğru çıkması için metni nasıl yazmalı?',
        items: [
          'Arapça ifadeleri **harekeli** yazın. Son hareke ve tenvin de yazdığınız gibi okunur (fetha yazılan yer ötre okunmaz); şıklardaki tek kelimeler gibi tek başına duran kelimelerde de.',
          'Seste yanlış okunan bir harekeyi düzeltmek için metne aynı harekeyi birkaç kez yazmayın; sesi düzeltmez. Kelimeyi bir kez doğru harekeleyin ya da telaffuz sözlüğüne ekleyin.',
          'Türkçe ile Arapçayı aynı cümlenin içinde sık sık karıştırmayın. Arapça alıntıyı tam bir cümle olarak verin, açıklamasını ayrı bir Türkçe cümleyle yapın; iki dil de böyle daha doğru okunur.',
          'Uzun bir Arapça paragrafı tek parça hâlinde, arasına Türkçe koymadan yazın.',
          'Kısaltma ve sembol yerine okunacak hâlini yazın (örneğin “vb.” yerine “ve benzeri”).',
        ],
      },
      {
        title: 'Telaffuz sözlüğü',
        items: [
          'Ses bir kelimeyi her seferinde yanlış okuyorsa (bir kısaltma, bir özel isim, bir Arapça kelime) **Ayarlar → Telaffuz sözlüğü**’ne ekleyin: solda çözümde yazdığınız hâli, sağda nasıl okunması gerektiğini yazın (örneğin “MEB” → “Meb”).',
          'Ekranda, altyazıda ve videoda yazı olduğu gibi kalır; yalnız ses sözlükteki gibi okur. Kelime tek başına geçtiği yerlerde değiştirilir, başka bir kelimenin içinde değiştirilmez. Büyük-küçük harf fark etmez; harekesiz yazdığınız Arapça kelime, metinde harekeli de olsa bulunur. Harekeli yazdığınız kelime önce aynı harekeli hâliyle aranır; bulunmazsa farklı son harekeli, eksik ya da fazladan harekeli hâli de bulunur.',
          'Sözlük bütün hocalar için ortaktır: birinin eklediği kelime herkesin seslendirmesinde geçerlidir. Eklediğiniz kelimeyi silebilirsiniz.',
          'Sözlük yeni seslendirmelerde ve cümle düzeltmelerinde kullanılır; hazır sesler kendiliğinden değişmez. Hatalı cümleyi Ses şeridinde seçip yeniden seslendirin.',
          'Arapça bir şıkkın başındaki harf (“D) يَا …”) sese Türkçe okunacak biçimde gönderilir (de, e), Arapça harf (dal, he) gibi okunmasın diye. Ekrandaki yazı değişmez.',
        ],
      },
    ],
    tips: [
      'Klavyeyle: **Boşluk** oynatır/durdurur, **← →** önceki/sonraki cümleyi seçer (**Shift** ile seçime ekler), **Enter** seçili yeri dinletir, **Esc** seçimi kaldırır.',
      'Ekranınız küçükse sağ üstteki **Tam ekranda düzenle** ile yalnız soru ve şerit kalır; **Paneli gizle** sağ paneli kapatır.',
      'Boşluklu cümleleri (“okul … gidecek”) metne yazıldığı gibi yazın. Boşluğu …, ...., ____, ----- ya da ( ) ile gösterebilirsiniz. Ses boşlukta kısa bir duraklama yapar, eksik eki ya da kelimeyi kendisi tamamlamaz. Yine de tamamlarsa o cümleyi yeniden seslendirin.',
      'Şıklardaki bilerek yanlış yazılmış kelimeler (çeldiriciler) yazıldığı gibi okunur; ses gramer hatasını düzeltmez. Yine de düzeltip okursa o cümleyi yeniden seslendirin.',
    ],
  },
  {
    id: 'isaretler',
    title: 'İşaretler adımı: tam rehber',
    summary: 'Çarpı, tik, çerçeve, altı çizgi ve vurgular sesle aynı anda çıkar. Stüdyo bunları metninizden ve seslendirmeden kendisi yerleştirir; siz videoyu izler, yalnız yanlış olanı düzeltirsiniz.',
    steps: [
      { text: 'Ses onaylıysa **4 İşaretler** adımına girince işaretler kendiliğinden hazırlanır (pencereyi kapatırsanız **İşaretleri otomatik hazırla**’ya basarak başlatırsınız). Stüdyo soru görselini okur (şıkları ve Arapça ifadeleri bulur), metninizden hangi şıkkın ne zaman eleneceğini çıkarır ve her işareti seste söylendiği ana yerleştirir. Pencerede bu üç aşama sırayla işaretlenir. Birkaç saniye sürer.' },
      { text: 'Ekranda üstte videonun önizlemesi, altında ayarlar satırı ve **Zaman şeridi** vardır. Önizlemede ▶ ile videoyu izleyin; 1× … 2× düğmeleriyle daha hızlı izleyebilirsiniz.', image: 'isaretler', alt: 'Önizleme ve işaret araçları' },
      { text: 'Yanlış bir şey görürseniz resimde o yere tıklayın: video o anda durur ve tıkladığınız kutu seçilir. **Burada hata var**’a basarsanız da video durur ve az önce çıkan işaretin kutusu seçilir. Zaman şeridinde bir işareti tutunca da video durur. Yalnız işaretin sağ kenarını (sonunu) çekerken video durmaz ve başa sarmaz; izlerken kısaltıp uzatabilirsiniz.' },
      { text: 'İşaret araçları önizlemenin solundadır ve video oynarken de görünür: bir araca basınca video durur ve o araçla işaret eklersiniz. Video durunca görsel düzenlenebilir olur. Bir kutuya ya da işarete tıklayınca yanında küçük bir çubuk açılır: işaretleri ve saatleri, şık kutularında **Şık** harfleri, kopyala, yapıştır ve sil düğmeleri buradadır.', image: 'isaret-secili', alt: 'Seçili kutu ve çubuğu' },
      { text: 'Bir işaretin zamanını **Zaman şeridi**nden düzeltin. Her işaret bir kutucuktur: sürükleyince işaret daha erken ya da geç çıkar, kenarından çekince ne kadar kalacağı değişir.', image: 'zaman-seridi', alt: 'Zaman şeridi' },
      { text: 'Bitince **İndirmeye geç**’e basın. Değişiklikler kendiliğinden kaydedilir.' },
    ],
    sections: [
      {
        title: 'İşaret türleri',
        items: [
          '**✗ Elenen şık** (kırmızı yuvarlak içinde): Elenen şık. Bir kez çıkınca videonun sonuna kadar kalır.',
          '**✓ Doğru cevap** (yeşil yuvarlak içinde): Doğru cevap; doğru şık yeşil çerçeve içinde kalır. Tik, “Doğru cevap … şıkkı” dendiği anda çıkar. Şık anlatılırken “uygundur” demeniz şıkkı yalnızca vurgular. Metinde “Doğru cevap” cümlesi yoksa tik şık uygun bulunduğu anda çıkar.',
          '**✓ Doğru bilgi** ve **✗ Yanlış bilgi** (yuvarlaksız tik ve çarpı): Bir ifadenin doğru ya da yanlış olduğunu gösterir, cevapla ilgisi yoktur. Rengi yeşil, kırmızı ya da siyah olabilir. Bunlar da videonun sonuna kadar kalır.',
          '**◎ Çerçeve**: Bir şıktan ya da ifadeden bahsedilirken onu çerçeveye alır, sonra kalkar.',
          '**◯ Daire** (kırmızı): Bir kelimenin ya da şıkkın etrafına elle çizilmiş gibi bir halka çizer; süresi bitince kalkar.',
          '**▁ Altı çizgi**: İfade okunurken altı kelime kelime çizilir. Okunan şıkların altı kendiliğinden çizilmez; şık zaten çerçeveyle gösterilir. İsterseniz ▁ aracıyla elle çizebilirsiniz.',
          '**▮ Vurgu**: İfadenin üstünden fosforlu kalem gibi geçer.',
          'Doğru cevap söylendiyse videonun sonunda kısa bir **Doğru cevap** kartı çıkar (ayarlar satırındaki **Kapanış kartı** ile kapatılabilir).',
        ],
      },
      {
        title: 'Stüdyo işaretleri neye göre koyar? (Metni böyle yazın)',
        items: [
          'Şıkkı harfiyle anın: “A şıkkı … olmaz”, “C seçeneği yanlıştır”, “B ve E şıklarını eliyoruz”, “Doğru cevap D şıkkı”. Harfiyle anılmayan şıkka işaret konamaz.',
          '“Hangisi yanlıştır / değildir” sorularında “bu ifade doğrudur” denen şık elenir ve yanına yeşil tik (doğru bilgi) gelir. Cevap olan şıkkın yanına kırmızı çarpı (yanlış bilgi) ve **Doğru cevap** işareti gelir.',
          'Doğru cevabı slaytın üstünde yazan hazır slaytlarda (“DOĞRU CEVAP A” gibi) bu yazı şık sayılmaz; şık kutuları şıkların kendi yerine konur. Doğru şık slaytta renkli kutu içindeyse stüdyo onu da yerinde bulur. Çözüm metninde geçen şık harfleri (“C ve E harftir” gibi) şık sayılmaz. Kutu, görselde şıkkın yazısının bittiği yere kadar çizilir; birkaç satır süren şıkkın bütün satırlarını kapsar.',
          'Maddeli sorularda (I, II, III) stüdyo maddeleri görselde kendisi bulur. Metinde maddeyi numarasıyla anın: “Birinci ifade …”, “İkinci isim …”, “II. öncül …”, “III numaralı yargı …”. Madde okunurken çerçeveye alınır. “Bu ifade doğrudur” deyince sonuna yeşil tik, “yanlıştır”, “söylenemez” ya da “çelişmektedir” deyince kırmızı çarpı gelir.',
          'Bir şıktan bahsedilince çerçeve, elendiği söylenince çarpı, doğru denince tik, tam o söz söylendiği anda çıkar.',
          'Çözümdeki Arapça ifadeler görselde aranır; bulunanların altı, ifade okunurken çizilir. Çözüm sorudaki Arapça cümleyi ya da parçanın bir bölümünü okuyarak başlıyorsa (“Soruya bakalım” ve cümle), o cümlenin altı okunurken satır satır çizilir. Sorudaki cümlenin bir kelimesi, şıkların yanındaki çözüm kutusunda çizilmez.',
          'Uzun bir Arapça paragrafı (10 kelimeden uzun) baştan sona okursanız stüdyo paragrafı görselde bulur ve her satırın altını o satır okunurken çizer. Paragrafı arasına Türkçe kelime koymadan yazın.',
          'Bir şıkkın cümlesini harfiyle okursanız (“A) لَمْ يَتَّفِقِ …”) o cümlenin altı yalnız şıkkın içinde çizilir; cümle paragrafa çok benzese de paragrafın satırlarına ikinci kez çizgi gelmez.',
          'Açıklamada paragraftan bir ifadeyi tekrar okursanız (“yani اِسْتِخْلَاصَ الْخُيُوطِ …”), ifadenin paragraftaki yerinin altı yeniden çizilir.',
        ],
      },
      {
        title: 'İşaret araçları (görselin solundaki dikey çubuk)',
        items: [
          '**↖ Seç ve taşı**: Bir kutuya ya da işarete tıklayıp seçer. Elle koyduğunuz işareti (çarpı, tik, çizgi, daire) doğrudan kendisinden tutup sürükleyin; çarpı ve tiki köşelerinden, çizgiyi iki ucundan, daireyi kenarlarından büyütüp küçültün. Taşırken yazı satırlarına ve diğer işaretlere hizalanır.',
          '**✗ ✓** (yuvarlak içinde: elenen şık, doğru cevap) ve **✓ ✗** (yuvarlaksız: doğru bilgi, yanlış bilgi): Önce önizlemeyi işaretin çıkacağı anda durdurun. Aracı seçip görselde istediğiniz noktaya tıklayın: işaret tam oraya konur. Var olan bir kutuya (örneğin bir şıkka) tıklarsanız o kutu işaretlenir. Şıkkın harfine, yani kutusunun hemen dışına tıklamak da o şıkkı işaretler: doğru cevap yeşil çerçeve alır, elenen şık soluklaşır.',
          '**◎ ◯ ▮**: Aracı seçip istediğiniz yere sürükleyerek alan çizin. Daire tam çizdiğiniz alanın etrafına çizilir. Var olan bir kutuya tıklarsanız işaret o kutuya konur.',
          'Önizleme durduğunda işaretler tamamlanmış hâliyle görünür; eklediğiniz işaret hemen görülür. Oynatınca her biri sesteki anında çizilerek gelir.',
          '**▁ Alt çizgi**: Aracı seçin, çizginin başlayacağı yere basın ve basılı tutup sağa ya da sola sürükleyip bırakın. Çizginin kalınlığı ve rengi sabittir, yalnız boyu değişir. Yazının hemen altına bırakırsanız çizgi kendiliğinden o satırın altına oturur. Videoda çizgi, sizin sürüklediğiniz yönde akar (Arapça için sağdan sola sürükleyin). Çizilmiş bir çizginin yönünü, kutusuna tıklayınca çıkan küçük çubuktaki **⇄ Sağdan sola / Soldan sağa** düğmesiyle çevirirsiniz.',
          'Çizgi, önizlemenin durduğu anda zaman şeridine iner; ne kadar süreceğini şeritte kenarından çekerek ya da **Şimdi** düğmesiyle dinleyerek ayarlarsınız. Çizgiyi sonradan uzatıp kısaltmak için seçin ve iki ucundaki tutamaçları çekin.',
          '**▁** aracı çizdikten sonra açık kalır: birkaç satırın altını arka arkaya çizebilirsiniz. Her çizgi önizlemenin durduğu anda başlar ve hemen görünür; zamanlarını şeritten ayarlarsınız. Bitince **Esc**’ye basın.',
          'Stüdyonun kendisinin bulduğu bir ifadede çizgiyi seçince çizginin kendisini fareyle tutup yukarı aşağı sürükleyerek yalnız o çizginin yüksekliğini ayarlayabilirsiniz.',
          '**➜ Ok**: Aracı seçin, okun kuyruğundan basın ve ucunun gideceği yere sürükleyip bırakın. Videoda ok kuyruğundan ucuna doğru uzayarak gelir. Araç açık kalır, birkaç ok çizebilirsiniz; bitince **Esc**. Okun yönünü küçük çubuktaki ⇄ düğmesiyle çevirirsiniz.',
          '**T Yazı**: Aracı seçip yazının çıkacağı yere tıklayın (ya da sürükleyerek alanını çizin). Küçük çubuktaki kutuya yazınızı girip Enter’a basın; Türkçe de Arapça da yazabilirsiniz. Yazı kutusunu köşelerinden büyütünce yazı da büyür.',
          'Görselin üstündeki **Geri al** son değişikliği geri alır (**Ctrl+Z**), **Yinele** geri aldığınızı geri getirir (**Ctrl+Y**).',
        ],
      },
      {
        title: 'Seçince çıkan küçük çubuk',
        items: [
          'İşaretler: her işaret simgesi ve saatiyle yazar. Raptiye (**Buraya al**) işareti önizlemenin durduğu ana taşır; ✕ işareti siler.',
          '**Şık** harfleri: Kutunun hangi şık olduğunu söyler. Bir harfe basınca kutu o şık olur; o şıkkın çarpısı ya da tiki sese göre kendiliğinden gelir. (Şık kutularında ve elle çizilen düz kutularda görünür.)',
                    'Kopyala / Yapıştır: kutuyu ya da işareti çoğaltır. Kopya biraz yanda çıkar ve işaretleri önizlemenin durduğu andan başlar; sürükleyip yerine koyun.',
          '**Renkler**: Alt çizgi, daire, ok, yazı ve doğru bilgi / yanlış bilgi işaretlerinin rengini değiştirir (kırmızı, turuncu, yeşil, mavi, mor, siyah). Siyah tik ya da siyah çarpı için işareti koyup buradan siyahı seçin.',
          '**Otomatiğe döndür**: Stüdyonun bulduğu bir kutuyu (bir şık, bir ifade) taşıdıysanız ya da boyunu değiştirdiyseniz, kutuyu bulunduğu yere ve boya geri getirir.',
          'Çöp kutusu: kutuyu ya da işareti siler (**Delete** tuşu da siler).',
        ],
      },
      {
        title: 'Zaman şeridi',
        items: [
          'Üstte sesin dalgası, altında işaret kutucukları vardır. Kırmızı dikey çizgi önizlemenin şu anki yeridir; dalgaya tıklayınca oraya gidilir.',
          'Dalganın hemen altında çözümün cümleleri sırayla görünür (Ses adımındaki cümle bölmelerinin aynısı). Elle işaret eklerken hangi cümlenin nerede okunduğunu buradan görün; bir cümleye tıklayınca önizleme o cümlenin başına gider. Cümleleri değiştirmek için Ses adımına dönün.',
          'Renkler: turuncu altı çizgi, mor çerçeve, kırmızı daire ve çarpı, yeşil tik.',
          'Bir kutucuğa tıklayınca altta ayarları çıkar: **Şimdi başlasın / Şimdi bitsin**, **Erken / Geç** (0,1 saniye), **Kısa / Uzun** (yarım saniye) ve **Sil**.',
          '**Şimdi ile dinleyerek zamanlama** (en kolay yol): İşaretin kutucuğuna tıklayın, **Boşluk** ile sesi oynatın. İşaret çıkması gereken anda **Şimdi başlasın**’a (ya da **Enter**’a) basın; altı çizgi, çerçeve ve dairede bitmesi gereken anda bir kez daha basın (**Şimdi bitsin**). Çarpı ve tik yalnız başlar, sona kadar kalır.',
          'Çarpı ve tik sona kadar kaldığı için yalnız başlangıçları taşınır.',
          'Yakınlaştırma düğmeleri (**+**, **−**, **Tümü**) ince ayar içindir.',
        ],
      },
      {
        title: 'Önizlemenin altındaki ayarlar satırı',
        items: [
          '**Altyazıları göster**: Videoda okunan cümlenin yazısını açar ya da kapatır.',
          '**Altyazı konumu**: Altyazıyı yukarı ya da aşağı taşır.',
          '**Soru boyutu** (**−**, **Tam boy**, **+**): Altyazı bir şıkkı kapatıyorsa soruyu küçültün; küçülen soru altyazının üstünde durur.',
          '**Altı çizgi ↑ Yukarı / ↓ Aşağı**: Videodaki bütün altı çizgileri birlikte kaydırır. Kaydırınca yanında çıkan **sıfırla** ile normal yerine dönersiniz.',
          '**Kapanış kartı**: Videonun sonundaki “Doğru cevap” kartını açar ya da kapatır.',
        ],
      },
      {
        title: 'Sık karşılaşılan durumlar',
        items: [
          '**Bir şık bulunamadı** (“Eksik şık: C”): Sistem okuyamadığı şık harfini kendi sütununda bir kez daha arar; yine bulamazsa bu uyarı çıkar. Sağdaki **Yayına hazır** listesinde **C şıkkını görselde göster**’e basıp kutusunu çizin; ya da o şıkkı gösteren kutuya tıklayıp **Hangi şık?** satırından C’yi seçin. Çarpısı ya da tiki sese göre kendiliğinden gelir.',
          '**Görseldeki şıklar çözümdekilerle aynı değil** (ya da görselde işaretli cevap farklı): Görsel başka bir sorudan gelmiş ya da çözümdeki cevap yanlış olabilir. **1 Soru** adımında görseli, **2 Metin** adımında çözümü kontrol edin.',
          '**İki şık tek kutuda birleşmiş** (örneğin B ile C): Kutuyu tutamaçlarından küçültüp yalnız B’yi içine alacak hâle getirin. **Yayına hazır** listesi C’yi eksik gösterir; **C şıkkını görselde göster**’e basıp C’nin kutusunu çizin. C’nin işaretleri kendiliğinden gelir.',
          '**Bir kelimenin altı çizilmemiş**: Önizlemeyi o kelimenin okunduğu yerde durdurun, ▁ aracıyla kelimenin altına sağdan sola sürükleyin. Süresini **Şimdi** ile dinleyerek ayarlayın.',
          '**Altı çizgiler kelimelerin fazla altında ya da üstünde**: Ayarlar satırındaki **↑ Yukarı / ↓ Aşağı**.',
          '**İşaret erken ya da geç çıkıyor**: Kutucuğu seçip dinlerken **Şimdi başlasın**’a basın ya da şeritte sürükleyin. İnce ayar için **Erken / Geç**.',
          '**Altyazı bir şıkkı kapatıyor**: **Soru boyutu −** ile soruyu küçültün ya da **Altyazı konumu**nu değiştirin.',
          '**Her şey karıştı**: Sağdaki **İşaretleri yeniden hazırla** işaretleri baştan kurar. Elle yaptığınız düzeltmeler silineceği için önce onay ister.',
          'Sağ panelde görselin nasıl okunduğu ve varsa paragrafın kaç satırının bulunduğu yazar. Paragraf görselde bulunamazsa sebebi de orada yazar.',
          'Görsel Google’ın okuyucusuyla bir kez okununca okuma soruyla saklanır: **İşaretleri yeniden hazırla** günlük okuma hakkınızdan düşmez. Yalnız görseli değiştirince yeni görsel bir daha okunur.',
          'Google’ın okuyucusu kullanılamadığında görsel stüdyonun kendi okuyucusuyla okunur. Bu okuyucu görseli büyütüp siyah-beyaz yaptığı için soluk filigranlar okumayı bozmaz; Arapçayı iki modelle okur (hocaların soru görselleriyle eğitilmiş kendi modelimiz ve hazır model) ve daha emin okuyanı kullanır. Yine de bir şık ya da kelime kaçarsa kutusunu elle çizin.',
        ],
      },
    ],
    tips: [
      'Klavyeyle: **Boşluk** oynatır/durdurur, **Ctrl+Z** geri alır, **Ctrl+Y** yineler, **Ctrl+C / Ctrl+V** seçili kutuyu kopyalar/yapıştırır, **Delete** seçili kutuyu siler, **Esc** seçimi bırakır. Şeritte **Enter** seçili işareti o anda başlatır / bitirir, **← →** önceki/sonraki işarete gider, **Shift + ← →** seçili işareti 0,1 saniye kaydırır.',
      'Ekranınız küçükse sağ üstteki **Tam ekranda düzenle** düğmesine basın: yalnız soru ve zaman şeridi kalır, ikisi de kaydırmadan ekrana sığar. **Esc** ile geri dönersiniz. **Paneli gizle** sağdaki paneli kapatıp şeride yer açar.',
    ],
  },
  {
    id: 'video-indir',
    title: 'Videoyu indirme',
    summary: 'Son adımda video, bilgisayarınızda MP4 dosyası olarak hazırlanır ve iner.',
    steps: [
      { text: '**5 İndir** adımında **Yayına hazır** listesini okuyun: bulunan şıklar, doğru cevap ve işaretlerin sese bağlılığı burada kontrol edilir. Kırmızı bir madde varsa yanındaki düğmeyle düzeltin.', image: 'video-indir', alt: 'Video indirme adımı' },
      { text: '**MP4 İndir (1080p)** düğmesine basın. Düğmede “MP4 Hazırlanıyor… %40” gibi ilerleme görünür; bitene kadar bu sekmeyi kapatmayın. Sekme saatlerce, hatta bir gece açık kalmış olsa da indirme çalışır; stüdyo ses ve görsel için her indirmede yeni bağlantı alır. Günler önce seslendirdiğiniz sorularda da böyledir.' },
      { text: 'Video, tarayıcınızın **İndirilenler** klasörüne sorunun adıyla kaydedilir (örneğin “TTKB-AYT-DENEME-2-35.mp4”); adın sonuna başka bir şey eklenmez.' },
      { text: 'Sıralı sorularla (deneme, tarama) çalışıyorsanız **Sıradaki soruya geç**’e basın. Yeni soru aynı kategori, sınav ve koleksiyonla açılır; sorunun adı numarayla bitiyorsa numara bir artar (TTKB-AYT-DENEME-2-38’den sonra TTKB-AYT-DENEME-2-39). Görseli yükleyip devam edin.' },
      { text: '**Video bilgileri** bölümünü açınca sorunun başlığı, koleksiyonu, soru numarası, konusu, doğru cevabı ve süresi görünür; **Kopyala** ile yükleme formuna yapıştırabilirsiniz.' },
      { text: 'İndirilen soru **Tamamlandı** olarak işaretlenir ve kontrol listelerinden çıkar; Sorularım’da yanında “✓ Tamamlandı” ve indirildiği gün ile saat yazar. İndirme bitince ekranın köşesinde “Video indirildi” bildirimi çıkar. Değişiklik yapmak isterseniz **Düzenlemeye geri aç**’a basın, bitince yeniden indirin. Videoyu daha önce indirdiyseniz **tamamlandı olarak işaretleyin** bağlantısını kullanın.' },
    ],
    tips: ['Video bilgisayarınızın tarayıcısında hazırlanır. Tarayıcınız video hazırlayamıyorsa (bazı Safari ve iPad sürümleri) stüdyo daha açılırken en üstte sarı bir uyarı gösterir; soruyu yine hazırlayabilirsiniz ama videoyu bilgisayarda güncel Chrome ya da Edge ile indirin.', 'Altyazıları, soru boyutunu ve sondaki “Doğru cevap” kapanış kartını önizlemenin altındaki seçeneklerden açıp kapatabilirsiniz.', 'Bütün videoların sesi indirilirken aynı seviyeye getirilir: kısık kaydedilmiş bir MP3 de, yüksek bir ses de videoda aynı yükseklikte duyulur. Önizlemede ses kaydedildiği gibi çalar.'],
  },
  {
    id: 'soru-listesi',
    title: 'Sorularım ve koleksiyonlar',
    summary: 'Tüm sorularınız **Sorularım** sayfasındadır. Arayabilir, süzebilir, sıralayabilir ve birden çok soruya aynı anda işlem yapabilirsiniz.',
    steps: [
      { text: 'Üstteki kutuya soru adı, yıl veya Arapça bir kelime yazarak arayın. Altındaki kutularla koleksiyona, yıla, kategoriye veya aşamaya göre süzün; son kutudan sıralamayı seçin.', image: 'soru-listesi', alt: 'Soru listesi, arama ve sıralama' },
      { text: 'Bir soruya devam etmek için **Devam et**’e basın. Kopya kâğıt simgesi soruyu çoğaltır (metin ve ayarlar kopyalanır, ses yeniden hazırlanır).' },
      { text: 'Birden çok soru seçmek için satırların solundaki kutucukları işaretleyin (hepsi için **Tümünü seç**). Altta açılan koyu çubuktan **Koleksiyona taşı**, **Yedeğini indir (ZIP)** veya **Çöp kutusuna taşı** seçin. **Videolarını indir (ZIP)** seçili soruların videolarını sırayla hazırlar ve tek dosyada indirir; bitene kadar sekmeyi açık tutun. Sesi ya da işaretleri hazır olmayan sorular atlanır.', image: 'toplu-secim', alt: 'Seçili sorular için işlem çubuğu' },
      { text: '**Koleksiyona taşı** penceresinde bir deneme adı yazın ya da önceki adlardan birine tıklayın ve **Taşı**’ya basın.', image: 'koleksiyon', alt: 'Koleksiyona taşıma penceresi' },
      { text: '**Konu:** Her soruya bir konu yazabilirsiniz (örneğin “İsm-i mevsul”). Soru açıkken üstteki soru bilgilerinde **Konu** kutusuna yazın ya da listeden seçin; birden çok soru için soruları seçip alttaki çubuktan **Konu ver**’e basın. Sorularım’daki **Tüm konular** kutusuyla bir konunun sorularını süzersiniz. Yönetici panelinde hangi konudan kaç soru olduğu ve sorusu olmayan konular görünür.' },
      { text: '**Bilgi listesi (Excel):** Soruları seçip alttaki çubuktan **Bilgi listesi (Excel)**’e basın: her sorunun başlığı, koleksiyonu, soru numarası, konusu, doğru cevabı ve süresi Excel’de açılan bir liste olarak iner. Tek bir sorunun bilgileri **5 İndir** adımındaki **Video bilgileri**’ndedir; **Kopyala** ile alırsınız.' },
      { text: '**Bir denemeyi baştan sona izlemek için:** Koleksiyon kutusundan denemeyi seçin, sıralamayı **Soru numarasına göre** yapın, **Tümünü seç**’i işaretleyip alttaki çubuktan **Arka arkaya izle**’ye basın. Videolar indirileceği gibi sırayla oynar; biri bitince sıradaki kendiliğinden başlar. Hatalı gördüğünüz soruda **Düzeltilecek olarak işaretle**’ye basın. İzleme bitince işaretlediğiniz sorular listelenir; **Aç** ile düzenlemeye geçersiniz. Sesi ya da işaretleri hazır olmayan sorular atlanır.' },
    ],
    tips: ['Seçtiğiniz sıralama bu bilgisayarda hatırlanır.'],
  },
  {
    id: 'cop-ve-yedek',
    title: 'Çöp kutusu ve yedekleme',
    summary: 'Silinen sorular 30 gün çöp kutusunda bekler. Ayrıca tüm sorularınızı tek bir ZIP dosyasıyla bilgisayarınıza yedekleyebilirsiniz.',
    steps: [
      { text: 'Bir soruyu sildiğinizde **Çöp kutusu** sekmesine gider. Oradan **Geri al** ile listenize döndürebilirsiniz. 30 gün dolunca soru kendiliğinden kalıcı olarak silinir; her satırda kaç gün kaldığı yazar.', image: 'cop-kutusu', alt: 'Çöp kutusu' },
      { text: 'Yedek almak için **Ayarlar → Yedekleme** bölümünde **Tüm sorularımı yedekle**’ye basın. İnen ZIP dosyasında sorularınız, soru görselleri ve sesler bulunur; dosyayı güvenli bir yerde (USB bellek, Google Drive gibi) saklayın.', image: 'yedekleme', alt: 'Yedekleme bölümü' },
      { text: 'Geri yüklemek için aynı bölümde **Yedekten geri yükle**’ye basıp ZIP dosyasını seçin. Hesabınızda zaten olan sorular silinmez ya da değiştirilmez; yedekteki hâli ayrı bir soru olarak eklenir.' },
    ],
    tips: ['Yalnız bazı soruları yedeklemek için **Sorularım** sayfasında soruları seçip **Yedeğini indir (ZIP)** düğmesini kullanın.'],
  },
  {
    id: 'toplu-uretim',
    title: 'Toplu üretim',
    summary: 'Bir denemenin bütün sorularını tek seferde hazırlayabilirsiniz: görseller, tek bir çözüm metni ve isteğe bağlı MP3’ler soru numarasına göre eşleşir.',
    steps: [
      { text: 'Sol menüden **Toplu Üretim**’i açın. Soruların bulunduğu klasörü ya da ZIP dosyasını kutulardan birine bırakın: görseller, MP3’ler ve çözüm dosyası (Word ya da metin) kendi kutusuna gider. Dosyaları tek tek de seçebilirsiniz; sonradan eklenenler öncekilerin yanına eklenir. Dosya adlarında soru numarası olsun (soru_3.png, S3.jpg, 3.png gibi). Numara yoksa **Numarasız dosyaları adlarının sırasıyla sorulara eşleştir** kutusunu işaretleyip tablodan kontrol edin.', image: 'toplu-uretim', alt: 'Toplu üretim sayfası' },
      { text: 'Bütün çözümleri sağdaki **Çözüm metinleri** kutusuna yazın ya da Word dosyanızı (.docx) altındaki kutuya bırakın. Her soru kendi satırında “Soru 3” gibi bir başlıkla başlamalıdır; bu başlık yalnız soruyu ayırır, seslendirmede okunmaz. Başlığın altındaki ilk cümle Türkçe olsun. İsterseniz MP3 dosyalarını da ekleyin; adındaki numara o soruya eşleşir. **Her çözümün başına “Soruya bakalım.” ekle** kutusunu işaretlerseniz MP3’ü olmayan her çözüm bu cümleyle başlar; her soruya ayrıca yazmanız gerekmez.' },
      { text: 'Başlatmadan önce tabloya bakın: her satırda seçtiğiniz görselin küçük resmi çözüm metninin yanında durur. Görsel başka bir setten geldiyse (dünkü klasör gibi) burada fark edip doğru dosyaları seçin. Fark etmezseniz stüdyo hazır slaytlarda şıkları çözümle karşılaştırır; uyuşmayan soruyu seslendirmeden bekletir ve nedenini tabloda yazar.' },
      { text: 'Koleksiyon adını ve seçenekleri belirleyip **Başlat**’a basın. Tabloda her sorunun durumu görünür. İşlem bitene kadar sekmeyi açık tutun; başka bir sekmeye geçebilirsiniz, iş arkada sürer.' },
      { text: '**Bitince videoları tek ZIP dosyası olarak kendiliğinden indir** işaretliyse videolar bitince tek bir ZIP dosyası olarak iner. İşaretli değilse hiçbir şey inmez: videolar sayfada bekler, siz kontrol ettikten sonra **Hepsini ZIP olarak indir** ile ya da tek bir video için satırdaki **MP4** düğmesiyle indirirsiniz. ZIP’in içindeki **video-bilgileri.csv** Excel’de açılır: her videonun başlığı, konusu, cevabı ve süresi yazar.' },
      { text: 'İndirmeden önce **Arka arkaya izle**’ye basarsanız hazırlanan sorular sırayla oynar; hatalı gördüğünüzü işaretleyip sonra düzeltirsiniz.' },
      { text: 'Bir soruyu düzeltmek için satırdaki **Düzenle**’ye basın; soru editörde açılır. Üstteki oklarla toplu üretimdeki önceki ve sonraki soruya geçersiniz. İşiniz bitince sol üstteki **Toplu üretim** düğmesiyle geri dönün; tablo olduğu gibi durur.' },
      { text: 'Düzenlediğiniz soruların videosu indirirken son hâliyle yeniden hazırlanır; bu, düzenlenen her soru için yaklaşık bir dakika sürer. Düzenlenmeyen sorular hemen iner.' },
    ],
    tips: ['Seçtiğiniz dosyalar, çözüm metni ve tablo bu tarayıcıda saklanır: başka sayfaya geçseniz ya da sayfayı yenileseniz de geri gelir. Yeni bir sete başlamak için **Temizle**’ye basın; oluşturulan sorular Sorularım’da kalır.', 'Bekleyen videolar sayfayı yenileyince ya da tarayıcıyı kapatınca silinir; o zaman soruyu açıp videosunu editörden indirin. Kontrol sırasında **Düzenle** ile bir soruyu değiştirdiyseniz o sorunun yeni videosunu da editörden indirin.', 'Yarım kalan sorular olursa **Yarım kalanları tamamla** düğmesiyle kaldıkları yerden devam edebilirsiniz.', 'Tabloda “dosyası okunamadı” yazarsa o görsel ya da MP3 bilgisayarınızda taşınmış, silinmiş ya da üzerine kaydedilmiştir. Dosyayı ilgili kutuya yeniden bırakıp **Yarım kalanları tamamla**’ya basın.', 'Bir sorunun görseli yanlış çıktıysa soruyu açıp **1 Soru** adımında **Görseli Değiştir** ile doğrusunu yükleyin: ses korunur, işaretler yeni görsele göre yeniden hazırlanır.', '**DKAB LGS Deneme** türünde sorular yeşil LGS şablonuna kendiliğinden yerleşir; deneme numarası koleksiyon adından alınır.'],
  },
  {
    id: 'konu-anlatimi',
    title: 'Konu anlatımı videosu',
    summary: 'Hazır bir sunumu sesli konu anlatımı videosuna çevirirsiniz: slaytlar sırayla ekranda durur, her slaytın sesi altından anlatır. Vurguları ve alt çizgileri siz koyarsınız; isterseniz stüdyo anlatılan maddeyi kendisi de boyar. Konu anlatımında kendiliğinden yeşil tik konmaz.',
    steps: [
      { text: 'Sunumunuzu PowerPoint’te **Dosya → Farklı Kaydet → PDF** ile PDF olarak kaydedin. Slaytlar PDF’te nasıl görünüyorsa videoda da öyle görünür.' },
      { text: 'Sol menüden **Konu Anlatımı**’nı açın ve **Yeni konu anlatımı**’na basın. PDF’i açılan alana bırakın ya da seçin. Her sayfa bir slayt olur, sırası korunur; konu adı PDF’in adından gelir, üstten değiştirebilirsiniz.' },
      { text: 'Soldaki listeden bir slayt seçin ve **Bu slaytta ne anlatacaksınız?** kutusuna o slaytın metnini yazın. Metin kendiliğinden kaydedilir. Kutu boşken **Slayttaki yazıyla başla**’ya basarsanız slaytın Türkçe yazıları taslak olarak gelir; düzenleyip kendi anlatımınıza çevirin, Arapça örnekleri kendiniz ekleyin.' },
      { text: '**Sesi oluştur**’a basın ve sesi dinleyin. Beğenmezseniz yalnız o slaytı **Yeniden seslendir**in; diğer slaytların sesi değişmez. Sesin yalnız bir yeri hatalıysa (bir cümle yanlış okunmuş, bir yer iki kez okunmuş) ses kutusunun altındaki **Sesi düzelt** bölümünü açın. Bir cümleye tıklayınca o cümlenin seste olduğu yer dalganın üzerinde seçilir ve çalınır; dalganın üzerinde sürükleyerek başka bir yer de seçebilirsiniz. Seçimin kenarlarını çekip tam yeri ayarlayın, **Dinle** ile kontrol edin. Sonra **Seçili yeri sil** (ses hakkı harcamaz) ya da **… cümleyi buraya yeniden oku** (1 ses hakkı) deyin. Sesin geri kalanı ve işaretleriniz korunur. Metinde bir cümleyi değiştirdiyseniz o cümle **değişti** diye görünür ve yeni hâliyle okunur. Beğenmezseniz **Olmadı, geri al**. Sesi indirip düzenleyip MP3 olarak geri yüklemeyin: yeni ses yüklenince işaretleriniz silinir. Kendi kaydınızı kullanmak isterseniz **MP3 yükle**’ye basın.' },
      { text: 'Bütün metinleri yazdıysanız alttaki **Eksik sesleri oluştur** düğmesi sesi olmayan slaytları sırayla seslendirir. Her slayt bir ses hakkı kullanır; bir slaytta sorun çıkarsa durur.' },
      { text: 'Her slaytın sesi hazır olunca **Baştan izle** ile videoyu indirmeden önce baştan sona izleyin. Alttaki numaralarla istediğiniz slayta atlarsınız.' },
      { text: '**Videoyu indir (MP4)**’e basın. Slaytlar sesiyle birlikte tek bir 1080p video olarak iner; bitene kadar sekmeyi kapatmayın.' },
    ],
    sections: [
      {
        title: 'Slaytları düzenleme',
        items: [
          'Listede her slaytın durumu yazar: **Metin yok**, **Ses yok**, **Metin değişti** (metni sesten sonra değiştirdiniz, yeniden seslendirin) ya da **Ses hazır**.',
          '**Yukarı / Aşağı** slaytın yerini değiştirir, **Sil** slaytı çıkarır, **Slayt ekle** sona yeni slaytlar ekler.',
          'Konu Anlatımı listesi Sorularım gibi çalışır: her satırda kaç slayt olduğu, sesin ne kadarının hazır olduğu yazar, **Devam et** ile açarsınız. Silinen konu anlatımı **Çöp kutusu** sekmesinde 30 gün bekler; **Geri al** ile döndürebilirsiniz.',
          'Bir slaytta yazım hatası gördüyseniz PowerPoint’te düzeltip sunumu yeniden PDF olarak kaydedin. O slaytı seçip **Resmi değiştir** ile yeni PDF’i seçin: aynı sayfa numarası alınır, metin ve ses olduğu gibi kalır.',
          'Slaytları resim olarak (PNG, JPG) da yükleyebilirsiniz; dosya adındaki numaraya göre sıralanır (Slayt2, Slayt10’dan önce gelir).',
          'Konu anlatımı slaytını yanlışlıkla **Yeni soru** olarak açtıysanız soru editörünün ilk adımındaki **Konu anlatımına taşı**’ya basın. Resim, metin ve yapılmış ses yeni bir konu anlatımına geçer; yeni ses hakkı harcanmaz. Soru da Sorularım’da kalır, gerekmiyorsa silebilirsiniz.',
        ],
      },
      {
        title: 'Slayttaki işaretler',
        items: [
          'Konu anlatımında stüdyo kendiliğinden işaret koymaz; vurguyu ve alt çizgiyi **İşaretleri düzenle**’den siz koyarsınız. Stüdyonun işaretlerini isterseniz alttaki **Otomatik işaret koy** kutusunu işaretleyin. Bu kutu yalnız o konu anlatımı için geçerlidir.',
          'İşaretleri düzenle ekranında **Vurgu** ya da **Alt çizgi** aracını seçip bir satıra tıklarsanız bütün satır işaretlenir. Satırın bir kısmının üzerinden çizerseniz işaret satırın tam üstüne oturur; böylece bir slayttaki bütün vurgular aynı boyda olur.',
          'Otomatik işaret açıkken bir cümle okunurken slaytta o cümlenin anlattığı madde, satır ya da tablo satırı, ses ilerledikçe fosforlu kalemle boyanır (Türkçe soldan sağa, Arapça sağdan sola); Arapça örnekte yanındaki Türkçe karşılığı da boyanır. Stüdyo kendiliğinden tik ya da yeşil bir işaret koymaz; isterseniz **İşaretleri düzenle**’den tiki kendiniz eklersiniz. Konu anlatımında **Vurgu** aracı fosforlu kalem gibi çizer; soru videolarında alt çizgi ve hafif vurgu aynen kalır.',
          'Stüdyo hangi cümlenin hangi maddeyi anlattığını slayttaki yazılarla metninizi karşılaştırarak bulur. “Birincisi, ikinci adımda, son olarak…” dediğinizde o madde işaretlenir. Slaytı tek paragrafta anlatsanız da her cümle anlattığı maddeyi boyar. Emin olamadığı cümlede işaret koymaz; önceki işaret sürer.',
          'İşaretin şeklini slaytın yanındaki **Vurgu kalemi** kutusundan seçersiniz: **Fosforlu kalem** ya da **Alt çizgi**, dört renk (sarı, turuncu, pembe, mavi), **İnce / Orta / Kalın** ve yönü (**Soldan sağa** ya da **Sağdan sola**). Kendi koyduğunuz vurgu ve alt çizgiler de bu renk, kalınlık ve yönle çizilir. Seçim o konu anlatımının bütün slaytlarında, **Baştan izle**’de ve indirilen videoda geçerlidir. Son seçiminiz hatırlanır; yeni konu anlatımları bu ayarla açılır.',
          'Slaytın yanındaki **Slayttaki işaretler** listesinde her cümlenin neyi işaretleyeceği yazar. Cümlenin üzerine gelince o yer slaytta gösterilir. Yanlışsa listeden doğru maddeyi seçin ya da **İşaret yok** deyin; ok simgesi otomatik seçime döndürür.',
          'İşaretin ne zaman geleceğini stüdyo sesin kendisinden bulur: her cümlenin işareti, ses o cümleye geçtiği anda başlar.',
          'Yer ya da zaman tutmuyorsa **İşaretleri düzenle**’ye basın. Soru editöründeki işaret ekranının aynısı açılır: aynı araçlar (çarpı, tik, çerçeve, daire, alt çizgi, vurgu, ok, yazı), renkler, **Geri al / Yinele**, **Altı çizgi ↑ Yukarı / ↓ Aşağı** ve zaman şeridi. Kullanımı için **İşaretler adımı: tam rehber** konusuna bakın.',
          'Her slaytın sesi ayrı olduğu için işaretler de slayt slayt düzenlenir; üstteki **Önceki slayt / Sonraki slayt** ile slaytlar arasında geçersiniz. Video indirilirken slaytlar sesleriyle birlikte sırayla birleştirilir.',
          'Tek bir işaretin yönünü değiştirmek isterseniz kutusuna tıklayınca çıkan çubuktaki **⇄ Sağdan sola / Soldan sağa** düğmesine basın.',
          'Konu anlatımında çarpı ve tik de ne kadar kalacağını sizin belirlediğiniz bir işarettir. Yeni konan çarpı ya da tik slaytın sonuna kadar kalır; zaman şeridinde sonunu çekerek ya da işareti seçip **Kısa / Uzun** ile süresini ayarlarsınız. Soru videolarında çarpı ve tik yine sona kadar kalır, orada yalnız başladığı an değişir.',
          'Düzenleyicide yaptığınız her değişiklik kaydedilir ve videoda bu işaretler kullanılır. **Bu slaytın işaretlerini sil** o slayttaki bütün işaretleri kaldırır. Otomatik işaret açıksa **Otomatik işaretlere dön** elle yaptıklarınızı siler. Slaytın bütün sesini yeniden oluşturursanız ya da yeni ses yüklerseniz elle yaptığınız değişiklikler silinir, çünkü zamanları eski sese göreydi. **Sesi düzelt** ile bir yeri silerseniz ya da yeniden okutursanız işaretler kalır; o yerden sonraki işaretler sesle birlikte kayar.',
          'PDF’ten eklenen slaytlarda yazıların yeri PDF’in kendisinden alınır, bu en doğru yoldur. Resim olarak eklediğiniz slaytın yazıları ekleme sırasında resimden okunur; okuma tam olmayabilir, bu yüzden bu slaytlarda işaretleri bir kez kontrol edin. Daha önce resim olarak eklediğiniz bir slaytta işaret yoksa **Yazıları resimden oku**’ya basın. Kapak slaytına otomatik işaret konmaz.',
          'Bütün slaytlardaki işaretleri bir kerede kaldırmak için alttaki **Bütün işaretleri sil**’e basın; otomatik işaret de kapanır. Hiç işaret istemiyorsanız **Slaytlarda işaretler** kutusundaki işareti kaldırın; slaytlar düz kalır.',
        ],
      },
    ],
    tips: [
      'PowerPoint dosyası (.pptx) doğrudan okunamaz; önce PDF olarak kaydedin.',
      'Bir slaytın metni Arapça başlıyorsa kısa bir Türkçe cümleyle başlatın, yoksa ses Türkçeyi de Arap aksanıyla okur.',
      'Slaytlar arasında kısa bir sessizlik bırakılır ve sıradaki slayt yumuşakça gelir.',
    ],
  },
  {
    id: 'google-anahtari',
    title: 'Google anahtarı alma',
    summary: 'Stüdyonun ortak günlük ses hakkı dolduğunda kendi ücretsiz Google AI Studio anahtarınızla çalışmaya devam edebilirsiniz. Anahtar almak iki dakika sürer ve ücretsizdir.',
    steps: [
      { text: 'Tarayıcıda **aistudio.google.com** adresini açın ve kendi Google hesabınızla giriş yapın. Sol alttaki anahtar simgesine (**Get API key**) tıklayın.', image: 'aistudio-1-anahtar-simgesi', alt: 'AI Studio: sol alttaki Get API key simgesi' },
      { text: 'Açılan **API Keys** sayfasında sağ üstteki **Create API key** düğmesine basın.', image: 'aistudio-2-anahtar-olustur', alt: 'AI Studio: Create API key düğmesi' },
      { text: '**Create a new key** penceresinde anahtara bir ad verin (örneğin “Soru Stüdyosu”). **Choose an imported project** listesini açın ve **Create project** ile yeni bir proje oluşturun; sonra anahtarı oluşturma düğmesine basın.', image: 'aistudio-3-proje-sec', alt: 'AI Studio: anahtar adı ve proje seçimi' },
      { text: 'Anahtar listede görünür. Anahtarın ayrıntı penceresinde **Copy key** düğmesine basarak anahtarı kopyalayın.', image: 'aistudio-4-anahtari-kopyala', alt: 'AI Studio: Copy key düğmesi' },
      { text: 'Stüdyoda **Ayarlar → Google anahtarım** bölümüne gidin, anahtarı kutuya yapıştırın ve **Kaydet**’e basın. Anahtar Google’da doğrulanır ve bölümün başında **Bağlı** yazar.', image: 'anahtar-kaydet', alt: 'Stüdyo: Google anahtarım bölümü' },
    ],
    tips: [
      '**Set up billing** (faturalandırma) bağlantısına basmayın: anahtar ücretsiz kotayla çalışır, size hiçbir ücret yansımaz.',
      'Anahtarınızı kimseyle paylaşmayın, e-posta veya mesajla göndermeyin. Stüdyo anahtarı şifreli saklar ve bir daha göstermez.',
      'Ücretsiz günlük hak her gün Türkiye saatiyle 10:00–11:00 arasında yenilenir.',
    ],
  },
  {
    id: 'ayarlar',
    title: 'Ayarlar ve yazı boyutu',
    summary: 'Yazı boyutunu, adınızı, şifrenizi ve yeni sorulara ait varsayılanları **Ayarlar** sayfasından değiştirirsiniz.',
    steps: [
      { text: '**Yazı boyutu** bölümünde **Normal**, **Büyük** veya **Çok büyük**’ü seçin. Yazılar ve düğmeler hemen büyür; seçiminiz hesabınızla girdiğiniz her bilgisayarda kullanılır.', image: 'yazi-boyutu', alt: 'Yazı boyutu seçimi' },
      { text: '**Yeni soru varsayılanları** bölümünde kategori, koleksiyon adı, sınav yılı, altyazı ve kapanış kartını bir kez ayarlayın; her yeni soru bu değerlerle başlar.', image: 'varsayilanlar', alt: 'Yeni soru varsayılanları' },
      { text: '**Profilim** bölümünden görünen adınızı ve şifrenizi değiştirebilirsiniz.' },
    ],
  },
  {
    id: 'sorun-bildir',
    title: 'Mesajlar, sorun bildirme ve sık sorulanlar',
    summary: 'Bir şey beklediğiniz gibi çalışmazsa tek tıkla yöneticiye haber verebilirsiniz.',
    steps: [
      { text: 'Sol menüdeki ya da editörün sağ üstündeki **Sorun bildir**’e basın, ne olduğunu kısaca yazın ve gönderin. Hangi sayfada olduğunuz gibi teknik bilgiler kendiliğinden eklenir.', image: 'sorun-bildir', alt: 'Sorun bildir penceresi' },
      { text: 'Yazı uzadıkça kutu aşağı doğru büyür. İsterseniz en çok 3 ekran görüntüsü ekleyin: **Ekranın görüntüsünü al** düğmesi açık olan stüdyo sekmesinin görüntüsünü alır (tarayıcı izin sorar, bu sekmeyi seçin). **Resim ekle** ile bilgisayarınızdaki bir resmi seçebilir ya da kopyaladığınız bir görüntüyü kutuya yapıştırabilirsiniz (Ctrl+V).' },
      { text: 'Sol menüdeki **Mesajlar** yöneticiyle birebir yazışmanızdır: yöneticinin size gönderdiği mesajları orada okur, ona oradan yazarsınız. Yeni mesaj ya da bildiriminize yanıt gelince yanında sayı çıkar.' },
      { text: 'Gönderdiğiniz sorun bildirimleri de **Mesajlar**’ın altında, çözülüp çözülmediği ve yöneticinin yanıtıyla birlikte görünür.' },
      { text: 'Mesaj yazarken bir sözün başına ve sonuna iki yıldız (**) koyarsanız o söz kalın görünür; “- ” ile başlayan satırlar madde olur. Yöneticinin duyuruları da aynı biçimde görünür.' },
    ],
    tips: [
      '**Çalışmam kayboldu mu?** Hayır. Stüdyo her değişikliği birkaç saniye içinde kaydeder. İnternet kesilirse değişiklikler bu bilgisayarda saklanır ve bağlantı gelince gönderilir.',
      '**Silinen soru nerede?** Sorularım → Çöp kutusu sekmesinde, 30 gün boyunca.',
      '**Okulun internetinde çalışır mı?** Evet. Görseller ve sesler de stüdyonun kendi adresinden yüklenir ve açılır; MEB ağı gibi bazı adresleri engelleyen ağlarda da kayıt yapılabilir.',
      '**Ses oluşturulmuyor.** Günlük ücretsiz hak dolmuş olabilir. Ertesi gün tekrar deneyin ya da kendi Google anahtarınızı ekleyin.',
      '**Video inmiyor.** İndirme bitene kadar sekmeyi açık tutun; tarayıcı birden çok dosya indirmek için izin isterse izin verin. “Ses dosyası indirilemedi” yazarsa internet bağlantınızı kontrol edip tekrar deneyin.',
    ],
  },
];

export const helpImage = (name: string) => `/help/${name}.webp`;
