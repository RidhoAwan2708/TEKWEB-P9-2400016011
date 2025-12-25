import { posts } from '../../../data/posts'

export default function BlogDetail({ params }) {
  const { slug } = params
  const post = posts.find((p) => p.slug === slug)

  if (!post) return <div className="text-red-500 mt-10 text-center">Artikel tidak ditemukan!</div>

  return (
    <article className="max-w-2xl mx-auto mt-8">
      <h1 className="text-4xl font-bold mb-4">{post.title}
        <div className="text-gray-500 mb-4">
  Author: {post.author} | Tanggal: {post.date}
</div>

      </h1>

      <p>{post.content}</p>

      <br />
      <a href="/blog" className="text-blue-600 hover:underline">← Kembali ke daftar</a>
    </article>
  )
}
