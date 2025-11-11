import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 to-purple-50 flex items-center justify-center p-4">
      <div className="max-w-md w-full bg-white rounded-lg shadow-lg p-8 text-center">
        <h1 className="text-3xl font-bold text-gray-800 mb-4">
          Beauty Center Booking System
        </h1>
        <p className="text-gray-600 mb-8">
          Select a beauty center to view services and book an appointment
        </p>
        <div className="space-y-4">
          <Link
            href="/center1"
            className="block w-full bg-pink-500 hover:bg-pink-600 text-white font-semibold py-3 px-6 rounded-lg transition-colors"
          >
            Visit Center 1
          </Link>
          <Link
            href="/center2"
            className="block w-full bg-purple-500 hover:bg-purple-600 text-white font-semibold py-3 px-6 rounded-lg transition-colors"
          >
            Visit Center 2
          </Link>
        </div>
      </div>
    </div>
  );
}

