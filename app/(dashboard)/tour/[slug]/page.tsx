import React from "react";
import TourCRU from "../TourCRU";

interface TourViewProps {
  slug?: string;
  data?: object;
  action: "Create" | "Edit" | "Read";
}

function TourView({ data, action }: TourViewProps) {
  return <TourCRU action={action} data={data} />;
}

export default TourView;
