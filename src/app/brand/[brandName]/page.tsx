import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CarBrandPage from "@/components/CarBrandPage";
import { Box } from "@chakra-ui/react";

interface PageProps {
  params: Promise<{ brandName: string }>;
}

export default async function BrandPage({ params }: PageProps) {
  const { brandName } = await params;

  return (
    <Box>
      <Header />
      <CarBrandPage brandName={brandName} />
      <Footer />
    </Box>
  );
}
