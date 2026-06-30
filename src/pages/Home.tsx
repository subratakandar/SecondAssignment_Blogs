import { Link, useSearchParams } from "react-router-dom";
import { blogs } from "../services/json/blogs";

const Home = () => {
  const [searchParams, setSearchParams] = useSearchParams();

  const sort = searchParams.get("sort") || "asc";

  const sortedBlogs = [...blogs].sort((a, b) =>
    sort === "asc"
      ? a.title.localeCompare(b.title)
      : b.title.localeCompare(a.title)
  );

  return (
    <div className="max-w-5xl mx-auto mt-10">

      <div className="mb-5 flex gap-4">

        <button
          onClick={() => setSearchParams({ sort: "asc" })}
          className="bg-green-500 text-white px-4 py-2 rounded"
        >
          Sort ASC
        </button>

        <button
          onClick={() => setSearchParams({ sort: "desc" })}
          className="bg-red-500 text-white px-4 py-2 rounded"
        >
          Sort DESC
        </button>

      </div>

      <div className="grid gap-5">

        {sortedBlogs.map((blog) => (

          <div
            key={blog.id}
            className="border rounded-lg p-5 shadow"
          >
            <h2 className="text-2xl font-bold">
              {blog.title}
            </h2>

            <p className="my-2">
              Author : {blog.author}
            </p>

            <div className="flex gap-3 mt-4">

              <Link
                to={`/blog/${blog.id}`}
                className="bg-blue-500 text-white px-4 py-2 rounded"
              >
                View Details
              </Link>

              <Link
                to={`/author/${blog.authorId}`}
                className="bg-gray-700 text-white px-4 py-2 rounded"
              >
                View Author Blogs
              </Link>

            </div>

          </div>

        ))}

      </div>

    </div>
  );
};

export default Home;