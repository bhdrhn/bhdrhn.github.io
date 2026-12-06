# Bahadır Han Gerez – profil sitesi

Tek sayfalık, iki dilli (TR/EN) kişisel profil sitesi. GitHub Pages'te `https://bhdrhn.github.io` adresinde yayınlanır (GitHub kullanıcı adı: `bhdrhn`, depo adı: `bhdrhn.github.io`).

## Dosyalar

| Dosya | İçerik |
|---|---|
| `index.html` | Sayfa iskeleti |
| `js/data.js` | **Tüm içerik burada**: iletişim bilgileri, hakkımda, projeler, uzmanlık, deneyim, eğitim |
| `js/app.js` | İçeriği sayfaya yerleştiren kod (dil, tema, filtre, proje pencereleri) |
| `css/style.css` | Görünüm (açık/koyu tema) |
| `assets/photo.jpg` | Profil fotoğrafı (yoksa "BHG" baş harfleri görünür) |
| `assets/cv/` | İndirilecek CV PDF'leri (`Bahadir_Han_Gerez_CV_TR.pdf`, `..._EN.pdf`) |

## Bilgi eklemek

- Yeni proje: `js/data.js` içinde `projects` listesine bir blok ekle (en yeni en üstte).
- Yeni bağlantı (web sitesi, GitHub vb.): `profile.links` listesine bir satır ekle.
- E-posta: `profile.email` alanını doldur; boşsa e-posta düğmesi görünmez.

## Yerelde görüntülemek

```powershell
python -m http.server 8765
```

Ardından tarayıcıda http://localhost:8765 adresini aç.
