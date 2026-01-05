import React from 'react';

const PrivacyPolicy = () => {
    return (
        <div className="bg-white text-gray-800 px-6 py-12 max-w-4xl mx-auto">
            <h1 className="text-4xl font-bold mb-6 text-center">Privacy Policy</h1>

            <p className="mb-6">
                At <strong>Belle Écorce</strong>, your privacy is of utmost importance to us. This Privacy Policy outlines how we collect, use, and safeguard your information when you visit our website or use our services.
            </p>

            <section className="mb-6">
                <h2 className="text-2xl font-semibold mb-2">1. Information We Collect</h2>
                <ul className="list-disc list-inside space-y-2">
                    <li>Personal Information: such as your name, email address, shipping address, and payment details.</li>
                    <li>Non-Personal Information: including browser type, device information, and site usage data.</li>
                </ul>
            </section>

            <section className="mb-6">
                <h2 className="text-2xl font-semibold mb-2">2. How We Use Your Information</h2>
                <p>
                    We use your information to process orders, provide customer support, improve our website and services, and send you promotional communications (only if you opt-in).
                </p>
            </section>

            <section className="mb-6">
                <h2 className="text-2xl font-semibold mb-2">3. Sharing Your Information</h2>
                <p>
                    We do not sell your personal information. We may share your data with trusted third-party providers to fulfill orders, process payments, or analyze website performance, all under strict confidentiality agreements.
                </p>
            </section>

            <section className="mb-6">
                <h2 className="text-2xl font-semibold mb-2">4. Your Rights</h2>
                <p>
                    You have the right to access, correct, or delete your personal data. If you wish to make a request, please contact us at privacy@belleecorce.com.
                </p>
            </section>

            <section className="mb-6">
                <h2 className="text-2xl font-semibold mb-2">5. Cookies</h2>
                <p>
                    We use cookies to enhance your browsing experience. You can choose to disable cookies in your browser settings, but this may affect site functionality.
                </p>
            </section>

            <section className="mb-6">
                <h2 className="text-2xl font-semibold mb-2">6. Data Security</h2>
                <p>
                    We implement industry-standard security measures to protect your personal data from unauthorized access, alteration, or disclosure.
                </p>
            </section>

            <section className="mb-6">
                <h2 className="text-2xl font-semibold mb-2">7. Policy Updates</h2>
                <p>
                    This Privacy Policy may be updated occasionally to reflect changes in our practices or legal requirements. We encourage you to review it periodically.
                </p>
            </section>

            <p className="mt-10 text-center text-sm text-gray-500">
                Last updated: April 22, 2025
            </p>
        </div>
    );
};

export default PrivacyPolicy;
