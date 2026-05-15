"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactSplit from '@/components/sections/contact/ContactSplit';
import FaqSplitMedia from '@/components/sections/faq/FaqSplitMedia';
import FeatureHoverPattern from '@/components/sections/feature/featureHoverPattern/FeatureHoverPattern';
import FooterBaseReveal from '@/components/sections/footer/FooterBaseReveal';
import HeroSplit from '@/components/sections/hero/HeroSplit';
import InlineImageSplitTextAbout from '@/components/sections/about/InlineImageSplitTextAbout';
import NavbarLayoutFloatingInline from '@/components/navbar/NavbarLayoutFloatingInline';
import SocialProofOne from '@/components/sections/socialProof/SocialProofOne';
import TestimonialCardOne from '@/components/sections/testimonial/TestimonialCardOne';
import { Award, BookOpen, Coffee, Leaf, Smile, Sparkles, Waves } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="elastic-effect"
        defaultTextAnimation="reveal-blur"
        borderRadius="pill"
        contentWidth="small"
        sizing="mediumLarge"
        background="none"
        cardStyle="gradient-bordered"
        primaryButtonStyle="gradient"
        secondaryButtonStyle="glass"
        headingFontWeight="bold"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarLayoutFloatingInline
      navItems={[
        {
          name: "Ana Sayfa",
          id: "hero",
        },
        {
          name: "Hakkında",
          id: "about",
        },
        {
          name: "İletişim",
          id: "contact",
        },
      ]}
      brandName="Lise"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroSplit
      background={{
        variant: "radial-gradient",
      }}
      title="Lise: Antalya'nın Kalbinde Bir Deneyim"
      description="Geleneksel lezzetlerin modern dokunuşlarla buluştuğu, Yeniköy'ün en seçkin mekânında unutulmaz anlar sizi bekliyor."
      imageSrc="http://img.b2bpic.net/free-photo/tired-woman-sitting-restaurant_1140-502.jpg"
      imageAlt="Lise Restoran dış görünümü"
      mediaAnimation="slide-up"
      buttons={[
        {
          text: "Rezervasyon Yap",
          href: "#contact",
        },
      ]}
      avatars={[
        {
          src: "http://img.b2bpic.net/free-photo/couple-enjoying-coffee-shop_23-2148366675.jpg",
          alt: "Couple enjoying coffee in shop",
        },
        {
          src: "http://img.b2bpic.net/free-photo/rural-patio-with-furniture-vegetation_23-2150698418.jpg",
          alt: "Rural patio with furniture and vegetation",
        },
        {
          src: "http://img.b2bpic.net/free-photo/stylish-young-couple-sitting-patio-drinking-red-wine_23-2147891238.jpg",
          alt: "Stylish young couple sitting in patio drinking red wine",
        },
        {
          src: "http://img.b2bpic.net/free-photo/there-are-glasses-wine-water-table-with-white-cloth-are-ready-dining_613910-3428.jpg",
          alt: "There are glasses for wine and water on the table with white cloth are ready for dining.",
        },
        {
          src: "http://img.b2bpic.net/free-photo/interior-cafe-with-brick-walls_53876-32361.jpg",
          alt: "Interior of a cafe with brick walls",
        },
      ]}
      avatarText="10.000+ mutlu misafir"
      marqueeItems={[
        {
          type: "text-icon",
          text: "Taze Yerel Malzemeler",
          icon: Leaf,
        },
        {
          type: "text-icon",
          text: "Geleneksel Tarifler",
          icon: BookOpen,
        },
        {
          type: "text-icon",
          text: "Deniz Manzaralı",
          icon: Waves,
        },
        {
          type: "text-icon",
          text: "Uzman Şefler",
          icon: Award,
        },
        {
          type: "text-icon",
          text: "Şık Atmosfer",
          icon: Sparkles,
        },
      ]}
    />
  </div>

  <div id="about" data-section="about">
      <InlineImageSplitTextAbout
      useInvertedBackground={true}
      heading={[
        {
          type: "text",
          content: "Hikayemiz ve Misyonumuz",
        },
        {
          type: "image",
          src: "http://img.b2bpic.net/free-photo/abstract-blur-defocused-coffee-shop-cafe-restaurant_74190-6645.jpg",
          alt: "Restoran atmosferi",
        },
      ]}
    />
  </div>

  <div id="features" data-section="features">
      <FeatureHoverPattern
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      features={[
        {
          icon: Award,
          title: "Usta Şefler",
          description: "Deneyimli ekibimizle hazırlanan eşsiz lezzetler.",
        },
        {
          icon: Coffee,
          title: "Özel Kokteyller",
          description: "İmza karışımlarımızla akşamınızı güzelleştirin.",
        },
        {
          icon: Smile,
          title: "Sıcak Atmosfer",
          description: "Kendinizi evinizde hissedeceğiniz şık bir ortam.",
        },
      ]}
      title="Neden Biz?"
      description="Özenle seçilmiş malzemeler ve uzman şeflerin dokunuşlarıyla eşsiz bir deneyim."
    />
  </div>

  <div id="social-proof" data-section="social-proof">
      <SocialProofOne
      textboxLayout="default"
      useInvertedBackground={true}
      names={[
        "Gourmet Excellence",
        "Antalya Tourism Board",
        "Fine Dining Association",
        "Culinary Review Club",
        "Local Sustainable Partners",
      ]}
      title="İş Ortaklarımız ve Sertifikalar"
      description="Kalite ve misafir memnuniyetine verdiğimiz değerin tescilleri."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardOne
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="uniform-all-items-equal"
      useInvertedBackground={false}
      testimonials={[
        {
          id: "1",
          name: "Ayşe Yılmaz",
          role: "Mimar",
          company: "Antalya",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/internationals-people-standing-cafe-drinking-cocktails_1157-32440.jpg",
        },
        {
          id: "2",
          name: "Mehmet Can",
          role: "İş İnsanı",
          company: "Döşemealtı",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/happy-young-female-student-eating-fast-food-fast-food-cheat-meal_169016-67586.jpg",
        },
        {
          id: "3",
          name: "Elif Demir",
          role: "Turizmci",
          company: "İstanbul",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/low-angle-friends-shaking-hands_23-2148395404.jpg",
        },
        {
          id: "4",
          name: "Burak Şen",
          role: "Mühendis",
          company: "Antalya",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/medium-shot-transgender-wearing-shells-necklace_23-2149105401.jpg",
        },
        {
          id: "5",
          name: "Selin Gök",
          role: "Doktor",
          company: "Antalya",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/successful-young-man-stylish-hat-relaxing-alone-cozy-cafeteria-lunch-break-looking-with-happy-expression_273609-1935.jpg",
        },
      ]}
      title="Misafirlerimizden Övgüler"
      description="Lise'de yaşadıkları deneyimi bizimle paylaşan değerli misafirlerimiz."
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqSplitMedia
      textboxLayout="default"
      useInvertedBackground={true}
      faqs={[
        {
          id: "f1",
          title: "Rezervasyon gerekli mi?",
          content: "Özellikle hafta sonları rezervasyon yaptırmanızı öneririz.",
        },
        {
          id: "f2",
          title: "Çalışma saatleriniz nedir?",
          content: "Haftanın her günü 08:00'den gece yarısına kadar açığız.",
        },
        {
          id: "f3",
          title: "Park yeri mevcut mu?",
          content: "Evet, müşterilerimize özel geniş bir otoparkımız mevcuttur.",
        },
      ]}
      title="Sıkça Sorulan Sorular"
      description="Lise hakkında merak ettikleriniz."
      faqsAnimation="slide-up"
      imageSrc="http://img.b2bpic.net/free-photo/restaurant-private-room-with-table-14-persons-wooden-ceiling-brick-walls-fireplace_140725-8452.jpg"
      imageAlt="Restoran özel yemek alanı"
      mediaAnimation="slide-up"
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactSplit
      useInvertedBackground={false}
      background={{
        variant: "gradient-bars",
      }}
      tag="İletişim"
      title="Bize Ulaşın"
      description="Rezervasyon veya özel günleriniz için bize her zaman ulaşabilirsiniz."
      imageSrc="http://img.b2bpic.net/free-photo/aerial-view-beautiful-tropical-beach-sea-with-palm-other-tree-koh-samui-island_74190-1048.jpg"
      mediaAnimation="blur-reveal"
      mediaPosition="right"
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterBaseReveal
      logoText="Lise"
      columns={[
        {
          title: "Hızlı Erişim",
          items: [
            {
              label: "Ana Sayfa",
              href: "#hero",
            },
            {
              label: "Hakkımızda",
              href: "#about",
            },
          ],
        },
        {
          title: "İletişim",
          items: [
            {
              label: "(0242) 421 35 82",
              href: "tel:02424213582",
            },
            {
              label: "Antalya, Türkiye",
              href: "#",
            },
          ],
        },
      ]}
      copyrightText="© 2024 Lise Restoran. Tüm hakları saklıdır."
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
