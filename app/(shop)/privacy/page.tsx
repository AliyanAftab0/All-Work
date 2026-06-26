export default function PrivacyPage() {
  return (
    <div className="container mx-auto px-6 py-32 max-w-4xl mt-28">
      <h1 className="text-4xl font-bold uppercase tracking-tight mb-12">
        Privacy Policy
      </h1>
      <div className="prose prose-neutral max-w-none text-neutral-600">
        <p className="mb-8">
          At Almeera Collection, we respect your privacy and are committed to
          protecting your personal data.
        </p>

        <h3 className="text-black font-bold uppercase text-sm tracking-wider mb-4 mt-8">
          1. Information We Collect
        </h3>
        <p className="mb-4">
          To process your bespoke orders, we collect personal identification
          information (Name, email address, phone number, shipping address) and
          specific body measurements.
        </p>

        <h3 className="text-black font-bold uppercase text-sm tracking-wider mb-4 mt-8">
          2. How We Use Your Data
        </h3>
        <ul className="list-disc pl-5 mb-4 space-y-2">
          <li>To process and deliver your stitching orders.</li>
          <li>To communicate with you regarding fittings or design queries.</li>
          <li>To improve our atelier services and customer experience.</li>
        </ul>

        <h3 className="text-black font-bold uppercase text-sm tracking-wider mb-4 mt-8">
          3. Data Security
        </h3>
        <p className="mb-4">
          We implement appropriate data collection, storage, and processing
          practices to protect against unauthorized access. Your reference
          photos and measurements are treated with strict confidentiality.
        </p>

        <h3 className="text-black font-bold uppercase text-sm tracking-wider mb-4 mt-8">
          4. Contact Us
        </h3>
        <p className="mb-4">
          If you have any questions about our privacy policy, please contact us
          via our Contact page.
        </p>
      </div>
    </div>
  );
}
