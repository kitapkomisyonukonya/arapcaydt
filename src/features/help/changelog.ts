/**
 * "Yenilikler": what changed for teachers, one entry per day (id YYYY-MM-DD, date "1 Ekim 2026"),
 * newest first. A new change goes into today's entry, under a group title; a new day gets a new
 * entry. Plain Turkish, one sentence per item; `help` links to a Yardım topic.
 */
export interface NewsItem { text: string; help?: string }
export interface NewsEntry { id: string; date: string; title: string; groups: { title: string; items: NewsItem[] }[] }

export const NEWS: NewsEntry[] = [
  {
    id: '2026-12-25',
    date: '25 Aralık 2026',
    title: 'İşaretler çok daha doğru ve hızlı',
    groups: [
      {
        title: 'İşaretler',
        items: [
          { text: 'Arapça soruları artık stüdyonun sizin sorularınızla eğitilmiş kendi okuyucusu okuyor. Harekeli yazıyı, parçayı ve şıkları neredeyse hatasız okur; işaretler birkaç saniyede hazır olur.', help: 'isaretler' },
          { text: 'Hazır slaytlarda, çıkmış sorularda ve denemelerde şık kutuları görseldeki yerine oturur: şıklar alt alta, yan yana ya da parçanın yanında olsa da kutu şıkkın bütün yazısını kapsar.', help: 'isaretler' },
          { text: 'Sorunun cümlesi ve parçadan okuduğunuz bölüm, okunurken satır satır ve tam yerinden çizilir. Eski sorularda denemek için **İşaretleri yeniden hazırla**’ya basın.', help: 'isaretler' },
          { text: 'Görsel başka bir soruya aitse ya da görselde işaretli cevap çözümdekinden farklıysa stüdyo bunu **Yayına hazır** listesinde kırmızı bir maddeyle söyler.', help: 'isaretler' },
        ],
      },
      {
        title: 'Toplu üretim',
        items: [
          { text: 'Bütün klasörü ya da bir ZIP dosyasını tek seferde bırakabilirsiniz: görseller, MP3’ler ve çözüm dosyası kendi kutusuna gider. Sonradan eklediğiniz dosyalar öncekilerin yanına eklenir.', help: 'toplu-uretim' },
          { text: 'Çözümleri **Word** dosyasından (.docx) alabilirsiniz; kopyalayıp yapıştırmanız gerekmez.', help: 'toplu-uretim' },
          { text: 'Bir sorunun görseli çözümüyle uyuşmuyorsa (başka setten gelmişse) o soru seslendirilmeden bekletilir; ses hakkınız boşa gitmez.', help: 'toplu-uretim' },
          { text: 'Dosya adlarında soru numarası yoksa bir kutucukla dosyaları adlarının sırasıyla eşleştirebilirsiniz.', help: 'toplu-uretim' },
          { text: 'Hazırlanan soruları indirmeden önce **Arka arkaya izle** ile sırayla izleyebilirsiniz. İnen ZIP’in içinde videoların başlık, konu, cevap ve süre listesi de var.', help: 'toplu-uretim' },
        ],
      },
      {
        title: 'Sorularım',
        items: [
          { text: 'Soruları seçip **Videolarını indir (ZIP)**’e basarsanız hepsinin videosu tek dosyada iner; soruları tek tek açmanız gerekmez.', help: 'soru-listesi' },
        ],
      },
      {
        title: 'Ses',
        items: [
          { text: 'Çözüm uzun bir Arapça parçayla başlayınca Google bazen seste yalnız Arapçayı duyuyor, Türkçe kelimelerin zamanını vermiyordu. Artık böyle olursa stüdyo iki dili de söyleyip bir kez daha soruyor.', help: 'seslendirme' },
        ],
      },
    ],
  },
  {
    id: '2026-12-24',
    date: '24 Aralık 2026',
    title: 'Şıkların altı çizilmiyor',
    groups: [
      {
        title: 'İşaretler',
        items: [
          { text: 'Çözüm bir şıkkı okurken stüdyo artık o şıkkın altını çizmiyor; şık zaten çerçeveyle gösteriliyor. Böylece yanlış yere düşen çizgileri tek tek silmeniz gerekmiyor. Eski sorularda **İşaretleri yeniden hazırla**’ya basınca bu çizgiler kalkar.', help: 'isaretler' },
        ],
      },
    ],
  },
  {
    id: '2026-12-23',
    date: '23 Aralık 2026',
    title: 'Okunamayan dosya ne yapılacağını söylüyor',
    groups: [
      {
        title: 'Toplu üretim',
        items: [
          { text: 'Bir görsel ya da MP3 bilgisayarda taşınır, silinir ya da üzerine kaydedilirse stüdyo onu artık okuyamaz. Önceden yalnız “Dosya okunamadı” yazıyordu ve tekrar denemek işe yaramıyordu. Artık hangi dosyanın okunamadığı ve onu yeniden eklemeniz gerektiği yazıyor.', help: 'toplu-uretim' },
        ],
      },
    ],
  },
  {
    id: '2026-12-21',
    date: '21 Aralık 2026',
    title: 'Çözüm kutusunda yanlış çizgi yok',
    groups: [
      {
        title: 'İşaretler',
        items: [
          { text: 'Çözümde sorudaki cümlenin bir kelimesi anılınca, altı artık slaytın sağındaki **ÇÖZÜM** kutusunda çizilmez; o kelime sorunun cümlesindedir. Yalnızca ÇÖZÜM kutusunda geçen kelimeler eskisi gibi çizilir.', help: 'isaretler' },
        ],
      },
    ],
  },
  {
    id: '2026-12-17',
    date: '17 Aralık 2026',
    title: '“Soruya bakalım” tek tıkla',
    groups: [
      {
        title: 'Toplu üretim',
        items: [
          { text: 'Toplu üretimde **Her çözümün başına “Soruya bakalım.” ekle** kutusu var. İşaretlerseniz MP3’ü olmayan her çözüm bu cümleyle başlar ve ses de onu okur; her soruya ayrıca yazmanız gerekmez. Zaten böyle başlayan çözüme ikinci kez eklenmez.', help: 'toplu-uretim' },
        ],
      },
    ],
  },
  {
    id: '2026-12-16',
    date: '16 Aralık 2026',
    title: 'Yarım ses kaydedilmiyor',
    groups: [
      {
        title: 'Seslendirme',
        items: [
          { text: 'Google bazen uzun bir çözümün sesini bir iki saniyede kesip gönderiyordu; bu yarım ses soruya kaydediliyor, işaretler de o bir iki saniyeye sıkışıyordu. Artık böyle bir ses kaydedilmiyor: stüdyo öbür anahtarla ya da modelle yeniden deniyor, olmazsa “Google’dan cevap gelmedi” yazıyor. Daha önce sesi bir iki saniye çıkan soruyu yeniden seslendirmeniz yeterli.', help: 'seslendirme' },
        ],
      },
    ],
  },
  {
    id: '2026-12-15',
    date: '15 Aralık 2026',
    title: 'Düzenlediğiniz hâliyle iner',
    groups: [
      {
        title: 'Toplu üretim',
        items: [
          { text: 'Toplu üretimden sonra **Düzenle** ile değiştirdiğiniz bir sorunun videosu, **Hepsini ZIP olarak indir** ya da **MP4** düğmesiyle artık son hâliyle iniyor. Önceden bu sayfada bekleyen ilk video, yani düzeltmelerinizden önceki işaretler iniyordu. Değişikliklerinizin hepsi kayıtlıydı; daha önce indirdiğiniz videoları yeniden indirmeniz yeterli (toplu üretim sayfasından ya da soruyu **Sorularım**’dan açıp **İndir** adımından).', help: 'toplu-uretim' },
        ],
      },
    ],
  },
  {
    id: '2026-12-14',
    date: '14 Aralık 2026',
    title: 'Soru cümlesinin altı çiziliyor',
    groups: [
      {
        title: 'İşaretler',
        items: [
          { text: 'Çözüm sorudaki Arapça cümleyi okuyarak başlıyorsa, harekeli cümlenin altı artık kendiliğinden çiziliyor. Önceden çoğu zaman hiç çizilmiyor ya da yalnız bir parçası çiziliyordu; elle çizmeniz gerekmiyor.', help: 'isaretler' },
        ],
      },
    ],
  },
  {
    id: '2026-12-13',
    date: '13 Aralık 2026',
    title: 'Videolar sizi bekliyor',
    groups: [
      {
        title: 'Toplu üretim',
        items: [
          { text: '**Bitince videoları tek ZIP dosyası olarak kendiliğinden indir** kutusu işaretli değilse artık hiçbir video kendiliğinden inmiyor. Videolar sayfada bekliyor; kontrol ettikten sonra **Hepsini ZIP olarak indir** ile indirebilirsiniz.', help: 'toplu-uretim' },
        ],
      },
    ],
  },
  {
    id: '2026-12-10',
    date: '10 Aralık 2026',
    title: 'Arka planda MP4',
    groups: [
      {
        title: 'Toplu üretim',
        items: [
          { text: 'Toplu üretim sürerken başka bir sekmeye geçince MP4 adımı “Codec reclaimed due to inactivity” hatasıyla yarım kalıyordu. Artık sekme arkada kalsa da videolar hazırlanıyor.', help: 'toplu-uretim' },
        ],
      },
    ],
  },
  {
    id: '2026-12-09',
    date: '9 Aralık 2026',
    title: 'Toplu üretim kaybolmuyor',
    groups: [
      {
        title: 'Toplu üretim',
        items: [
          { text: 'Toplu üretimdeki dosyalar, çözüm metni ve tablo artık saklanıyor. Başka sayfaya geçince ya da sayfayı yenileyince çalışmanız yerinde duruyor. Yeni bir set için **Temizle** düğmesi var.', help: 'toplu-uretim' },
          { text: 'Tablodaki **Düzenle** soruyu editörde açıyor; üstteki oklarla toplu üretimdeki sonraki soruya geçebilir, **Toplu üretim** düğmesiyle tabloya dönebilirsiniz.', help: 'toplu-uretim' },
        ],
      },
      {
        title: 'Seslendirme',
        items: [
          { text: 'Şıklarda bilerek yanlış yazılan kelimeler (çeldiriciler) ve boşluklu cümleler artık yazıldığı gibi okunuyor; ses gramer hatasını düzeltmemesi için daha sıkı uyarılıyor. Boşluğu ----- ya da ( ) ile yazdığınızda da duraklama yapıyor.', help: 'seslendirme' },
        ],
      },
    ],
  },
  {
    id: '2026-12-07',
    date: '7 Aralık 2026',
    title: 'Eksik şıklar yerinde',
    groups: [
      {
        title: 'İşaretler',
        items: [
          { text: 'Yeni Soru çöz slaytlarında stüdyo bazen yalnız B ve D şıklarını bulup A, C ve E\'yi (doğru şık dahil) bulamıyordu; tik de konmuyordu. Artık eksik şıklar aynı sıradaki yerlerine konuyor ve doğru şık işaretleniyor.', help: 'isaretler' },
        ],
      },
    ],
  },
  {
    id: '2026-12-04',
    date: '4 Aralık 2026',
    title: 'Toplu üretimde görsel önizlemesi',
    groups: [
      {
        title: 'Toplu üretim',
        items: [
          { text: 'Eşleşme tablosunda artık her sorunun görseli küçük resim olarak çözüm metninin yanında görünüyor. Başka bir setin görseli seçildiyse başlatmadan önce fark edebilirsiniz.', help: 'toplu-uretim' },
        ],
      },
    ],
  },
  {
    id: '2026-12-02',
    date: '2 Aralık 2026',
    title: 'Model sorusu günde bir kez',
    groups: [
      {
        title: 'Seslendirme',
        items: [
          { text: 'En üst düzey modelin hakkı bitince çıkan **Sonraki modele geç** sorusu artık günde bir kez çıkıyor. Bir kez onaylarsanız o gün sesler sormadan sonraki modelle yapılır; haklar yenilenince soru yeniden sorulur.', help: 'seslendirme' },
          { text: '“okul … gidecek” gibi boşluklu cümlelerde ses boşluğu doldurup “okula gidecek” diye okuyabiliyordu. Artık boşlukta kısa bir duraklama yapıp cümleyi yazıldığı gibi okuması isteniyor. Görünen soru metni değişmiyor.', help: 'seslendirme' },
        ],
      },
      {
        title: 'Soru görseli',
        items: [
          { text: 'DKAB LGS Deneme türünde artık yalnız sorunun kendisini yüklemeniz yeterli. Stüdyo soruyu yeşil LGS şablonunun içine, sol üste yerleştirir. Deneme numarasını koleksiyon adından alır (“LGS 3. Deneme” gibi).', help: 'yeni-soru' },
        ],
      },
    ],
  },
  {
    id: '2026-11-30',
    date: '30 Kasım 2026',
    title: 'Şık kutuları yazıya göre',
    groups: [
      {
        title: 'İşaretler',
        items: [
          { text: 'Çözüm metninde “C ve E harftir” gibi şık harfi geçince stüdyo bazen şık kutusunu çözümün içine koyuyordu. Artık şık kutuları yalnız şıkların sırasına konuyor.', help: 'isaretler' },
          { text: 'Şıkları alt alta olan sorularda şık kutuları artık görseldeki yazıya göre çiziliyor: kısa şıkta yalnız harfi değil şıkkın tamamını, uzun şıkta satırın sonuna kadar kapsıyor ve yandaki çözüm kutusuna taşmıyor.', help: 'isaretler' },
          { text: 'Sesin başında okunan Arapça cümle bazen zaman şeridinde Türkçe cümlenin altında kalıyor, altyazıda da bir an görünüp kayboluyordu. Artık kendi okunduğu yerde duruyor; altını çizen çizgiyi de o yere göre ayarlayabilirsiniz.', help: 'seslendirme' },
        ],
      },
    ],
  },
  {
    id: '2026-11-23',
    date: '23 Kasım 2026',
    title: 'Kısa şıklarda şık kutusu',
    groups: [
      {
        title: 'İşaretler',
        items: [
          { text: 'Soru çöz slaytlarında kısa Arapça şıklar okunamayınca şık kutusu yalnız “A)” harfini kapsıyordu. Artık stüdyo şıkkı harfinin yanında ayrıca okuyor; kutu, çerçeve ve tik şıkkın yazısını da kapsıyor.', help: 'isaretler' },
        ],
      },
    ],
  },
  {
    id: '2026-11-20',
    date: '20 Kasım 2026',
    title: 'Şık harfine tıklayınca işaret',
    groups: [
      {
        title: 'İşaretler',
        items: [
          { text: 'Yuvarlak içindeki ✗ ya da ✓ ile şıkkın harfine (kutusunun hemen dışına) tıklayınca artık o şık işaretleniyor: doğru cevap yeşil çerçeve alıyor, elenen şık soluklaşıyor.', help: 'isaretler' },
        ],
      },
      {
        title: 'Video indirme',
        items: [
          { text: 'İndirme bitince “Video indirildi” bildirimi çıkıyor. **Tamamlandı** yazısı daha belirgin; yanında gün ile birlikte saat de yazıyor. Sorularım’da da tamamlanan sorunun gün ve saati görünüyor.', help: 'video-indir' },
        ],
      },
    ],
  },
  {
    id: '2026-11-19',
    date: '19 Kasım 2026',
    title: 'Sıradaki soruya geç',
    groups: [
      {
        title: 'Video indirme',
        items: [
          { text: 'İndir adımında **Sıradaki soruya geç** düğmesi var. Aynı kategori ve koleksiyonla yeni bir soru açılıyor; adı numarayla bitiyorsa numara bir artıyor (TTKB-AYT-DENEME-2-38 → TTKB-AYT-DENEME-2-39).', help: 'video-indir' },
        ],
      },
      {
        title: 'İşaretler',
        items: [
          { text: 'Zaman şeridinde bir işaretin sağ kenarını (sonunu) çekip kısaltırken ya da uzatırken video artık durmuyor ve o işaretin başına sarmıyor. İzlemeye devam ederken düzeltebilirsiniz.', help: 'isaretler' },
        ],
      },
    ],
  },
  {
    id: '2026-11-18',
    date: '18 Kasım 2026',
    title: 'Video dosyasının adı',
    groups: [
      {
        title: 'Video indirme',
        items: [
          { text: 'İnen MP4’ün adının sonuna “_1080p” ekleniyordu. Artık dosya yalnız sorunun adını taşıyor; yüklemeden önce adı düzeltmeniz gerekmiyor.', help: 'video-indir' },
        ],
      },
    ],
  },
  {
    id: '2026-11-16',
    date: '16 Kasım 2026',
    title: 'Sesten bir yeri kesme, hazır slaytlarda şık kutuları',
    groups: [
      {
        title: 'Ses',
        items: [
          { text: 'Ses şeridine **Kes** düğmesi geldi. Dalganın üzerinde bir yeri sürükleyerek seçip (iki kez okunan bir kelime gibi) sesten çıkarabilirsiniz. Ses hakkı harcamaz; işaretleriniz sesle birlikte kayar.', help: 'seslendirme' },
          { text: 'Bir cümleyi yeniden okuturken bazen eski okunuşun bir parçası seste kalıyor, yanlışla doğru üst üste duyuluyordu. Artık değişecek yer dalgada koyu bir alan olarak görünüyor; dinleyip kenarlarını çekerek tam yeri siz ayarlıyorsunuz.', help: 'seslendirme' },
        ],
      },
      {
        title: 'İşaretler',
        items: [
          { text: 'Doğru cevabı kutuda yazan hazır slaytlarda (“DOĞRU CEVAP A” gibi) stüdyo bu yazıyı A şıkkı sanıp kutuyu oraya koyuyordu. Artık şık kutuları şıkların kendi yerinde duruyor, doğru cevabın tiki de doğru şıkka geliyor.', help: 'isaretler' },
        ],
      },
    ],
  },
  {
    id: '2026-11-11',
    date: '11 Kasım 2026',
    title: 'Eski sorularda ses ve MP4, konu anlatımında sesi düzeltme',
    groups: [
      {
        title: 'Konu Anlatımı',
        items: [
          { text: 'Tek cümleyi yeniden okuturken bazen eski cümlenin bir parçası seste kalıyor, aynı yer iki kez duyuluyordu. Artık değişecek yeri önce dalganın üzerinde görüyor ve dinliyorsunuz; kenarlarını çekip tam yeri siz ayarlıyorsunuz.', help: 'konu-anlatimi' },
          { text: 'Ses kutusunun altındaki **Sesi düzelt** bölümünde seçtiğiniz yeri **Seçili yeri sil** ile sesten çıkarabilirsiniz; iki kez okunan bir yeri silmek için sesi indirip düzenlemeniz gerekmiyor. Ses hakkı harcamaz, işaretleriniz kalır.', help: 'konu-anlatimi' },
        ],
      },
      {
        title: 'Video indirme',
        items: [
          { text: 'Birkaç gün önce seslendirilmiş bazı sorularda ses çalmıyor, MP4 indirirken “Ses dosyası yüklenemedi (403)” çıkıyordu. Bu soruların sesi artık açılırken yeniden bağlanıyor.', help: 'video-indir' },
        ],
      },
    ],
  },
  {
    id: '2026-11-10',
    date: '10 Kasım 2026',
    title: 'Konu anlatımında işaretler sizde, tek cümle düzeltme',
    groups: [
      {
        title: 'Konu Anlatımı',
        items: [
          { text: 'Konu anlatımında stüdyo artık kendiliğinden işaret koymuyor; vurguları siz koyuyorsunuz. Stüdyonun işaretlerini isterseniz alttaki **Otomatik işaret koy** kutusunu açın.', help: 'konu-anlatimi' },
          { text: 'Alttaki **Bütün işaretleri sil** bütün slaytlardaki işaretleri bir kerede kaldırıyor. İşaretleri düzenle ekranında da **Bu slaytın işaretlerini sil** düğmesi var.', help: 'konu-anlatimi' },
          { text: 'Vurgu ve alt çizgi hep sağdan sola çiziliyordu. **Vurgu kalemi** kutusundan yönü seçebilirsiniz; yeni işaretler soldan sağa başlıyor.', help: 'konu-anlatimi' },
          { text: 'Elle koyduğunuz alt çizgi hep turuncu çıkıyordu. Artık Vurgu kalemi’nde seçtiğiniz renk ve kalınlıkla çiziliyor.', help: 'konu-anlatimi' },
          { text: 'Vurgu ya da alt çizgi aracıyla bir satıra tıklayınca bütün satır işaretleniyor. Üzerinden çizdiğiniz vurgu satırın tam üstüne oturuyor; vurgular aynı boyda oluyor.', help: 'konu-anlatimi' },
          { text: 'Vurgu kalemi ayarınız hatırlanıyor; yeni konu anlatımları son seçtiğiniz ayarla açılıyor.', help: 'konu-anlatimi' },
          { text: 'Bir slaytın sesinde yalnız bir cümle hatalıysa bütün slaytı yeniden seslendirmeniz gerekmiyor. Ses kutusunun altındaki **Sesi düzelt** bölümünden o cümleyi yeniden okutun; sesin geri kalanı ve işaretleriniz korunuyor.', help: 'konu-anlatimi' },
        ],
      },
      {
        title: 'Video indirme',
        items: [
          { text: 'Sekme bir gece açık kaldıktan sonra MP4 indirmek isteyince “Ses dosyası yüklenemedi (403)” çıkıyordu. Stüdyonun yaptığı seslerin bağlantısı yenilenmiyordu. Artık her indirmede yenileniyor.', help: 'video-indir' },
        ],
      },
    ],
  },
  {
    id: '2026-11-09',
    date: '9 Kasım 2026',
    title: 'Konu anlatımı soru gibi işlenmiyor',
    groups: [
      {
        title: 'Konu Anlatımı',
        items: [
          { text: 'Konu anlatımında artık kendiliğinden yeşil tik konmuyor; anlatılan yer yalnız fosforlu kalemle boyanıyor. Tik isterseniz İşaretleri düzenle’den kendiniz ekleyebilirsiniz.', help: 'konu-anlatimi' },
          { text: 'Resim olarak (PNG, JPG) eklenen slaytlarda hiç otomatik işaret çıkmıyordu. Artık slaytın yazıları resimden okunuyor ve fosforlu kalem onlara göre hazırlanıyor. Daha önce eklediğiniz resim slaytlarda **Yazıları resimden oku** düğmesine basın.', help: 'konu-anlatimi' },
          { text: 'Konu anlatımı slaytını Yeni soru olarak açanlar için soru editörünün ilk adımında **Konu anlatımına taşı** düğmesi var. Resim, metin ve yapılmış ses Konu Anlatımı’na geçiyor; yeni ses hakkı harcanmıyor.', help: 'konu-anlatimi' },
          { text: 'Bir slaytı tek paragrafta anlattığınızda yalnız ilk madde boyanıyordu. Artık her cümle anlattığı maddeyi boyuyor; “ikinci adımda”, “son olarak” gibi sözler de sıradaki maddeyi gösteriyor.', help: 'konu-anlatimi' },
          { text: 'Metin kutusu boşken **Slayttaki yazıyla başla** düğmesi slaytın Türkçe yazılarını taslak olarak getiriyor. Siz düzenleyip kendi anlatımınıza çeviriyorsunuz; ses siz basmadan oluşmuyor.', help: 'konu-anlatimi' },
          { text: 'Konu Anlatımı listesi artık Sorularım ile aynı görünüyor. Silinen konu anlatımı hemen silinmiyor, sorular gibi 30 gün **Çöp kutusu**nda bekliyor.', help: 'konu-anlatimi' },
          { text: 'Konu anlatımında **Sorun bildir** dediğinizde hangi konu anlatımında ve kaçıncı slaytta olduğunuz da bize geliyor.', help: 'sorun-bildir' },
          { text: 'Slaytın yanındaki **Vurgu kalemi** kutusundan işaretin şeklini seçebilirsiniz: fosforlu kalem ya da alt çizgi, dört renk ve ince, orta, kalın. Seçim bütün slaytlarda ve indirilen videoda geçerli.', help: 'konu-anlatimi' },
        ],
      },
      {
        title: 'İşaretler',
        items: [
          { text: 'Uzun bir Arapça şıkkın bir satırı silik basılmışsa stüdyo o satırı okuyamıyor ve şıkkın hiçbir satırının altını çizmiyordu; hocalarımız bu çizgileri elle ekliyordu. Artık çözümde “D) …” diye okunan şıkkın satırları, kelimeler tam okunamasa da sırayla çiziliyor.', help: 'isaretler' },
        ],
      },
    ],
  },
  {
    id: '2026-11-06',
    date: '6 Kasım 2026',
    title: 'MEB internetinde kayıt',
    groups: [
      {
        title: 'Kaydetme',
        items: [
          { text: 'Okulun MEB internetinde soru kaydedilemiyor, “Failed to fetch” yazıyordu. Ağ, görsellerin ve seslerin durduğu dosya sunucusunu engelliyordu. Artık dosyalar stüdyonun kendi adresinden yükleniyor ve açılıyor.', help: 'sorun-bildir' },
        ],
      },
      {
        title: 'Ses',
        items: [
          { text: 'Google’ın kelime zamanı servisi iki gündür çok yoğun ve “yoğunuz” cevabı da günlük haktan düşüyor. Stüdyo bu cevaptan sonra aynı isteği hemen tekrar gönderiyordu; bu yüzden kelime zamanı hakkı birkaç soruda doluyordu. Artık Google’a bir kez soruluyor, yoğunsa zamanlama tarayıcınızda yapılıyor.', help: 'seslendirme' },
        ],
      },
      {
        title: 'İşaretler',
        items: [
          { text: 'Bir şıkkın cümlesi okunurken (“A) …”) cümle paragrafa benziyorsa altı hem şıkta hem paragrafta çiziliyordu. Artık yalnız şıkkın içinde çiziliyor.', help: 'isaretler' },
        ],
      },
    ],
  },
  {
    id: '2026-11-02',
    date: '2 Kasım 2026',
    title: 'Uzun ve kısa son şıkların kutusu',
    groups: [
      {
        title: 'İşaretler',
        items: [
          { text: 'Uzun bir son şıkkın (dört-beş satırlık Türkçe şık) son satırları kutunun dışında kalıyordu. Artık kutu şıkkın tamamını alıyor.', help: 'isaretler' },
          { text: 'Tek kelimelik Arapça şıklardan biri okunamadığında kutusu yalnız harfi alıyordu. O satır yeniden okunuyor, kutu kelimeyi de alıyor.', help: 'isaretler' },
        ],
      },
    ],
  },
  {
    id: '2026-11-01',
    date: '1 Kasım 2026',
    title: 'Kısa Arapça şıkların harfleri bulunuyor',
    groups: [
      {
        title: 'İşaretler',
        items: [
          { text: 'Şık harfi kısa bir Arapça kelimeye yakın durunca (“C) التي” gibi) sistem bazen harfi okuyamıyor, o şıkkı ve doğru cevabın tikini koyamıyordu. Artık bulunamayan harfi kendi sütununda ayrıca arıyor.', help: 'isaretler' },
        ],
      },
    ],
  },
  {
    id: '2026-10-28',
    date: '28 Ekim 2026',
    title: 'Şık kutusu yandaki parçaya taşmıyor',
    groups: [
      {
        title: 'İşaretler',
        items: [
          { text: 'Şıkların yanında okuma parçası olan sorularda bir şıkkın kutusu bazen parçanın satırlarına kadar uzuyordu. Artık kutu yalnız şıkkın kendi yazısını alıyor.', help: 'isaretler' },
        ],
      },
    ],
  },
  {
    id: '2026-10-26',
    date: '26 Ekim 2026',
    title: 'Kısa Arapça şıkların kutusu',
    groups: [
      {
        title: 'İşaretler',
        items: [
          { text: 'Tek sütunlu Arapça şıklarda kutu çoğu zaman hâlâ yalnız “A)” harfini alıyordu. Artık şıkkın yazısının tamamını alıyor. Sayfanın altındaki “YDT / ARAPÇA” yazısı da son şıkka katılmıyor.', help: 'isaretler' },
        ],
      },
    ],
  },
  {
    id: '2026-10-25',
    date: '25 Ekim 2026',
    title: 'İşaret araçları şıkları örtmüyor',
    groups: [
      {
        title: 'İşaretler',
        items: [
          { text: 'Soldaki işaret araçları çubuğu görselin üstünde durup soldaki şıkları örtüyordu. Artık görselin dışında, hemen solunda duruyor. Görsel küçülmedi.', help: 'isaretler' },
        ],
      },
    ],
  },
  {
    id: '2026-10-24',
    date: '24 Ekim 2026',
    title: 'Doğru cevabın tiki',
    groups: [
      {
        title: 'İşaretler',
        items: [
          { text: 'Doğru şık anlatılırken “uygundur” denince tik hemen çıkıyordu. Artık o anda şık yalnızca vurgulanıyor. Tik, “Doğru cevap … şıkkı” dendiği anda çıkıyor.', help: 'isaretler' },
        ],
      },
    ],
  },
  {
    id: '2026-10-23',
    date: '23 Ekim 2026',
    title: 'Uzun seslerde kelime zamanları',
    groups: [
      {
        title: 'Ses',
        items: [
          { text: 'Google yoğunken kelime zamanları tarayıcıda çıkarılıyordu ama yalnız sesin ilk 30 saniyesi dinleniyordu. Bu yüzden uzun çözümlerde sonraki işaretler yanlış anda çıkabiliyordu. Artık sesin tamamı dinleniyor.', help: 'seslendirme' },
          { text: 'Tarayıcı bazen aynı birkaç kelimeyi üst üste duyup zamanları karıştırıyordu. Artık ses cümle aralarından bölünerek dinleniyor ve bu tekrarlar ayıklanıyor.', help: 'seslendirme' },
        ],
      },
    ],
  },
  {
    id: '2026-10-22',
    date: '22 Ekim 2026',
    title: 'İşaretler ekranı daha pratik',
    groups: [
      {
        title: 'İşaretler',
        items: [
          { text: 'Video oynarken resimde bir yere tıklayınca video o anda durur ve tıkladığınız kutu seçilir. Zaman şeridinde bir işareti tutunca da video durur.', help: 'isaretler' },
          { text: 'İşaret araçları video oynarken de solda görünür. Bir araca basınca video durur ve o araçla işaret eklersiniz.', help: 'isaretler' },
          { text: 'Ses onaylıysa İşaretler adımına girince işaretler kendiliğinden hazırlanır. **İşaretleri otomatik hazırla** düğmesine basmanız gerekmez.', help: 'isaretler' },
        ],
      },
    ],
  },
  {
    id: '2026-10-21',
    date: '21 Ekim 2026',
    title: 'Maddeli sorularda madde sırası, kısa Arapça şıklar, işaret seçme',
    groups: [
      {
        title: 'Konu Anlatımı',
        items: [
          { text: 'Slaytlardaki çarpı ve tik artık slaytın sonuna kadar kalmak zorunda değil. **İşaretleri düzenle**’de zaman şeridinde sonunu çekerek ya da **Kısa / Uzun** ile ne kadar kalacağını ayarlayabilirsiniz.', help: 'konu-anlatimi' },
        ],
      },
      {
        title: 'İşaretler',
        items: [
          { text: 'Sayfa saatlerce açık kaldıktan sonra **İşaretleri otomatik hazırla** “Failed to fetch” hatası verip soru görselini indiremiyordu. Artık görsel her seferinde yeniden alınıyor, sayfayı yenilemeniz gerekmiyor.', help: 'isaretler' },
          { text: 'Maddeli sorularda görsel okuyucu “I.” numarasını Arapça bir rakam gibi okuyunca birinci madde atlanıyor, “birinci ifade” denince ikinci madde seçiliyordu. Düzeldi. “Çelişmektedir” denen maddeye de çarpı geliyor.', help: 'isaretler' },
          { text: 'Kısa Arapça şıklarda şık kutusu yalnız “A)” harfini alıyor, şıkkın yazısını dışarıda bırakıyordu. Artık yazıyı da içine alıyor.', help: 'isaretler' },
          { text: 'Önizlemede yeşil tik, kırmızı çarpı ve doğru cevap işaretinin kendisine tıklayınca da kutusu seçiliyor.', help: 'isaretler' },
        ],
      },
      {
        title: 'Ses',
        items: [
          { text: 'Arapça şıkların başındaki harf (D, E) bazen Arapça harf gibi “dal”, “he” diye okunuyordu. Harf artık sese Türkçe okunacak biçimde gönderiliyor.', help: 'seslendirme' },
        ],
      },
    ],
  },
  {
    id: '2026-10-20',
    date: '20 Ekim 2026',
    title: 'Maddeli sorular ve doğru bilgi / yanlış bilgi işaretleri',
    groups: [
      {
        title: 'İşaretler',
        items: [
          { text: 'Maddeli sorularda (I, II, III) stüdyo maddeleri görselde kendisi buluyor. Çözümde bir madde okunurken çerçeveye alınır, “doğrudur” denince sonuna tik, “yanlıştır” denince çarpı gelir.', help: 'isaretler' },
          { text: 'Araç çubuğuna **Doğru bilgi (✓)** ve **Yanlış bilgi (✗)** eklendi. Doğru cevap ve elenen şık işaretlerinden ayrıdır, rengi yeşil, kırmızı ya da siyah seçilebilir.', help: 'isaretler' },
          { text: '“Hangisi yanlıştır” sorularında doğru bilgi veren şıklara artık kırmızı çarpı değil yeşil tik konuyor. Cevap olan yanlış bilginin yanına kırmızı çarpı ve **Doğru cevap** işareti gelir.', help: 'isaretler' },
          { text: 'Maddeler “birinci isim”, “ikinci eser”, “III. kavram” gibi adlarla anıldığında da işaretleniyor. Görselde I’in numarası okunamasa da madde sırası kaymıyor.', help: 'isaretler' },
          { text: 'Daha önce hazırlanmış sorularda yeni işaretler için **İşaretleri yeniden hazırla**’ya basın.', help: 'isaretler' },
          { text: 'İşaretler ekranındaki **Zaman şeridi**nde, ses dalgasının altında çözümün cümleleri de görünüyor. Elle işaret eklerken hangi cümlenin nerede okunduğunu görebilirsiniz. Bir cümleye tıklayınca önizleme oraya gider.', help: 'isaretler' },
        ],
      },
      {
        title: 'Sorun bildir',
        items: [
          { text: 'Yazı uzadıkça kutu aşağı doğru büyüyor, metni kaydırmanız gerekmiyor.', help: 'sorun-bildir' },
          { text: 'Bildirime en çok 3 ekran görüntüsü ekleyebilirsiniz. **Ekranın görüntüsünü al**, **Resim ekle** ya da kopyaladığınız görüntüyü yapıştırma (Ctrl+V) ile.', help: 'sorun-bildir' },
        ],
      },
    ],
  },
  {
    id: '2026-10-19',
    date: '19 Ekim 2026',
    title: '“Hangisi yanlıştır” sorularında doğru işaretler',
    groups: [
      {
        title: 'İşaretler',
        items: [
          { text: '“Hangisi yanlıştır / değildir / söylenemez” sorularında, çözümde “bu ifade doğrudur” denen şıklara tik konuyor, cevaba çarpı atılıyordu. Artık doğru bilgi veren şıklar elenir, yanlış olan şık doğru cevap olarak işaretlenir.', help: 'isaretler' },
          { text: 'Çözümün sonundaki “doğru cevabı E seçeneğidir” ya da “… olmayan ifade B seçeneğinde verilmiştir” cümleleri artık cevap olarak okunur. Seçtiğiniz cevap bununla farklıysa uyarı çıkar.', help: 'isaretler' },
        ],
      },
      {
        title: 'Toplu üretim',
        items: [
          { text: 'Çözüm metnindeki “Soru 3” gibi başlıklar artık seslendirilmiyor; yalnız soruları ayırmaya yarıyor. Başlıktan sonraki metin Arapça başlıyorsa tabloda uyarı çıkar.', help: 'toplu-uretim' },
        ],
      },
    ],
  },
  {
    id: '2026-10-18',
    date: '18 Ekim 2026',
    title: 'Konu anlatımında soru editörünün işaret ekranı',
    groups: [
      {
        title: 'Konu Anlatımı',
        items: [
          { text: '**İşaretleri düzenle** artık soru videolarındaki işaret ekranının aynısını açar: aynı araçlar (çarpı, tik, çerçeve, daire, alt çizgi, vurgu, ok, yazı), renkler, geri al ve zaman şeridi. Slaytlar arasında **Önceki slayt / Sonraki slayt** ile geçersiniz.', help: 'konu-anlatimi' },
          { text: 'Konu anlatımında anlatılan satır, ses ilerledikçe fosforlu kalemle boyanır; anlatımı biten maddenin yanına tik gelir. Soru videolarında alt çizgi olduğu gibi kalır.', help: 'konu-anlatimi' },
        ],
      },
      {
        title: 'İşaretler',
        items: [
          { text: 'Alt çizginin yönünü sonradan değiştirebilirsiniz: çizginin kutusuna tıklayınca çıkan çubukta **⇄ Sağdan sola / Soldan sağa** düğmesi var. Soru editöründe de, konu anlatımında da çalışır.', help: 'isaretler' },
        ],
      },
    ],
  },
  {
    id: '2026-10-17',
    date: '17 Ekim 2026',
    title: 'Konu anlatımında işaretleri dinleyerek düzenleme',
    groups: [
      {
        title: 'Konu Anlatımı',
        items: [
          { text: 'Slayttaki işaretler bazen cümlenin yarısında başlıyor ya da sonraki cümleye taşıyordu. Artık stüdyo her cümlenin ne zaman okunduğunu sesin kendisinden bulur; işaret, ses o cümleye geçtiği anda gelir.', help: 'konu-anlatimi' },
          { text: 'Yeni **İşaretleri düzenle** düğmesiyle slaytın sesini dinlerken işaretleri görebilir, soru editöründeki zaman şeridiyle ne zaman gelip ne kadar kalacaklarını ayarlayabilirsiniz.', help: 'konu-anlatimi' },
          { text: 'Düzenleyicide slayttaki bir satıra tıklayarak oraya işaret koyabilir, yanlış yerdeki işareti doğru satıra taşıyabilir ya da **Alan çiz** ile istediğiniz yeri işaretleyebilirsiniz. Resim olarak eklenen slaytlarda da çalışır.', help: 'konu-anlatimi' },
        ],
      },
    ],
  },
  {
    id: '2026-10-16',
    date: '16 Ekim 2026',
    title: 'Yan yana şıklarda doğru şık kutusu',
    groups: [
      {
        title: 'İşaretler',
        items: [
          { text: 'Şıklar yan yana dizildiğinde (A B / C D / E) sağdaki şıkların kutusu bazen yalnız harfi (B, D) içine alıyordu; çerçeve ve çarpı yazının yanında kalıyordu. Artık kutu şıkkın yazısını da kapsar.', help: 'isaretler' },
          { text: 'Tek kelimelik kısa şıkların yazısı görsel okunurken atlanırsa, stüdyo o şıkkın harfinin yanını ayrıca okur; şık kutusunu elle büyütmeniz çoğu zaman gerekmez.', help: 'isaretler' },
        ],
      },
      {
        title: 'Video indirme',
        items: [
          { text: 'Stüdyo sabahtan akşama aynı sekmede açık kaldığında MP4 indirme “Failed to fetch” hatasıyla duruyordu. Artık video indirilirken sorunun ses ve görsel dosyası her seferinde yeniden alınır; sayfayı yenilemeniz gerekmez.', help: 'video-indir' },
        ],
      },
    ],
  },
  {
    id: '2026-10-15',
    date: '15 Ekim 2026',
    title: 'Sunumdan sesli konu anlatımı videosu',
    groups: [
      {
        title: 'Konu Anlatımı',
        items: [
          { text: 'Sol menüde yeni **Konu Anlatımı** bölümü var. Sunumunuzu PDF olarak yükleyin, her slayta ne anlatacağınızı yazıp sesini oluşturun; slaytlar sesiyle birlikte tek bir video olarak iner.', help: 'konu-anlatimi' },
          { text: 'Her slaytın sesi ayrı üretilir: beğenmediğiniz slaytı yalnız onu yeniden seslendirerek düzeltirsiniz. İndirmeden önce **Baştan izle** ile hepsini sırayla izleyebilirsiniz.', help: 'konu-anlatimi' },
          { text: 'Konu anlatımında anlatılan madde slaytta fosforlu kalemle boyanır, anlatımı bitince yanına tik atılır. Hangi cümlenin neyi boyayacağını slaytın yanındaki **Slayttaki işaretler** listesinden değiştirebilirsiniz.', help: 'konu-anlatimi' },
        ],
      },
      {
        title: 'Seslendirme',
        items: [
          { text: 'Google o an meşgul olduğunda kelime zamanları tarayıcınızda alınamıyor ve “Ses oluşturuldu ancak kelime zamanları alınamadı” uyarısı çıkıyordu. Bu düzeltildi; işaretler sesle yine eşleşir.', help: 'seslendirme' },
        ],
      },
    ],
  },
  {
    id: '2026-10-09',
    date: '9 Ekim 2026',
    title: 'Seslendirmede adım adım ilerleme',
    groups: [
      {
        title: 'Seslendirme',
        items: [
          { text: 'Seslendirme sürerken sağda hangi aşamada olduğu görünür: soru kaydediliyor, ses üretiliyor (uzun metinde kaçıncı bölüm), birleştiriliyor, kelime zamanları alınıyor. Ne kadar süredir beklediğiniz ve olağan süre de yazar.', help: 'seslendirme' },
        ],
      },
      {
        title: 'Video ve tarayıcı',
        items: [
          { text: 'Tarayıcınız video hazırlayamıyorsa (bazı Safari ve iPad sürümleri) stüdyo bunu son adımda değil, daha açılırken söyler. Videoyu bilgisayarda güncel Chrome ya da Edge ile indirebilirsiniz.', help: 'video-indir' },
          { text: '**İşaretleri otomatik hazırla** penceresinde yalnız gerçekten yapılan üç aşama görünür: görsel okunuyor, çözüm metnindeki elemeler bulunuyor, işaretler sesle eşleştiriliyor.', help: 'isaretler' },
        ],
      },
      {
        title: 'Daha sade ve hızlı',
        items: [
          { text: 'İngilizce teknik hata mesajları yerine ne yapmanız gerektiğini söyleyen kısa Türkçe mesajlar çıkar.' },
          { text: 'Stüdyo daha hızlı açılır: bazı sayfalar ve çizim araçları ilk kullandığınızda yüklenir.' },
          { text: '**Ayarlar**’daki **Durumu Yenile** düğmesi artık sonucu yazar.', help: 'ayarlar' },
        ],
      },
    ],
  },
  {
    id: '2026-10-08',
    date: '8 Ekim 2026',
    title: 'Seslendirme mesajları sadeleşti',
    groups: [
      {
        title: 'Seslendirme',
        items: [
          { text: 'En üst düzey modelin günlük hakkı bitince stüdyo bugün kaç ses kullandığınızı yazar ve yalnız **Sonraki modele geç** ya da **Kapat** diye sorar.', help: 'seslendirme' },
          { text: 'Google o an cevap vermezse artık başka model önerilmez; “Google’dan cevap gelmedi, birkaç dakika sonra tekrar deneyin” yazar.', help: 'seslendirme' },
          { text: 'Çözüm metni Arapça başlıyorsa Ses adımı sizi uyarır: metni kısa bir Türkçe cümleyle başlatın (örneğin “Önce paragrafı okuyalım.”), yoksa ses Türkçeyi de Arap aksanıyla okur.', help: 'cozum-metni' },
          { text: 'Google bir metni seslendirmeyi kabul etmezse bunu açıkça yazar. Aynı metin aynı gün tekrar gönderilmez, böylece her denemede bir hak boşa gitmez.', help: 'seslendirme' },
        ],
      },
    ],
  },
  {
    id: '2026-10-06',
    date: '6 Ekim 2026',
    title: 'Ses yazılı son harekeyi okur',
    groups: [
      {
        title: 'Seslendirme',
        items: [
          { text: 'Ses artık Arapça kelimelerin son harekesini yazıldığı gibi okur: fetha yazılan yeri ötre okumaz, tenvini düşürmez. Bu, şıklardaki tek kelimeler ve fiiller gibi tek başına duran kelimelerde de geçerlidir.', help: 'seslendirme' },
          { text: '**Telaffuz sözlüğü** harekeli yazdığınız kelimeyi metinde farklı son harekeyle, eksik ya da fazladan harekeyle yazılmış olsa da bulur.', help: 'seslendirme' },
          { text: 'Bazı seslerde kelime zamanları yalnız Arapça kısımdan alınıyordu; bu yüzden **Sesi düzelt** “Bu sesin kelime zamanları yok” diyordu. Artık böyle bir zamanlama kullanılmaz; eski seslerde de **Sesi düzelt** önce zamanları yeniden alır, sonra seçtiğiniz cümleyi düzeltir.', help: 'seslendirme' },
        ],
      },
    ],
  },
  {
    id: '2026-10-05',
    date: '5 Ekim 2026',
    title: 'Yeni sayfa: Hazırlık araçları',
    groups: [
      {
        title: 'Düzeltmeler',
        items: [
          { text: 'Ses oluşturulduktan sonra **Ses şeridi**nin çalmaması (sayfayı yenilemeden ses gelmemesi) ve **İşaretleri otomatik hazırla** derken çıkan “Failed to fetch” hatası giderildi. Bir dosya yine de indirilemezse artık ne yapacağınızı Türkçe söyleyen bir uyarı çıkar.' },
        ],
      },
      {
        title: 'Hazırlık araçları',
        items: [
          { text: 'Sol menüde yeni **Hazırlık Araçları** sayfası var. Komisyonumuzdan bir öğretmenin hazırladığı iki araç yeni sekmede açılır: **Soru şablonu yerleştirici** soruları Bakanlık şablonuna yerleştirip resim olarak toplu indirir, **Çözüm senaryosu oluşturucu** çözüm metnini hazırlamanıza yardım eder. Hazırladığınız resmi ve metni sonra stüdyoya eklersiniz.', help: 'hazirlik-araclari' },
          { text: '**Kontrol Paneli**’nin üstündeki “Hazırlık araçlarına bakın” bağlantısı da bu sayfayı açar.', help: 'hazirlik-araclari' },
          { text: 'Her aracın kartında ve Yardım’daki rehberde aracın ekran görüntüsü var; resme tıklayınca da araç açılır.', help: 'hazirlik-araclari' },
          { text: 'Soru eklerken de araçlara ulaşabilirsiniz: **1 Soru** adımında görsel yüklenmemişken şablon aracına, **2 Metin** adımında metin kutusu boşken çözüm senaryosu aracına giden bir bağlantı görünür.', help: 'hazirlik-araclari' },
        ],
      },
      {
        title: 'Sorularım',
        items: [
          { text: '**Konu:** Sorulara konu yazabilirsiniz (soru bilgilerindeki **Konu** kutusu ya da seçili sorular için **Konu ver**). Sorularım’da konuya göre süzebilirsiniz; yönetici panelinde hangi konudan kaç soru olduğu görünür.', help: 'soru-listesi' },
          { text: '**Video bilgileri:** **5 İndir** adımında sorunun başlık, koleksiyon, soru no, konu, doğru cevap ve süresi tek yerde; **Kopyala** ile alırsınız. Sorularım’da seçili sorular için **Bilgi listesi (Excel)** hepsini tek listede indirir.', help: 'video-indir' },
          { text: '**Arka arkaya izle:** Sorularım’da soruları seçip (bir denemenin tamamı için **Tümünü seç**) alttaki çubuktan **Arka arkaya izle**’ye basın. Videolar sırayla oynar; hatalı olanı “Düzeltilecek” diye işaretlersiniz, sonunda bu sorular listelenir.', help: 'soru-listesi' },
        ],
      },
      {
        title: 'İşaretler ekranı',
        items: [
          { text: '**Ok aracı (➜):** Kuyruğundan basıp ucunun gideceği yere sürükleyin; videoda ok uzayarak gelir. Yönünü küçük çubuktan çevirebilirsiniz.', help: 'isaretler' },
          { text: '**Yazı aracı (T):** Görselin istediğiniz yerine kısa bir yazı koyun (“Fiil”, “Mef’ûl-ü bih”, Arapça da olur). Yazıyı küçük çubuktaki kutuya girersiniz.', help: 'isaretler' },
          { text: '**Renk seçimi:** Alt çizgi, daire, ok ve yazının rengini seçtiğinizde çıkan küçük çubuktan değiştirin.', help: 'isaretler' },
          { text: '**Yinele:** Geri aldığınız bir değişikliği **Yinele** düğmesiyle ya da **Ctrl+Y** ile geri getirin.', help: 'isaretler' },
          { text: '**Otomatiğe döndür:** Stüdyonun bulduğu bir kutuyu taşıdıktan ya da boyunu değiştirdikten sonra, küçük çubuktaki bu düğme kutuyu ilk bulunduğu yere döndürür.', help: 'isaretler' },
        ],
      },
      {
        title: 'Ses ve video',
        items: [
          { text: '**Telaffuz sözlüğü:** Ses bir kelimeyi yanlış okuyorsa **Ayarlar → Telaffuz sözlüğü**’ne yazılışını ve okunuşunu ekleyin (örneğin “MEB” → “Meb”). Ekrandaki ve videodaki yazı değişmez, yalnız ses böyle okur. Sözlük bütün hocalar için ortaktır.', help: 'seslendirme' },
          { text: '**Bütün videolarda aynı ses seviyesi:** İndirilen her videonun sesi aynı yüksekliğe getirilir. Öğrenci bir videodan ötekine geçince sesi açıp kısmak zorunda kalmaz; kısık kaydedilmiş MP3’ler de duyulur hâle gelir. Önizlemede ses kaydedildiği gibi çalar.', help: 'video-indir' },
        ],
      },
      {
        title: 'Mesajlar ve sorun bildirimleri',
        items: [
          { text: 'Sol menüde yeni **Mesajlar** var: stüdyo yöneticisiyle birebir yazışabilirsiniz. Yönetici size özel mesaj gönderebilir, siz de ona buradan yazabilirsiniz. Yeni mesaj gelince yanında sayı çıkar.', help: 'sorun-bildir' },
          { text: 'Gönderdiğiniz sorun bildirimlerine yönetici artık kısa bir yanıt yazabiliyor. Bildirimleriniz, durumları ve yanıtlar da **Mesajlar**’da görünür.', help: 'sorun-bildir' },
          { text: 'Duyurularda ve mesajlarda kalın yazılar artık kalın, maddeler de madde işaretli görünüyor; yanlarında yıldız çıkmıyor.', help: 'sorun-bildir' },
        ],
      },
    ],
  },
  {
    id: '2026-10-03',
    date: '3 Ekim 2026',
    title: 'Görsel okuyucu iki Arapça modelden iyi okuyanı seçiyor',
    groups: [
      {
        title: 'Görsel okuma',
        items: [
          { text: 'Stüdyonun kendi okuyucusu her görseli hem kendi eğittiğimiz Arapça modelle hem de hazır modelle okur, hangisi daha emin okuduysa onu kullanır. Kendi modelimiz Soru çöz görsellerinde, hazır model ÖSYM baskısında daha iyi. Denemelerde ÖSYM tarzı sorularda hatasız okunan satırlar 178’de 131’den 144’e çıktı; Soru çöz görsellerinde kazanç korundu.', help: 'isaretler' },
          { text: 'İkinci model ilk açılışta bir kez indirilir; ilk **İşaretleri hazırla** biraz uzun sürebilir.', help: 'isaretler' },
        ],
      },
    ],
  },
  {
    id: '2026-10-02',
    date: '2 Ekim 2026',
    title: 'Yedek ses modeli artık sorulmadan kullanılmıyor',
    groups: [
      {
        title: 'Seslendirme',
        items: [
          { text: '**Yedek modele geçmeden önce sorulur:** En üst düzey ses modelinin günlük kullanım hakkı bitince stüdyo artık sessizce yedek modele geçmez. “Yedek modelle seslendir” ya da “Yarını bekleyeceğim” diye sorar. Yedek model araya olmayan cümle katabilir, olumsuzu olumlu okuyabilir, Türkçeyi yanlış telaffuz edebilir.', help: 'seslendirme' },
          { text: 'Yedek modelle üretilen sesin altında bunu söyleyen bir not çıkar; sesi dinleyip hatalı cümleyi **Sesi düzelt** ile yenileyin.', help: 'seslendirme' },
          { text: 'Kendi Google anahtarı olan hocalarda, kendi anahtarındaki en üst düzey modelin hakkı bitince önce stüdyonun anahtarındaki en üst düzey model denenir (önceden hemen yedek modele geçiliyordu).', help: 'seslendirme' },
          { text: 'Ses adımında en üst düzey modelin bugünkü hakkı bittiyse sağdaki kullanım satırı bunu açıkça yazar (kalan haklar yedek model içindir).', help: 'seslendirme' },
          { text: 'Açık kalmış eski bir sayfada “En üst düzey modelin hakkı bitti” yazıp seçili cümle seslendirilmiyorsa sayfayı yenileyin; yenileyince soru sorulur.' },
        ],
      },
      {
        title: 'Soru görseli',
        items: [
          { text: '**Yalnız görseli değiştirin, sesi koruyun:** Ses hazırlandıktan sonra görselin yanlış olduğu anlaşılırsa **1 Soru** adımında **Görseli Değiştir** ile doğrusunu yükleyin. Ses ve çözüm metni olduğu gibi kalır, yeniden seslendirme gerekmez; işaretler yeni görsele göre kendiliğinden yeniden hazırlanır. Eski görselde elle yaptığınız işaret düzeltmeleri silinir.', help: 'yeni-soru' },
        ],
      },
      {
        title: 'Görsel okuma',
        items: [
          { text: 'Stüdyonun kendi görsel okuyucusu Arapçayı artık hocaların soru görselleriyle eğitilmiş kendi modeliyle okuyor. Denemelerde hatasız okunan satırlar 177’de 110’dan 131’e çıktı.', help: 'isaretler' },
          { text: 'Okuyucu ilk açılışta yeni modeli bir kez indirir; bu yüzden ilk **İşaretleri hazırla** biraz uzun sürebilir.', help: 'isaretler' },
        ],
      },
      {
        title: 'Düzeltmeler',
        items: [
          { text: 'Ses adımında **Cümle listesi** açıkken soru küçücük kalmıyor: liste ekran yüksekliğine göre kısalıyor, soru büyük kalıyor (kaydırarak bütün cümleler görülür).', help: 'seslendirme' },
        ],
      },
    ],
  },
  {
    id: '2026-10-01',
    date: '1 Ekim 2026',
    title: 'Daha hızlı düzenleme: alt çizgi, daire, “Şimdi”; şık düzeltmeleri',
    groups: [
      {
        title: 'İşaretler ekranı',
        items: [
          { text: '**Alt çizgi aracı (▁):** Çizginin başlayacağı yere basın, sağa ya da sola sürükleyip bırakın. Kalınlığı sabit, yalnız boyu değişir. Yazının hemen altına bırakırsanız satıra kendisi oturur; videoda çizgi sürüklediğiniz yönde akar.', help: 'isaretler' },
          { text: '**Daire aracı (◯):** Bir kelimenin ya da şıkkın etrafına elle çizilmiş gibi bir halka çizer.', help: 'isaretler' },
          { text: '**“Şimdi” ile zamanlama:** Zaman şeridinde bir işarete tıklayın, sesi oynatın. Çıkması gereken anda **Şimdi başlasın**’a (ya da Enter’a), bitmesi gereken anda **Şimdi bitsin**’e basın.', help: 'isaretler' },
          { text: '**Çarpı ve tik tıkladığınız yere konur:** Aracı seçip görselde bir noktaya tıklayın, işaret tam oraya gelir; kendisinden tutup taşıyabilir, köşesinden büyütebilirsiniz. Bir şıkka tıklarsanız eskisi gibi o şık işaretlenir.', help: 'isaretler' },
          { text: '**Çizgi yalnız çizgidir:** Çizdiğiniz çizginin etrafında kutu yok; seçince yalnız iki ucunda tutamak çıkar, ortasından tutup taşırsınız.', help: 'isaretler' },
          { text: '**Daire çizdiğiniz yere oturur** ve kendisinden tutulup taşınır, kenarlarından büyütülür.', help: 'isaretler' },
          { text: '**Küçük araç çubuğu:** Bir işareti seçince büyük pencere yerine küçük bir çubuk çıkar: saat, buraya al, sil, kopyala. Taşırken yazı satırlarına ve diğer işaretlere hizalanır.', help: 'isaretler' },
          { text: 'Büyütüp küçültünce mavi tutamaklar işaretle birlikte hemen yerine oturur.' },
          { text: 'Arka arkaya çizilen çizgilerin her biri önizlemenin durduğu anda başlar ve hemen turuncu görünür; zamanını şeritten ayarlarsınız.', help: 'isaretler' },
          { text: 'Uzun şıkları okuyan sorularda sağdaki listede yanlış “Arapça paragrafın altı çizilemedi” uyarıları artık çıkmaz (şıkların altı zaten şıkta çiziliyor). Eski sorularda **İşaretleri yeniden hazırla**’ya basınca kalkar.' },
          { text: 'Önizleme dururken eklediğiniz işaret hemen görünür (önceden oynatmadan görünmüyordu).' },
          { text: '**Uzun şıkların altı çizilir:** Çözüm bir şıkkın beş kelimeden uzun Arapça cümlesini okurken (“A seçeneğinde şöyle deniyor: …”), o cümlenin altı şıkkın kendi satırlarında, okundukça çizilir. Kısa şıklar yalnız çerçevelenir.', help: 'isaretler' },
        ],
      },
      {
        title: 'Düzeltmeler',
        items: [
          { text: 'Stüdyonun kendi görsel okuyucusu (Google’ın okuyucusu kullanılamadığında devreye giren) daha iyi okuyor: görseli büyütüp siyah-beyaz yapıyor, soluk filigranlar artık okumayı bozmuyor. Denemelerde Arapça kelimeleri doğru yerde bulma oranı %86’dan %95’e çıktı.', help: 'isaretler' },
          { text: 'İki ya da üç satıra taşan şıkların son satırı da şıkkın çerçevesine girer (Arapçada kısa son satır sağa yaslı olduğu için dışarıda kalıyordu).' },
          { text: 'Önizleme oynarken soru artık hafifçe büyüyüp küçülmüyor; boyutu sabit kalıyor.' },
          { text: 'Boşluk doldurma (cloze) sorularında, şıklar solda paragraf sağdayken E şıkkının kutusu artık paragrafa değil E şıkkının kendisine konur.' },
          { text: 'Stüdyonun yeni sürümü yayınlandığında açık sayfada mavi bir uyarı çıkar: **Sayfayı yenile**’ye basınca düzeltmeler hemen çalışır.' },
          { text: 'Ses yazıya dökülürken okunan Arapça cümle atlanırsa, o cümlenin altı artık cümle okunurken çizilir (önceden cümle bittikten sonra, bir sonraki Türkçe cümlede çiziliyordu).' },
          { text: 'Soru küçültüldüğünde üst bant ve sayfa rengi ekranın iki yanına kadar uzanır; kenarlarda beyaz boşluk kalmaz.' },
          { text: 'Google’ın okuyucusu anlık “kaynak tükendi” cevabı verdiğinde stüdyo birkaç saniye bekleyip tekrar dener; görsel gereksiz yere zayıf okuyucuyla okunmaz.' },
          { text: 'Soru küçültüldüğünde bir şık vurgulanırken yalnız soru değil bütün ekran birlikte kararıyor; kenarlarda beyaz şerit kalmıyor.' },
          { text: 'Paragrafın şıkların yanında basıldığı sorularda bir şıkkın çerçevesi artık yandaki paragrafa taşmıyor.' },
          { text: 'Bir şıkkı okurken (“A) …” ya da “A şıkkı: …”) aynı kelimeler paragrafta da geçse, paragrafın altı çizilmiyor; o anda yalnız şık gösteriliyor. Çözümde “parçada …” diye paragrafa gönderme yaparsanız çizgi yine çıkar.' },
          { text: 'Daha önce hazırlanmış sorularda düzeltmenin görünmesi için **İşaretleri yeniden hazırla**’ya basın.', help: 'isaretler' },
          { text: 'Bir sorunun görseli Google’ın okuyucusuyla bir kez okununca okuma soruyla birlikte saklanır. **İşaretleri yeniden hazırla**’ya kaç kez basarsanız basın günlük okuma hakkınızdan düşmez; günlük hakkınız bitmiş olsa bile o soru aynı kalitede hazırlanır. Görseli değiştirirseniz yeni görsel bir kez daha okunur.' },
        ],
      },
    ],
  },
  {
    id: '2026-09-30',
    date: '30 Eylül 2026',
    title: 'Alt çizgiler doğru satırda, toplu hazırlama ve tek tuşla sorun bildirme',
    groups: [
      {
        title: 'Görsel okuma ve alt çizgiler',
        items: [
          { text: 'Uzun Arapça paragraflarda her satırın altı, o satır okunurken doğru satıra çizilir; çizgilerin alt satıra kayması giderildi.' },
          { text: 'Numaralı cümleli (I, II, III…) sorularda ve filigranlı görsellerde de satırlar doğru bulunur.' },
          { text: 'Bir kelimesi yanlış okunsa bile üç ve daha uzun kelimelik Arapça ifadelerin altı tek parça çizilir.' },
          { text: 'Soru görselleri Google’ın okuyucusuyla okunur; her hocanın günde 30 okuma hakkı vardır. Hak bitince eski okuyucu devreye girer.' },
        ],
      },
      {
        title: 'İşaretler ekranı',
        items: [
          { text: 'Ses adımından sonra soru ekrana kaydırmadan sığar; küçük ekranlarda düzenleme kolaylaştı.' },
          { text: 'Yanlış bir şey görürseniz **Burada hata var**’a basın: video durur ve az önce çıkan işaretin kutusu seçilir.', help: 'isaretler' },
          { text: 'Bir kutuya tıklayınca **Hangi şık?** satırı çıkar; harfe basınca kutu o şık olur, çarpısı ya da tiki sese göre kendiliğinden gelir.', help: 'isaretler' },
          { text: 'Kutular **Ctrl+C / Ctrl+V** ile kopyalanıp yapıştırılır; Boşluk, Esc, Delete ve Ctrl+Z kısayolları çalışır.' },
          { text: 'Tik işaretinin yanındaki boş kutucuk kaldırıldı.' },
          { text: '**Sade uyarılar:** Her uyarı tek cümledir ve yanında işi yapan düğme vardır (“Görselde düzelt”, “Zamanlamayı aç” gibi).' },
          { text: '**Yardım** sayfasına Ses ve İşaretler adımları için resimli, tam rehber eklendi.', help: 'isaretler' },
        ],
      },
      {
        title: 'Ses',
        items: [
          { text: 'Yaklaşık 450 kelimeye kadar olan çözümler tek seferde, bütün hâlinde seslendirilir. Daha uzunlar yalnız cümle ya da paragraf sonlarından bölünür.', help: 'seslendirme' },
          { text: 'Seste okunan Arapça cümleler artık yanlışlıkla “okunmamış” görünmez; uyarı yalnız gerçekten atlanan yerde çıkar.' },
          { text: '“Sesi düzelt” cümleyi yerinde değiştirir, araya kopya eklemez ve önceki cümleden kırpmaz.', help: 'seslendirme' },
          { text: 'Ses servisi anlık yanıt vermezse üretilen ses kaybolmaz ve boş dönen istekler hakkınızı harcamaz. Hata görürseniz art arda basmak yerine bir iki dakika bekleyip deneyin.' },
          { text: '“Sesi düzelt” ile yeniden okunan parçanın ses yüksekliği artık çevresine göre ayarlanır; araya giren parça daha yüksek ya da kısık duyulmaz.', help: 'seslendirme' },
        ],
      },
      {
        title: 'Sorularım ve sorun bildirme',
        items: [
          { text: '**Toplu “İşaretleri hazırla”:** Sorularım’da birkaç soruyu seçip bu düğmeye basın. İşaretler sırayla hazırlanır; sonunda hangi sorunun kontrol istediği tek listede çıkar.', help: 'soru-listesi' },
          { text: '**Tek tuşla sorun bildirme:** Bir soruda işaret yanlış çıkarsa **Sorun bildir**’e basıp uygun seçeneği işaretleyin (çizgi yanlış yerde, tik yanlış şıkta, ses yanlış okudu…). Yazmanız ya da dosya indirmeniz gerekmez; sorunun bilgileri bize kendiliğinden ulaşır.', help: 'sorun-bildir' },
          { text: '**Tamamlandı:** MP4’ü indirince soru tamamlandı sayılır. Değişiklik isterseniz **Düzenlemeye geri aç** ile açabilirsiniz.', help: 'video-indir' },
        ],
      },
    ],
  },
];

const SEEN = 'studio-news-seen';
/** The newest entry this device has shown, so the menu marks only what is new. */
export const readSeen = (): string => { try { return localStorage.getItem(SEEN) || ''; } catch { return ''; } };
const itemCount = (entry: NewsEntry) => entry.groups.reduce((n, g) => n + g.items.length, 0);
/** What was seen: the newest day and how many items it had then (a day can get more items later). */
export const newsStamp = () => `${NEWS[0].id}#${itemCount(NEWS[0])}`;
export function markNewsSeen() {
  try { localStorage.setItem(SEEN, newsStamp()); } catch { /* per-device only */ }
  window.dispatchEvent(new Event('studio-news-seen'));
}
/** Days newer than the one last seen, and that day again if it has got new items (everything on a first visit). */
export function unseenNews(seen: string): NewsEntry[] {
  if (!seen) return NEWS;
  const [day, count] = [seen.slice(0, 10), Number(seen.split('#')[1]) || 0];
  return NEWS.filter(entry => entry.id > day || (entry.id === day && itemCount(entry) > count));
}
