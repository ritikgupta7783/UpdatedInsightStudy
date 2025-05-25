import React from "react";

export default function PrivacyPolicy() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-white to-sky-50 text-gray-800 py-12 px-6 md:px-20 lg:px-40">
      <div className="max-w-4xl mx-auto bg-white shadow-xl rounded-2xl p-10">
        <h1 className="text-5xl font-extrabold text-center text-sky-700 mb-6">Privacy Policy</h1>

        <p className="text-sm text-gray-500 mb-8 text-center">
          Effective Date: <span className="font-medium">[Insert Date]</span> • Last Updated: <span className="font-medium">[Insert Date]</span>
        </p>

        <section className="mt-6">
          <h2 className="text-2xl font-bold text-sky-600 mb-2">1. Information We Collect</h2>
          <p className="text-base leading-relaxed">
            We only collect the <strong>email address</strong> you provide when signing up or logging into our platform.
          </p>
        </section>

        <section className="mt-8">
          <h2 className="text-2xl font-bold text-sky-600 mb-2">2. How We Use Your Information</h2>
          <p className="text-base leading-relaxed">
            We use your email solely for:
          </p>
          <ul className="list-disc list-inside ml-5 mt-2 text-base text-gray-700">
            <li>Account creation and secure login</li>
            <li>Important communication related to your account (e.g., password recovery, platform updates)</li>
          </ul>
          <p className="mt-2">
            We do <strong>not</strong> use your email for marketing or share it with third parties.
          </p>
        </section>

        <section className="mt-8">
          <h2 className="text-2xl font-bold text-sky-600 mb-2">3. Password Security</h2>
          <p className="text-base leading-relaxed">
            Your password is <strong>encrypted using industry-standard hashing techniques</strong>. We do not store plain-text passwords, and <strong>even our team cannot access your actual password</strong>.
          </p>
        </section>

        <section className="mt-8">
          <h2 className="text-2xl font-bold text-sky-600 mb-2">4. No Additional Data Collection</h2>
          <p className="text-base leading-relaxed">
            We do not collect any other personal information like name, phone number, or academic details.
          </p>
        </section>

        <section className="mt-8">
          <h2 className="text-2xl font-bold text-sky-600 mb-2">5. Cookies and Tracking</h2>
          <p className="text-base leading-relaxed">
            We do <strong>not</strong> use cookies to track your activity for marketing purposes. Only essential cookies may be used for session management.
          </p>
        </section>

        <section className="mt-8">
          <h2 className="text-2xl font-bold text-sky-600 mb-2">6. Data Sharing</h2>
          <p className="text-base leading-relaxed">
            We do <strong>not</strong> sell, rent, or share your information with third-party companies.
          </p>
        </section>

        <section className="mt-8">
          <h2 className="text-2xl font-bold text-sky-600 mb-2">7. Children's Privacy</h2>
          <p className="text-base leading-relaxed">
            If you are under the age of 13, please use this site with the guidance and permission of a parent or guardian.
          </p>
        </section>

        <section className="mt-8">
          <h2 className="text-2xl font-bold text-sky-600 mb-2">8. Contact Us</h2>
          <p className="text-base leading-relaxed">
            If you have any questions or concerns regarding your privacy, feel free to contact us at:
          </p>
          <p className="mt-1 font-semibold text-sky-700" >
            📧 [insightstudy.in.info@gmail.com]
          </p>
        </section>
      </div>
    </div>
  );
}
