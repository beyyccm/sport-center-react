# Sport Center - React (Reactive Ödev)

Bu proje, **Sport Center** çalışmasının React ile yeniden yazılmış halidir.

## Ödev İsterleri
- Her section ayrı bir component olarak ele alındı
- Her section component'in içerisinde **en az 3** alt component kullanıldı
- Sayfa işlevselliği korundu:
  - Sticky Navbar (scroll ile sınıf değişimi)
  - Our Classes tab sistemi (useState)
  - BMI Calculator (hesap + ok konumu)
  - Anchor linkler (Home/Classes/Trainer/Review/Contact)

## Kurulum & Çalıştırma
```bash
npm install
npm run dev
```

## Build
```bash
npm run build
npm run preview
```

## Component Yapısı (Özet)
- HeaderSection: Logo, NavLinks, JoinButton
- HeroSection: HeroText, HeroButtons, HeroStats
- ClassesSection: SectionTitle, ClassTabs, ClassContent (+ ScheduleList)
- BmiSection: BmiIntro, BmiForm, BmiResult
- TrainersSection: SectionTitle, TrainerGrid, TrainerCard
- ProductsSection: SectionTitle, ProductGrid, ProductCard
- ReviewsSection: SectionTitle, ReviewList, ReviewCard
- ContactSection: SectionTitle, ContactInfo, ContactForm
- FooterSection: FooterLinks, HelpLinks, FooterSection

## GitHub Pages Deploy (Vite)
1) Repo adı örn: `sport-center-react`
2) `vite.config.js` içinde base ayarla:
```js
export default defineConfig({
  plugins: [react()],
  base: "/sport-center-react/"
});
```
3) Build al: `npm run build`
4) Pages publish: `dist`

> Not: İstersen Netlify ile de deploy edebilirsin (build: `npm run build`, publish: `dist`).
