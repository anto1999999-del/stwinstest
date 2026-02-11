import { Box } from "@chakra-ui/react";
import Header from "@/components/Header";
import Locations from "@/components/Locations";
import Footer from "@/components/Footer";

export default function LocationsPage() {
  return (
    <Box>
      <Header />
      <Locations />
      <Footer />
    </Box>
  );
}
