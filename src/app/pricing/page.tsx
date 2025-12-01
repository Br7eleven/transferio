import { Check } from 'lucide-react'
import Link from 'next/link'

const tiers = [
    {
        name: 'Free',
        id: 'tier-free',
        href: '/auth/signup',
        priceMonthly: '$0',
        description: 'Perfect for one-time transfers.',
        features: ['Up to 2GB per transfer', 'Files expire after 24 hours', 'Ad-supported downloads', 'Basic support'],
        featured: false,
    },
    {
        name: 'Pro',
        id: 'tier-pro',
        href: '/auth/signup?plan=pro',
        priceMonthly: '$10',
        description: 'For power users and freelancers.',
        features: [
            'Up to 20GB per transfer',
            'Files expire after 30 days',
            'No ads on download pages',
            'Password protection',
            'Custom expiry dates',
            'Priority support',
        ],
        featured: true,
    },
]

export default function PricingPage() {
    return (
        <div className="bg-white py-24 sm:py-32">
            <div className="mx-auto max-w-7xl px-6 lg:px-8">
                <div className="mx-auto max-w-4xl text-center">
                    <h2 className="text-base font-semibold leading-7 text-indigo-600">Pricing</h2>
                    <p className="mt-2 text-4xl font-bold tracking-tight text-gray-900 sm:text-5xl">
                        Simple pricing for everyone
                    </p>
                </div>
                <p className="mx-auto mt-6 max-w-2xl text-center text-lg leading-8 text-gray-600">
                    Choose the plan that fits your needs. Upgrade anytime.
                </p>
                <div className="isolate mx-auto mt-16 grid max-w-md grid-cols-1 gap-y-8 sm:mt-20 lg:mx-0 lg:max-w-none lg:grid-cols-2 lg:gap-x-8 xl:gap-x-12">
                    {tiers.map((tier) => (
                        <div
                            key={tier.id}
                            className={`rounded-3xl p-8 ring-1 ring-gray-200 ${tier.featured ? 'bg-gray-900 ring-gray-900' : 'bg-white'
                                }`}
                        >
                            <h3
                                id={tier.id}
                                className={`text-lg font-semibold leading-8 ${tier.featured ? 'text-white' : 'text-gray-900'
                                    }`}
                            >
                                {tier.name}
                            </h3>
                            <p className={`mt-4 text-sm leading-6 ${tier.featured ? 'text-gray-300' : 'text-gray-600'}`}>
                                {tier.description}
                            </p>
                            <p className="mt-6 flex items-baseline gap-x-1">
                                <span className={`text-4xl font-bold tracking-tight ${tier.featured ? 'text-white' : 'text-gray-900'}`}>
                                    {tier.priceMonthly}
                                </span>
                                <span className={`text-sm font-semibold leading-6 ${tier.featured ? 'text-gray-300' : 'text-gray-600'}`}>
                                    /month
                                </span>
                            </p>
                            <Link
                                href={tier.href}
                                aria-describedby={tier.id}
                                className={`mt-6 block rounded-md py-2 px-3 text-center text-sm font-semibold leading-6 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 ${tier.featured
                                        ? 'bg-indigo-500 text-white shadow-sm hover:bg-indigo-400 focus-visible:outline-indigo-500'
                                        : 'bg-indigo-600 text-white shadow-sm hover:bg-indigo-500 focus-visible:outline-indigo-600'
                                    }`}
                            >
                                Get started
                            </Link>
                            <ul
                                role="list"
                                className={`mt-8 space-y-3 text-sm leading-6 ${tier.featured ? 'text-gray-300' : 'text-gray-600'
                                    }`}
                            >
                                {tier.features.map((feature) => (
                                    <li key={feature} className="flex gap-x-3">
                                        <Check className={`h-6 w-5 flex-none ${tier.featured ? 'text-indigo-400' : 'text-indigo-600'}`} aria-hidden="true" />
                                        {feature}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    )
}
