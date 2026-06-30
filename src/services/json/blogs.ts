export interface Blog {
  id: number;
  title: string;
  content: string;
  authorId: number;
  author: string;
}

export const blogs: Blog[] = [
  {
    id: 1,
    title: "Introduction to React",
    content: "React is a JavaScript library for building user interfaces.",
    authorId: 101,
    author: "John",
  },
  {
    id: 2,
    title: "Learning TypeScript",
    content: "TypeScript adds static typing to JavaScript.",
    authorId: 102,
    author: "David",
  },
  {
    id: 3,
    title: "React Router Guide",
    content: "React Router helps build SPA navigation.",
    authorId: 101,
    author: "John",
  },
  {
    id: 4,
    title: "Tailwind CSS",
    content: "Tailwind provides utility-first CSS classes.",
    authorId: 103,
    author: "Emma",
  },
];