import BlogSection from "../components/blog/BlogSection";
import FeaturedBlog from "../components/blog/FeaturedBlog";
import Hero from "../components/ui/Hero";
import { blogs } from "../data/blogs"

const Blog = () => {
  return (
    <>
        <Hero title="Blog" breadcrumb="Blog" />
        <FeaturedBlog blog={blogs[0]} />
        <BlogSection />
    </>
  );
};

export default Blog