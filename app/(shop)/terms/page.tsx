export default function TermsPage() {
  return (
    <div className="container mx-auto px-6 py-32 max-w-4xl mt-28">
      <h1 className="text-4xl font-bold uppercase tracking-tight mb-12">
        Terms & Conditions
      </h1>
      <div className="prose prose-neutral max-w-none text-neutral-600">
        <p className="mb-8">
          By placing an order with Almeera Collection, you agree to the
          following terms.
        </p>

        <h3 className="text-black font-bold uppercase text-sm tracking-wider mb-4 mt-8">
          1. Orders & Booking
        </h3>
        <p className="mb-4">
          All bespoke orders are subject to slot availability. We reserve the
          right to decline orders if our capacity is full.
        </p>

        <h3 className="text-black font-bold uppercase text-sm tracking-wider mb-4 mt-8">
          2. Measurements & Fittings
        </h3>
        <p className="mb-4">
          We are not responsible for fit issues if incorrect measurements are
          provided manually. We strongly recommend our Pickup Service for
          accurate sizing from a sample garment.
        </p>

        <h3 className="text-black font-bold uppercase text-sm tracking-wider mb-4 mt-8">
          3. Payments
        </h3>
        <p className="mb-4">
          We currently operate on a Cash on Delivery (COD) basis. Payment must
          be made in full upon delivery of the finished garment.
        </p>

        <h3 className="text-black font-bold uppercase text-sm tracking-wider mb-4 mt-8">
          4. Returns & Alterations
        </h3>
        <p className="mb-4">
          Due to the custom nature of our work, we do not accept returns.
          However, we offer free minor alterations within 7 days of delivery if
          the fault lies with our craftsmanship.
        </p>
      </div>
    </div>
  );
}
