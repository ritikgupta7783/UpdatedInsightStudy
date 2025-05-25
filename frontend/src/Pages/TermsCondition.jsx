import React from "react";

export default function TermsAndConditions() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-white to-sky-50 text-gray-800 py-12 px-6 md:px-20 lg:px-40">
      <div className="max-w-4xl mx-auto bg-white shadow-xl rounded-2xl p-10">
        <h1 className="text-5xl font-extrabold text-center text-sky-700 mb-6">Terms & Conditions</h1>

        <p className="text-sm text-gray-500 mb-8 text-center">
          Effective Date: <span className="font-medium">[Insert Date]</span> • Last Updated: <span className="font-medium">[Insert Date]</span>
        </p>

        <section className="mt-6">
          <h2 className="text-2xl font-bold text-sky-600 mb-2">1. Acceptance of Terms</h2>
          <p className="text-base leading-relaxed">
            By accessing or using Insight Study, you agree to comply with and be bound by these Terms and Conditions.
          </p>
        </section>

        <section className="mt-8">
          <h2 className="text-2xl font-bold text-sky-600 mb-2">2. Use of the Platform</h2>
          <p className="text-base leading-relaxed">
            You agree to use the platform for lawful purposes only and not to:
          </p>
          <ul className="list-disc list-inside ml-5 mt-2 text-base text-gray-700">
            <li>Violate any applicable laws</li>
            <li>Attempt to gain unauthorized access to the platform</li>
            <li>Engage in any activity that disrupts the website</li>
          </ul>
        </section>

        <section className="mt-8">
          <h2 className="text-2xl font-bold text-sky-600 mb-2">3. Intellectual Property</h2>
          <p className="text-base leading-relaxed">
            All content on Insight Study, including notes, videos, mock tests, and solutions, is the intellectual property of Insight Study. Unauthorized copying, distribution, or modification is strictly prohibited.
          </p>
        </section>

        <section className="mt-8">
          <h2 className="text-2xl font-bold text-sky-600 mb-2">4. User Content</h2>
          <p className="text-base leading-relaxed">
            Any content you provide (e.g., comments or feedback) may be used by Insight Study to improve the platform. You grant us a non-exclusive license to use such content.
          </p>
        </section>

        <section className="mt-8">
          <h2 className="text-2xl font-bold text-sky-600 mb-2">5. Limitation of Liability</h2>
          <p className="text-base leading-relaxed">
            While we strive for accuracy, Insight Study does not guarantee the completeness or reliability of any content. We are not liable for any loss resulting from the use of our platform.
          </p>
        </section>

        <section className="mt-8">
          <h2 className="text-2xl font-bold text-sky-600 mb-2">6. Modifications</h2>
          <p className="text-base leading-relaxed">
            We reserve the right to modify these Terms at any time. Updates will be posted on this page, and continued use of the platform constitutes acceptance of the changes.
          </p>
        </section>

        <section className="mt-8">
          <h2 className="text-2xl font-bold text-sky-600 mb-2">7. Termination</h2>
          <p className="text-base leading-relaxed">
            We may terminate or suspend your access to the platform if you violate these Terms and Conditions.
          </p>
        </section>

        <section className="mt-8 mb-20">
          <h2 className="text-2xl font-bold text-sky-600 mb-2">8. Contact Us</h2>
          <p className="text-base leading-relaxed">
            For questions regarding these Terms, contact us at:
          </p>
          <p className="mt-1 font-semibold text-sky-700">
          📧 [insightstudy.in.info@gmail.com]
          </p>
        </section>
      </div>
    </div>
  );
}
