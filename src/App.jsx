//.......PART1..............
// import React from "react";
// import { Helmet } from "react-helmet";

// export default function HomePage() {
//   return (
//     <div className="min-h-screen bg-gray-50 text-gray-900">
//       {/* ✅ SEO Meta Tags */}
//       <Helmet>
//         <title>
//           Kigali Fresh Grill | Best Local Restaurant in Kigali – Authentic
//           African Cuisine
//         </title>
//         <meta
//           name="description"
//           content="Enjoy fresh African dishes at Kigali Fresh Grill. Family-friendly restaurant in Kigali city center. Call now or book your table online!"
//         />
//         <meta
//           name="keywords"
//           content="restaurant in Kigali, best restaurant in Rwanda, African food Kigali, Kigali grill, family restaurant Kigali"
//         />
//         <meta property="og:title" content="Kigali Fresh Grill | Best Local Restaurant in Kigali" />
//         <meta
//           property="og:description"
//           content="Enjoy delicious African dishes in the heart of Kigali. Family-friendly restaurant with fresh meals daily."
//         />
//         <meta property="og:image" content="/images/restaurant-front.jpg" />
//         <meta property="og:type" content="website" />
//       </Helmet>

//       {/* ✅ Header */}
//       <header className="bg-red-600 text-white py-10 text-center">
//         <h1 className="text-4xl font-bold">
//           Welcome to Kigali Fresh Grill – The Best Local Restaurant in Kigali
//         </h1>
//         <p className="mt-4 text-lg">
//           Authentic African cuisine made with fresh, local ingredients.
//         </p>
//       </header>

//       {/* ✅ About Section */}
//       <section className="max-w-5xl mx-auto px-6 py-12">
//         <h2 className="text-2xl font-semibold mb-4">
//           Delicious African Dishes, Made Fresh Every Day
//         </h2>
//         <p className="mb-6">
//           At <strong>Kigali Fresh Grill</strong>, we prepare{" "}
//           <em>grilled fish, nyama choma, vegetarian meals</em>, and other
//           traditional Rwandan dishes. Whether you are a local or a visitor, we’re
//           proud to be recognized as one of the{" "}
//           <strong>best restaurants in Kigali</strong>.
//         </p>
//         <img
//           src="/images/grilled-fish.jpg"
//           alt="Grilled fish served at Kigali Fresh Grill restaurant"
//           className="rounded-2xl shadow-lg w-full max-w-lg"
//         />
//       </section>

//       {/* ✅ Why Choose Us */}
//       <section className="bg-gray-100 py-12">
//         <div className="max-w-5xl mx-auto px-6">
//           <h2 className="text-2xl font-semibold mb-6">
//             Why Choose Kigali Fresh Grill?
//           </h2>
//           <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-lg">
//             <li>✅ Central location in Kigali City</li>
//             <li>✅ Fresh, locally sourced ingredients</li>
//             <li>✅ Family-friendly dining experience</li>
//             <li>✅ Affordable prices</li>
//             <li>✅ Online reservations available</li>
//           </ul>
//         </div>
//       </section>

//       {/* ✅ Call to Action */}
//       <section className="max-w-5xl mx-auto px-6 py-12 text-center">
//         <h2 className="text-2xl font-semibold mb-4">Visit Us Today!</h2>
//         <p className="mb-4">
//           📍 Address: KN 123 Street, Kigali, Rwanda <br />
//           📞 Phone: +250 123 456 789 <br />
//           🕒 Open: 10 AM – 10 PM Daily
//         </p>
//         <a
//           href="/reservation"
//           className="bg-red-600 text-white px-6 py-3 rounded-2xl shadow-md hover:bg-red-700 transition"
//         >
//           Book a Table Online
//         </a>
//       </section>

//       {/* ✅ Blog Section (Internal Links) */}
//       <section className="bg-gray-100 py-12">
//         <div className="max-w-5xl mx-auto px-6">
//           <h2 className="text-2xl font-semibold mb-6">From Our Blog</h2>
//           <ul className="list-disc list-inside space-y-2">
//             <li>
//               <a
//                 href="/blog/top-traditional-foods-kigali"
//                 className="text-red-600 hover:underline"
//               >
//                 Top 5 Traditional Foods to Try in Kigali
//               </a>
//             </li>
//             <li>
//               <a
//                 href="/blog/family-restaurants-kigali"
//                 className="text-red-600 hover:underline"
//               >
//                 Best Family-Friendly Restaurants in Kigali
//               </a>
//             </li>
//           </ul>
//         </div>
//       </section>

//       {/* ✅ Footer */}
//       <footer className="bg-red-600 text-white text-center py-6">
//         <p>&copy; 2025 Kigali Fresh Grill. All Rights Reserved.</p>
//       </footer>
//     </div>
//   );
// }

//.........PART2..........

