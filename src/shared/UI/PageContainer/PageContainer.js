// src/shared/UI/PageContainer/PageContainer.js
import React from "react";
import PropTypes from "prop-types";

const PageContainer = ({ title, children }) => {
  return (
    <div className="space-y-6">
      {title && <h1 className="text-2xl font-bold text-green-900">{title}</h1>}

      <div className="bg-background">{children}</div>
    </div>
  );
};

PageContainer.propTypes = {
  title: PropTypes.string,
  children: PropTypes.node.isRequired,
};

export default PageContainer;
