import { useParams, Link } from "react-router-dom";
import { blogs } from "../services/json/blogs";

const BlogDetails = () => {

  const { id } = useParams();

  const blog = blogs.find((item) => item.id === Number(id));

  if (!blog) {
    return (
      <div className="text-center mt-10">
        <h1 className="text-3xl font-bold">
          Blog Not Found
        </h1>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto mt-10 border p-6 rounded">

      <h1 className="text-4xl font-bold">
        {blog.title}
      </h1>

      <p className="mt-5">
        {blog.content}
      </p>

      <p className="mt-5">
        Author : {blog.author}
      </p>

      <Link
        to={`/author/${blog.authorId}`}
        className="inline-block mt-5 bg-blue-600 text-white px-4 py-2 rounded"
      >
        More from {blog.author}
      </Link>

    </div>
  );
};

export default BlogDetails;