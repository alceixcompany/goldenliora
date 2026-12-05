import React from 'react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { FiArrowRight, FiCheck } from 'react-icons/fi';
import PageHero from '@/components/PageHero';

const servicesData = {
  'diod-buz-lazer': {
    title: 'Diod Buz Lazer',
    description: 'Konforlu ve düzenli takip edilen lazer epilasyon uygulaması.',
    items: ['Diod Buz Lazer'],
  },
  'bolgesel-inceleme': {
    title: 'Bölgesel İnceleme',
    description: 'Vücut formunu destekleyen hedef odaklı bakım uygulamaları.',
    items: ['G5', 'Gıdık Tedavisi', 'Popo Kaldırma', 'Selülit'],
  },
  'protez-tirnak': {
    title: 'Protez Tırnak',
    description: 'Bakımlı eller için estetik ve dayanıklı tırnak uygulamaları.',
    items: ['Jel Tırnak', 'Protez Tırnak', 'Kalıcı Oje', 'Jel Destek', 'Jel Çıkarma'],
  },
  'sac': {
    title: 'Saç',
    description: 'Günlük bakımınızı tamamlayan saç ve yüz çevresi uygulamaları.',
    items: ['Dip Boya', 'Düz Boya', 'Kaş - Bıyık Alımı', 'Kesim'],
  },
  'cilt-bakimi': {
    title: 'Cilt Bakımı',
    description: 'Cilt ihtiyacına göre arındırıcı, yenileyici ve nem odaklı bakımlar.',
    items: ['Klasik Cilt Bakım', 'Medikal Cilt Bakım', 'Hydrafacial', 'Mezoterapi'],
  },
  'ipek-kirpik': {
    title: 'İpek Kirpik',
    description: 'Bakışları belirginleştiren kirpik ve kaş uygulamaları.',
    items: ['Kirpik Lifting', 'Kaş Laminasyon', 'Klasik İpek Kirpik', 'Orta Volum İpek Kirpik', 'Mega Volum İpek Kirpik'],
  },
  'el-ayak-bakimi': {
    title: 'El - Ayak Bakımı',
    description: 'El ve ayak bakımında temiz, konforlu ve bakımlı bir görünüm.',
    items: ['Manikür', 'Pedikür', 'El - Ayak Spa'],
  },
  'kalici-makyaj': {
    title: 'Kalıcı Makyaj',
    description: 'Yüz hatlarını doğal biçimde belirginleştiren kalıcı makyaj uygulamaları.',
    items: ['Kalıcı Kaş', 'Kıl Tekniği', 'Dudak Kontür', 'Dudak Renklendirme', 'Eyeliner', 'Dipliner'],
  },
} as const;

interface ServiceDetailPageProps {
  params: Promise<{
    slug: string;
  }>;
}

// SEO: her hizmet sayfasına kendi başlığı, açıklaması ve canonical adresi (önceden /hizmetlerimiz'e işaret ediyordu) (ALCEIX)
export async function generateMetadata({ params }: ServiceDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = servicesData[slug as keyof typeof servicesData];
  if (!service) return {};
  const path = '/hizmetlerimiz/' + slug;
  const title = service.title + ' Eyüpsultan | Golden Liora';
  const description = service.description + " Golden Liora, Yeşilpınar Mah. Girne Cad. No:18 Eyüpsultan'da randevuyla hizmet verir.";
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: 'website',
      title,
      description,
      url: 'https://goldenliora.com' + path,
      siteName: 'Golden Liora',
      locale: 'tr_TR',
      images: [{ url: '/banner/golden-liora-hizmetlerimiz-hero.png' }],
    },
  };
}

export default async function ServiceDetailPage({ params }: ServiceDetailPageProps) {
  const { slug } = await params;
  const service = servicesData[slug as keyof typeof servicesData];

  if (!service) {
    notFound();
  }

  // SEO: Service + BreadcrumbList şeması (yalnız sitede yazan bilgilerle, görünmez) (ALCEIX)
  const serviceUrl = 'https://goldenliora.com/hizmetlerimiz/' + slug;
  const serviceJsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'Service',
      name: service.title,
      serviceType: service.title,
      description: service.description,
      url: serviceUrl,
      areaServed: { '@type': 'Place', name: 'Eyüpsultan, İstanbul' },
      provider: {
        '@type': 'BeautySalon',
        name: 'Golden Liora',
        url: 'https://goldenliora.com',
        telephone: '+905019472856',
        address: {
          '@type': 'PostalAddress',
          streetAddress: 'Yeşilpınar Mah. Girne Cad. No:18',
          addressLocality: 'Eyüpsultan',
          addressRegion: 'İstanbul',
          addressCountry: 'TR',
        },
      },
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: service.title,
        itemListElement: service.items.map((item) => ({
          '@type': 'Offer',
          itemOffered: { '@type': 'Service', name: item },
        })),
      },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Ana Sayfa', item: 'https://goldenliora.com' },
        { '@type': 'ListItem', position: 2, name: 'Hizmetlerimiz', item: 'https://goldenliora.com/hizmetlerimiz' },
        { '@type': 'ListItem', position: 3, name: service.title, item: serviceUrl },
      ],
    },
  ];

  return (
    <div className="page-flow min-h-screen bg-[var(--lale-emerald-deep)]">
      <PageHero
        eyebrow="Golden Liora"
        title={<>{service.title}</>}
        description={service.description}
        image="/banner/golden-liora-hizmetlerimiz-hero.png"
        imageAlt={`${service.title} hizmeti`}
        align="center"
        heightClassName="min-h-[420px] py-24 sm:min-h-[500px] sm:py-28"
      />

      <section className="lale-dark-section py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-12">
          <div className="grid gap-12 lg:grid-cols-[0.78fr_1.22fr] lg:items-start">
            <div>
              <div className="mb-7 h-px w-28 bg-[linear-gradient(90deg,var(--lale-gold),transparent)]" />
              <h2 className="font-serif text-3xl leading-tight text-[var(--dream-dark)] sm:text-4xl">
                Hizmet kapsamında sunulan uygulamalar
              </h2>
              <p className="mt-5 text-base leading-8 text-[var(--dream-text)]">
                Randevu öncesinde ihtiyacınızı netleştiriyor, size uygun bakım akışını
                birlikte planlıyoruz.
              </p>
              <Link href="/iletisim" className="lale-gold-button mt-8 gap-3">
                Randevu Oluştur
                <FiArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              {service.items.map((item) => (
                <div
                  key={item}
                  className="rounded-lg border border-[rgba(199,155,67,0.18)] bg-white/[0.62] p-5 shadow-[0_16px_40px_rgba(31,24,18,0.08)]"
                >
                  <div className="flex items-center gap-3">
                    <FiCheck className="h-5 w-5 shrink-0 text-[var(--lale-gold)]" />
                    <h3 className="text-base font-semibold text-[var(--dream-dark)]">{item}</h3>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd).replace(/</g, '\\u003c') }}
      />
    </div>
  );
}

export function generateStaticParams() {
  return Object.keys(servicesData).map((slug) => ({
    slug,
  }));
}
