import React, { useRef, useState, useEffect } from "react";
import {
  Box,
  Container,
  Typography,
  Grid,
  Button,
  Modal,
} from "@mui/material";
import { useTheme } from "@mui/material/styles";

const GallerySection = () => {
  const theme = useTheme();

  const sectionRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  const [selectedImage, setSelectedImage] = useState(null);
  const [lightboxIndex, setLightboxIndex] = useState(0);
  const [activeGalleryFilter, setActiveGalleryFilter] = useState("All");

  // Intersection observer (replace animation CSS)
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsVisible(true);
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) observer.observe(sectionRef.current);

    return () => observer.disconnect();
  }, []);

  // DATA
  const galleryImages = [
    { id: 1, src: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=900", alt: "Lobby", category: "Lobby", tall: true },
    { id: 2, src: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=900", alt: "Room", category: "Room" },
    { id: 3, src: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=900", alt: "Pool", category: "Pool" },
    { id: 4, src: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=900", alt: "Restaurant", category: "Restaurant", wide: true },
    { id: 5, src: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=900", alt: "Exterior", category: "Exterior" },
    { id: 6, src: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=900", alt: "Spa", category: "Spa" },
    { id: 7, src: "https://images.unsplash.com/photo-1561501878-aabd62634533?w=900", alt: "Events", category: "Events", tall: true },
    { id: 8, src: "https://images.unsplash.com/photo-1584132967334-10e028bd69f7?w=900", alt: "Bar", category: "Bar" },
    { id: 9, src: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=900", alt: "Pool Terrace", category: "Pool" },
  ];

  const categories = ["All", "Lobby", "Room", "Pool", "Restaurant", "Exterior", "Spa", "Events", "Bar"];

  const filteredGallery =
    activeGalleryFilter === "All"
      ? galleryImages
      : galleryImages.filter((img) => img.category === activeGalleryFilter);

  const openLightbox = (img, index) => {
    setSelectedImage(img);
    setLightboxIndex(index);
  };

  const closeLightbox = () => setSelectedImage(null);

  const nextImage = (e) => {
    e.stopPropagation();
    const next = (lightboxIndex + 1) % filteredGallery.length;
    setLightboxIndex(next);
    setSelectedImage(filteredGallery[next]);
  };

  const prevImage = (e) => {
    e.stopPropagation();
    const prev =
      (lightboxIndex - 1 + filteredGallery.length) % filteredGallery.length;
    setLightboxIndex(prev);
    setSelectedImage(filteredGallery[prev]);
  };

  return (
    <Box
      ref={sectionRef}
      sx={{
        py: { xs: 6, md: 10 },
        bgcolor: "background.default",
        color: "text.primary",
      }}
    >
      <Container maxWidth="lg">
        
        {/* HEADER */}
        <Box textAlign="center" mb={5}>
          <Typography variant="overline" color="primary">
            Our Spaces
          </Typography>

          <Typography variant="h3" sx={{ mt: 1 }}>
            Hotel{" "}
            <Box component="span" sx={{ color: "primary.main" }}>
              Gallery
            </Box>
          </Typography>

          <Typography sx={{ color: "text.secondary", mt: 1 }}>
            Explore our world-class luxury spaces
          </Typography>
        </Box>

        {/* FILTERS */}
        <Box display="flex" flexWrap="wrap" justifyContent="center" gap={1} mb={4}>
          {categories.map((cat) => (
            <Button
              key={cat}
              onClick={() => setActiveGalleryFilter(cat)}
              variant={activeGalleryFilter === cat ? "contained" : "outlined"}
              size="small"
              sx={{
                borderRadius: 50,
                px: 2,
                fontSize: 12,
                borderColor: "primary.main",
              }}
            >
              {cat}
            </Button>
          ))}
        </Box>

        {/* GRID */}
        <Grid container spacing={2}>
          {filteredGallery.map((img, i) => (
            <Grid
              item
              key={img.id}
              xs={12}
              sm={img.wide ? 12 : 6}
              md={img.tall ? 6 : 4}
            >
              <Box
                onClick={() => openLightbox(img, i)}
                sx={{
                  height: img.tall ? 500 : 250,
                  borderRadius: 2,
                  overflow: "hidden",
                  position: "relative",
                  cursor: "pointer",
                  border: `1px solid ${theme.palette.primary.main}30`,
                  transition: "0.4s",
                  "&:hover img": {
                    transform: "scale(1.1)",
                  },
                }}
              >
                <Box
                  component="img"
                  src={img.src}
                  alt={img.alt}
                  sx={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    transition: "0.6s",
                  }}
                />

                <Box
                  sx={{
                    position: "absolute",
                    bottom: 0,
                    width: "100%",
                    p: 2,
                    background:
                      "linear-gradient(to top, rgba(0,0,0,0.8), transparent)",
                    color: "#fff",
                  }}
                >
                  <Typography variant="caption" color="primary">
                    {img.category}
                  </Typography>
                  <Typography variant="body2">{img.alt}</Typography>
                </Box>
              </Box>
            </Grid>
          ))}
        </Grid>

        {/* LIGHTBOX */}
        <Modal open={!!selectedImage} onClose={closeLightbox}>
          <Box
            onClick={closeLightbox}
            sx={{
              position: "fixed",
              inset: 0,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              bgcolor: "rgba(0,0,0,0.9)",
            }}
          >
            {selectedImage && (
              <Box
                onClick={(e) => e.stopPropagation()}
                sx={{ position: "relative", maxWidth: "90%", maxHeight: "90%" }}
              >
                <Box
                  component="img"
                  src={selectedImage.src}
                  alt={selectedImage.alt}
                  sx={{ maxHeight: "80vh", borderRadius: 2 }}
                />

                <Typography
                  sx={{ color: "primary.main", mt: 1, textAlign: "center" }}
                >
                  {selectedImage.alt} • {selectedImage.category}
                </Typography>

                {/* NAV */}
                <Button
                  onClick={prevImage}
                  sx={{ position: "absolute", left: -60, top: "50%" }}
                >
                  ‹
                </Button>

                <Button
                  onClick={nextImage}
                  sx={{ position: "absolute", right: -60, top: "50%" }}
                >
                  ›
                </Button>
              </Box>
            )}
          </Box>
        </Modal>
      </Container>
    </Box>
  );
};

export default GallerySection;