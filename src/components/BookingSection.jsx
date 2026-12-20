import React, { useEffect, useState } from 'react';
import { Send, AlertCircle, ExternalLink } from 'lucide-react';
import { BUSINESS_INFO, FLEET_DATA } from '../data/business';

export default function BookingSection({ prefill = null }) {
  const [form, setForm] = useState({
    tripType: 'One Way',
    name: '',
    phone: '',
    pickup: '',
    destination: '',
    travelDate: '',
    returnDate: '',
    passengers: '2',
    vehiclePreference: 'Sedan',
    notes: '',
  });

  const [error, setError] = useState('');
  const [openedNotice, setOpenedNotice] = useState(false);

  useEffect(() => {
    if (!prefill) return;
    setForm((prev) => ({
      ...prev,
      destination: prefill.destination ?? prev.destination,
      vehiclePreference: prefill.vehiclePreference ?? prev.vehiclePreference,
      notes: prefill.notes ?? prev.notes,
    }));
  }, [prefill]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (error) setError('');
    if (openedNotice) setOpenedNotice(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (
      !form.name.trim() ||
      !form.phone.trim() ||
      !form.pickup.trim() ||
      !form.destination.trim() ||
      !form.travelDate
    ) {
      setError(
        'Please complete Customer Name, Phone Number, Pickup Location, Destination, and Travel Date.'
      );
      return;
    }

    const lines = [
      `Hello ${BUSINESS_INFO.brandName}, I would like to request a booking:`,
      `• Trip Type: ${form.tripType}`,
      `• Customer Name: ${form.name.trim()}`,
      `• Phone Number: ${form.phone.trim()}`,
      `• Pickup Location: ${form.pickup.trim()}`,
      `• Destination: ${form.destination.trim()}`,
      `• Travel Date: ${form.travelDate}`,
      form.tripType === 'Round Trip' && form.returnDate
        ? `• Return Date: ${form.returnDate}`
        : null,
      `• Number of Passengers: ${form.passengers}`,
      `• Vehicle Preference: ${form.vehiclePreference}`,
      form.notes.trim() ? `• Additional Requirements: ${form.notes.trim()}` : null,
    ].filter(Boolean);

    const url = `https://wa.me/${BUSINESS_INFO.whatsappNumber}?text=${encodeURIComponent(
      lines.join('\n')
    )}`;
    window.open(url, '_blank', 'noopener,noreferrer');
    setOpenedNotice(true);
  };

  return (
    <section
      id="booking"
      className="bg-[#F5F0E3] py-24 sm:py-32 text-[#17191C] border-t border-[#B69A68]/25"
    >
      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        <div className="text-center max-w-2xl mx-auto space-y-3 mb-12">
          <span className="inline-block rounded-full border border-[#B69A68]/50 bg-white px-4 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-[#173D59]">
            Journey Request
          </span>
          <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-[#173D59]">
            RESERVE YOUR NEXT JOURNEY.
          </h2>
          <p className="text-sm sm:text-base text-[#17191C]/75 leading-relaxed">
            Share your travel dates, destination, and vehicle preference. Submitting opens a
            prefilled WhatsApp request directly with our team.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          noValidate
          className="rounded-3xl border border-[#B69A68]/35 bg-white p-6 sm:p-10 shadow-[0_24px_60px_rgba(23,61,89,0.1)] space-y-6"
        >
          {/* Trip Type Selector: One Way / Round Trip */}
          <div>
            <span className="block text-xs font-bold uppercase tracking-wider text-[#173D59] mb-2">
              Trip Type *
            </span>
            <div className="inline-flex rounded-full border border-[#B69A68]/45 bg-[#F5F0E3]/60 p-1">
              {['One Way', 'Round Trip'].map((type) => (
                <button
                  key={type}
                  type="button"
                  onClick={() =>
                    setForm((prev) => ({
                      ...prev,
                      tripType: type,
                      returnDate: type === 'One Way' ? '' : prev.returnDate,
                    }))
                  }
                  className={`rounded-full px-5 py-2 text-xs sm:text-sm font-bold transition-all ${
                    form.tripType === type
                      ? 'bg-[#173D59] text-white shadow-sm'
                      : 'text-[#173D59]/80 hover:text-[#173D59]'
                  }`}
                >
                  {type}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label
                htmlFor="bk-name"
                className="block text-xs font-bold uppercase tracking-wider text-[#173D59] mb-2"
              >
                Customer Name *
              </label>
              <input
                id="bk-name"
                name="name"
                type="text"
                required
                value={form.name}
                onChange={handleChange}
                placeholder="Your full name"
                className="w-full rounded-xl border border-[#B69A68]/40 bg-[#F5F0E3]/45 px-4 py-3 text-sm text-[#17191C] placeholder:text-[#17191C]/40 focus:border-[#173D59] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#173D59]/15"
              />
            </div>

            <div>
              <label
                htmlFor="bk-phone"
                className="block text-xs font-bold uppercase tracking-wider text-[#173D59] mb-2"
              >
                Phone Number *
              </label>
              <input
                id="bk-phone"
                name="phone"
                type="tel"
                required
                value={form.phone}
                onChange={handleChange}
                placeholder="+91 98XXX XXXXX"
                className="w-full rounded-xl border border-[#B69A68]/40 bg-[#F5F0E3]/45 px-4 py-3 text-sm text-[#17191C] placeholder:text-[#17191C]/40 focus:border-[#173D59] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#173D59]/15"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label
                htmlFor="bk-pickup"
                className="block text-xs font-bold uppercase tracking-wider text-[#173D59] mb-2"
              >
                Pickup Location *
              </label>
              <input
                id="bk-pickup"
                name="pickup"
                type="text"
                required
                value={form.pickup}
                onChange={handleChange}
                placeholder="City, airport, or address"
                className="w-full rounded-xl border border-[#B69A68]/40 bg-[#F5F0E3]/45 px-4 py-3 text-sm text-[#17191C] placeholder:text-[#17191C]/40 focus:border-[#173D59] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#173D59]/15"
              />
            </div>

            <div>
              <label
                htmlFor="bk-destination"
                className="block text-xs font-bold uppercase tracking-wider text-[#173D59] mb-2"
              >
                Destination *
              </label>
              <input
                id="bk-destination"
                name="destination"
                type="text"
                required
                value={form.destination}
                onChange={handleChange}
                placeholder="e.g. Ooty, Munnar, Coorg"
                className="w-full rounded-xl border border-[#B69A68]/40 bg-[#F5F0E3]/45 px-4 py-3 text-sm text-[#17191C] placeholder:text-[#17191C]/40 focus:border-[#173D59] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#173D59]/15"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            <div>
              <label
                htmlFor="bk-travel-date"
                className="block text-xs font-bold uppercase tracking-wider text-[#173D59] mb-2"
              >
                Travel Date *
              </label>
              <input
                id="bk-travel-date"
                name="travelDate"
                type="date"
                required
                value={form.travelDate}
                onChange={handleChange}
                className="w-full rounded-xl border border-[#B69A68]/40 bg-[#F5F0E3]/45 px-4 py-3 text-sm text-[#17191C] focus:border-[#173D59] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#173D59]/15"
              />
            </div>

            <div>
              <label
                htmlFor="bk-return-date"
                className="block text-xs font-bold uppercase tracking-wider text-[#173D59] mb-2"
              >
                Return Date
              </label>
              <input
                id="bk-return-date"
                name="returnDate"
                type="date"
                value={form.returnDate}
                onChange={handleChange}
                className="w-full rounded-xl border border-[#B69A68]/40 bg-[#F5F0E3]/45 px-4 py-3 text-sm text-[#17191C] focus:border-[#173D59] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#173D59]/15"
              />
            </div>

            <div>
              <label
                htmlFor="bk-passengers"
                className="block text-xs font-bold uppercase tracking-wider text-[#173D59] mb-2"
              >
                Passengers
              </label>
              <input
                id="bk-passengers"
                name="passengers"
                type="number"
                min="1"
                max="30"
                value={form.passengers}
                onChange={handleChange}
                className="w-full rounded-xl border border-[#B69A68]/40 bg-[#F5F0E3]/45 px-4 py-3 text-sm text-[#17191C] focus:border-[#173D59] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#173D59]/15"
              />
            </div>

            <div>
              <label
                htmlFor="bk-vehicle"
                className="block text-xs font-bold uppercase tracking-wider text-[#173D59] mb-2"
              >
                Vehicle Preference
              </label>
              <select
                id="bk-vehicle"
                name="vehiclePreference"
                value={form.vehiclePreference}
                onChange={handleChange}
                className="w-full rounded-xl border border-[#B69A68]/40 bg-[#F5F0E3]/45 px-4 py-3 text-sm text-[#17191C] focus:border-[#173D59] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#173D59]/15"
              >
                {FLEET_DATA.map((item) => (
                  <option key={item.id} value={item.category}>
                    {item.category}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label
              htmlFor="bk-notes"
              className="block text-xs font-bold uppercase tracking-wider text-[#173D59] mb-2"
            >
              Additional Requirements
            </label>
            <textarea
              id="bk-notes"
              name="notes"
              rows="3"
              value={form.notes}
              onChange={handleChange}
              placeholder="Pickup time, sightseeing stops, luggage notes, or special requests"
              className="w-full rounded-xl border border-[#B69A68]/40 bg-[#F5F0E3]/45 px-4 py-3 text-sm text-[#17191C] placeholder:text-[#17191C]/40 focus:border-[#173D59] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#173D59]/15"
            />
          </div>

          {error && (
            <div className="flex items-center gap-2.5 rounded-xl border border-red-300 bg-red-50 px-4 py-3 text-xs sm:text-sm text-red-800">
              <AlertCircle className="h-4 w-4 shrink-0 text-red-600" />
              <span>{error}</span>
            </div>
          )}

          {openedNotice && (
            <div className="flex items-center gap-2.5 rounded-xl border border-[#B69A68] bg-[#F5F0E3] px-4 py-3 text-xs sm:text-sm text-[#173D59]">
              <ExternalLink className="h-4 w-4 shrink-0 text-[#B69A68]" />
              <span>
                Your booking request has been prepared in WhatsApp. Please send the message in
                WhatsApp to connect with our team.
              </span>
            </div>
          )}

          <div className="rounded-xl border border-[#B69A68]/35 bg-[#F5F0E3]/65 px-4 py-3 text-xs text-[#173D59] leading-relaxed">
            <strong>Transparent Fare Policy:</strong> Fares depend on total distance, vehicle
            category, and waiting time. <strong>After 200 km free toll charge</strong>; applicable
            parking fees and inter-state permit charges may be additional and are confirmed clearly
            before dispatch.
          </div>

          <button
            type="submit"
            className="w-full inline-flex items-center justify-center gap-2.5 rounded-full bg-[#B69A68] px-8 py-4 text-sm sm:text-base font-extrabold tracking-wide text-[#17191C] shadow-[0_12px_30px_rgba(182,154,104,0.35)] transition-all hover:bg-[#c8ae7d]"
          >
            <Send className="h-4 w-4 text-[#173D59]" />
            BOOK YOUR JOURNEY
          </button>
        </form>
      </div>
    </section>
  );
}
