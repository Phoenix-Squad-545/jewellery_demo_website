import React from "react";
import { Navigate, useParams } from "react-router-dom";
import { getCategoryBySlug } from "../data/categories";
import CategoryDetail from "./CategoryDetail";

export default function ProductList() {
  const { category } = useParams();
  const categoryData = getCategoryBySlug(category);

  if (!categoryData) {
    return <Navigate to="/" replace />;
  }

  return <CategoryDetail />;
}