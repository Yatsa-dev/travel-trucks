import React from "react";
import { Helmet } from "react-helmet-async";
import Hero from "../../components/Hero/Hero";

const HomePage: React.FC = () => {
  return (
    <>
      <Helmet>
        <title>Home</title>
      </Helmet>
      <Hero />
    </>
  );
};

export default HomePage;
