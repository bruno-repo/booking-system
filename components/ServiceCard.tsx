"use client";

import { useState } from "react";
import { Service } from "@/types";
import BookingModal from "./BookingModal";

interface ServiceCardProps {
  service: Service;
  centerId: string;
}

export default function ServiceCard({ service, centerId }: ServiceCardProps) {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
    }).format(price);
  };

  const formatDuration = (minutes: number) => {
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    if (hours > 0 && mins > 0) {
      return `${hours}h ${mins}m`;
    } else if (hours > 0) {
      return `${hours}h`;
    }
    return `${mins}m`;
  };

  return (
    <>
      <div className="bg-white rounded-lg shadow-md hover:shadow-xl transition-shadow p-6 flex flex-col">
        <h3 className="text-xl font-bold text-gray-800 mb-2">
          {service.name}
        </h3>
        <p className="text-gray-600 mb-4 flex-grow">{service.description}</p>
        <div className="flex justify-between items-center mb-4">
          <div className="flex items-center gap-4">
            <span className="text-sm text-gray-500">
              ⏱️ {formatDuration(service.duration)}
            </span>
            <span className="text-lg font-semibold text-pink-600">
              {formatPrice(service.price)}
            </span>
          </div>
        </div>
        <button
          onClick={() => setIsModalOpen(true)}
          className="w-full bg-pink-500 hover:bg-pink-600 text-white font-semibold py-2 px-4 rounded-lg transition-colors"
        >
          Book Now
        </button>
      </div>

      {isModalOpen && (
        <BookingModal
          service={service}
          centerId={centerId}
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
        />
      )}
    </>
  );
}

