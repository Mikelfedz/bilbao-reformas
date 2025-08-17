export interface BlogPost {
  id: string
  title: string
  excerpt: string
  content: string
  category: string
  author: string
  publishedAt: string
  featuredImage?: string
  tags: string[]
  published: boolean
}

export const saveBlogPosts = (posts: BlogPost[]) => {
  localStorage.setItem("vascol-blog-posts", JSON.stringify(posts))
}

export const getBlogPosts = (): BlogPost[] => {
  const saved = localStorage.getItem("vascol-blog-posts")
  return saved ? JSON.parse(saved) : []
}

export const createBlogPost = (post: Omit<BlogPost, "id">): BlogPost => {
  return {
    ...post,
    id: Date.now().toString() + Math.random().toString(36).substr(2, 9),
  }
}

export const updateBlogPost = (posts: BlogPost[], updatedPost: BlogPost): BlogPost[] => {
  const index = posts.findIndex((p) => p.id === updatedPost.id)
  if (index >= 0) {
    const newPosts = [...posts]
    newPosts[index] = updatedPost
    return newPosts
  }
  return [...posts, updatedPost]
}

export const deleteBlogPost = (posts: BlogPost[], postId: string): BlogPost[] => {
  return posts.filter((p) => p.id !== postId)
}
