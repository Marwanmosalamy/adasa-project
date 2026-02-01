import "./App.css";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Layout from "./component/Layout/Layout";
import Home from "./component/Home/Home";
import Blog from "./component/Blogs/Blog";
import BlogDetails from "./component/BlogDetails/BlogDetails";

let spa = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      { index: true, element: <Home /> },
      { path: "home", element: <Home /> },
      { path: "blog", element: <Blog /> },
      { path: "blog/:id", element: <BlogDetails /> },
      {
        path: "*",
        element: (
          <div className="text-center py-5 mt-5 fs-1 d-flex justify-content-center align-items-center bg-danger rounded-4 w-50 m-auto">
            404 - الصفحة غير موجودة تصفح باقي صفحاتنا
          </div>
        ),
      },
    ],
  },
]);

function App() {
  return <RouterProvider router={spa} />;
}

export default App;
