"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { getCenter } from "@/lib/api";
import { Center } from "@/types";
import ServiceCard from "@/components/ServiceCard";
import LoadingSpinner from "@/components/LoadingSpinner";
import ErrorMessage from "@/components/ErrorMessage";

export default function CenterPage() {
  const params = useParams();
  const centerId = params.center as string;
  const [center, setCenter] = useState<Center | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchCenter() {
      try {
        setLoading(true);
        setError(null);
        const data = await getCenter(centerId);
        if (data) {
          setCenter(data);
        } else {
          setError("Center not found");
        }
      } catch (err) {
        setError("Failed to load center information");
      } finally {
        setLoading(false);
      }
    }

    fetchCenter();
  }, [centerId]);

  if (loading) {
    return <LoadingSpinner />;
  }

  if (error || !center) {
    return <ErrorMessage message={error || "Center not found"} />;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 to-purple-50">
      <div className="container mx-auto px-4 py-8 max-w-6xl">
        <div className="mb-4">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-gray-600 hover:text-gray-800 transition-colors"
          >
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M10 19l-7-7m0 0l7-7m-7 7h18"
              />
            </svg>
            Back to Home
          </Link>
        </div>
        <div className="bg-white rounded-lg shadow-lg p-8 mb-8">
          <div className="flex items-center gap-4 mb-4">
            {center.logo && (
              <span className="text-5xl">{center.logo}</span>
            )}
            <div>
              <h1 className="text-4xl font-bold text-gray-800">
                {center.name}
              </h1>
            </div>
          </div>
          <p className="text-gray-600 text-lg">{center.description}</p>
        </div>

        <div className="mb-6">
          <h2 className="text-3xl font-bold text-gray-800 mb-4">
            Our Services
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {center.services.map((service) => (
            <ServiceCard
              key={service.id}
              service={service}
              centerId={center.id}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

