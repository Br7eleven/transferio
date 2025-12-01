export const metadata = {
    title: 'Privacy Policy - Transfer.io',
    description: 'Privacy Policy for Transfer.io',
}

export default function PrivacyPage() {
    return (
        <div className="min-h-screen bg-white py-16 px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mx-auto">
                <h1 className="text-4xl font-bold text-gray-900 mb-8">Privacy Policy</h1>
                <div className="prose prose-indigo text-gray-500">
                    <p className="mb-4">Last updated: December 1, 2025</p>
                    <p className="mb-6">
                        At Transfer.io, we take your privacy seriously. This Privacy Policy explains how we collect, use, and protect your information.
                    </p>

                    <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">Information We Collect</h2>
                    <p className="mb-4">
                        <strong>Files:</strong> We temporarily store the files you upload for the purpose of allowing you to share them. Files are automatically deleted after their expiry time.
                    </p>
                    <p className="mb-4">
                        <strong>Usage Data:</strong> We collect anonymous usage data, such as IP addresses (for abuse prevention) and download counts.
                    </p>

                    <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">How We Use Your Information</h2>
                    <ul className="list-disc pl-5 space-y-2 mb-6">
                        <li>To provide and maintain our Service.</li>
                        <li>To monitor the usage of our Service.</li>
                        <li>To detect, prevent and address technical issues.</li>
                    </ul>

                    <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">Data Security</h2>
                    <p className="mb-4">
                        The security of your data is important to us, but remember that no method of transmission over the Internet, or method of electronic storage is 100% secure. While we strive to use commercially acceptable means to protect your Personal Data, we cannot guarantee its absolute security.
                    </p>
                </div>
            </div>
        </div>
    )
}
