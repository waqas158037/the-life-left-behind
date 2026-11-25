import { book } from "@/config/book";
import { site } from "@/config/site";

/** JSON-LD for the book and its three digital editions. */
export function StructuredData() {
  const offer = {
    "@type": "Offer",
    price: book.price.amount.toString(),
    priceCurrency: book.price.currency,
    availability: "https://schema.org/InStock",
    url: `${site.url}/#editions`,
  };
  const data = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${site.url}/#website`,
        url: site.url,
        name: site.brandName,
        inLanguage: ["en", "hi", "ur"],
      },
      {
        "@type": "Book",
        "@id": `${site.url}/#book`,
        name: book.titleCase,
        alternateName: book.title,
        description: site.seo.description,
        genre: ["Literary fiction", "Coming-of-age"],
        image: `${site.url}${book.cover.src.replace(".webp", ".jpg")}`,
        url: site.url,
        workExample: [
          { "@type": "Book", bookFormat: "https://schema.org/EBook", inLanguage: "en", name: `${book.titleCase} (English)`, offers: offer },
          { "@type": "Book", bookFormat: "https://schema.org/EBook", inLanguage: "hi", name: `${book.titleCase} (Hindi)`, offers: offer },
          { "@type": "Book", bookFormat: "https://schema.org/EBook", inLanguage: "ur", name: `${book.titleCase} (Urdu)`, offers: offer },
        ],
      },
    ],
  };
  return (
    <script
      type="application/ld+json"
      // eslint-disable-next-line react/no-danger
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
