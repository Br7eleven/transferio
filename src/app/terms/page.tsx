export const metadata = {
    title: 'Terms of Service - Transfer.io',
    description: 'Terms of Service for Transfer.io',
}

export default function TermsPage() {
    return (
        <div className="min-h-screen bg-white py-16 px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mx-auto">
                <h1 className="text-4xl font-bold text-gray-900 mb-8">Terms of Service</h1>
                <div className="prose prose-indigo text-gray-500">
                    <p className="mb-4">Last updated: December 1, 2025</p>
                    <p className="mb-6">
                        Please read these Terms of Service carefully before using the Transfer.io website.
                    </p>

                    <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">Conditions of Use</h2>
                    <p className="mb-4">
                        By using this website, you certify that you have read and reviewed this Agreement and that you agree to comply with its terms. If you do not want to be bound by the terms of this Agreement, you are advised to leave the website accordingly.
                    </p>

                    <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">Prohibited Content</h2>
                    <p className="mb-4">
                        You agree not to upload any content that is illegal, harmful, threatening, abusive, harassing, defamatory, vulgar, obscene, or otherwise objectionable. We reserve the right to remove any file at our discretion.
                    </p>

                    <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">Limitation of Liability</h2>
                    <p className="mb-4">
                        Transfer.io shall not be liable for any damages that may occur to you as a result of your misuse of our website.
                    </p>
                </div>
            </div>
        </div>
    )
}
