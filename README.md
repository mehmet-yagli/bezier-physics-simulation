# 🕸️ İnteraktif Bézier Eğrisi ve Fizik Simülasyonu

![JavaScript](https://img.shields.io/badge/Language-JavaScript-yellow?style=for-the-badge&logo=javascript)
![Canvas API](https://img.shields.io/badge/Tech-HTML5%20Canvas-orange?style=for-the-badge)
![Math](https://img.shields.io/badge/Topic-Cubic%20Bézier-blue?style=for-the-badge)
![Physics](https://img.shields.io/badge/Simulation-Kinematics-red?style=for-the-badge)

> **Canlı Demo:** 🌍 [Simülasyonu Denemek İçin Tıklayın](https://mehmet-yagli.github.io/bezier-physics-simulation/)

Bu proje, bilgisayar grafiklerinde sıkça kullanılan **Kübik Bézier Eğrilerini**, kinematik fizik kuralları (yerçekimi, rüzgar kuvveti, sürtünme) ile birleştiren interaktif bir simülasyon motorudur.

Kullanıcılar kontrol noktalarını sürükleyerek eğriyi manipüle edebilir ve çevresel kuvvetlerin animasyon üzerindeki etkisini gerçek zamanlı gözlemleyebilir.

---

## 📐 Matematiksel Model

Eğri, 4 kontrol noktası ($P_0, P_1, P_2, P_3$) kullanılarak **Bernstein Polinomları** tabanlı Kübik Bézier formülü ile oluşturulur:

$$B(t) = (1-t)^3 P_0 + 3(1-t)^2 t P_1 + 3(1-t) t^2 P_2 + t^3 P_3$$

Burada $0 \le t \le 1$ parametresidir. Simülasyonda $t$ değeri, uygulanan fiziksel kuvvetlere göre dinamik olarak değiştirilir.

---

## 🍎 Fizik Motoru ve Kuvvetler

Animasyon hızı ve yönü, statik bir döngü yerine fiziksel vektörlerin bileşkesiyle hesaplanır:

1.  **Rüzgar (Wind):** Belirlenen açı ve şiddetle $t$ parametresine etki eden vektörel kuvvet.
2.  **Yerçekimi (Gravity):** Dikey eksende uygulanan sabit ivme.
3.  **Sürtünme (Friction):** Sistemin enerjisini sönümleyen karşıt kuvvet.

$$t_{new} = t_{old} + (\Delta_{base} + F_{wind} + F_{gravity}) \cdot (1 - \mu_{friction})$$

---

## 🎮 Özellikler

* **Drag & Drop:** Eğrinin kontrol noktalarını ($P_0, P_1, P_2, P_3$) fare ile tutup sürükleyebilme.
* **Vector Visualization:** Rüzgar ve yerçekimi kuvvetlerinin vektörel çizimi.
* **Real-time Controls:**
    * Rüzgar Hızı ve Yönü
    * Yerçekimi İvmesi
    * Sürtünme Katsayısı
* **Arc Length:** Eğri üzerindeki toplam kat edilen mesafenin hesaplanması.

---

## 🛠️ Kurulum

Bu proje herhangi bir kütüphane bağımlılığı gerektirmez. Saf JavaScript (Vanilla JS) ile yazılmıştır.

1.  Repoyu klonlayın.
2.  `index.html` dosyasını tarayıcınızda açın.

---

## 👨‍💻 Geliştirici Notu
Bu çalışma, bilgisayar grafikleri (Computer Graphics) ve fizik tabanlı animasyon (Physics-based Animation) prensiplerini anlamak amacıyla geliştirilmiştir.