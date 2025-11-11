"use client";

import { useState, useEffect } from "react";
import { Service } from "@/types";
import { createBooking } from "@/lib/api";
import BookingForm from "./BookingForm";
import BookingConfirmation from "./BookingConfirmation";
import { Booking } from "@/types";

interface BookingModalProps {
  service: Service;
  centerId: string;
  isOpen: boolean;
  onClose: () => void;
}

export default function BookingModal({
  service,
  centerId,
  isOpen,
  onClose,
}: BookingModalProps) {
  const [booking, setBooking] = useState<Booking | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (isOpen) {
      setBooking(null);
      setError(null);
    }
  }, [isOpen]);

  const handleSubmit = async (formData: {
    name: string;
    email: string;
    date: string;
    time: string;
  }) => {
    try {
      setIsSubmitting(true);
      setError(null);
      const newBooking = await createBooking(centerId, service.id, formData);
      setBooking(newBooking);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Failed to create booking"
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-lg shadow-xl max-w-md w-full max-h-[90vh] overflow-y-auto">
        <div className="p-6">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-2xl font-bold text-gray-800">
              {booking ? "Booking Confirmed" : "Book Appointment"}
            </h2>
            <button
              onClick={onClose}
              className="text-gray-500 hover:text-gray-700 text-2xl"
            >
              ×
            </button>
          </div>

          {booking ? (
            <BookingConfirmation booking={booking} service={service} />
          ) : (
            <>
              <div className="mb-4 p-4 bg-gray-50 rounded-lg">
                <h3 className="font-semibold text-gray-800 mb-1">
                  {service.name}
                </h3>
                <p className="text-sm text-gray-600">{service.description}</p>
              </div>
              {error && (
                <div className="mb-4 p-3 bg-red-100 border border-red-400 text-red-700 rounded">
                  {error}
                </div>
              )}
              <BookingForm
                onSubmit={handleSubmit}
                isSubmitting={isSubmitting}
              />
            </>
          )}
        </div>
      </div>
    </div>
  );
}

