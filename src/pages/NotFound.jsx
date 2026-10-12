import React from "react";
import { Helmet } from "react-helmet-async";
import { Link } from "react-router";

function NotFound() {
  return (
    <>
      <Helmet>
        <title>Not Found | Nerve</title>
      </Helmet>
      <div>
        <h1>Page Not Found</h1>
        <Link to="/">Go back to Home</Link>
      </div>
    </>
  );
}

export default NotFound;
