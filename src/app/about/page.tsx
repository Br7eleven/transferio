export const metadata = {
    title: 'About Us - Transfer.io',
    description: 'Learn more about Transfer.io, the fastest way to share files securely.',
}

export default function AboutPage() {
    return (
        <div className="min-h-screen bg-white py-16 px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mx-auto">
                <h1 className="text-4xl font-bold text-gray-900 mb-8">About Transfer.io</h1>
                <div className="prose prose-indigo text-gray-500">
                    <p className="text-lg mb-6">
                        Transfer.io was built with a simple mission: to make file sharing as fast and painless as possible.
                        We believe that you shouldn't need to create an account or jump through hoops just to send a file to a friend or colleague.
                    </p>
                    <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">Our Values</h2>
                    <ul className="list-disc pl-5 space-y-2 mb-6">
                        <li><strong>Speed:</strong> We optimize every part of the process to save you time.</li>
                        <li><strong>Privacy:</strong> Your files are yours. We encrypt them and delete them automatically.</li>
                        <li><strong>Simplicity:</strong> No clutter, no unnecessary steps. Just upload and share.</li>
                    </ul>
                    <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">Contact Us</h2>
                    <p>
                        Have questions or feedback? Reach out to us at <a href="mailto:support@transfer.io" className="text-indigo-600 hover:text-indigo-500">support@transfer.io</a>.
                    </p>
                </div>
            </div>
        </div>
    )
}
