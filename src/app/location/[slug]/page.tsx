import { Box } from "@chakra-ui/react";
import Header from "@/components/Header";
import LocationPage from "@/components/LocationPage";
import Footer from "@/components/Footer";

export default async function LocationSlugPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  return (
    <Box>
      <Header />
      <LocationPage slug={slug} />
      <Footer />
    </Box>
  );
}
