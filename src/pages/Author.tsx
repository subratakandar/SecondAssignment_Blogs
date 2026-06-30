import { useParams, Link } from "react-router-dom";
import { blogs } from "..//services/json/blogs";

const Author = () => {

  const { authorId } = useParams();

  const authorBlogs = blogs.filter(
    (blog) => blog.authorId === Number(authorId)
  );

  if (authorBlogs.length === 0) {
    return (
      <div className="text-center mt-10">
        <h1>No Blogs Found</h1>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto mt-10">

      <h1 className="text-3xl font-bold mb-5">
        Blogs by {authorBlogs[0].author}
      </h1>

      {authorBlogs.map((blog) => (

        <div
          key={blog.id}
          className="border rounded p-5 mb-4"
        >
          <h2 className="text-2xl font-semibold">
            {blog.title}
          </h2>

          <Link
            to={`/blog/${blog.id}`}
            className="text-blue-600"
          >
            Read Blog
          </Link>

        </div>

      ))}

    </div>
  );
};

export default Author;