import React from "react";
import { Helmet } from "react-helmet-async";

function Home() {
  return (
    <>
      <Helmet>
        <title>Dashboard | Nerve</title>
        <meta
          name="description"
          content="Nerve is a software development platform"
        />
      </Helmet>

      <div className="home-page">
        <h1>Home Page</h1>
      </div>
    </>
  );
}

export default Home;
