import configPromise from "@payload-config";
import { getPayload } from "payload";

import Navbar from "./Navbar";
import Footer from "./Footer";
import { SearchFilters } from "./search-filters";

interface Props {
  children: React.ReactNode;
}

const Layout = async ({ children }: Props) => {
  const payload = await getPayload({
    config: configPromise,
  });

  const data = await payload.find({
    collection: "categories",
    depth: 1, // Populate subcategories
    pagination: false,
    where: {
      parent: {
        exists: false,
      },
    },
  });

  const formattedData = data.docs.map((doc) => ({
    ...doc,
    subcategories: (doc.subcategories?.docs ?? []).map((doc) => ({
      ...doc,
      subcategories: undefined,
    })),
  }));

  console.log({
    data,
    formattedData,
  });

  return (
    <div className="flex flex-col min-h-screen ">
      <Navbar />
      <SearchFilters data={formattedData} />
      <div className="flex-1 bg-[#f2f2f2]">{children}</div>
      <Footer />
    </div>
  );
};

export default Layout;
