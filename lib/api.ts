import { Center, Service, Booking, BookingFormData } from "@/types";

const DELAY_MS = 1500;

const centersData: Record<string, Center> = {
  center1: {
    id: "center1",
    name: "Glamour Beauty Salon",
    description: "Your premier destination for beauty and wellness. We offer a wide range of services to help you look and feel your best.",
    logo: "✨",
    services: [
      {
        id: "service1",
        name: "Haircut & Styling",
        duration: 60,
        price: 75,
        description: "Professional haircut with styling and finishing touches.",
      },
      {
        id: "service2",
        name: "Hair Coloring",
        duration: 120,
        price: 150,
        description: "Full hair coloring service with premium products.",
      },
      {
        id: "service3",
        name: "Manicure & Pedicure",
        duration: 90,
        price: 85,
        description: "Complete nail care with polish application.",
      },
      {
        id: "service4",
        name: "Facial Treatment",
        duration: 75,
        price: 120,
        description: "Deep cleansing facial with moisturizing mask.",
      },
      {
        id: "service5",
        name: "Eyebrow Shaping",
        duration: 30,
        price: 45,
        description: "Professional eyebrow shaping and tinting.",
      },
    ],
  },
  center2: {
    id: "center2",
    name: "Serenity Spa & Wellness",
    description: "Experience tranquility and rejuvenation at our luxury spa. We specialize in holistic beauty treatments.",
    logo: "🌸",
    services: [
      {
        id: "service6",
        name: "Full Body Massage",
        duration: 90,
        price: 130,
        description: "Relaxing full body massage with aromatherapy oils.",
      },
      {
        id: "service7",
        name: "Hot Stone Therapy",
        duration: 75,
        price: 140,
        description: "Therapeutic hot stone massage for deep relaxation.",
      },
      {
        id: "service8",
        name: "Facial Rejuvenation",
        duration: 60,
        price: 110,
        description: "Anti-aging facial treatment with collagen boost.",
      },
      {
        id: "service9",
        name: "Body Scrub & Wrap",
        duration: 90,
        price: 125,
        description: "Exfoliating body scrub followed by hydrating wrap.",
      },
      {
        id: "service10",
        name: "Hair Treatment",
        duration: 45,
        price: 95,
        description: "Deep conditioning hair treatment for damaged hair.",
      },
    ],
  },
};

function delay(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function getStoredBookings(): Booking[] {
  if (typeof window === "undefined") return [];
  const stored = localStorage.getItem("bookings");
  return stored ? JSON.parse(stored) : [];
}

function saveBooking(booking: Booking): void {
  if (typeof window === "undefined") return;
  const bookings = getStoredBookings();
  bookings.push(booking);
  localStorage.setItem("bookings", JSON.stringify(bookings));
}

export async function getCenter(centerId: string): Promise<Center | null> {
  await delay(DELAY_MS);
  return centersData[centerId] || null;
}

export async function getService(
  centerId: string,
  serviceId: string
): Promise<Service | null> {
  await delay(DELAY_MS);
  const center = centersData[centerId];
  if (!center) return null;
  return center.services.find((s) => s.id === serviceId) || null;
}

export async function createBooking(
  centerId: string,
  serviceId: string,
  formData: BookingFormData
): Promise<Booking> {
  await delay(DELAY_MS);

  const center = centersData[centerId];
  if (!center) {
    throw new Error("Center not found");
  }

  const service = center.services.find((s) => s.id === serviceId);
  if (!service) {
    throw new Error("Service not found");
  }

  const booking: Booking = {
    id: `booking-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
    centerId,
    serviceId,
    serviceName: service.name,
    clientName: formData.name,
    clientEmail: formData.email,
    date: formData.date,
    time: formData.time,
    createdAt: new Date().toISOString(),
  };

  saveBooking(booking);
  return booking;
}

