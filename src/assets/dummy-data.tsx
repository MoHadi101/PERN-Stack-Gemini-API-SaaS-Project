import { UploadIcon, VideoIcon, ZapIcon } from 'lucide-react';

export const featuresData = [
    {
        icon: <UploadIcon className="w-6 h-6" />,
        title: 'Smart Upload',
        desc: 'Easily upload your existing content and let our AI analyze and optimize it for maximum engagement.'
    },
    {
        icon: <ZapIcon className="w-6 h-6" />,
        title: 'Instant Creation',
        desc: 'Our AI generates high-quality, social-ready content in seconds, saving you time and effort.'
    },
    {
        icon: <VideoIcon className="w-6 h-6" />,
        title: 'Video Synthesis',
        desc: 'Bring products to life with AI-generated videos that showcase your brand in the best light across all platforms.'
    }
];

export const plansData = [
    {
        id: 'starter',
        name: 'Starter',
        price: '$10',
        desc: 'Try the platform at no cost.',
        credits: 25,
        features: [
            '25 Credits',
            'Standard quality',
            'No Watermark',
            'Slower generation speed',
            'Email support'
        ]
    },
    {
        id: 'pro',
        name: 'Pro',
        price: '$29',
        desc: 'Creators and small teams.',
        credits: 80,
        features: [
            '80 Credits',
            'High quality',
            'No Watermark',
            'Video generation',
            'Priority support'
        ],
        popular: true
    },
    {
        id: 'ultra',
        name: 'Ultra',
        price: '$99',
        desc: 'Scale across teams and agencies.',
        credits: 300,
        features: [
            '300 Credits',
            'FHD quality',
            'No Watermark',
            'Fastest generation speed',
            'Chat + Email support'
        ]
    }
];

export const faqData = [
    {
        question: 'How does AI generation work?',
        answer: 'we leverage state-of-the-art machine learning models trained on vast datasets to analyze your input and generate high-quality, engaging content tailored to your brand and audience.'
    },
    {
        question: 'Do I own the generated images?',
        answer: 'Yes, you retain full ownership of all content generated using our platform.'
    },
    {
        question: 'Can I cancel anytime?',
        answer: 'Yes, you can cancel your subscription at any time with no hidden fees.'
    },
    {
        question: 'What input formats do you support?',
        answer: 'We accept JPG, PNG and WEBP. Outputs are high-resolution JPGs and MP4s optimized for social media.'
    }
];

export const footerLinks = [
    {
        title: "Quick Links",
        links: [
            { name: "Home", url: "#" },
            { name: "Features", url: "#" },
            { name: "Pricing", url: "#" },
            { name: "FAQ", url: "#" }
        ]
    },
    {
        title: "Legal",
        links: [
            { name: "Privacy Policy", url: "#" },
            { name: "Terms of Service", url: "#" }
        ]
    },
    {
        title: "Connect",
        links: [
            { name: "GitHub", url: "https://github.com/MoHadi101" },
            { name: "LinkedIn", url: "https://www.linkedin.com/in/mohamad-al-hade-9b3790292" },
            { name: "E-Mail", url: "mailto:mohammed.hadi@gmx.de" }
        ]
    }
];