import React from "react";
import { Helmet } from "react-helmet";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gray-50 text-gray-900">
      {/* ✅ SEO Meta Tags */}
      <Helmet>
        <title>
          Kigali Fresh Grill | Best Local Restaurant in Kigali – Authentic
          African Cuisine
        </title>
        <meta
          name="description"
          content="Enjoy fresh African dishes at Kigali Fresh Grill. Family-friendly restaurant in Kigali city center. Call now or book your table online!"
        />
        <meta
          name="keywords"
          content="restaurant in Kigali, best restaurant in Rwanda, African food Kigali, Kigali grill, family restaurant Kigali"
        />
        <meta
          property="og:title"
          content="Kigali Fresh Grill | Best Local Restaurant in Kigali"
        />
        <meta
          property="og:description"
          content="Enjoy delicious African dishes in the heart of Kigali. Family-friendly restaurant with fresh meals daily."
        />
        <meta property="og:image" content="/images/restaurant-front.jpg" />
        <meta property="og:type" content="website" />

        {/* ✅ JSON-LD Schema Markup for Local Business */}
        <script type="application/ld+json">
          {`
            {
              "@context": "https://schema.org",
              "@type": "Restaurant",
              "name": "Kigali Fresh Grill",
              "image": "https://yourdomain.com/images/restaurant-front.jpg",
              "@id": "https://yourdomain.com",
              "url": "https://yourdomain.com",
              "telephone": "+250123456789",
              "priceRange": "$$",
              "address": {
                "@type": "PostalAddress",
                "streetAddress": "KN 123 Street",
                "addressLocality": "Kigali",
                "addressCountry": "RW"
              },
              "geo": {
                "@type": "GeoCoordinates",
                "latitude": -1.9441,
                "longitude": 30.0619
              },
              "openingHoursSpecification": [
                {
                  "@type": "OpeningHoursSpecification",
                  "dayOfWeek": [
                    "Monday",
                    "Tuesday",
                    "Wednesday",
                    "Thursday",
                    "Friday",
                    "Saturday",
                    "Sunday"
                  ],
                  "opens": "10:00",
                  "closes": "22:00"
                }
              ],
              "servesCuisine": ["African", "Grill", "Vegetarian"],
              "acceptsReservations": "True",
              "sameAs": [
                "https://www.facebook.com/KigaliFreshGrill",
                "https://www.instagram.com/KigaliFreshGrill"
              ]
            }
          `}
        </script>
      </Helmet>

      {/* ✅ Header */}
      <header className="bg-red-600 text-white py-10 text-center">
        <h1 className="text-4xl font-bold">
          Welcome to Kigali Fresh Grill – The Best Local Restaurant in Kigali
        </h1>
        <p className="mt-4 text-lg">
          Authentic African cuisine made with fresh, local ingredients.
        </p>
      </header>

      {/* ✅ About Section */}
      <section className="max-w-5xl mx-auto px-6 py-12">
        <h2 className="text-2xl font-semibold mb-4">
          Delicious African Dishes, Made Fresh Every Day
        </h2>
        <p className="mb-6">
          At <strong>Kigali Fresh Grill</strong>, we prepare{" "}
          <em>grilled fish, nyama choma, vegetarian meals</em>, and other
          traditional Rwandan dishes. Whether you are a local or a visitor, we’re
          proud to be recognized as one of the{" "}
          <strong>best restaurants in Kigali</strong>.
        </p>
        <img
          src="/fish.JPG"
          alt="Grilled fish served at Kigali Fresh Grill restaurant"
          className="rounded-2xl shadow-lg w-full max-w-lg h-60"
        />
      </section>

      {/* ✅ Why Choose Us */}
      <section className="bg-gray-100 py-12">
        <div className="max-w-5xl mx-auto px-6">
          <h2 className="text-2xl font-semibold mb-6">
            Why Choose Kigali Fresh Grill?
          </h2>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-lg">
            <li>✅ Central location in Kigali City</li>
            <li>✅ Fresh, locally sourced ingredients</li>
            <li>✅ Family-friendly dining experience</li>
            <li>✅ Affordable prices</li>
            <li>✅ Online reservations available</li>
          </ul>
        </div>
      </section>

      {/* ✅ Call to Action */}
      <section className="max-w-5xl mx-auto px-6 py-12 text-center">
        <h2 className="text-2xl font-semibold mb-4">Visit Us Today!</h2>
        <p className="mb-4">
          📍 Address: KN 123 Street, Kigali, Rwanda <br />
          📞 Phone: +250 123 456 789 <br />
          🕒 Open: 10 AM – 10 PM Daily
        </p>
        <a
          href="/reservation"
          className="bg-red-600 text-white px-6 py-3 rounded-2xl shadow-md hover:bg-red-700 transition"
        >
          Book a Table Online
        </a>
      </section>

      {/* ✅ Blog Section */}
      <section className="bg-gray-100 py-12">
        <div className="max-w-5xl mx-auto px-6">
          <h2 className="text-2xl font-semibold mb-6">From Our Blog</h2>
          <ul className="list-disc list-inside space-y-2">
            <li>
              <a
                href="/blog/top-traditional-foods-kigali"
                className="text-red-600 hover:underline"
              >
                Top 5 Traditional Foods to Try in Kigali
              </a>
            </li>
            <li>
              <a
                href="/blog/family-restaurants-kigali"
                className="text-red-600 hover:underline"
              >
                Best Family-Friendly Restaurants in Kigali
              </a>
            </li>
          </ul>
        </div>
      </section>

      {/* ✅ Footer */}
      <footer className="bg-red-600 text-white text-center py-6">
        <p>&copy; 2025 Kigali Fresh Grill. All Rights Reserved.</p>
      </footer>
    </div>
  );
}