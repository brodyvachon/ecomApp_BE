import React from "react";

const FAQ = () => {
    const faqs = [
        {
            category: "Ordering & Shipping",
            questions: [
                {
                    q: "How can I place an order?",
                    a: "Simply browse our collections, add your favorite items to the cart, and follow the checkout process. It’s quick and secure.",
                },
                {
                    q: "Do you ship internationally?",
                    a: "You are currently viewing our website specifically for North America. All orders placed on this website can only be delivered to locations within North America. Shipping rates and delivery times vary based on location and will be calculated at checkout.",
                },
                {
                    q: "How long will my order take to arrive?",
                    a: "Orders are typically processed within 1–3 business days. Orders within the US usually arrive within 5–7 business days. Delivery to Canada may take 7–14 business days depending on shipping provider.",
                },
                {
                    q: "Can I change or cancel my order after it’s been placed?",
                    a: "Please contact us as soon as possible. While we can’t guarantee changes once an order is confirmed, we’ll do our best to accommodate your request.",
                },
            ],
        },
        {
            category: "Returns & Exchanges",
            questions: [
                {
                    q: "What is your return policy?",
                    a: "We currently do not accept returns, some exceptions apply. To attempt to initiate a return, contact our support team with your order details.",
                },
                {
                    q: "What if I receive a damaged or incorrect item?",
                    a: "We're so sorry! Please contact us immediately with photos and we’ll make it right.",
                },
            ],
        },
        {
            category: "Products & Ingredients",
            questions: [
                {
                    q: "Are your products cruelty-free?",
                    a: "Absolutely. Belle Écorce is committed to cruelty-free practices. None of our products are tested on animals.",
                },
                {
                    q: "Are your ingredients natural or organic?",
                    a: "Many of our ingredients are natural and sustainably sourced. You can find detailed ingredient lists on each product page.",
                },
                {
                    q: "Do you offer vegan products?",
                    a: "Yes! Majority of our products are Vegan free. Look for the “Vegan” label on product pages.",
                },
            ],
        },
        {
            category: "Account & Payments",
            questions: [
                {
                    q: "Do I need an account to place an order?",
                    a: "Yes! We feel creating an acccount before placing an order allows for the best customer experience. An account lets you track orders, save favorites, and get special offers.",
                },
                {
                    q: "What payment methods do you accept?",
                    a: "We accept all major credit cards, Klarna, Afterpay, and more.",
                },
                {
                    q: "Is my payment information secure?",
                    a: "100%. We use encrypted checkout and secure payment processors to protect your personal and payment information.",
                },
            ],
        },
        {
            category: "Contact & Support",
            questions: [
                {
                    q: "How can I contact Belle Écorce?",
                    a: "You can reach us via our contact form or email us at support@belleecorce.com. We typically respond within 24 hours on business days.",
                },
            ],
        },
    ];

    return (
        <div className="max-w-4xl mx-auto px-4 py-12">
            <h1 className="text-3xl font-bold text-center mb-10">Frequently Asked Questions</h1>
            {faqs.map((section, i) => (
                <div key={i} className="mb-10">
                    <h2 className="text-xl font-semibold text-gray-800 mb-4">{section.category}</h2>
                    <div className="space-y-4">
                        {section.questions.map((item, j) => (
                            <div key={j} className="border-b pb-4">
                                <h3 className="text-lg font-medium text-gray-900">{item.q}</h3>
                                <p className="mt-2 text-gray-700">{item.a}</p>
                            </div>
                        ))}
                    </div>
                </div>
            ))}
        </div>
    );
};

export default FAQ;
