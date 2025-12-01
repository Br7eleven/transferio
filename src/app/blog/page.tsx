import Link from 'next/link'

export const metadata = {
    title: 'Blog - Transfer.io',
    description: 'Latest news and updates from Transfer.io',
}

const posts = [
    {
        id: 1,
        title: 'Introducing Transfer.io',
        excerpt: 'The fastest way to share files is finally here. Learn more about our mission and features.',
        date: 'Dec 1, 2025',
        slug: 'introducing-transfer-io'
    },
    {
        id: 2,
        title: 'How to Share Large Files Securely',
        excerpt: 'Tips and tricks for keeping your data safe when sharing files online.',
        date: 'Nov 28, 2025',
        slug: 'secure-file-sharing'
    }
]

export default function BlogPage() {
    return (
        <div className="min-h-screen bg-white py-16 px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mx-auto">
                <h1 className="text-4xl font-bold text-gray-900 mb-12">Blog</h1>
                <div className="space-y-12">
                    {posts.map((post) => (
                        <article key={post.id} className="flex flex-col items-start">
                            <div className="text-sm text-gray-500 mb-2">{post.date}</div>
                            <h2 className="text-2xl font-bold text-gray-900 mb-3">
                                <Link href={`/blog/${post.slug}`} className="hover:text-indigo-600">
                                    {post.title}
                                </Link>
                            </h2>
                            <p className="text-gray-500 mb-4">{post.excerpt}</p>
                            <Link href={`/blog/${post.slug}`} className="text-indigo-600 font-semibold hover:text-indigo-500">
                                Read more →
                            </Link>
                        </article>
                    ))}
                </div>
            </div>
        </div>
    )
}
